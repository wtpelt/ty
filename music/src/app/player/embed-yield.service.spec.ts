import { normalizeYoutubeEmbedUrl, youtubeCurrentTime, youtubeEmbedUrlsMatch, youtubePlayerState } from './embed-yield.service';

describe('YouTube embed helpers', () => {
  it('keeps related videos on the same channel and repairs broken query strings', () => {
    const normalized = normalizeYoutubeEmbedUrl(
      'https://www.youtube.com/embed/pjbfKDxbTKY?si=pqptWPTeLCZ1O0AN?rel=0&color=1',
      'http://localhost:4200'
    );
    const url = new URL(normalized);
    expect(url.searchParams.get('rel')).toBe('0');
    expect(url.searchParams.get('enablejsapi')).toBe('1');
    expect(url.searchParams.get('origin')).toBe('http://localhost:4200');
    expect(url.searchParams.get('si')).toBe('pqptWPTeLCZ1O0AN');
    expect(url.searchParams.get('color')).toBe('1');
  });

  it('reads ended and playing states from YouTube player messages', () => {
    expect(youtubePlayerState(JSON.stringify({ event: 'onStateChange', info: 0 }))).toBe(0);
    expect(youtubePlayerState({ event: 'infoDelivery', info: { playerState: 1 } })).toBe(1);
    expect(youtubePlayerState({ event: 'onReady' })).toBeNull();
  });

  it('reads playback time from YouTube info messages', () => {
    expect(youtubeCurrentTime({ event: 'infoDelivery', info: { currentTime: 12.5 } })).toBe(12.5);
    expect(youtubeCurrentTime({ event: 'onStateChange', info: 1 })).toBeNull();
  });

  it('treats YouTube embed URLs as unchanged when only query order differs', () => {
    expect(youtubeEmbedUrlsMatch(
      'https://www.youtube.com/embed/h0tl01Ot9Us?origin=http%3A%2F%2Flocalhost%3A4200&rel=0&enablejsapi=1&color=1',
      'https://www.youtube.com/embed/h0tl01Ot9Us?rel=0&color=1&enablejsapi=1&origin=http%3A%2F%2Flocalhost%3A4200'
    )).toBeTrue();
  });
});
