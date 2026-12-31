import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlbumOneComponent } from './album-one.component';

describe('AlbumOneComponent', () => {
  let component: AlbumOneComponent;
  let fixture: ComponentFixture<AlbumOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [AlbumOneComponent],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlbumOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should credit Abzzolum for the cover artwork', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Artwork by Abzzolum');
    expect(compiled.querySelector('[role="img"]')?.getAttribute('aria-label'))
      .toContain('Artwork by Abzzolum');
  });
});
