import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-14',
    templateUrl: './album-14.component.html',
    styleUrls: ['./album-14.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class Album14Component {
  constructor() {}
  title = 'Forest Guardians Remixed';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
