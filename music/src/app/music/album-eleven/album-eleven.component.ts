import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { otherPlatformsButtonText } from '../../shared/button-label';

@Component({
    selector: 'app-album-eleven',
    templateUrl: './album-eleven.component.html',
    styleUrls: ['./album-eleven.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
})
export class AlbumElevenComponent {
  constructor() {}
  title = 'Fragrance Regenerated';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
