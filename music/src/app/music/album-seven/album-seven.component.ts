import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LILY_PAD_SYMPHONY_ALBUM } from '../../player/hosted-track';
import { HostedReleaseComponent } from '../../player/hosted-release.component';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';

@Component({
  selector: 'app-album-seven',
  templateUrl: './album-seven.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [HostedReleaseComponent],
})
export class AlbumSevenComponent {
  readonly tracks = LILY_PAD_SYMPHONY_ALBUM;
  readonly artworkCredit = ARTWORK_CREDITS.albumSeven;
  readonly buyUrl = 'https://tylepathy.bandcamp.com/album/lily-pad-lullaby-symphony';
  readonly platformsUrl = 'https://distrokid.com/hyperfollow/tylepathy/lily-pad-lullaby-symphony';
  readonly youtubeSrc = 'https://www.youtube.com/embed/Rcuu_JPdBjU?rel=0&color=1&enablejsapi=1';
  title = 'Lily Pad Lullaby Symphony';
}
