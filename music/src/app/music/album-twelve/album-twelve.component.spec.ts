import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlbumTwelveComponent } from './album-twelve.component';

describe('AlbumTwelveComponent', () => {
  let component: AlbumTwelveComponent;
  let fixture: ComponentFixture<AlbumTwelveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AlbumTwelveComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlbumTwelveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should host the sweet dreams mix', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('button[aria-label="Play Lily Pad Lullaby (Sweet Dreams Mix)"]')).toBeTruthy();
    expect(compiled.textContent).not.toContain('Artwork generated with AI');
    expect(compiled.querySelector('.artwork-credit')).toBeNull();
    expect(compiled.querySelector('iframe.album-iframe')).toBeNull();
  });
});
