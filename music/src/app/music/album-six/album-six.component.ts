import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-six',
    templateUrl: './album-six.component.html',
    styleUrls: ['./album-six.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumSixComponent {
  constructor() {}
  title = 'Afar (Tylepathy Remixes)';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
