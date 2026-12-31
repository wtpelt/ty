import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { HeaderComponent } from './header.component';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { HostedPlayerService } from '../player/hosted-player.service';
import { DREAMSTEP_LOVESCAPE } from '../player/hosted-track';

import { Subject } from 'rxjs';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  const routerEventsSubject = new Subject();

  const routerMock = {
    navigate: jasmine.createSpy('navigate'),
    events: routerEventsSubject.asObservable(),
    createUrlTree: () => {},
    serializeUrl: (urlTree: any) => '',
  };

  const activatedRouteMock = {
    snapshot: {
      data: {},
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [RouterTestingModule, HeaderComponent],
    providers: [
        {
            provide: Router,
            useValue: routerMock,
        },
        {
            provide: ActivatedRoute,
            useValue: activatedRouteMock,
        },
    ],
}).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    component.ngOnInit(); // add this line
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should offer a background-only view button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('button[aria-label="Show only the background"]')).toBeTruthy();
  });

  it('should show volume and close after a hosted track starts', async () => {
    const player = TestBed.inject(HostedPlayerService);
    try {
      await player.playTrack(DREAMSTEP_LOVESCAPE);
    } catch {
      // Some test browsers block audio playback without a user gesture.
    }
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.hosted-player-volume input')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Close player"]')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Next track"]')).toBeTruthy();
    expect(compiled.querySelector('button[aria-label="Previous track"]')).toBeTruthy();
    expect(getComputedStyle(compiled.querySelector('.hosted-player-skip') as HTMLElement).width).toBe('48px');
    expect(getComputedStyle(compiled.querySelector('.hosted-player-close') as HTMLElement).width).toBe('48px');
    expect(compiled.querySelector('.hosted-player-skip svg')).toBeTruthy();
    expect(compiled.querySelector('.hosted-player-close svg')).toBeTruthy();
    const playerBar = compiled.querySelector('.hosted-player') as HTMLElement;
    const close = compiled.querySelector('.hosted-player-close') as HTMLElement;
    const skip = compiled.querySelector('.hosted-player-skip') as HTMLElement;
    const skipIcon = skip.querySelector('svg') as SVGElement;
    const closeIcon = close.querySelector('svg') as SVGElement;
    const seek = compiled.querySelector('.hosted-player-seek input') as HTMLElement;
    const volume = compiled.querySelector('.hosted-player-volume input') as HTMLElement;
    const time = compiled.querySelector('.hosted-player-time') as HTMLElement;
    const centerY = (el: Element) => {
      const box = el.getBoundingClientRect();
      return (box.top + box.bottom) / 2;
    };
    const barCenter = centerY(playerBar);
    expect(Math.abs(centerY(close) - barCenter)).toBeLessThan(1);
    expect(Math.abs(centerY(skip) - barCenter)).toBeLessThan(1);
    expect(Math.abs(centerY(skipIcon) - centerY(skip))).toBeLessThan(1);
    expect(Math.abs(centerY(closeIcon) - centerY(close))).toBeLessThan(1);
    expect(Math.abs(centerY(seek) - barCenter)).toBeLessThan(1);
    expect(Math.abs(centerY(volume) - barCenter)).toBeLessThan(1);
    expect(Math.abs(centerY(time) - barCenter)).toBeLessThan(1);
    player.close();
  });

  it('should set the title correctly', () => {
    routerEventsSubject.next(new NavigationEnd(0, '/music', '/music'));
    expect(component.title).toEqual('Music');
  });

  describe('on navigation end', () => {
    const cases = [
      { url: '/music', expectedTitle: 'Music' },
      { url: '/music/regen-deep-ambient-remixes', expectedTitle: 'Music' },
      { url: '/about', expectedTitle: 'About' },
      { url: '/', expectedTitle: 'Home' },
      { url: '/other', expectedTitle: '' },
    ];

    cases.forEach(({ url, expectedTitle }) => {
      it(`should set title to "${expectedTitle}" when navigate to "${url}"`, () => {
        routerEventsSubject.next(new NavigationEnd(0, url, url));
        expect(component.title).toBe(expectedTitle);
      });
    });
  });
});
