import { Component, ChangeDetectionStrategy } from '@angular/core';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-15',
    templateUrl: './album-15.component.html',
    styleUrls: ['./album-15.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class Album15Component {
  constructor() {}
  title = 'Eta Carinae Reborn in a Nebula';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
