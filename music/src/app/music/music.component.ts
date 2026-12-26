import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { otherPlatformsButtonText } from '../shared/button-label';

@Component({
    selector: 'app-music',
    templateUrl: './music.component.html',
    styleUrls: ['./music.component.scss'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterModule]
})
export class MusicComponent implements OnInit {
  bgImg = '';
  bgPosition = '';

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
  album17 = '/music/cesty-snu';
  album18 = '/music/ripples-through-time-haquin-revibe';
  album19 = '/music/embers-of-a-forgotten-prayer-tylepathy-remix';
  album20 = '/music/i-love-my-life-with-you';
  album21 = '/music/watermellow';
  constructor(private route: ActivatedRoute) {}

  title = 'music';
  otherPlatformsButtonText = otherPlatformsButtonText;

  ngOnInit(): void {
    const routeData = this.route.snapshot.data;

    this.bgImg = routeData.bgImg;
    this.bgPosition = routeData.bgPosition;
  }
}
