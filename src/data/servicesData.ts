import type { PageMetaOptions } from '@/hooks/usePageMeta';

export const CHAPTER_NAV = [
  { id: 'indian-numerology', num: '01', short: 'Chaldean' },
  { id: 'western-numerology', num: '02', short: 'Pythagorean' },
  { id: 'graphology', num: '03', short: 'Graphology' },
  { id: 'vaastu-shastra', num: '04', short: 'Vaastu' },
  { id: 'baby-names', num: '05', short: 'Baby Names' },
  { id: 'allied-consultations', num: '06', short: 'Allied' },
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

export const GRAPHOLOGY_FEATURES = [
  {
    name: 'Slant',
    summary:
      'Emotional responsiveness — Right (expressive), Vertical (objective), Left (inward reserve).',
  },
  {
    name: 'Size',
    summary:
      'Measured across 3 zones (9mm benchmark) — Large (outgoing), Small (concentrated & analytical).',
  },
  {
    name: 'Pen Pressure',
    summary:
      'Emotional intensity and vitality — Heavy (deep commitment), Light (empathy & sensitivity).',
  },
  {
    name: 'Upper Zone (l, t, h, d)',
    summary:
      'Intellect, ideals & aspirations — Tall strokes signal ambition; balanced loops show grounded imagination.',
  },
  {
    name: 'Lower Zone (g, y, p, j)',
    summary:
      'Physical drive & material follow-through — Cradle strokes reflect diplomacy; full loops indicate vitality.',
  },
  {
    name: 'Word & Line Spacing',
    summary:
      'Wide spacing values autonomy and perspective; narrow spacing thrives on closeness and quick action.',
  },
  {
    name: 'Page Margins',
    summary:
      'Symbolic timeline: Left = roots/past, Right = future/others, Top = aspirations, Bottom = practicality.',
  },
  {
    name: 'Connecting Styles',
    summary:
      'Arcade (loyal), Garland (warm), Angle (analytical), Thread (agile), and Wavyline (adaptable mastery).',
  },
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
  'Graphology Solutions',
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
  title: 'Our Services — Numerology, Graphology, Vaastu & Baby Naming | NUMEROLOGIC',
  description:
    'Explore NUMEROLOGIC’s five core disciplines: Indian (Chaldean) Numerology, Western (Pythagorean) Numerology, Graphology & Graphotherapy, Vaastu Shastra, Baby/Child Naming with 12-Rashi syllables, and 13 allied consultations.',
  canonicalPath: '/services',
  ogType: 'website',
  keywords: [
    'Numerology Services India',
    'Chaldean Numerology Consultation',
    'Pythagorean Numerology',
    'Graphology Handwriting Analysis',
    'Vaastu Shastra Consultancy',
    'Baby Name Numerology Rashi',
  ],
  structuredData: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'NUMEROLOGIC Services — Numerology, Graphology, Vaastu & Baby Naming',
      url: 'https://www.numerologic.co.in/services',
      description:
        'Explore NUMEROLOGIC’s five flagship consultancy services: Indian (Chaldean) Numerology, Western (Pythagorean) Numerology, Graphology, Vaastu Shastra, and Baby/Child Naming.',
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
