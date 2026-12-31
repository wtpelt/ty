import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlbumSevenComponent } from './album-seven.component';

describe('AlbumSevenComponent', () => {
  let component: AlbumSevenComponent;
  let fixture: ComponentFixture<AlbumSevenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AlbumSevenComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlbumSevenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should host both Lily Pad tracks and send buying to Bandcamp', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('button[aria-label="Play Lily Pad Lullaby"]')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Play Lily Pad Symphony"]')).toBeTruthy();
    expect(compiled.querySelector('.artwork-cube')).toBeNull();
    expect(compiled.querySelectorAll('.hosted-track-choice app-play-glyph').length).toBe(2);
    expect(compiled.querySelector('.hosted-track-seek')).toBeNull();
    expect(compiled.querySelector('iframe.album-iframe')).toBeNull();
    expect(compiled.querySelector('a[href="https://tylepathy.bandcamp.com/album/lily-pad-lullaby-symphony"]')).toBeTruthy();
  });

  it('keeps the YouTube iframe source stable across change detection', () => {
    const iframe = fixture.nativeElement.querySelector('#lily-pad-youtube') as HTMLIFrameElement;
    const firstSrc = iframe.getAttribute('src');
    fixture.detectChanges();
    fixture.detectChanges();
    expect(iframe.getAttribute('src')).toBe(firstSrc);
  });
});
