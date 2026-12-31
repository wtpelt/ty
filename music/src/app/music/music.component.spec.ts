import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, Data } from '@angular/router';
import { MusicComponent } from './music.component';

describe('MusicComponent', () => {
  let component: MusicComponent;
  let fixture: ComponentFixture<MusicComponent>;

  const mockActivatedRoute = {
    snapshot: {
      data: {
        bgImg: 'testImg',
        bgPosition: 'testPosition',
      },
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [RouterTestingModule, MusicComponent],
    providers: [{ provide: ActivatedRoute, useValue: mockActivatedRoute }],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MusicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize bgImg and bgPosition correctly', () => {
    expect(component.bgImg).toEqual('testImg');
    expect(component.bgPosition).toEqual('testPosition');
  });

  it('should offer hosted play for Dreamstep Lovescape', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('button[aria-label="Play Dreamstep Lovescape"]')).toBeTruthy();
  });

  it('should offer hosted play for the other owned releases', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('button[aria-label="Play Dreamstep Lovescape (Suspended Reverb Mix)"]')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Play Lily Pad Lullaby"]')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Play Lily Pad Lullaby (Sweet Dreams Mix)"]')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Play Eta Carinae (Reborn in a Nebula)"]')).toBeTruthy();
  });

  it('should include artwork credits in credited album link names', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[aria-label="View One Giant Consciousness album, Artwork by Amanda Sage"]')).toBeTruthy();
    expect(compiled.querySelector('a[aria-label="View Lily Pad Lullaby (Sweet Dreams Mix) album"]')).toBeTruthy();
    expect(compiled.textContent).not.toContain('Artwork generated with AI');
    expect(compiled.querySelector('a[aria-label="View Breath: Portal to Stillness album, Art by Maggie Houtz | Design by Abzzolum Digital Art"]')).toBeTruthy();
  });
});
