import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ArtworkCredit } from './artwork-credit';
import { ArtworkLensDirective } from '../player/artwork-lens.directive';

@Component({
  selector: 'app-artwork-cover',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ArtworkLensDirective],
  template: `
    <figure class="album-art-figure" [class.is-rounded]="rounded">
      <div
        appArtworkLens
        [class]="artworkClass + ' album-player-img artwork-lens-stage'"
        role="img"
        [attr.aria-label]="credit.imageLabel">
      </div>
      <figcaption class="artwork-credit">{{ credit.caption }}</figcaption>
    </figure>
  `,
})
export class ArtworkCoverComponent {
  @Input({ required: true }) artworkClass = '';
  @Input({ required: true }) credit!: ArtworkCredit;
  @Input() rounded = false;
}
