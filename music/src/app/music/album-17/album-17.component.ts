import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-17',
    templateUrl: './album-17.component.html',
    styleUrls: ['./album-17.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class Album17Component {
  constructor() {}
  title = 'Organic Intelligence Regenerated';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
