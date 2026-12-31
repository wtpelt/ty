import { Injectable, inject } from '@angular/core';
import { HostedPlayerService } from './hosted-player.service';

interface YoutubeMessage {
  event?: string;
  info?: number | { playerState?: number; currentTime?: number };
}

const YOUTUBE_ENDED = 0;
const YOUTUBE_PLAYING = 1;
const YOUTUBE_PAUSED = 2;
const YOUTUBE_BUFFERING = 3;
const YOUTUBE_CUED = 5;

export function normalizeYoutubeEmbedUrl(src: string, origin: string): string {
  const repaired = src.replace(/\?([^#]*?)\?/, '?$1&');
  const url = new URL(repaired);
  url.searchParams.set('rel', '0');
  url.searchParams.set('enablejsapi', '1');
  url.searchParams.set('origin', origin);
  return url.toString();
}

export function youtubeEmbedUrlsMatch(current: string, next: string): boolean {
  try {
    const left = new URL(current);
    const right = new URL(next);
    if (left.origin !== right.origin || left.pathname !== right.pathname) {
      return false;
    }
    const keys = new Set([...left.searchParams.keys(), ...right.searchParams.keys()]);
    for (const key of keys) {
      if (left.searchParams.get(key) !== right.searchParams.get(key)) {
        return false;
      }
    }
    return true;
  } catch {
    return current === next;
  }
}

export function youtubePlayerState(data: unknown): number | null {
  const payload = parseEmbedMessage(data) as YoutubeMessage | null;
  if (!payload) {
    return null;
  }
  if (payload.event !== 'onStateChange' && payload.event !== 'infoDelivery') {
    return null;
  }
  if (typeof payload.info === 'number') {
    return payload.info;
  }
  return typeof payload.info?.playerState === 'number' ? payload.info.playerState : null;
}

export function youtubeCurrentTime(data: unknown): number | null {
  const payload = parseEmbedMessage(data) as YoutubeMessage | null;
  if (!payload || (payload.event !== 'onStateChange' && payload.event !== 'infoDelivery')) {
    return null;
  }
  if (!payload.info || typeof payload.info === 'number') {
    return null;
  }
  return typeof payload.info.currentTime === 'number' ? payload.info.currentTime : null;
}

function parseEmbedMessage(data: unknown): unknown {
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return data;
    }
  }
  return data;
}

@Injectable({ providedIn: 'root' })
export class EmbedYieldService {
  private readonly hosted = inject(HostedPlayerService);
  private started = false;
  private observer: MutationObserver | null = null;
  private scanTimer: number | null = null;
  private youtubeSeq = 0;
  private readonly endTimers = new Map<HTMLIFrameElement, number>();
  private readonly playingYoutube = new Set<HTMLIFrameElement>();
  private readonly youtubeTimes = new Map<HTMLIFrameElement, number>();

  start(): void {
    if (this.started || typeof window === 'undefined') {
      return;
    }
    this.started = true;

    window.addEventListener('message', (event) => this.onWindowMessage(event));
    window.addEventListener('blur', () => this.onWindowBlur());
    this.hosted.onPlay(() => {
      this.pauseYoutubeEmbeds();
      this.playingYoutube.clear();
      this.setYoutubeWatching();
    });

    this.observer = new MutationObserver(() => this.scheduleScan());
    this.observer.observe(document.body, { childList: true, subtree: true });
    this.scanEmbeds();
  }

  private scheduleScan(): void {
    if (this.scanTimer !== null) {
      return;
    }
    this.scanTimer = window.setTimeout(() => {
      this.scanTimer = null;
      this.scanEmbeds();
    }, 50);
  }

  private scanEmbeds(): void {
    document.querySelectorAll('iframe').forEach((iframe) => {
      if (this.isYoutube(iframe)) {
        this.prepareYoutube(iframe);
      } else if (this.isSpotify(iframe)) {
        iframe.dataset['yieldEmbed'] = 'spotify';
      } else if (this.isBandcamp(iframe)) {
        iframe.dataset['yieldEmbed'] = 'bandcamp';
      }
    });
    this.setYoutubeWatching();
  }

  private prepareYoutube(iframe: HTMLIFrameElement): void {
    iframe.dataset['yieldEmbed'] = 'youtube';
    this.wrapYoutube(iframe);

    try {
      const nextSrc = normalizeYoutubeEmbedUrl(iframe.src, window.location.origin);
      if (!youtubeEmbedUrlsMatch(iframe.src, nextSrc)) {
        iframe.src = nextSrc;
      }
      if (iframe.dataset['yieldReady'] === 'youtube') {
        return;
      }
      iframe.dataset['yieldReady'] = 'youtube';
      let loaded = false;
      iframe.addEventListener('load', () => {
        loaded = true;
        this.playingYoutube.delete(iframe);
        this.setYoutubeWatching();
        iframe.dataset['yieldListening'] = '';
        this.listenToYoutube(iframe);
      });
      window.setTimeout(() => {
        if (!loaded) {
          this.listenToYoutube(iframe);
        }
      }, 1200);
    } catch {
      // Ignore malformed embed URLs.
    }
  }

  private wrapYoutube(iframe: HTMLIFrameElement): void {
    if (iframe.parentElement?.classList.contains('youtube-embed-shell')) {
      return;
    }
    const shell = document.createElement('div');
    shell.className = 'youtube-embed-shell';
    iframe.parentElement?.insertBefore(shell, iframe);
    shell.appendChild(iframe);
  }

  private listenToYoutube(iframe: HTMLIFrameElement): void {
    if (iframe.dataset['yieldListening'] === 'youtube') {
      return;
    }
    iframe.dataset['yieldListening'] = 'youtube';
    if (!iframe.id) {
      this.youtubeSeq += 1;
      iframe.id = `tylepathy-youtube-${this.youtubeSeq}`;
    }
    iframe.contentWindow?.postMessage(
      JSON.stringify({ event: 'listening', id: iframe.id, channel: 'widget' }),
      '*'
    );
  }

  private onWindowMessage(event: MessageEvent): void {
    if (this.isYoutubeOrigin(event.origin)) {
      const iframe = this.youtubeIframeFor(event.source);
      const state = youtubePlayerState(event.data);
      const time = youtubeCurrentTime(event.data);
      if (iframe && state === YOUTUBE_ENDED) {
        this.queueYoutubeEndOverlay(iframe);
        this.playingYoutube.delete(iframe);
        this.setYoutubeWatching();
      } else if (iframe && (state === YOUTUBE_PLAYING || state === YOUTUBE_BUFFERING)) {
        this.clearYoutubeEndOverlay(iframe);
        this.playingYoutube.add(iframe);
        this.setYoutubeWatching();
      } else if (iframe && (state === YOUTUBE_PAUSED || state === YOUTUBE_CUED || state === -1)) {
        this.playingYoutube.delete(iframe);
        this.setYoutubeWatching();
      } else if (iframe && state == null && time != null) {
        const previous = this.youtubeTimes.get(iframe);
        if (previous != null && time > previous + 0.05) {
          this.clearYoutubeEndOverlay(iframe);
          this.playingYoutube.add(iframe);
          this.setYoutubeWatching();
          this.hosted.pause();
        }
      }
      if (iframe && time != null) {
        this.youtubeTimes.set(iframe, time);
      }
      if (state === YOUTUBE_PLAYING || this.youtubeIsPlaying(event.data)) {
        this.hosted.pause();
      }
      return;
    }

    if (this.isSpotifyOrigin(event.origin) && this.spotifyIsPlaying(event.data)) {
      this.hosted.pause();
    }
  }

  private youtubeIframeFor(source: MessageEventSource | null): HTMLIFrameElement | null {
    if (!source) {
      return null;
    }
    return [...document.querySelectorAll('iframe')].find((iframe) => iframe.contentWindow === source) ?? null;
  }

  private queueYoutubeEndOverlay(iframe: HTMLIFrameElement): void {
    this.clearEndTimer(iframe);
    const timer = window.setTimeout(() => {
      this.endTimers.delete(iframe);
      this.showYoutubeEndOverlay(iframe);
    }, 450);
    this.endTimers.set(iframe, timer);
  }

  private showYoutubeEndOverlay(iframe: HTMLIFrameElement): void {
    const shell = iframe.parentElement;
    if (!shell?.classList.contains('youtube-embed-shell')) {
      return;
    }
    if (document.fullscreenElement === iframe) {
      void document.exitFullscreen();
    }
    let overlay = shell.querySelector<HTMLElement>('.youtube-end-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'youtube-end-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-label', 'Video ended');
      overlay.innerHTML = `
        <p class="youtube-end-copy">The video has ended.</p>
        <button type="button" class="youtube-end-replay">Replay</button>
      `;
      overlay.querySelector('.youtube-end-replay')?.addEventListener('click', () => this.replayYoutube(iframe));
      shell.appendChild(overlay);
    }
    overlay.hidden = false;
    overlay.querySelector('button')?.focus();
  }

  private replayYoutube(iframe: HTMLIFrameElement): void {
    this.clearYoutubeEndOverlay(iframe);
    iframe.dataset['yieldListening'] = '';
    this.listenToYoutube(iframe);
    window.setTimeout(() => {
      iframe.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'seekTo', args: [0, true] }),
        '*'
      );
      iframe.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
        '*'
      );
    }, 250);
  }

  private clearYoutubeEndOverlay(iframe: HTMLIFrameElement): void {
    this.clearEndTimer(iframe);
    const overlay = iframe.parentElement?.querySelector<HTMLElement>('.youtube-end-overlay');
    if (overlay) {
      overlay.hidden = true;
    }
  }

  private clearEndTimer(iframe: HTMLIFrameElement): void {
    const timer = this.endTimers.get(iframe);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      this.endTimers.delete(iframe);
    }
  }

  private onWindowBlur(): void {
    window.setTimeout(() => {
      const active = document.activeElement;
      if (active instanceof HTMLIFrameElement && this.isYieldingEmbed(active)) {
        this.hosted.pause();
      }
    }, 0);
  }

  private pauseYoutubeEmbeds(): void {
    document.querySelectorAll('iframe').forEach((iframe) => {
      if (this.isYoutube(iframe) || iframe.dataset['yieldEmbed'] === 'youtube') {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
          '*'
        );
      }
    });
  }

  private setYoutubeWatching(): void {
    for (const iframe of [...this.playingYoutube]) {
      if (!iframe.isConnected) {
        this.playingYoutube.delete(iframe);
      }
    }
    const watching = this.playingYoutube.size > 0;
    document.getElementById('full-wrap')?.classList.toggle('is-youtube-watch', watching);
    document.body.classList.toggle('is-youtube-watch', watching);
  }

  private youtubeIsPlaying(data: unknown): boolean {
    return youtubePlayerState(data) === YOUTUBE_PLAYING;
  }

  private spotifyIsPlaying(data: unknown): boolean {
    const payload = parseEmbedMessage(data);
    if (!payload || typeof payload !== 'object') {
      return false;
    }

    const record = payload as Record<string, unknown>;
    const nested = (record['payload'] ?? record['data']) as Record<string, unknown> | undefined;
    const type = String(record['type'] ?? record['event'] ?? '');

    if (nested && nested['isPaused'] === false) {
      return true;
    }
    if (record['isPaused'] === false) {
      return true;
    }
    return /play(back)?[_-]?start|playback_started/i.test(type);
  }

  private isYoutube(iframe: HTMLIFrameElement): boolean {
    return /youtube\.com|youtube-nocookie\.com/.test(iframe.src);
  }

  private isSpotify(iframe: HTMLIFrameElement): boolean {
    return iframe.src.includes('open.spotify.com/embed');
  }

  private isBandcamp(iframe: HTMLIFrameElement): boolean {
    return iframe.src.includes('bandcamp.com');
  }

  private isYieldingEmbed(iframe: HTMLIFrameElement): boolean {
    return (
      this.isYoutube(iframe) ||
      this.isSpotify(iframe) ||
      this.isBandcamp(iframe) ||
      iframe.dataset['yieldEmbed'] === 'youtube' ||
      iframe.dataset['yieldEmbed'] === 'spotify' ||
      iframe.dataset['yieldEmbed'] === 'bandcamp'
    );
  }

  private isYoutubeOrigin(origin: string): boolean {
    return origin === 'https://www.youtube.com' || origin === 'https://www.youtube-nocookie.com';
  }

  private isSpotifyOrigin(origin: string): boolean {
    return origin === 'https://open.spotify.com' || origin.endsWith('.spotify.com');
  }
}
