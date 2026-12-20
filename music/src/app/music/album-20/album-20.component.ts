import { Component } from '@angular/core';
import { otherPlatformsButtonText } from 'src/app/shared/button-label';

@Component({
    selector: 'app-album-20',
    templateUrl: './album-20.component.html',
    styleUrls: ['./album-20.component.scss'],
    standalone: true,
})
export class Album20Component {
  constructor() {}
  title = 'i love my life with you';
  otherPlatformsButtonText = otherPlatformsButtonText;
}
