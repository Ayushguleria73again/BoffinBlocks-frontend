export interface SanityService {
  title: string;
  description: string;
  iconName: string;
  color: string;
}

export interface SanityFeature {
  title: string;
  description: string;
  iconName: string;
  color: string;
}

export interface SanityImage {
  asset: {
    _ref: string;
    _type: string;
  };
}

export interface SanityProject {
  _id: string;
  title: string;
  slug: { current: string };
  category: string;
  image?: SanityImage;
  description: string;
  results?: string;
  tags?: string[];
  iconName?: string;
}

export interface SanityTestimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
  image?: SanityImage;
}

export interface SanityFAQ {
  question: string;
  answer: string;
}

/**
 * Represents a Portable Text block to satisfy @portabletext/react
 * while avoiding explicit 'any' lint errors.
 */
export interface SanityBlock {
  _type: string;
  _key?: string;
  [key: string]: unknown;
}

export interface SanityPost {
  _id: string;
  title: string;
  slug: { current: string };
  image?: SanityImage;
  publishedAt: string;
  excerpt?: string;
  body: SanityBlock[];
}

export interface SanityJob {
  _id: string;
  title: string;
  location: string;
  type: string;
  description: string;
}

export interface SanityData {
  services: SanityService[];
  features: SanityFeature[];
  projects: SanityProject[];
  testimonials: SanityTestimonial[];
  faqs: SanityFAQ[];
  jobs: SanityJob[];
}
