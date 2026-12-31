export type FieldMode = 0 | 1 | 2 | 3 | 4;

export interface HostedTrack {
  id: string;
  albumId: string;
  title: string;
  artist: string;
  src: string;
  artwork: string;
  artworkSmall: string;
  field: string;
  fieldMode: FieldMode;
  page: string;
}

export interface AudioDynamics {
  level: number;
  bass: number;
  mid: number;
  high: number;
}

export const DREAMSTEP_LOVESCAPE: HostedTrack = {
  id: 'dreamstep-lovescape',
  albumId: 'dreamstep-lovescape',
  title: 'Dreamstep Lovescape',
  artist: 'Tylepathy',
  src: 'assets/audio/dreamstep-lovescape.mp3?v=2',
  artwork: 'assets/album-four-artwork-xs.jpg',
  artworkSmall: 'assets/album-four-artwork-small.jpg',
  field: 'assets/album-four-artwork-large-cropped.jpg',
  fieldMode: 0,
  page: '/music/dreamstep-lovescape',
};

export const DREAMSTEP_SUSPENDED_REVERB: HostedTrack = {
  id: 'dreamstep-lovescape-suspended-reverb-mix',
  albumId: 'dreamstep-lovescape-suspended-reverb-mix',
  title: 'Dreamstep Lovescape (Suspended Reverb Mix)',
  artist: 'Tylepathy',
  src: 'assets/audio/dreamstep-lovescape-suspended-reverb-mix.mp3',
  artwork: 'assets/album-ten-artwork-xs.jpg',
  artworkSmall: 'assets/album-ten-artwork-small.jpg',
  field: 'assets/album-ten-artwork-large-cropped.jpg',
  fieldMode: 2,
  page: '/music/dreamstep-lovescape-suspended-reverb-mix',
};

export const LILY_PAD_LULLABY: HostedTrack = {
  id: 'lily-pad-lullaby',
  albumId: 'lily-pad-lullaby-symphony',
  title: 'Lily Pad Lullaby',
  artist: 'Tylepathy',
  src: 'assets/audio/lily-pad-lullaby.mp3',
  artwork: 'assets/album-seven-artwork-xs.jpg',
  artworkSmall: 'assets/album-seven-artwork-small.jpg',
  field: 'assets/album-seven-artwork-large-cropped.jpg',
  fieldMode: 1,
  page: '/music/lily-pad-lullaby-symphony',
};

export const LILY_PAD_SYMPHONY: HostedTrack = {
  id: 'lily-pad-symphony',
  albumId: 'lily-pad-lullaby-symphony',
  title: 'Lily Pad Symphony',
  artist: 'Tylepathy',
  src: 'assets/audio/lily-pad-symphony.mp3',
  artwork: 'assets/album-seven-artwork-xs.jpg',
  artworkSmall: 'assets/album-seven-artwork-small.jpg',
  field: 'assets/album-seven-artwork-large-cropped.jpg',
  fieldMode: 1,
  page: '/music/lily-pad-lullaby-symphony',
};

export const LILY_PAD_SWEET_DREAMS: HostedTrack = {
  id: 'lily-pad-lullaby-sweet-dreams-mix',
  albumId: 'lily-pad-lullaby-sweet-dreams-mix',
  title: 'Lily Pad Lullaby (Sweet Dreams Mix)',
  artist: 'Tylepathy',
  src: 'assets/audio/lily-pad-lullaby-sweet-dreams-mix.mp3',
  artwork: 'assets/album-twelve-artwork-xs.jpg',
  artworkSmall: 'assets/album-twelve-artwork-small.jpg',
  field: 'assets/album-twelve-artwork-large-cropped.jpg',
  fieldMode: 3,
  page: '/music/lily-pad-lullaby-sweet-dreams-mix',
};

export const ETA_CARINAE: HostedTrack = {
  id: 'eta-carinae-reborn-in-a-nebula',
  albumId: 'eta-carinae-reborn-in-a-nebula',
  title: 'Eta Carinae (Reborn in a Nebula)',
  artist: 'Tylepathy / Tylekinesis',
  src: 'assets/audio/eta-carinae-reborn-in-a-nebula.mp3',
  artwork: 'assets/album-15/album-15-artwork-xs.jpg',
  artworkSmall: 'assets/album-15/album-15-artwork-small.jpg',
  field: 'assets/album-15/album-15-artwork-large-cropped.jpg',
  fieldMode: 4,
  page: '/music/eta-carinae-reborn-in-a-nebula',
};

export const HOSTED_TRACKS: HostedTrack[] = [
  DREAMSTEP_LOVESCAPE,
  LILY_PAD_LULLABY,
  LILY_PAD_SYMPHONY,
  DREAMSTEP_SUSPENDED_REVERB,
  LILY_PAD_SWEET_DREAMS,
  ETA_CARINAE,
];

export const LILY_PAD_SYMPHONY_ALBUM: HostedTrack[] = [LILY_PAD_LULLABY, LILY_PAD_SYMPHONY];

export function hostedTracksForAlbum(albumId: string): HostedTrack[] {
  return HOSTED_TRACKS.filter((track) => track.albumId === albumId);
}

export function formatPlaybackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const remainder = whole % 60;
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}
