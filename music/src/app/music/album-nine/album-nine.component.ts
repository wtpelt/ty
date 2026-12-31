import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';
import { ArtworkCoverComponent } from '../../shared/artwork-cover.component';

@Component({
    selector: 'app-album-nine',
    templateUrl: './album-nine.component.html',
    styleUrls: ['./album-nine.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [ArtworkCoverComponent],
})
export class AlbumNineComponent {
  constructor() {}
  title = 'Mycelium is Remixed';
  otherPlatformsButtonText = otherPlatformsButtonText;
  readonly artworkCredit = ARTWORK_CREDITS.albumNine;
}
