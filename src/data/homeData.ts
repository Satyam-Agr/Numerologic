import type { PageMetaOptions } from '@/hooks/usePageMeta';
import type { ModalKey, ServiceSlug } from '@/types';

/**
 * Optional Formspree / backend webhook URL.
 * Leave empty to persist booking & newsletter records locally in localStorage.
 */
export const FORM_ENDPOINT = '';

export const LO_SHU_NUMBERS = [4, 9, 2, 3, 5, 7, 8, 1, 6] as const;

export const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
] as const;

export const BOOKING_SERVICES = [
  'Indian (Chaldean) Numerology',
  'Western (Pythagorean) Numerology',
  'Graphology / Handwriting Analysis',
  'Vaastu Shastra',
  'Baby / Child Names',
  'Allied Consultation',
] as const;

export interface HomeServiceCard {
  slug: ServiceSlug;
  indexLabel: string;
  digit: string;
  title: string;
  tagline: string;
  summary: string;
  featured: boolean;
}

export const HOME_SERVICES: readonly HomeServiceCard[] = [
  {
    slug: 'indian-numerology',
    indexLabel: '01',
    digit: '1',
    title: 'Indian (Chaldean) Numerology',
    tagline: 'Compound Vibrations & Name Correction',
    summary:
      'Decode single-digit outer traits and double-digit inner karmic influences through the ancient Chaldean system paired with auspicious timing guidance.',
    featured: true,
  },
  {
    slug: 'western-numerology',
    indexLabel: '02',
    digit: '2',
    title: 'Western (Pythagorean) Numerology',
    tagline: 'Sacred Geometry & Master Numbers 11 & 22',
    summary:
      'Uncover your character blueprint, innate talents, and life cycles through the classic Greek Pythagorean alphabet-to-number method.',
    featured: true,
  },
  {
    slug: 'graphology',
    indexLabel: '03',
    digit: '3',
    title: 'Graphology / Handwriting Analysis',
    tagline: 'Signature Correction & Graphotherapy',
    summary:
      'Analyze handwriting strokes, zones, slant, pressure, and spacing for character profiling, recruitment insight, and positive habit reinforcement.',
    featured: false,
  },
  {
    slug: 'vaastu-shastra',
    indexLabel: '04',
    digit: '4',
    title: 'Vaastu Shastra',
    tagline: 'Balancing the Five Elements (Paanchbhootas)',
    summary:
      'Align architecture, layout, and directional energy flows with Earth, Water, Air, Fire, and Space for homes, offices, and factories.',
    featured: false,
  },
  {
    slug: 'baby-names',
    indexLabel: '05',
    digit: '5',
    title: 'Baby / Child Names',
    tagline: 'Numerology & 12-Rashi Guidance',
    summary:
      'Give your newborn a timeless gift—a meaningful name balanced in sound, Rashi starting syllables, and favorable numerological vibrations.',
    featured: false,
  },
];

export interface ModalEntry {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const MODAL_CONTENT: Record<ModalKey, ModalEntry> = {
  privacy: {
    title: 'Privacy',
    paragraphs: [
      'Details you submit through the booking and newsletter forms are used only to arrange your reading and to send occasional notes. They are not sold or shared with third parties.',
    ],
  },
  terms: {
    title: 'Terms',
    paragraphs: [
      'Readings are offered for reflection and personal insight, not as a substitute for medical, legal or financial advice. Please contact us to reschedule at least 24 hours in advance.',
    ],
  },
};

export const HOME_SEO: PageMetaOptions = {
  title: 'NUMEROLOGIC — Numerology, Graphology, Vaastu & Baby Names by Abhhey Kripallani',
  description:
    'NUMEROLOGIC by Dr. Abhaey A Kripalani (Abhhey Kripallani) in Kolkata, India. Authentic Indian (Chaldean) & Western (Pythagorean) Numerology, Graphology, Vaastu Shastra, and Baby Naming consultations since 1999.',
  canonicalPath: '/',
  ogType: 'website',
  keywords: [
    'Numerologic',
    'Abhhey Kripallani',
    'Dr. Abhaey A Kripalani',
    'Indian Chaldean Numerology',
    'Western Pythagorean Numerology',
    'Graphology Consultation',
    'Vaastu Shastra Consultant Kolkata',
    'Baby Names Numerology',
  ],
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'NUMEROLOGIC by Abhhey Kripallani',
    url: 'https://www.numerologic.co.in/',
    description:
      'Ancient wisdom for modern living. Indian (Chaldean) & Western (Pythagorean) Numerology, Graphology, Vaastu Shastra, and Baby Naming consultations.',
  },
};
