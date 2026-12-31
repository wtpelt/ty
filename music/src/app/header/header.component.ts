import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HostedPlayerService } from '../player/hosted-player.service';
import { formatPlaybackTime } from '../player/hosted-track';
import { PlayGlyphComponent } from '../player/play-glyph.component';
import { BackgroundViewService } from '../player/background-view.service';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterModule, PlayGlyphComponent]
})
export class HeaderComponent implements OnInit {
  readonly player = inject(HostedPlayerService);
  readonly backgroundView = inject(BackgroundViewService);
  myUrl: any;
  title = '';
  isMenuCollapsed = true;
  albumOne = '/music/regen-deep-ambient-remixes';
  albumTwo = '/music/regen-ambient-meditations';
  albumThree = '/music/tylepathy-remixes-one-with-nature';
  albumFour = '/music/dreamstep-lovescape';
  albumFive = '/music/one-giant-consciousness';
  albumSix = '/music/afar-tylepathy-remixes';
  albumSeven = '/music/lily-pad-lullaby-symphony';
  albumEight = '/music/breath-portal-to-stillness';
  albumNine = '/music/the-mycelium-is-remixed';
  albumTen = '/music/dreamstep-lovescape-suspended-reverb-mix';
  albumEleven = '/music/fragrance-regenerated';
  albumTwelve = '/music/lily-pad-lullaby-sweet-dreams-mix';
  album13 = '/music/ripples-through-time';
  album14 = '/music/forest-guardians-remixed';
  album15 = '/music/eta-carinae-reborn-in-a-nebula';
  album16 = '/music/organic-intelligence-regenerated';
  album17 = '/music/ripples-through-time-haquin-revibe';
  album18 = '/music/cesty-snu';

  constructor(private router: Router, private route: ActivatedRoute) {}
  ngOnInit(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.closeMenu(); // Close mobile menu on navigation
        this.myUrl = event;
        if (this.myUrl.url === '/music') {
          this.title = 'Music';
        } else if (
          this.myUrl.url === this.albumOne ||
          this.myUrl.url === this.albumTwo ||
          this.myUrl.url === this.albumThree ||
          this.myUrl.url === this.albumFour ||
          this.myUrl.url === this.albumFive ||
          this.myUrl.url === this.albumSix ||
          this.myUrl.url === this.albumSeven ||
          this.myUrl.url === this.albumEight ||
          this.myUrl.url === this.albumNine ||
          this.myUrl.url === this.albumTen ||
          this.myUrl.url === this.albumEleven ||
          this.myUrl.url === this.albumTwelve ||
          this.myUrl.url === this.album13 ||
          this.myUrl.url === this.album14 ||
          this.myUrl.url === this.album15 ||
          this.myUrl.url === this.album16 ||
          this.myUrl.url === this.album17 ||
          this.myUrl.url === this.album18
        ) {
          this.title = 'Music';
        } else if (this.myUrl.url === '/about') {
          this.title = 'About';
        } else if (this.myUrl.url === '/') {
          this.title = 'Home';
        } else {
          this.title = '';
        }
      });
  }

  toggleMenu(): void {
    this.isMenuCollapsed = !this.isMenuCollapsed;
  }

  closeMenu(): void {
    this.isMenuCollapsed = true;
  }

  togglePlayback(): void {
    void this.player.toggle();
  }

  playPrevious(): void {
    void this.player.playPrevious();
  }

  playNext(): void {
    void this.player.playNext();
  }

  seek(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.player.seek(Number(input.value));
  }

  setVolume(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.player.setVolume(Number(input.value));
  }

  closePlayer(): void {
    this.player.close();
  }

  enterBackgroundView(): void {
    this.closeMenu();
    this.backgroundView.enter();
  }

  volumePercent(): number {
    return this.player.volume() * 100;
  }

  formatTime(seconds: number): string {
    return formatPlaybackTime(seconds);
  }

  progressPercent(): number {
    const duration = this.player.duration();
    if (!duration) {
      return 0;
    }
    return (this.player.currentTime() / duration) * 100;
  }
}
