import type { PageMetaOptions } from '@/hooks/usePageMeta';
import type { PricingCatalogData, PricingItem } from '@/types';

const inrFormatter = new Intl.NumberFormat('en-IN');

/**
 * Formats an INR consultation fee dynamically from numeric API data,
 * falling back to an explicit display string if provided.
 */
export function formatPriceINR(item: Pick<PricingItem, 'priceINR' | 'displayINR'>): string {
  if (typeof item.priceINR === 'number' && Number.isFinite(item.priceINR)) {
    return `Rs. ${inrFormatter.format(item.priceINR)}/-`;
  }
  return item.displayINR ?? '';
}

/**
 * Formats a USD consultation fee dynamically from numeric API data,
 * falling back to an explicit display string if provided.
 */
export function formatPriceUSD(item: Pick<PricingItem, 'priceUSD' | 'displayUSD'>): string {
  if (typeof item.priceUSD === 'number' && Number.isFinite(item.priceUSD)) {
    return `US$ ${item.priceUSD.toLocaleString('en-US')}`;
  }
  return item.displayUSD ?? '';
}

/**
 * Canonical fallback pricing catalog preserved verbatim from `content/site/pricing/page.json`.
 * Automatically replaced at runtime once the future dashboard API (`VITE_CMS_API_BASE_URL`) is connected.
 */
export const PRICING_SEED_DATA: PricingCatalogData = {
  source: 'seed',
  pendingClientUpdate: true,
  categories: [
    {
      id: 'numerology-consultations',
      group: 'Numerology Consultations',
      subtitle:
        'Personal name harmonization, complete household alignment, and commercial brand naming.',
      displayOrder: 1,
      items: [
        {
          id: 'per-name-analysis',
          serviceName: 'PER NAME ANALYSIS',
          displayName: 'Per Name Analysis',
          description:
            'Comprehensive birth date and name vibration review with practical spelling alignment.',
          priceINR: 9100,
          displayINR: 'Rs. 9,100/-',
          priceUSD: 199,
          displayUSD: 'US$ 199',
          relatedServiceRoute: '/services#indian-numerology',
          bookingService: 'Indian (Chaldean) Numerology',
          featured: true,
          active: true,
          displayOrder: 1,
        },
        {
          id: 'family-of-4',
          serviceName: 'FAMILY OF 4 MEM.',
          displayName: 'Family of 4 Members',
          description:
            'Unified numerological harmony reading covering up to four family members together.',
          priceINR: 31000,
          displayINR: 'Rs. 31,000/-',
          priceUSD: 599,
          displayUSD: 'US$ 599',
          relatedServiceRoute: '/services#indian-numerology',
          bookingService: 'Indian (Chaldean) Numerology',
          active: true,
          displayOrder: 2,
        },
        {
          id: 'business-name-analysis',
          serviceName: 'BUSINESS NAME ANALYSIS',
          displayName: 'Business Name Analysis',
          description:
            'Enterprise, brand, and partnership name evaluation aligned with founder vibrations.',
          priceINR: 51000,
          displayINR: 'Rs. 51,000/-',
          priceUSD: 999,
          displayUSD: 'US$ 999',
          relatedServiceRoute: '/services#indian-numerology',
          bookingService: 'Indian (Chaldean) Numerology',
          active: true,
          displayOrder: 3,
        },
      ],
    },
    {
      id: 'graphology-vaastu-consultations',
      group: 'Graphology & Vaastu Consultations',
      subtitle:
        'Signature calibration, handwriting profiling, and elemental alignment for residences and workplaces.',
      displayOrder: 2,
      items: [
        {
          id: 'signature-analysis',
          serviceName: 'SIGNATURE ANALYSIS',
          displayName: 'Signature Analysis',
          description:
            'Detailed stroke and signature review with tailored Graphotherapy refinement.',
          priceINR: 5100,
          displayINR: 'Rs. 5,100/-',
          priceUSD: 149,
          displayUSD: 'US$ 149',
          relatedServiceRoute: '/services#graphology',
          bookingService: 'Graphology / Handwriting Analysis',
          active: true,
          displayOrder: 1,
        },
        {
          id: 'vaastu-home',
          serviceName: 'VAASTU FOR HOME',
          displayName: 'Vaastu for Home',
          description:
            'Room-by-room directional and five-element assessment for flats and residences.',
          priceINR: 21000,
          displayINR: 'Rs. 21,000/-',
          priceUSD: 499,
          displayUSD: 'US$ 499',
          relatedServiceRoute: '/services#vaastu-shastra',
          bookingService: 'Vaastu Shastra',
          featured: true,
          active: true,
          displayOrder: 2,
        },
        {
          id: 'vaastu-office-factory',
          serviceName: 'VAASTU FOR OFFICE/FAC.',
          displayName: 'Vaastu for Office / Factory',
          description:
            'Commercial floorplan, executive seating, and industrial flow alignment.',
          priceINR: 31000,
          displayINR: 'Rs. 31,000/-',
          priceUSD: 599,
          displayUSD: 'US$ 599',
          relatedServiceRoute: '/services#vaastu-shastra',
          bookingService: 'Vaastu Shastra',
          active: true,
          displayOrder: 3,
        },
      ],
    },
    {
      id: 'astrology-horoscope-reports',
      group: 'Astrology & Horoscope Reports',
      subtitle:
        'Computerized Kundli reports, life-partner matching, and multi-year planetary forecasts.',
      displayOrder: 3,
      items: [
        {
          id: 'horoscope-pdf',
          serviceName: 'HOROSCOPE IN PDF',
          displayName: 'Horoscope in PDF',
          description: 'Complete computerized natal Kundli delivered digitally in PDF format.',
          priceINR: 1100,
          displayINR: 'Rs. 1,100/-',
          priceUSD: 40,
          displayUSD: 'US$ 40',
          relatedServiceRoute: '/services#allied-consultations',
          bookingService: 'Allied Consultation',
          active: true,
          displayOrder: 1,
        },
        {
          id: 'match-making',
          serviceName: 'MATCH-MAKING',
          displayName: 'Match-Making',
          description:
            'Comprehensive marital compatibility assessment combining astrological and numerical factors.',
          priceINR: 1400,
          displayINR: 'Rs. 1,400/-',
          priceUSD: 50,
          displayUSD: 'US$ 50',
          relatedServiceRoute: '/services#allied-consultations',
          bookingService: 'Allied Consultation',
          active: true,
          displayOrder: 2,
        },
        {
          id: 'horoscope-5-year',
          serviceName: 'HOROSCOPE (5 Year Predictions)',
          displayName: 'Horoscope (5 Year Predictions)',
          description:
            'Extended five-year planetary period analysis with key milestones and precautions.',
          priceINR: 3200,
          displayINR: 'Rs. 3,200/-',
          priceUSD: 100,
          displayUSD: 'US$ 100',
          relatedServiceRoute: '/services#allied-consultations',
          bookingService: 'Allied Consultation',
          active: true,
          displayOrder: 3,
        },
      ],
    },
  ],
  paymentInstructions:
    'Payment is accepted in cash or crossed bank cheque / draft drawn in favor of the respective beneficiary trust, or can be deposited directly in any branch of the banks listed below. Please send us the deposit slip via e-mail or fax.',
  beneficiaries: [
    {
      id: 'mother-and-child-foundation',
      beneficiaryName: 'MOTHER AND CHILD WELFARE AND RESEARCH FOUNDATION INDIA',
      accounts: [
        {
          bank: 'HDFC BANK',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '06931450000156',
          swift: 'HDFCINBBCAL',
          branch: 'PARK STREET BRANCH, KOLKATA',
          branchAddress: 'HDFC BANK LIMITED, 31, CHOWRINGHEE ROAD, KOLKATA - 700 016',
        },
        {
          bank: 'ICICI BANK',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '018701013557',
        },
        {
          bank: 'BANK OF BARODA (BOB)',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '30620100002319',
        },
        {
          bank: 'STATE BANK OF INDIA (SBI)',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '30900140929',
        },
      ],
    },
    {
      id: 'miracles-home-trust',
      beneficiaryName: 'MIRACLES HOME AND RESEARCH TRUST',
      accounts: [
        {
          bank: 'HDFC BANK',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '06931450000139',
          swift: 'HDFCINBBCAL',
          branch: 'PARK STREET BRANCH, KOLKATA',
          branchAddress: 'HDFC BANK LIMITED, 31, CHOWRINGHEE ROAD, KOLKATA - 700 016',
        },
        {
          bank: 'STATE BANK OF INDIA (SBI)',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '30333034143',
        },
        {
          bank: 'ICICI BANK',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '083701000588',
        },
        {
          bank: 'BANK OF BARODA (BOB)',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '30620100002331',
        },
        {
          bank: 'CANARA BANK',
          accountType: 'SAVINGS ACCOUNT',
          accountNumber: '0145101050095',
        },
      ],
    },
  ],
  ngoPledge: {
    quote:
      'ALL THE FUNDS GENERATED FROM "NUMEROLOGIC" ARE USED FOR THE WELFARE OF CHILDREN WITH MENTAL RETARDATION, AUTISM, ETC. VIA OUR RESIDENTIAL SCHOOL "MOTHER AND CHILD".',
    organization: 'MOTHER AND CHILD WELFARE AND RESEARCH FOUNDATION INDIA',
    description:
      'MOTHER AND CHILD is a NON-PROFIT secular organization dedicated to socio-economic change in India, by fighting poverty, ignorance and apathy, offering free health care and specialized and technical education for those who need it, in the belief that education is a critical requisite for socio-economic change, regardless of race, class, culture or religion. Currently our Non-Government Organization (NGO) is running a residential cum day care school called "MOTHER AND CHILD" dedicated to educate children with Multiple Disabilities, like Mental Retardation, Slow Learners, Aspergers Syndrome, Cerebral Palsy, Autism, Hearing Impairment, etc. and improves the health and the quality of life of socially disadvantaged people living in Kolkata (Calcutta), Rural West Bengal, and various other parts of India.',
    schoolWebsite: 'http://www.motherandchildschool.com',
  },
};

export const PRICING_SEO: PageMetaOptions = {
  title: 'Consultation Charges & Payment Details | NUMEROLOGIC by Abhhey Kripallani',
  description:
    'View NUMEROLOGIC consultation charges in INR and USD for Name Analysis, Family Consultation, Business Naming, Signature Analysis, Vaastu Shastra, and Horoscopes. All funds support the Mother and Child special school.',
  canonicalPath: '/pricing',
  ogType: 'website',
  keywords: [
    'Numerologic Pricing',
    'Numerology Consultation Charges',
    'Name Analysis Fee',
    'Vaastu Consultation Charges',
    'Business Name Analysis',
    'Signature Analysis Fee',
    'Mother and Child School Kolkata',
  ],
  structuredData: [
    {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'NUMEROLOGIC Consultation Charges',
      url: 'https://www.numerologic.co.in/pricing',
      description:
        'Consultation fees for Numerology, Graphology, Vaastu Shastra, and Horoscope reports by Dr. Abhaey A Kripalani (Abhhey Kripallani).',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.numerologic.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://www.numerologic.co.in/pricing' },
      ],
    },
  ],
};
