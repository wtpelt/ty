import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-nine',
    templateUrl: './album-nine.component.html',
    styleUrls: ['./album-nine.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumNineComponent {
  constructor() {}
  title = 'Mycelium is Remixed';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
