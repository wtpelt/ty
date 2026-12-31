import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';
import { ARTWORK_CREDITS } from '../../shared/artwork-credit';
import { ArtworkCoverComponent } from '../../shared/artwork-cover.component';

@Component({
    selector: 'app-album-20',
    templateUrl: './album-20.component.html',
    styleUrls: ['./album-20.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [ArtworkCoverComponent],
})
export class Album20Component {
  constructor() {}
  title = 'i love my life with you';
  otherPlatformsButtonText = otherPlatformsButtonText;
  readonly artworkCredit = ARTWORK_CREDITS.albumTwenty;
}
