import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlbumEightComponent } from './album-eight.component';

describe('AlbumEightComponent', () => {
  let component: AlbumEightComponent;
  let fixture: ComponentFixture<AlbumEightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AlbumEightComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlbumEightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should credit Maggie Houtz and Abzzolum Digital Art for the cover', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Art by Maggie Houtz | Design by Abzzolum Digital Art');
    expect(compiled.querySelector('[role="img"]')?.getAttribute('aria-label'))
      .toContain('Art by Maggie Houtz | Design by Abzzolum Digital Art');
  });
});
