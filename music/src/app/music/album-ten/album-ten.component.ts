import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DREAMSTEP_SUSPENDED_REVERB } from '../../player/hosted-track';
import { HostedReleaseComponent } from '../../player/hosted-release.component';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';

@Component({
  selector: 'app-e',
  templateUrl: './album-ten.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [HostedReleaseComponent],
})
export class AlbumTenComponent {
  readonly tracks = [DREAMSTEP_SUSPENDED_REVERB];
  readonly artworkCredit = ARTWORK_CREDITS.albumTen;
  readonly buyUrl = 'https://tylepathy.bandcamp.com/track/dreamstep-lovescape-suspended-reverb-mix';
  readonly platformsUrl = 'https://distrokid.com/hyperfollow/tylepathy/dreamstep-lovescape-suspended-reverb-mix';
  title = 'Dreamstep Lovescape (Suspended Reverb Mix)';
}
