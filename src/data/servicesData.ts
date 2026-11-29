import type { PageMetaOptions } from '@/hooks/usePageMeta';
import type { ServiceSlug } from '@/types';

export interface ServiceHighlightItem {
  slug: ServiceSlug;
  indexLabel: string;
  shortLabel: string;
  title: string;
  tagline: string;
  overview: string;
  bookingValue: string;
  highlights: readonly [
    { label: string; heading: string; detail: string },
    { label: string; heading: string; detail: string },
  ];
  idealFor: readonly [string, string, string];
}

export const SERVICE_HIGHLIGHTS: readonly ServiceHighlightItem[] = [
  {
    slug: 'indian-numerology',
    indexLabel: '01',
    shortLabel: 'Chaldean',
    title: 'Indian (Chaldean) Numerology',
    tagline: 'Compound vibrations, name correction & auspicious timing.',
    overview:
      'Rooted in ancient Babylon and Indian tradition, Chaldean Numerology unites phonetic sound vibrations with planetary forces—focusing on the name people actually call you, without requiring birth time.',
    bookingValue: 'Indian (Chaldean) Numerology',
    highlights: [
      {
        label: 'Core Method',
        heading: 'Compound Numbers & Sacred 9',
        detail:
          'Single digits reflect outward traits while double-digit compound totals reveal deeper karmic patterns; 9 is held sacred.',
      },
      {
        label: 'Auspicious Timing',
        heading: 'Rahukaal & Ketukaal Guidance',
        detail:
          'Practical weekly timing windows help schedule launches, signings, and unfamiliar journeys with steadier alignment.',
      },
    ],
    idealFor: [
      'Personal name optimization',
      'Business & brand naming',
      'Auspicious timing & destiny mapping',
    ],
  },
  {
    slug: 'western-numerology',
    indexLabel: '02',
    shortLabel: 'Pythagorean',
    title: 'Western (Pythagorean) Numerology',
    tagline: 'Sacred geometry of numbers 1–9 & Master Numbers 11 and 22.',
    overview:
      'Attributed to 6th-century BCE philosopher Pythagoras, Western Numerology maps letters A–Z across 1–9 to reveal character blueprints, talents, and life cycles while honoring Master Numbers 11 and 22.',
    bookingValue: 'Western (Pythagorean) Numerology',
    highlights: [
      {
        label: 'Core Method',
        heading: 'Sequential A–Z Blueprint (1–9)',
        detail:
          'Maps every letter systematically to 1–9, reducing totals to illuminate core personality, talents, and recurring cycles.',
      },
      {
        label: 'Elevated Plane',
        heading: 'Master Numbers 11 & 22',
        detail:
          'Preserves 11 (Intuitive Illuminator) and 22 (Master Builder) unreduced to honor heightened vision and responsibility.',
      },
    ],
    idealFor: [
      'Self-discovery & career alignment',
      'Birth date & expression profiling',
      'Master Numbers 11 & 22 insight',
    ],
  },
  {
    slug: 'vaastu-shastra',
    indexLabel: '03',
    shortLabel: 'Vaastu',
    title: 'Vaastu Shastra',
    tagline: 'Balancing the Paanchbhootas for homes, offices & factories.',
    overview:
      'From Sanskrit Vasthu (dwelling) and Shastra (knowledge), Vaastu aligns living and working spaces with sunlight, magnetic polarity, and the five elements—often harmonized without structural demolition.',
    bookingValue: 'Vaastu Shastra',
    highlights: [
      {
        label: 'Core Method',
        heading: 'The Five Elements (Paanchbhootas)',
        detail:
          'Balances Earth, Water, Air, Fire, and Space (Brahmasthan) so natural light, airflow, and grounding support daily vitality.',
      },
      {
        label: 'Consultancy Scope',
        heading: 'Homes, Offices & Industrial Units',
        detail:
          'Room-by-room residential audits, executive seating flow, and Vaastu + Numerology alignment without heavy reconstruction.',
      },
    ],
    idealFor: [
      'Residential homes & flats',
      'Corporate offices & retail spaces',
      'Industrial factories & plot planning',
    ],
  },
  {
    slug: 'baby-names',
    indexLabel: '04',
    shortLabel: 'Baby Names',
    title: 'Baby / Child Names',
    tagline: 'Harmonious, meaningful naming guided by Numerology & Rashi.',
    overview:
      'Because a child’s name is spoken thousands of times across a lifetime, we harmonize cultural meaning, auspicious Rashi starting syllables, and balanced Chaldean vibrations across all naming traditions.',
    bookingValue: 'Baby / Child Names',
    highlights: [
      {
        label: 'Core Method',
        heading: '12-Rashi Syllable Alignment',
        detail:
          'Pairs your child’s Moon Rashi planetary lord and auspicious starting syllables with harmonious acoustic flow.',
      },
      {
        label: 'Inclusive Heritage',
        heading: 'Meaning + Numerical Vibration',
        detail:
          'Curated name options across Hindu, Sikh, Muslim, Christian, Jain, Sanskrit, and modern global traditions.',
      },
    ],
    idealFor: [
      'Newborn naming consultations',
      'Rashi & syllable matching',
      'Spelling harmonization for children',
    ],
  },
] as const;

export const CHAPTER_NAV = [
  { id: 'indian-numerology', num: '01', short: 'Chaldean' },
  { id: 'western-numerology', num: '02', short: 'Pythagorean' },
  { id: 'vaastu-shastra', num: '03', short: 'Vaastu' },
  { id: 'baby-names', num: '04', short: 'Baby Names' },
  { id: 'allied-consultations', num: '05', short: 'Allied' },
] as const;

export const CHAPTER_IDS = CHAPTER_NAV.map((item) => item.id);

export const CHALDEAN_CHART = [
  { num: 1, letters: 'A · I · J · Q · Y' },
  { num: 2, letters: 'B · K · R' },
  { num: 3, letters: 'C · G · L · S' },
  { num: 4, letters: 'D · M · T' },
  { num: 5, letters: 'E · H · N · X' },
  { num: 6, letters: 'U · V · W' },
  { num: 7, letters: 'O · Z' },
  { num: 8, letters: 'F · P' },
] as const;

export const RAHUKAAL_TABLE = [
  { day: 'Monday', rahu: '07:30 – 09:00', ketu: '01:30 – 03:00' },
  { day: 'Tuesday', rahu: '15:00 – 16:30', ketu: '12:00 – 13:30' },
  { day: 'Wednesday', rahu: '12:00 – 13:30', ketu: '10:30 – 12:00' },
  { day: 'Thursday', rahu: '13:30 – 15:00', ketu: '09:30 – 10:30' },
  { day: 'Friday', rahu: '10:30 – 12:00', ketu: '07:30 – 09:00' },
  { day: 'Saturday', rahu: '09:00 – 10:30', ketu: '06:00 – 07:30' },
  { day: 'Sunday', rahu: '16:30 – 18:00', ketu: '15:00 – 16:30' },
] as const;

export const PYTHAGOREAN_CHART = [
  { num: 1, letters: 'A · J · S' },
  { num: 2, letters: 'B · K · T' },
  { num: 3, letters: 'C · L · U' },
  { num: 4, letters: 'D · M · V' },
  { num: 5, letters: 'E · N · W' },
  { num: 6, letters: 'F · O · X' },
  { num: 7, letters: 'G · P · Y' },
  { num: 8, letters: 'H · Q · Z' },
  { num: 9, letters: 'I · R' },
] as const;

export const PAANCHBHOOTAS = [
  {
    num: '01',
    name: 'Earth',
    sanskrit: 'Bhumi',
    role: 'Stability, Grounding & Foundation',
    detail:
      'Tilted at 23.5°, Earth’s magnetic poles, soil quality, and terrain anchor structural stability and permanence.',
  },
  {
    num: '02',
    name: 'Water',
    sanskrit: 'Jal',
    role: 'Flow, Nourishment & Prosperity',
    detail:
      'Thoughtful placement of water sources, tanks, and drainage nurtures calm emotional and financial flow.',
  },
  {
    num: '03',
    name: 'Air',
    sanskrit: 'Vaayu',
    role: 'Movement, Breath & Vitality',
    detail:
      'Cross-ventilation, airflow, and thermal comfort energize mental clarity and everyday physical well-being.',
  },
  {
    num: '04',
    name: 'Fire',
    sanskrit: 'Agni (Sun)',
    role: 'Light, Warmth & Transformation',
    detail:
      'Morning solar light naturally purifies living spaces while sustaining healthy biological rhythm and vigor.',
  },
  {
    num: '05',
    name: 'Space',
    sanskrit: 'Aakash',
    role: 'Openness, Resonance & Expansion',
    detail:
      'Preserving an unencumbered central core (Brahmasthan) allows all four other elements to breathe in harmony.',
  },
] as const;

export const ALLIED_CONSULTATIONS = [
  'Numerology Solutions, Character & Destiny Predictions',
  "Precautions, list of Do's and Don'ts",
  'Business Names & Trades suitable for you',
  'Vaastu Consultation for Home and Office, etc.',
  'Kundli (Computerized Horoscopes)',
  'Predictions with Astrology / Palmistry',
  'Face Reading Services',
  'Marriage Predictions & Life Partner Matching',
  'Solution of any Present Problems by Meditation & Numerology',
  'Family Predictions',
  'Vedic Mantras',
  'Gemology - Astrological Stones in Rings or Lockets',
] as const;

export const SERVICES_SEO: PageMetaOptions = {
  title: 'Our Services — Numerology, Vaastu & Baby Naming | NUMEROLOGIC',
  description:
    'Explore NUMEROLOGIC’s four core disciplines: Indian (Chaldean) Numerology, Western (Pythagorean) Numerology, Vaastu Shastra, Baby/Child Naming with 12-Rashi syllables, and 12 allied consultations.',
  canonicalPath: '/services',
  ogType: 'website',
  keywords: [
    'Numerology Services India',
    'Chaldean Numerology Consultation',
    'Pythagorean Numerology',
    'Vaastu Shastra Consultancy',
    'Baby Name Numerology Rashi',
  ],
  structuredData: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'NUMEROLOGIC Services — Numerology, Vaastu & Baby Naming',
      url: 'https://www.numerologic.co.in/services',
      description:
        'Explore NUMEROLOGIC’s four flagship consultancy services: Indian (Chaldean) Numerology, Western (Pythagorean) Numerology, Vaastu Shastra, and Baby/Child Naming.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.numerologic.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.numerologic.co.in/services' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do I need my exact time of birth for Indian (Chaldean) Numerology?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Chaldean numerology relies primarily on your date of birth and the exact spelling of the names you use in daily and official life.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why are 11 and 22 not reduced to 2 and 4 in Western (Pythagorean) Numerology?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In Pythagorean numerology, 11 and 22 are Master Vibrations carrying both the traits of their base single digits and an elevated plane of vision, responsibility, and potential.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can Vaastu be applied to an existing flat or rented office without reconstruction?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Existing flats and workplaces can often be significantly harmonized through room usage adjustments, seating or sleeping direction changes, lighting, and elemental balancing without structural demolition.',
          },
        },
      ],
    },
  ],
};
