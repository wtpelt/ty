import { TestBed } from '@angular/core/testing';
import { BackgroundViewService } from './background-view.service';

describe('BackgroundViewService', () => {
  let service: BackgroundViewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BackgroundViewService);
    service.exit();
  });

  afterEach(() => {
    service.exit();
  });

  it('toggles a background-only document class', () => {
    expect(service.active()).toBeFalse();
    service.enter();
    expect(service.active()).toBeTrue();
    expect(document.body.classList.contains('is-background-view')).toBeTrue();
    service.exit();
    expect(service.active()).toBeFalse();
    expect(document.body.classList.contains('is-background-view')).toBeFalse();
  });
});
