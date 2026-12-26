import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-e',
    templateUrl: './album-ten.component.html',
    styleUrls: ['./album-ten.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumTenComponent {
  constructor() {}
  title = 'Dreamstep Lovescape (Suspended Reverb Mix)';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
