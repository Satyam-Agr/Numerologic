export type LegalDocumentKey = 'privacy' | 'terms';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  key: LegalDocumentKey;
  route: string;
  kicker: string;
  title: string;
  accentWord: string;
  summary: string;
  effectiveDateLabel: string;
  lastUpdated: string;
  pendingClientReview: boolean;
  reviewNotice: string;
  sections: LegalSection[];
}

export type NumberValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface NumberProfile {
  number: NumberValue;
  archetype: string;
  shortLabel: string;
  positiveTraits: string;
  challengingTraits: string;
  growthTip: string;
}

export type ServiceSlug =
  | 'indian-numerology'
  | 'western-numerology'
  | 'vaastu-shastra'
  | 'baby-names';

export interface BookingPayload {
  name: string;
  email: string;
  phone: string;
  dob: string;
  reading: string;
  date: string;
  time: string;
  notes: string;
}

export interface StoredBooking extends BookingPayload {
  createdAt: string;
}

export interface StoredSubscriber {
  email: string;
  createdAt: string;
}

export type StatusKind = '' | 'error' | 'success';

export interface FormStatus {
  message: string;
  kind: StatusKind;
}

/* ---------- API-Ready Pricing & Testimonials DTOs ---------- */

export type PricingCurrency = 'INR' | 'USD' | 'BOTH';

export interface PricingItem {
  id: string;
  serviceName: string;
  displayName: string;
  description?: string;
  priceINR: number;
  priceUSD: number;
  displayINR?: string;
  displayUSD?: string;
  relatedServiceRoute: string;
  bookingService: string;
  featured?: boolean;
  active?: boolean;
  displayOrder?: number;
  updatedAt?: string;
}

export interface PricingCategory {
  id: string;
  group: string;
  subtitle?: string;
  displayOrder?: number;
  items: PricingItem[];
}

export interface NgoPledge {
  quote: string;
  organization: string;
  description: string;
  schoolWebsite: string;
}

export interface PricingCatalogData {
  categories: PricingCategory[];
  ngoPledge: NgoPledge;
  pendingClientUpdate?: boolean;
  updatedAt?: string;
  source: 'api' | 'seed';
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole?: string;
  location?: string;
  serviceTag: string;
  quote: string;
  excerptOverride?: string;
  featured: boolean;
  published?: boolean;
  displayOrder?: number;
  dateLabel?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialsCatalogData {
  items: TestimonialItem[];
  isDemoData: boolean;
  updatedAt?: string;
  source: 'api' | 'seed';
}

export interface PressMention {
  id: string;
  publication: string;
  displayDate: string;
  title: string;
  caption: string;
}

export interface ContentResourceState<T> {
  data: T;
  loading: boolean;
  error: string | null;
  source: 'api' | 'seed';
  refresh: () => void;
}
