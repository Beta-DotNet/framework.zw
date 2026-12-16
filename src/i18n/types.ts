export interface BilingualText {
  en: string;
  sn: string;
  snReviewStatus: 'pending_human_review' | 'approved';
}

export interface ServiceItem {
  id: string;
  slug: string;
  quoteCategoryKey: string;
  order: number;
  active: boolean;
  title: BilingualText;
  shortDescription: BilingualText;
  fullDescription: BilingualText;
  benefits: { en: string[]; sn: string[] };
  confirmedOptions: { en: string[]; sn: string[] };
}

export interface GalleryProject {
  id: string;
  title: BilingualText;
  category:
    | 'photographs'
    | 'artwork'
    | 'certificates'
    | 'jerseys-memorabilia'
    | 'corporate'
    | 'restoration';
  caption: BilingualText;
  coverImage: string;
  coverAlt: BilingualText;
  additionalImages?: string[];
  date: string;
  featured: boolean;
  permissionConfirmed: boolean;
  published: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: BilingualText;
  displayName: string;
  projectCategory: string;
  permissionConfirmed: boolean;
  published: boolean;
}

export interface FaqItem {
  id: string;
  category: 'sizing' | 'process' | 'pricing-payments' | 'delivery-collection' | 'services';
  order: number;
  active: boolean;
  featuredOnHome: boolean;
  question: BilingualText;
  answer: BilingualText;
}
