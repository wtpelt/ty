import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-four',
    templateUrl: './album-four.component.html',
    styleUrls: ['./album-four.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumFourComponent {
  constructor() {}
  title = 'Dreamstep Lovescape';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
