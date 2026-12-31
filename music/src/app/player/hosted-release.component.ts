import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { otherPlatformsButtonText } from '../shared/button-label';
import { HostedPlayerService } from './hosted-player.service';
import { HostedTrack } from './hosted-track';
import { ArtworkLensDirective } from './artwork-lens.directive';
import { PlayGlyphComponent } from './play-glyph.component';
import { ArtworkCredit } from '../shared/artwork-credit';
import { normalizeYoutubeEmbedUrl } from './embed-yield.service';

@Component({
  selector: 'app-hosted-release',
  templateUrl: './hosted-release.component.html',
  styleUrls: ['./hosted-release.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [PlayGlyphComponent, ArtworkLensDirective],
})
export class HostedReleaseComponent {
  readonly player = inject(HostedPlayerService);
  private readonly sanitizer = inject(DomSanitizer);
  readonly otherPlatformsButtonText = otherPlatformsButtonText;

  @Input({ required: true }) tracks: HostedTrack[] = [];
  @Input({ required: true }) artworkClass = '';
  @Input({ required: true }) buyUrl = '';
  @Input({ required: true }) platformsUrl = '';
  @Input() youtubeSrc = '';
  @Input() youtubeId = '';
  @Input() artworkCredit?: ArtworkCredit;

  get artworkLabel(): string {
    return this.artworkCredit?.imageLabel ?? `${this.artworkTrack.title} cover`;
  }

  private cachedYoutubeKey = '';
  private cachedYoutubeSrc: SafeResourceUrl | null = null;

  get safeYoutubeSrc(): SafeResourceUrl | null {
    if (!this.youtubeSrc) {
      this.cachedYoutubeKey = '';
      this.cachedYoutubeSrc = null;
      return null;
    }
    const origin = typeof window === 'undefined' ? '' : window.location.origin;
    const src = origin ? normalizeYoutubeEmbedUrl(this.youtubeSrc, origin) : this.youtubeSrc;
    if (this.cachedYoutubeSrc && this.cachedYoutubeKey === src) {
      return this.cachedYoutubeSrc;
    }
    this.cachedYoutubeKey = src;
    this.cachedYoutubeSrc = this.sanitizer.bypassSecurityTrustResourceUrl(src);
    return this.cachedYoutubeSrc;
  }

  get artworkTrack(): HostedTrack {
    const current = this.player.track();
    return this.tracks.find((track) => track.id === current?.id) ?? this.tracks[0];
  }

  get isReleaseActive(): boolean {
    const current = this.player.track();
    return !!current && this.tracks.some((track) => track.id === current.id);
  }

  get isReleasePlaying(): boolean {
    return this.isReleaseActive && this.player.playing();
  }

  isTrackPlaying(track: HostedTrack): boolean {
    return this.player.track()?.id === track.id && this.player.playing();
  }

  toggleRelease(): void {
    if (this.isReleaseActive) {
      void this.player.toggle();
      return;
    }
    void this.player.playTrack(this.tracks[0]);
  }

  toggleTrack(track: HostedTrack): void {
    if (this.player.track()?.id === track.id) {
      void this.player.toggle();
      return;
    }
    void this.player.playTrack(track);
  }

}
