export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  /** Optional override for the About page grid */
  aboutIcon?: string;
  /** When false, omit from the About page grid */
  showInAbout?: boolean;
  /** When true, include in the site footer social row */
  showInFooter?: boolean;
  title: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Email',
    href: 'mailto:tylepathy@gmail.com',
    icon: 'assets/envelope-closed.svg',
    showInAbout: false,
    title: 'Send an email to Tylepathy',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@tylepathy',
    icon: 'assets/youtube-icon-white.svg',
    aboutIcon: 'assets/youtube-logo-about-white.png',
    title: 'YouTube - Tylepathy',
  },
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/artist/0gmsKbuwxcnx55OVwcMUoa?si=V72FnIunTL6i7gc1A5tQzA',
    icon: 'assets/spotify-logo-white.png',
    aboutIcon: 'assets/spotify-logo-about-white.png',
    title: 'Spotify - Tylepathy',
  },
  {
    name: 'Apple Music',
    href: 'https://music.apple.com/us/artist/tylepathy/1508796575',
    icon: 'assets/apple-music-logo-white.svg',
    aboutIcon: 'assets/apple-music-listen-on-white.svg',
    title: 'Apple Music - Tylepathy',
  },
  {
    name: 'Amazon Music',
    href: 'https://music.amazon.com/artists/B087632WJ8/tylepathy',
    icon: 'assets/Amazon_Music_Logo_Stacked_RGB_White_MASTER.png',
    aboutIcon: 'assets/amazon-music-logo-about-white.png',
    title: 'Amazon Music - Tylepathy',
  },
  {
    name: 'SoundCloud',
    href: 'https://soundcloud.com/tylepathy',
    icon: 'assets/soundcloud-logo-white.webp',
    aboutIcon: 'assets/soundcloud-logo-about-white.webp',
    title: 'SoundCloud - Tylepathy',
  },
  {
    name: 'Tidal',
    href: 'https://tidal.com/artist/tylepathy/19289934',
    icon: 'assets/tidal-logo-white.png',
    aboutIcon: 'assets/tidal-logo-about-white.png',
    title: 'Tidal - Tylepathy',
  },
  {
    name: 'Bandcamp',
    href: 'https://tylepathy.bandcamp.com',
    icon: 'assets/bandcamp-logo-white.png',
    aboutIcon: 'assets/bandcamp-logo-about-white.png',
    title: 'Bandcamp - Tylepathy',
  },
  {
    name: 'Deezer',
    href: 'https://www.deezer.com/artist/91440322',
    icon: 'assets/deezer-logo-white.png',
    aboutIcon: 'assets/deezer-logo-about-white.png',
    title: 'Deezer - Tylepathy',
  },
  {
    name: 'Linktree',
    href: 'https://linktr.ee/tylepathy',
    icon: 'assets/linktree-icon-white.png',
    aboutIcon: 'assets/linktree-logo-about-white.png',
    showInAbout: false,
    showInFooter: true,
    title: 'Linktree - All Tylepathy Links',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/tylepathy',
    icon: 'assets/instagram-icon-white.png',
    showInAbout: false,
    showInFooter: true,
    title: 'Instagram - Tylepathy',
  },
];

export const aboutSocialLinks: SocialLink[] = socialLinks.filter(
  (link) => link.showInAbout !== false
);

export const footerSocialLinks: SocialLink[] = socialLinks.filter(
  (link) => link.showInFooter === true
);
