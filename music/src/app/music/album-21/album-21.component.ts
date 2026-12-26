import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-21',
    templateUrl: './album-21.component.html',
    styleUrls: ['./album-21.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class Album21Component {
  constructor() {}
  title = 'Watermellow';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
