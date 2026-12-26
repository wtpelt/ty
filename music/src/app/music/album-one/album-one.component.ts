import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-one',
    templateUrl: './album-one.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumOneComponent {
  constructor() {}
  title = 'ReGen Deep Ambient Remixes';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
