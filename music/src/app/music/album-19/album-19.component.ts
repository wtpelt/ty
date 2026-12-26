import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-19',
    templateUrl: './album-19.component.html',
    styleUrls: ['./album-19.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class Album19Component {
  constructor() {}
  title = 'Embers of a Forgotten Prayer Revibed';
  otherPlatformsButtonText = otherPlatformsButtonText;
}


