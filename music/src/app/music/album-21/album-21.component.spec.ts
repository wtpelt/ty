import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Album21Component } from './album-21.component';

describe('Album21Component', () => {
  let component: Album21Component;
  let fixture: ComponentFixture<Album21Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Album21Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Album21Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should credit Tylepathy for the Watermellow cover', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Artwork by Tylepathy');
  });
});
