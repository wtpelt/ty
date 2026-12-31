import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ImmersiveFieldComponent,
  backgroundUrlFromCss,
  fieldDynamics,
  artworkMayWarp,
  fieldModeForPageClass,
  FRAGMENT_SHADER,
  nebulaSpinSpeed,
} from './immersive-field.component';

describe('ImmersiveFieldComponent', () => {
  let fixture: ComponentFixture<ImmersiveFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImmersiveFieldComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImmersiveFieldComponent);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('renders the reactive field canvas', () => {
    const canvas = fixture.nativeElement.querySelector('canvas.immersive-canvas') as HTMLCanvasElement;
    expect(canvas).toBeTruthy();
    expect(getComputedStyle(canvas).position).toBe('fixed');
  });

  it('keeps field motion tied to the current page', () => {
    expect(fieldModeForPageClass('album-four-bg-img')).toBe(0);
    expect(fieldModeForPageClass('album-seven-bg-img')).toBe(1);
    expect(fieldModeForPageClass('album-twelve-bg-img')).toBe(3);
    expect(fieldModeForPageClass('album-15-bg-img')).toBe(4);
    expect(fieldModeForPageClass('album-20-bg-img')).toBe(6);
    expect(fieldModeForPageClass('album-21-bg-img')).toBe(7);
    expect(fieldModeForPageClass('album-one-bg-img')).toBe(8);
    expect(fieldModeForPageClass('album-14-bg-img')).toBe(17);
    expect(fieldModeForPageClass('album-17-bg-img')).toBe(19);
    expect(fieldModeForPageClass('album-18-bg-img')).toBe(20);
    expect(fieldModeForPageClass('music-all-bg-img')).toBe(5);
    expect(backgroundUrlFromCss('url("http://localhost:4200/media/album-four-artwork-large-cropped.jpg")'))
      .toContain('album-four-artwork-large-cropped.jpg');
  });

  it('keeps idle field motion free of silent audio levels', () => {
    expect(fieldDynamics(false, { level: 0.8, bass: 0.7, mid: 0.4, high: 0.2 }))
      .toEqual({ level: 0, bass: 0, mid: 0, high: 0 });
    expect(fieldDynamics(true, { level: 0.8, bass: 0.7, mid: 0.4, high: 0.2 }).level).toBe(0.8);
  });

  it('keeps Eta Carinae spin continuous instead of snapping to audio levels', () => {
    expect(nebulaSpinSpeed(true, 0.2, 0.1)).toBeLessThan(nebulaSpinSpeed(true, 0.9, 0.8));
    expect(nebulaSpinSpeed(true, 1, 1)).toBeLessThan(0.15);
  });

  it('keeps Dreamstep Lovescape waves visible and slower than the original rush', () => {
    expect(FRAGMENT_SHADER).toContain('sin(uv.y * 28.0 + uTime * 0.7)');
    expect(FRAGMENT_SHADER).toContain('(0.008 + uBass * 0.028)');
    expect(FRAGMENT_SHADER).toContain('cos(uv.x * 18.0 + uTime * 0.55)');
    expect(FRAGMENT_SHADER).not.toContain('uTime * 1.4');
    expect(FRAGMENT_SHADER).not.toContain('uTime * 0.42');
  });

  it('keeps Sweet Dreams Mix ripples at half speed with the same ripple size', () => {
    expect(FRAGMENT_SHADER).toContain('sin(dist * 34.0 - uTime * 1.1)');
    expect(FRAGMENT_SHADER).toContain('(0.004 + uBass * 0.02)');
    expect(FRAGMENT_SHADER).not.toContain('uTime * 2.2');
  });

  it('lets Tylepathy and uncredited covers dance, and keeps named other artwork intact', () => {
    expect(artworkMayWarp('album-four-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-18-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-20-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-21-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-three-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-eight-bg-img')).toBeFalse();
    expect(artworkMayWarp('album-13-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-17-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-19-bg-img')).toBeTrue();
    expect(artworkMayWarp('music-all-bg-img')).toBeTrue();
    expect(artworkMayWarp('album-one-bg-img')).toBeFalse();
    expect(FRAGMENT_SHADER).toContain('(0.024 + uBass * 0.032)');
    expect(FRAGMENT_SHADER).toContain('(0.022 + uMid * 0.03)');
    expect(FRAGMENT_SHADER).toContain('uMode > 19.5 && uMode < 20.5');
    expect(FRAGMENT_SHADER).toContain('(0.01 + uMid * 0.018)');
    expect(artworkMayWarp('album-five-bg-img')).toBeFalse();
    expect(artworkMayWarp('album-14-bg-img')).toBeFalse();
    expect(artworkMayWarp('album-16-bg-img')).toBeFalse();
    expect(artworkMayWarp('album-two-bg-img')).toBeFalse();
    expect(FRAGMENT_SHADER).toContain('uniform float uWarp;');
    expect(FRAGMENT_SHADER).toContain('if (uWarp > 0.5)');
  });
});
