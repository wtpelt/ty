import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-18',
    templateUrl: './album-18.component.html',
    styleUrls: ['./album-18.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class Album18Component {
  constructor() {}
  title = 'Cesty Snu';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
