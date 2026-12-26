import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-three',
    templateUrl: './album-three.component.html',
    styleUrls: ['./album-three.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumThreeComponent {
  constructor() {}
  title = 'Tylepathy Remixes - One With Nature';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
