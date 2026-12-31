import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-play-glyph',
  templateUrl: './play-glyph.component.html',
  styleUrls: ['./play-glyph.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class PlayGlyphComponent {
  @Input() playing = false;
  @Input() size: 'sm' | 'lg' = 'sm';
}
