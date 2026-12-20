import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Album20Component } from './album-20.component';

describe('Album20Component', () => {
  let component: Album20Component;
  let fixture: ComponentFixture<Album20Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Album20Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Album20Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

