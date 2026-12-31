import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';
import { ArtworkCoverComponent } from '../../shared/artwork-cover.component';

@Component({
    selector: 'app-album-one',
    templateUrl: './album-one.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [ArtworkCoverComponent],
})
export class AlbumOneComponent {
  constructor() {}
  title = 'ReGen Deep Ambient Remixes';
  otherPlatformsButtonText = otherPlatformsButtonText;
  readonly artworkCredit = ARTWORK_CREDITS.albumOne;
}
