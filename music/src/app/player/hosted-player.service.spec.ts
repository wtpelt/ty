import { TestBed } from '@angular/core/testing';
import { HostedPlayerService } from './hosted-player.service';
import { DREAMSTEP_LOVESCAPE, LILY_PAD_LULLABY, formatPlaybackTime } from './hosted-track';

describe('HostedPlayerService', () => {
  let service: HostedPlayerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HostedPlayerService);
  });

  afterEach(() => {
    service.pause();
  });

  it('formats playback time', () => {
    expect(formatPlaybackTime(0)).toBe('0:00');
    expect(formatPlaybackTime(64.9)).toBe('1:04');
    expect(formatPlaybackTime(244)).toBe('4:04');
  });

  it('loads the Dreamstep stereo mix', async () => {
    try {
      await service.playTrack(DREAMSTEP_LOVESCAPE);
    } catch {
      // Some test browsers block audio playback without a user gesture.
    }
    expect(service.track()?.id).toBe('dreamstep-lovescape');
    service.pause();
    expect(service.playing()).toBeFalse();
  });

  it('stores volume and can close the current track', async () => {
    service.setVolume(0.4);
    expect(service.volume()).toBe(0.4);

    try {
      await service.playTrack(DREAMSTEP_LOVESCAPE);
    } catch {
      // Some test browsers block audio playback without a user gesture.
    }
    service.close();
    expect(service.track()).toBeNull();
    expect(service.playing()).toBeFalse();
  });

  it('keeps audio dynamics quiet until playback has energy', () => {
    expect(service.readDynamics()).toEqual({ level: 0, bass: 0, mid: 0, high: 0 });
  });

  it('advances to the next hosted track', async () => {
    try {
      await service.playTrack(DREAMSTEP_LOVESCAPE);
    } catch {
      // Some test browsers block audio playback without a user gesture.
    }
    try {
      await service.playNext();
    } catch {
      // Some test browsers block audio playback without a user gesture.
    }
    expect(service.track()?.id).toBe(LILY_PAD_LULLABY.id);
    service.close();
  });
});
