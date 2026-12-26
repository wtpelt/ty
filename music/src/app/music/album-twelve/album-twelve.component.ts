import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-twelve',
    templateUrl: './album-twelve.component.html',
    styleUrls: ['./album-twelve.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumTwelveComponent {
  constructor() {}
  title = 'Lily Pad Lullaby (Sweet Dreams Mix)';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
