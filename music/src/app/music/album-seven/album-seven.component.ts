import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-seven',
    templateUrl: './album-seven.component.html',
    styleUrls: ['./album-seven.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumSevenComponent {
  constructor() {}
  title = 'Lily Pad Lullaby Symphony';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
