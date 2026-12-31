import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';
import { ArtworkCoverComponent } from '../../shared/artwork-cover.component';

@Component({
    selector: 'app-album-eight',
    templateUrl: './album-eight.component.html',
    styleUrls: ['./album-eight.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [ArtworkCoverComponent],
})
export class AlbumEightComponent {
  constructor() {}
  title = 'Breath: Portal to Stillness';
  otherPlatformsButtonText = otherPlatformsButtonText;
  readonly artworkCredit = ARTWORK_CREDITS.albumEight;
}
