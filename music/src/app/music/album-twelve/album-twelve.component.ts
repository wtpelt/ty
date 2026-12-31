import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LILY_PAD_SWEET_DREAMS } from '../../player/hosted-track';
import { HostedReleaseComponent } from '../../player/hosted-release.component';

@Component({
  selector: 'app-album-twelve',
  templateUrl: './album-twelve.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [HostedReleaseComponent],
})
export class AlbumTwelveComponent {
  readonly tracks = [LILY_PAD_SWEET_DREAMS];
  readonly buyUrl = 'https://tylepathy.bandcamp.com/track/lily-pad-lullaby-sweet-dreams-mix';
  readonly platformsUrl = 'https://distrokid.com/hyperfollow/tylepathy/lily-pad-lullaby-sweet-dreams-mix';
  title = 'Lily Pad Lullaby (Sweet Dreams Mix)';
}
