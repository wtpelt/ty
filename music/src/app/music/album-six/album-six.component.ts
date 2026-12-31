import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';
import { ArtworkCoverComponent } from '../../shared/artwork-cover.component';

@Component({
    selector: 'app-album-six',
    templateUrl: './album-six.component.html',
    styleUrls: ['./album-six.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [ArtworkCoverComponent],
})
export class AlbumSixComponent {
  constructor() {}
  title = 'Afar (Tylepathy Remixes)';
  otherPlatformsButtonText = otherPlatformsButtonText;
  readonly artworkCredit = ARTWORK_CREDITS.albumSix;
}
