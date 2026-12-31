import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ETA_CARINAE } from '../../player/hosted-track';
import { HostedReleaseComponent } from '../../player/hosted-release.component';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';

@Component({
  selector: 'app-album-15',
  templateUrl: './album-15.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [HostedReleaseComponent],
})
export class Album15Component {
  readonly tracks = [ETA_CARINAE];
  readonly artworkCredit = ARTWORK_CREDITS.albumFifteen;
  readonly buyUrl = 'https://tylepathy.bandcamp.com/track/eta-carinae-tylepathy-remix-reborn-in-a-nebula';
  readonly platformsUrl = 'https://distrokid.com/hyperfollow/tylekinesis/eta-carinae-tylepathy-remix-reborn-in-a-nebula';
  title = 'Eta Carinae Reborn in a Nebula';
}
