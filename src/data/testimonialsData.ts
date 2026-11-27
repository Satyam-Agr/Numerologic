import type { PageMetaOptions } from '@/hooks/usePageMeta';
import type {
  PressMention,
  TestimonialItem,
  TestimonialsCatalogData,
} from '@/types';

/**
 * Produces a clean, word-boundary excerpt when a testimony exceeds `maxChars`.
 * Designed so arbitrary-length testimonials managed via the future dashboard API
 * automatically truncate gracefully on the Home page and preview cards.
 */
export function getTestimonialExcerpt(
  item: Pick<TestimonialItem, 'quote' | 'excerptOverride'>,
  maxChars = 195
): { text: string; isTruncated: boolean } {
  const custom = item.excerptOverride?.trim();
  const full = item.quote.trim();

  if (custom) {
    return {
      text: custom,
      isTruncated: custom.length < full.length,
    };
  }

  if (full.length <= maxChars) {
    return { text: full, isTruncated: false };
  }

  const slice = full.slice(0, maxChars);
  const lastSpace = slice.lastIndexOf(' ');
  const candidate = (lastSpace > maxChars * 0.6 ? slice.slice(0, lastSpace) : slice).replace(
    /[,;:\s—–-]+$/,
    ''
  );

  return {
    text: `${candidate}…`,
    isTruncated: true,
  };
}

/**
 * Sample / placeholder testimonials clearly flagged with `isDemoData: true`.
 * These demonstrate both concise and multi-paragraph testimonies and will be replaced
 * seamlessly once live client testimonials are supplied by the future dashboard API.
 * (No quotes are attributed to named corporate clients from the immutable clientele roster.)
 */
export const TESTIMONIALS_SEED_DATA: TestimonialsCatalogData = {
  source: 'seed',
  isDemoData: true,
  items: [
    {
      id: 'sample-chaldean-name',
      authorName: 'Ananya Chatterjee',
      authorRole: 'Independent Design Consultant',
      location: 'Kolkata, India',
      serviceTag: 'Indian (Chaldean) Numerology',
      quote:
        'I approached Dr. Abhaey Kripalani during a turning point in my studio practice, hesitant at first because I was not looking for vague predictions. Instead, the session felt remarkably calm, structured, and grounded. He walked me through my compound birth vibrations, explained why certain professional collaborations kept stalling, and recommended a subtle spelling refinement for my studio identity without asking me to change who I am. Within months of aligning our correspondence and launch dates, both my own clarity and the quality of work we attracted shifted noticeably.',
      featured: true,
      published: true,
      displayOrder: 1,
      dateLabel: 'Name & Practice Alignment',
    },
    {
      id: 'sample-vaastu-residence',
      authorName: 'Rajesh & Sunita Agarwal',
      authorRole: 'Homeowners & Business Family',
      location: 'Kolkata, India',
      serviceTag: 'Vaastu Shastra',
      quote:
        'What set our residential Vaastu consultation apart was its practicality. Living in an existing South Kolkata apartment, we feared we would be told to break walls or renovate extensively. Abhhey ji studied our floor plan alongside our family numbers and guided us through simple directional adjustments for our workspace, lighting, and sleeping orientation. The atmosphere at home feels noticeably calmer and more settled—and knowing our consultation fee directly supports the Mother and Child school made the experience even more meaningful.',
      featured: true,
      published: true,
      displayOrder: 2,
      dateLabel: 'Residential Vaastu Audit',
    },
    {
      id: 'sample-baby-naming',
      authorName: 'Rohan & Meera Sen',
      authorRole: 'New Parents',
      location: 'Surrey, Canada',
      serviceTag: 'Baby / Child Names',
      quote:
        'Choosing our daughter’s name from abroad felt overwhelming because we wanted a name rooted in Sanskrit heritage that still felt natural globally. Numerologic paired her Rashi syllables with balanced Chaldean vibrations and offered thoughtful, melodic options with clear explanations behind every spelling.',
      featured: true,
      published: true,
      displayOrder: 3,
      dateLabel: 'Newborn Naming Consultation',
    },
    {
      id: 'sample-graphology-signature',
      authorName: 'Vikram Malhotra',
      authorRole: 'Managing Partner, Trading Firm',
      location: 'Dubai, UAE',
      serviceTag: 'Graphology / Handwriting Analysis',
      quote:
        'I had never realized how much quiet hesitation was reflected in my everyday handwriting and signature until my Graphology review. Rather than offering surface-level labels, the analysis highlighted exact patterns in slant, baseline, and signature closure, followed by a three-week Graphotherapy practice sheet. It felt like a disciplined mindfulness exercise in ink—subtle, practical, and surprisingly effective in how decisively I approach boardroom conversations.',
      featured: false,
      published: true,
      displayOrder: 4,
      dateLabel: 'Signature & Graphotherapy Review',
    },
    {
      id: 'sample-business-naming',
      authorName: 'Siddharth Banerjee',
      authorRole: 'Manufacturing Entrepreneur',
      location: 'Bengaluru, India',
      serviceTag: 'Indian (Chaldean) Numerology',
      quote:
        'Before registering our second venture with two co-founders, we requested a full Business Name and Partnership compatibility review. The consultation broke down how each founder’s core number interacts in decision-making and helped us choose a venture title whose compound total harmonized with all three partners. Having an objective framework for timing our incorporation gave the entire leadership team steady confidence.',
      featured: false,
      published: true,
      displayOrder: 5,
      dateLabel: 'Venture Naming & Partnerships',
    },
    {
      id: 'sample-western-numerology',
      authorName: 'Priya Nair',
      authorRole: 'Educator & Writer',
      location: 'London, UK',
      serviceTag: 'Western (Pythagorean) Numerology',
      quote:
        'Learning that my chart carried a Master Number 11 finally gave language to decades of creative restlessness. The session was thoughtful, unhurried, and deeply respectful—focused on perspective and self-understanding rather than superstition.',
      featured: false,
      published: true,
      displayOrder: 6,
      dateLabel: 'Personal Expression Blueprint',
    },
  ],
};

/**
 * Highlighted prominent clients from the verified 122-client roster
 * (`content/site/_shared/business-profile.json`).
 */
export const FEATURED_CLIENTELE = [
  'TATA STEEL',
  'ITC LIMITED',
  'CARTIER',
  'BULGARI',
  'HITACHI',
  'DUNLOP INDIA',
  'RUIA GROUP',
  'DAMAS JEWELLERY (DUBAI)',
  'EASTERN COMMAND, KOLKATA',
  'TAAZGI FOODS INC. (CANADA)',
  'FEUERFEST SIEGBURG (GERMANY)',
  'INDIAN RAYON & INDUSTRIES',
] as const;

/**
 * Complete verbatim 122-client roster preserved from `content/site/_shared/business-profile.json`
 * (`content/raw/numerology-clientale.html`). Immutable business data — do not alter names.
 */
export const VERIFIED_CLIENTELE: readonly string[] = [
  'A & B CORP',
  'A.M.GROUP',
  'AARBUR',
  'AHMED TANNERY',
  'AJANTA JEWELLERS (ABU DHABI)',
  'AJANTA LEATHER FASHIONS',
  'ANANDAMAYEE HOTELS',
  'ASHOKA EXPORTS',
  'ASIAN KRAFTZ INC.',
  'ASIAN LEATHER',
  'BAG SOLUTIONS',
  'BAJORIA GROUP (SK)',
  'BALA TECHNO SYNHETICS',
  'BHARAT ROLL INDUSTRY',
  'BORSILLAH TEA',
  'BUDGE BUDGE COMPANY',
  'BULGARI',
  'CARTIER',
  'CALCUTTA JEWELLERS',
  'CALCUTTA LAMINATING INDUSTRIES',
  'CROSSLAND',
  'DAGMAG PRODUCTS',
  'DAMAS JEWELLERY (DUBAI)',
  'DEB EXPORTS',
  'DEEP HIGHCON',
  'DESIGN DAEMON',
  'DUNLOP INDIA',
  'DYNAMIC SCAFFOLDING',
  'EASTERN COMMAND, KOLKATA',
  'EAST END SILKS',
  'E-DISCOUNTS INC.',
  'ELECTRO CHEMICALS',
  'EXOTIC FASHIONS',
  'EXOTIC LEDERWAREN',
  'FALCON TYRES',
  'FARHAN JEWELLERS (ABU DHABI)',
  'FEUERFEST SIEGBURG (GERMANY)',
  'FORKLIFT & CO.',
  'FORTUNE EMPIRE GLOBAL',
  'GAYSON & COMPANY',
  'GANGAUR',
  'GLOBAL VENTURE CORPORATION',
  'GUINEA EMPORIUM',
  'H. ALOWAIS TRADING',
  'HIRAKUD INDUSTRIAL WORKS',
  'HITACHI',
  'HRS INC.',
  'IDCOL ROLLING MILL',
  'INDIAN RAYON & INDUSTRIES',
  'INDOFLOGATES',
  'INTERNATIONALMART.CO.IN',
  'IFGL REFRACTORIES',
  'INDUSTRIAL SPARES',
  'INDIAN FERRO ALLOYS ASSOCIATION - INFACON11',
  'INSTITUTE OF ALTERNATIVE MEDICINES',
  'ITC LIMITED',
  'JESSOP & CO.',
  'JESSOP SHIPYARD',
  'JINDAL INTERNATIONAL',
  'KAMLAPUR SUGAR INDUSTRIES',
  'KOLKATA HELPLINE',
  'KHARKIA INTERNATIONAL',
  'MARINE CONSULTANTS',
  'MART MANUFACTURING',
  'MICRO MEDIA INFOWAY',
  'MINDS AND SOULS REHABILITATION',
  'MITTAL IRON FOUNDRY PVT. LTD.',
  'MODERN INDIA CON-CAST LTD.',
  'MOTIWALA JEWELLERS (DUBAI)',
  'MUBBARAK JEWELLERS (ABU DHABI)',
  'NAND GROUP',
  'NANIK RUPANI',
  'NARADMUNI.COM',
  'ORIND INDUSTRIES',
  'PACIFIC COTSPIN',
  'PATAKA BIRI',
  'PIONEER SAFETY PRODUCTS',
  'PRERANA',
  'PRECISION ENGINEERING',
  'R.PIYARELALL GROUP',
  'RAMESH KUMAR & CO.',
  'RAMJEEVUN SARAWGEE',
  'RANA UDYOG',
  'RANGAJ THE STUDIO',
  'RANGOLI RESTAURANT (DUBAI)',
  'REFLEXIONS NARAYANI IMPEX',
  'RENE INDIA',
  'REGAL GROUP (DUBAI)',
  'ROLLAND TEXTILES (CREATIONS)',
  'RUIA GROUP',
  'SARKAR & SONS',
  'SEFW PROJECTS',
  'SHREE JEE INTERNATIONAL',
  'SHYAM WATERPROOF',
  'SIMPLEX CASTINGS',
  'SIPANI ROADWAYS',
  'SONY FIBERS',
  'SPHINX TRADES',
  'SPECTRUM ENTERPRISES',
  'STARLITE TEXTILES',
  'SUBODH BROTHERS',
  'SUKHAMAY TRADING CO.',
  'SUMA INTERNATIONAL (DUBAI)',
  'SUPERLITE',
  'SUPHIA LEATHER ART',
  'SWAMI SHANTI PRAKASH',
  'TAAZGI FOODS INC. (CANADA)',
  'TATA',
  'TATA STEEL',
  'THE EAST INDIA NATURAL GOODS',
  'TRADE WORLDWIDE',
  'TRIBAL JHARKHAND',
  'TRISTAR TRANSPORT',
  'TULSYAN GROUP',
  'UMA FISHING',
  'UNITED TRADE INTERNATIONAL',
  'UNIEXCEL GROUP',
  'VARIETY VYAPAAR',
  'VIJAY KUMAR JUTE',
  'VIKAS CASTINGS',
  'YAO SHING TANNERY',
  'ZUMURUDA (DUBAI)',
];

/**
 * Verified press archive entries from `content/site/blog/news-and-media/post.json`.
 */
export const VERIFIED_PRESS_MENTIONS: readonly PressMention[] = [
  {
    id: 'ht-2007-08-12',
    publication: 'Hindustan Times',
    displayDate: 'Sunday, August 12, 2007',
    title: 'Numerology Tips & Services Feature',
    caption:
      'Article published in Hindustan Times on Sunday 12, August 2007, with regards to our numerology tips and services provided.',
  },
  {
    id: 'ht-2007-08-27',
    publication: 'Hindustan Times',
    displayDate: 'Tuesday, August 27, 2007',
    title: 'Special Residential School Initiative at Rajarhat',
    caption:
      'Article published in Hindustan Times on Tuesday 27, August 2007 with regard to our special residential school coming up at Rajarhat.',
  },
];

export const TESTIMONIALS_SEO: PageMetaOptions = {
  title: 'Testimonials & Clientele | NUMEROLOGIC by Abhhey Kripallani',
  description:
    'Read client reflections and explore NUMEROLOGIC’s verified roster of 122 corporate and prominent clients across India, UAE, Canada, and Germany since 1997.',
  canonicalPath: '/testimonials',
  ogType: 'website',
  keywords: [
    'Numerologic Testimonials',
    'Abhhey Kripallani Reviews',
    'Numerologic Clientele',
    'Dr. Abhaey A Kripalani Clients',
    'Numerology Kolkata Reviews',
  ],
  structuredData: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'NUMEROLOGIC Testimonials & Verified Clientele',
      url: 'https://www.numerologic.co.in/testimonials',
      description:
        'Client reflections and the verified 122-client roster served by Dr. Abhaey A Kripalani (Abhhey Kripallani) since 1997.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.numerologic.co.in/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Testimonials & Clientele',
          item: 'https://www.numerologic.co.in/testimonials',
        },
      ],
    },
  ],
};
