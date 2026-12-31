import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlbumFourComponent } from './album-four.component';

describe('AlbumFourComponent', () => {
  let component: AlbumFourComponent;
  let fixture: ComponentFixture<AlbumFourComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AlbumFourComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlbumFourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should host the stereo mix and send buying to Bandcamp', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('button[aria-label="Play Dreamstep Lovescape"]')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Play Dreamstep Lovescape"] .glyph-disc')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Play Dreamstep Lovescape"] image')).toBeNull();
    expect(compiled.textContent).toContain('Buy or Gift');
    expect(compiled.textContent).toContain('Artwork by Tylepathy');
    expect(compiled.querySelector('[role="img"]')?.getAttribute('aria-label'))
      .toContain('Artwork by Tylepathy');
    expect(compiled.querySelector('iframe.album-iframe')).toBeNull();
    expect(compiled.querySelector('.cinema-path')).toBeNull();
    expect(compiled.textContent).not.toContain('Keep watching while you wander');
    expect(compiled.querySelector('.hosted-artwork-stage')?.getAttribute('appArtworkLens')).toBe('');
    const buyLink = compiled.querySelector('a[href="https://tylepathy.bandcamp.com/track/dreamstep-lovescape"]');
    expect(buyLink).toBeTruthy();
  });

  it('keeps the YouTube iframe source stable across change detection', () => {
    const iframe = fixture.nativeElement.querySelector('#dreamstep-youtube') as HTMLIFrameElement;
    const firstSrc = iframe.getAttribute('src');
    fixture.detectChanges();
    fixture.detectChanges();
    expect(iframe.getAttribute('src')).toBe(firstSrc);
    expect(firstSrc).toContain('origin=');
  });
});
