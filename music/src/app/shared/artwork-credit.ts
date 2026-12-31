export interface ArtworkCredit {
  caption: string;
  imageLabel: string;
}

function credit(caption: string, workTitle: string): ArtworkCredit {
  return {
    caption,
    imageLabel: `${workTitle} cover. ${caption}`,
  };
}

export const ARTWORK_CREDITS = {
  albumOne: credit('Artwork by Abzzolum', 'ReGen: Deep Ambient Remixes'),
  albumTwo: credit('Artwork by Abzzolum', 'ReGen: Ambient Meditations'),
  albumFour: credit('Artwork by Tylepathy', 'Dreamstep Lovescape'),
  albumFive: credit('Artwork by Amanda Sage', 'One Giant Consciousness'),
  albumSix: credit('Artwork by Martin Bridge · Design by Abzzolum', 'Afar (Tylepathy Remixes)'),
  albumSeven: credit('Artwork by Tylepathy', 'Lily Pad Lullaby Symphony'),
  albumEight: credit('Art by Maggie Houtz | Design by Abzzolum Digital Art', 'Breath: Portal to Stillness'),
  albumNine: credit('Artwork by Martin Bridge · Design by Abzzolum', 'The Mycelium is Remixed'),
  albumTen: credit('Artwork by Tylepathy', 'Dreamstep Lovescape (Suspended Reverb Mix)'),
  albumEleven: credit('Artwork by Gonzalo Abzzolum', 'Fragrance Regenerated'),
  albumFourteen: credit('Artwork by Simon Haiduk', 'Forest Guardians Remixed'),
  albumFifteen: credit('Artwork by Tylepathy', 'Eta Carinae Reborn in a Nebula'),
  albumSixteen: credit('Artwork by Geenss Archenti', 'Organic Intelligence Regenerated'),
  albumTwenty: credit('Artwork by Tylepathy', 'i love my life with you'),
  albumTwentyOne: credit('Artwork by Tylepathy', 'Watermellow'),
} as const;

export function albumLinkLabel(title: string, artworkCredit?: ArtworkCredit): string {
  return artworkCredit ? `View ${title} album, ${artworkCredit.caption}` : `View ${title} album`;
}
