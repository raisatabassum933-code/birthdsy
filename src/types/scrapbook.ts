export type ScreenId = 1 | 2 | 3 | 4 | 5 | 6;

export type CandleId = 1 | 2 | 3;

export interface ScrapbookContent {
  // Screen 1
  editionBadge: string;
  welcomeKicker: string;
  welcomeTitle: string;
  welcomeSubtitle: string;

  // Screen 2
  introGreeting: string;
  introSubcaption: string;
  introQuote: string;
  introTag1: string;
  introTag2: string;

  // Screen 3
  cakeTitle: string;

  // Screen 4
  letterHeaderLabel: string;
  letterSalutation: string;
  letterDate: string;
  letterPhotoCaption: string;
  letterParagraph1: string;
  letterParagraph2: string;
  letterParagraph3: string;
  letterSignature: string;
  letterFooterSticker: string;

  // Screen 5
  memoriesTitle: string;
  memoriesSubtitle: string;
  memory1Caption: string;
  memory2Caption: string;
  memory3Badge: string;
  memory3Title: string;
  memory3Quote: string;
  memory4Caption: string;
  memory5Caption: string;
  memory6Badge: string;
  memory6Title: string;
  memory6Caption: string;

  // Screen 6
  finalBadge: string;
  finalTitle: string;
  finalQuote: string;
  finalBody: string;
}

export interface ScrapbookPhotos {
  introHero: string;
  letterFriend: string;
  memory1: string;
  memory2: string;
  memory3: string;
  memory4: string;
  memory5: string;
  memory6: string;
  extra7: string | null;
  extra8: string | null;
  extra9: string | null;
  extra10: string | null;
}
