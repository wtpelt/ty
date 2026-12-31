import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArtworkLensDirective } from './artwork-lens.directive';

@Component({
  standalone: true,
  imports: [ArtworkLensDirective],
  template: `
    <div class="hosted-artwork-stage" appArtworkLens>
      <div class="album-player-img" style="background-image: url('assets/album-four-artwork-medium.jpg')"></div>
    </div>
  `,
})
class LensHostComponent {}

describe('ArtworkLensDirective', () => {
  let fixture: ComponentFixture<LensHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LensHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(LensHostComponent);
    fixture.detectChanges();
  });

  it('lights the cover under the pointer instead of magnifying it', () => {
    const stage = fixture.nativeElement.querySelector('.hosted-artwork-stage') as HTMLElement;
    const sleeve = stage.querySelector('.artwork-sleeve') as HTMLElement;
    expect(sleeve).toBeTruthy();
    expect(stage.querySelector('.artwork-lens')).toBeNull();
    expect(stage.style.getPropertyValue('--tilt-x')).toBe('');
    spyOn(stage, 'getBoundingClientRect').and.returnValue({
      left: 0, top: 0, width: 200, height: 200, right: 200, bottom: 200, x: 0, y: 0, toJSON: () => ({})
    });
    stage.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 40, clientY: 30 }));
    expect(stage.classList.contains('is-lit')).toBeTrue();
    expect(stage.classList.contains('is-lensing')).toBeFalse();
    expect(sleeve.style.getPropertyValue('--sleeve-x')).toBe('40px');
    expect(sleeve.style.getPropertyValue('--sleeve-y')).toBe('30px');
  });
});
