import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-13',
    templateUrl: './album-13.component.html',
    styleUrls: ['./album-13.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class Album13Component {
  constructor() {}
  title = 'Ripples Through Time';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
