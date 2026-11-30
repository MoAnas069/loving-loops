export interface ImageAsset {
  src?: string;
  alt: string;
  aspectRatio: '4/5' | '1/1' | '16/9' | '3/4' | '5/4';
  placeholderLabel: string;
  paletteTheme?: 'blush' | 'botanical' | 'sand' | 'rose' | 'earth';
  caption?: string;
}

export interface ProductCreation {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  botanicalNotes: string[];
  dimensions: string;
  packagingDetails: string;
  availabilityNote: string;
  image: ImageAsset;
  detailImage?: ImageAsset;
  isFeatured?: boolean;
}

export interface OccasionMoment {
  id: string;
  title: string;
  label: string;
  emotionSubtitle: string;
  narrative: string;
  suggestedPalette: string;
  idealFor: string[];
  sampleCardInscription: string;
  featuredCreationTitle: string;
  image: ImageAsset;
}

export interface StudioValue {
  number: string;
  title: string;
  description: string;
}
