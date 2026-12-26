import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-eight',
    templateUrl: './album-eight.component.html',
    styleUrls: ['./album-eight.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumEightComponent {
  constructor() {}
  title = 'Breath: Portal to Stillness';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
