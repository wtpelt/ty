import { Injectable, signal } from '@angular/core';
import { AudioDynamics, HOSTED_TRACKS, HostedTrack } from './hosted-track';

const VOLUME_KEY = 'tylepathy-hosted-volume';
const POSITION_PREFIX = 'tylepathy-hosted-pos:';
const SILENT_DYNAMICS: AudioDynamics = { level: 0, bass: 0, mid: 0, high: 0 };

@Injectable({ providedIn: 'root' })
export class HostedPlayerService {
  readonly track = signal<HostedTrack | null>(null);
  readonly playing = signal(false);
  readonly currentTime = signal(0);
  readonly duration = signal(0);
  readonly volume = signal(this.readStoredVolume());
  readonly dynamics = signal<AudioDynamics>(SILENT_DYNAMICS);

  private audio: HTMLAudioElement | null = null;
  private playListeners = new Set<() => void>();
  private hotkeysStarted = false;
  private lastSavedSecond = -1;
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private frequencyData: Uint8Array<ArrayBuffer> | null = null;
  private dynamicsReady = false;
  private dynamicsStarting: Promise<void> | null = null;
  private dynamicsFrame = 0;
  private sampleCount = 0;
  private smoothed: AudioDynamics = { ...SILENT_DYNAMICS };

  onPlay(listener: () => void): () => void {
    this.playListeners.add(listener);
    return () => this.playListeners.delete(listener);
  }

  startHotkeys(): void {
    if (this.hotkeysStarted || typeof window === 'undefined') {
      return;
    }
    this.hotkeysStarted = true;
    window.addEventListener('keydown', (event) => this.onHotkey(event));
  }

  async playTrack(track: HostedTrack): Promise<void> {
    const audio = this.ensureAudio();
    if (this.track()?.id !== track.id) {
      this.savePosition();
      audio.src = track.src;
      this.track.set(track);
      this.currentTime.set(0);
      this.duration.set(0);
      this.lastSavedSecond = -1;
      this.updateMediaSession(track);
    }
    await audio.play();
    await this.startDynamics();
  }

  async toggle(): Promise<void> {
    const audio = this.audio;
    if (!audio || !this.track()) {
      return;
    }
    if (audio.paused) {
      await audio.play();
      await this.startDynamics();
      return;
    }
    audio.pause();
  }

  pause(): void {
    this.audio?.pause();
  }

  close(): void {
    this.savePosition();
    this.pause();
    if (this.audio) {
      this.audio.removeAttribute('src');
      this.audio.load();
    }
    this.track.set(null);
    this.playing.set(false);
    this.currentTime.set(0);
    this.duration.set(0);
    this.resetDynamics();
    this.clearMediaSession();
  }

  readDynamics(): AudioDynamics {
    return this.smoothed;
  }

  seek(seconds: number): void {
    const audio = this.audio;
    if (!audio || !Number.isFinite(seconds)) {
      return;
    }
    const duration = Number.isFinite(audio.duration) ? audio.duration : seconds;
    audio.currentTime = Math.min(Math.max(seconds, 0), duration);
    this.currentTime.set(audio.currentTime);
    this.savePosition();
  }

  skip(delta: number): void {
    this.seek(this.currentTime() + delta);
  }

  setVolume(value: number): void {
    const next = Math.min(1, Math.max(0, value));
    this.volume.set(next);
    if (this.audio) {
      this.audio.volume = next;
    }
    this.writeStoredVolume(next);
  }

  async playNext(): Promise<void> {
    const next = this.adjacentTrack(1);
    if (next) {
      await this.playTrack(next);
    }
  }

  async playPrevious(): Promise<void> {
    if (this.currentTime() > 3) {
      this.seek(0);
      return;
    }
    const previous = this.adjacentTrack(-1);
    if (previous) {
      await this.playTrack(previous);
    }
  }

  albumTrack(albumId: string): HostedTrack | null {
    const current = this.track();
    if (current?.albumId === albumId) {
      return current;
    }
    return HOSTED_TRACKS.find((track) => track.albumId === albumId) ?? null;
  }

  private adjacentTrack(step: number): HostedTrack | null {
    const current = this.track();
    if (!current) {
      return null;
    }
    const index = HOSTED_TRACKS.findIndex((track) => track.id === current.id);
    if (index < 0) {
      return null;
    }
    return HOSTED_TRACKS[index + step] ?? null;
  }

  private ensureAudio(): HTMLAudioElement {
    if (this.audio) {
      return this.audio;
    }

    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = this.volume();
    audio.addEventListener('play', () => {
      this.playing.set(true);
      this.playListeners.forEach((listener) => listener());
      this.setMediaPlaybackState('playing');
      void this.startDynamics();
    });
    audio.addEventListener('pause', () => {
      this.playing.set(false);
      this.savePosition();
      this.setMediaPlaybackState('paused');
    });
    audio.addEventListener('ended', () => {
      this.playing.set(false);
      this.currentTime.set(this.duration());
      this.clearSavedPosition();
      this.setMediaPlaybackState('paused');
      const next = this.adjacentTrack(1);
      if (next) {
        void this.playTrack(next);
      }
    });
    audio.addEventListener('timeupdate', () => {
      this.currentTime.set(audio.currentTime);
      const second = Math.floor(audio.currentTime);
      if (second !== this.lastSavedSecond && second % 2 === 0) {
        this.lastSavedSecond = second;
        this.savePosition();
      }
    });
    audio.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(audio.duration)) {
        this.duration.set(audio.duration);
      }
      this.restorePosition();
    });
    audio.addEventListener('durationchange', () => {
      if (Number.isFinite(audio.duration)) {
        this.duration.set(audio.duration);
      }
    });

    this.audio = audio;
    this.bindMediaSession();
    return audio;
  }

  private restorePosition(): void {
    const audio = this.audio;
    const track = this.track();
    if (!audio || !track || !Number.isFinite(audio.duration)) {
      return;
    }
    const saved = this.readSavedPosition(track.id);
    if (saved > 0 && saved < audio.duration - 1) {
      audio.currentTime = saved;
      this.currentTime.set(saved);
    }
  }

  private savePosition(): void {
    const track = this.track();
    const audio = this.audio;
    if (!track || !audio || typeof sessionStorage === 'undefined') {
      return;
    }
    if (!Number.isFinite(audio.currentTime) || audio.currentTime < 1) {
      return;
    }
    sessionStorage.setItem(POSITION_PREFIX + track.id, String(audio.currentTime));
  }

  private clearSavedPosition(): void {
    const track = this.track();
    if (!track || typeof sessionStorage === 'undefined') {
      return;
    }
    sessionStorage.removeItem(POSITION_PREFIX + track.id);
  }

  private readSavedPosition(trackId: string): number {
    if (typeof sessionStorage === 'undefined') {
      return 0;
    }
    const raw = sessionStorage.getItem(POSITION_PREFIX + trackId);
    const value = raw ? Number(raw) : 0;
    return Number.isFinite(value) ? value : 0;
  }

  private readStoredVolume(): number {
    if (typeof localStorage === 'undefined') {
      return 1;
    }
    const raw = localStorage.getItem(VOLUME_KEY);
    const value = raw ? Number(raw) : 1;
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
  }

  private writeStoredVolume(value: number): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.setItem(VOLUME_KEY, String(value));
  }

  private onHotkey(event: KeyboardEvent): void {
    if (!this.track() || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    const target = event.target;
    if (target instanceof HTMLElement) {
      const tag = target.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'BUTTON' ||
        tag === 'A' ||
        target.isContentEditable
      ) {
        return;
      }
    }
    if (event.code === 'Space') {
      event.preventDefault();
      void this.toggle();
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.skip(-10);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.skip(10);
    }
  }

  private bindMediaSession(): void {
    if (!('mediaSession' in navigator)) {
      return;
    }
    navigator.mediaSession.setActionHandler('play', () => {
      void this.audio?.play();
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      this.pause();
    });
    navigator.mediaSession.setActionHandler('seekto', (details) => {
      if (typeof details.seekTime === 'number') {
        this.seek(details.seekTime);
      }
    });
    navigator.mediaSession.setActionHandler('seekbackward', () => {
      this.skip(-10);
    });
    navigator.mediaSession.setActionHandler('seekforward', () => {
      this.skip(10);
    });
    navigator.mediaSession.setActionHandler('previoustrack', () => {
      void this.playPrevious();
    });
    navigator.mediaSession.setActionHandler('nexttrack', () => {
      void this.playNext();
    });
  }

  private updateMediaSession(track: HostedTrack): void {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') {
      return;
    }
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist,
      artwork: [{ src: track.artwork, sizes: '96x96', type: 'image/jpeg' }],
    });
  }

  private setMediaPlaybackState(state: MediaSessionPlaybackState): void {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = state;
    }
  }

  private clearMediaSession(): void {
    if (!('mediaSession' in navigator)) {
      return;
    }
    navigator.mediaSession.metadata = null;
    navigator.mediaSession.playbackState = 'none';
  }

  private startDynamics(): Promise<void> {
    if (!this.audio || typeof AudioContext === 'undefined') {
      return Promise.resolve();
    }
    if (this.dynamicsReady) {
      return this.resumeDynamics();
    }
    if (this.dynamicsStarting) {
      return this.dynamicsStarting;
    }
    this.dynamicsStarting = this.connectDynamics().finally(() => {
      this.dynamicsStarting = null;
    });
    return this.dynamicsStarting;
  }

  private async connectDynamics(): Promise<void> {
    const audio = this.audio;
    if (!audio) {
      return;
    }
    try {
      this.audioContext = new AudioContext();
      const source = this.audioContext.createMediaElementSource(audio);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 512;
      this.analyser.smoothingTimeConstant = 0.68;
      source.connect(this.analyser);
      this.analyser.connect(this.audioContext.destination);
      this.frequencyData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
      this.dynamicsReady = true;
      await this.resumeDynamics();
    } catch {
      // Playback still works if the browser blocks Web Audio analysis.
    }
  }

  private async resumeDynamics(): Promise<void> {
    if (this.audioContext?.state === 'suspended') {
      await this.audioContext.resume();
    }
    this.runDynamicsLoop();
  }

  private runDynamicsLoop(): void {
    if (this.dynamicsFrame || typeof requestAnimationFrame !== 'function') {
      return;
    }
    const tick = () => {
      this.dynamicsFrame = 0;
      this.sampleDynamics();
      if (this.playing() || this.smoothed.level > 0.01) {
        this.dynamicsFrame = requestAnimationFrame(tick);
      }
    };
    this.dynamicsFrame = requestAnimationFrame(tick);
  }

  private sampleDynamics(): void {
    const next = this.playing() && this.analyser && this.frequencyData
      ? this.readAnalyser()
      : SILENT_DYNAMICS;
    this.smoothed = {
      level: this.lerp(this.smoothed.level, next.level, 0.18),
      bass: this.lerp(this.smoothed.bass, next.bass, 0.22),
      mid: this.lerp(this.smoothed.mid, next.mid, 0.16),
      high: this.lerp(this.smoothed.high, next.high, 0.2),
    };
    this.sampleCount += 1;
    if (this.sampleCount % 6 === 0) {
      this.dynamics.set(this.smoothed);
    }
  }

  private readAnalyser(): AudioDynamics {
    const analyser = this.analyser;
    const data = this.frequencyData;
    if (!analyser || !data) {
      return SILENT_DYNAMICS;
    }
    analyser.getByteFrequencyData(data);
    const bass = this.bandAverage(data, 0, 8);
    const mid = this.bandAverage(data, 8, 40);
    const high = this.bandAverage(data, 40, data.length);
    return {
      bass,
      mid,
      high,
      level: bass * 0.5 + mid * 0.35 + high * 0.15,
    };
  }

  private bandAverage(data: Uint8Array<ArrayBuffer>, start: number, end: number): number {
    const last = Math.min(end, data.length);
    if (last <= start) {
      return 0;
    }
    let sum = 0;
    for (let i = start; i < last; i++) {
      sum += data[i];
    }
    return sum / ((last - start) * 255);
  }

  private lerp(current: number, target: number, amount: number): number {
    return current + (target - current) * amount;
  }

  private resetDynamics(): void {
    if (this.dynamicsFrame) {
      cancelAnimationFrame(this.dynamicsFrame);
      this.dynamicsFrame = 0;
    }
    this.smoothed = { ...SILENT_DYNAMICS };
    this.dynamics.set(SILENT_DYNAMICS);
  }
}
