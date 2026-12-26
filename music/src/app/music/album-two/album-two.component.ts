import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-two',
    templateUrl: './album-two.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumTwoComponent {
  constructor() {}
  title = 'ReGen: Ambient Meditations';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
