export type Locale = "ta" | "en";

export type HallId = "NK1" | "NK2";

export type PreferredHallOption = HallId | "NOT_SURE";

export interface LocalizedText {
  ta: string;
  en: string;
}

export interface HallGalleryItem {
  id: string;
  hallId: HallId;
  src: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
  isPlaceholder?: boolean;
}

export interface HallInfo {
  id: HallId;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  coverImage: {
    src: string;
    width: number;
    height: number;
    alt: LocalizedText;
  };
  /** Only display verified capacity when confirmed by NK management */
  verifiedCapacity: LocalizedText | null;
  highlights: LocalizedText[];
  gallery: HallGalleryItem[];
}
