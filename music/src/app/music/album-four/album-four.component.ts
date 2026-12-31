import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DREAMSTEP_LOVESCAPE } from '../../player/hosted-track';
import { HostedReleaseComponent } from '../../player/hosted-release.component';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';

@Component({
  selector: 'app-album-four',
  templateUrl: './album-four.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [HostedReleaseComponent],
})
export class AlbumFourComponent {
  readonly tracks = [DREAMSTEP_LOVESCAPE];
  readonly artworkCredit = ARTWORK_CREDITS.albumFour;
  readonly buyUrl = 'https://tylepathy.bandcamp.com/track/dreamstep-lovescape';
  readonly platformsUrl = 'https://distrokid.com/hyperfollow/tylepathy/dreamstep-lovescape';
  readonly youtubeSrc = 'https://www.youtube.com/embed/h0tl01Ot9Us?rel=0&color=1&enablejsapi=1';
  title = 'Dreamstep Lovescape';
}
