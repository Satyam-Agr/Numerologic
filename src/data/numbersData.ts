import type { PageMetaOptions } from '@/hooks/usePageMeta';
import type { NumberProfile, NumberValue } from '@/types';

export interface NumberBarItem {
  value: NumberValue;
  size: 'sm' | 'md' | 'lg' | 'xl';
  tone: 'default' | 'accent' | 'muted';
  hint: string;
}

export const NUMBER_BAR_ITEMS: readonly NumberBarItem[] = [
  { value: 1, size: 'sm', tone: 'default', hint: 'Pioneer' },
  { value: 2, size: 'md', tone: 'default', hint: 'Diplomat' },
  { value: 3, size: 'sm', tone: 'accent', hint: 'Inspirer' },
  { value: 4, size: 'md', tone: 'default', hint: 'Builder' },
  { value: 5, size: 'sm', tone: 'default', hint: 'Innovator' },
  { value: 6, size: 'lg', tone: 'muted', hint: 'Nurturer' },
  { value: 7, size: 'md', tone: 'default', hint: 'Seeker' },
  { value: 8, size: 'lg', tone: 'default', hint: 'Strategist' },
  { value: 9, size: 'xl', tone: 'accent', hint: 'Visionary' },
];

export const NUMBER_PROFILES: readonly NumberProfile[] = [
  {
    number: 1,
    archetype: 'The Pioneer & Executive Leader',
    shortLabel: 'Pioneer',
    positiveTraits:
      'Denotes an original, decisive executive with strong administrative and promotional drive. Ambitious, self-reliant, and inventive, Number 1 excels at initiating bold ventures, solving problems creatively, and building achievement on personal merit.',
    challengingTraits:
      'When over-emphasized, Number 1 can tip into egotism, impatience, or a self-centered urge to dominate. Pushing to be first at the expense of others creates unnecessary isolation and friction.',
    growthTip:
      'Pair your decisive courage with active listening; true leadership inspires rather than overpowers.',
  },
  {
    number: 2,
    archetype: 'The Diplomat & Peacemaker',
    shortLabel: 'Diplomat',
    positiveTraits:
      'Equips you to work seamlessly with others as a mediator, facilitator, and trusted partner. Modest, tactful, and attentive to detail, Number 2 reads emotional undercurrents skillfully and guides group dynamics smoothly without demanding the spotlight.',
    challengingTraits:
      'Excessive 2 energy can produce hypersensitivity, shyness, self-doubt, or reluctance to assert healthy boundaries. When discouraged, a shadow 2 may slip into apathy or allow important details to slide.',
    growthTip:
      'Honor your diplomatic gift while voicing your own needs and convictions clearly and confidently.',
  },
  {
    number: 3,
    archetype: 'The Communicator & Inspirer',
    shortLabel: 'Inspirer',
    positiveTraits:
      'A vibrant expression centered on words, presentation, and upliftment—producing gifted writers, speakers, teachers, entertainers, and persuasive voices. Optimistic and socially magnetic, Number 3 motivates others and brightens every room.',
    challengingTraits:
      'The shadow side of 3 is scattering energy across too many interests, slipping into superficiality, or dwelling on trivial distractions instead of seeing meaningful creative work through to completion.',
    growthTip:
      'Channel your natural enthusiasm into disciplined creative output so your talent bears lasting fruit.',
  },
  {
    number: 4,
    archetype: 'The Builder & Master Organizer',
    shortLabel: 'Builder',
    positiveTraits:
      'Order, service, reliability, and management form the bedrock of Number 4. Practical, sincere, and tireless, you see complex projects through with precision—shining in engineering, craftsmanship, medicine, music, and structured enterprise.',
    challengingTraits:
      'Overloaded 4 energy can breed rigidity, stubbornness, narrow routines, or a heavy sense of restriction under duty. Guard against becoming overly dogmatic or so buried in details that you miss the bigger picture.',
    growthTip:
      'Celebrate your dependability while welcoming fresh perspectives and occasional spontaneity into your routine.',
  },
  {
    number: 5,
    archetype: 'The Versatile Innovator',
    shortLabel: 'Innovator',
    positiveTraits:
      'Endows multi-talented adaptability, quick analytical wit, and magnetic communication. Driven by constructive freedom, Number 5 navigates change effortlessly, persuades with ease, and excels in sales, media, travel, and fast-moving arenas.',
    challengingTraits:
      'Restlessness and impatience can prevent you from finishing promising projects. Resenting routine or reacting impulsively without reflection risks repeating avoidable mistakes and scattering your natural talents.',
    growthTip:
      'Anchor your love of freedom with selective focus so your versatility matures into lasting mastery.',
  },
  {
    number: 6,
    archetype: 'The Nurturer & Harmonizer',
    shortLabel: 'Nurturer',
    positiveTraits:
      'Radiates responsibility, warmth, artistic sensitivity, and community care. Conscientious, open, and deeply supportive, Number 6 heals disharmony and makes an exemplary parent, counselor, educator, or steward of family and social welfare.',
    challengingTraits:
      'Excessive 6 energy can lead to over-worrying, perfectionistic self-sacrifice, or crossing the thin line between caring support and over-involvement—quietly neglecting your own individuality in the process.',
    growthTip:
      'Support loved ones with healthy boundaries while continuing to nurture your own personal aspirations.',
  },
  {
    number: 7,
    archetype: 'The Seeker & Deep Analyst',
    shortLabel: 'Seeker',
    positiveTraits:
      'Defined by incisive observation, logic, introspection, and a tireless quest for truth. Whether mastering science, technology, philosophy, teaching, or spiritual inquiry, Number 7 pursues depth with poise and matures into serene wisdom.',
    challengingTraits:
      'Extreme introversion can create mistrust, aloofness, intolerance, or discomfort when navigating raw emotions. Guard against becoming overly critical or isolating yourself from supportive allies and friends.',
    growthTip:
      'Balance solitary study with open-hearted trust and steady patience for everyday human imperfection.',
  },
  {
    number: 8,
    archetype: 'The Strategist & Wealth Builder',
    shortLabel: 'Strategist',
    positiveTraits:
      'Superbly equipped for executive management, commercial judgment, and material stewardship. Ambitious, realistic, dependable, and an astute judge of character, Number 8 plans and completes major enterprises with remarkable stamina and poise.',
    challengingTraits:
      'Unchecked ambition can harden into rigidity, intolerance, impatience, or an over-fixation on status and material gain at the quiet expense of close relationships, empathy, and inner peace.',
    growthTip:
      'Measure true success not only by material attainment, but also by fairness, generosity, and balance.',
  },
  {
    number: 9,
    archetype: 'The Humanitarian & Visionary',
    shortLabel: 'Visionary',
    positiveTraits:
      'Rooted in compassion, broad-minded empathy, and high artistic imagination. Naturally inclined toward teaching, counseling, mentorship, and humanitarian causes, Number 9 inspires others through generosity, emotional depth, and selfless service.',
    challengingTraits:
      'When its humanitarian purpose is ignored, a shadow 9 can turn surprisingly self-centered, detached, or emotionally unavailable—losing touch with the deep empathy that gives this number its greatest strength.',
    growthTip:
      'Engage actively in work that uplifts others; meaningful service unlocks your deepest creativity and fulfillment.',
  },
];

export const NUMBERS_SEO: PageMetaOptions = {
  title: 'Good & Bad Effects of Numbers 1–9 (Expression Traits Guide) — NUMEROLOGIC',
  description:
    'Explore the positive strengths, shadow challenges, and growth guidance for Expression Numbers 1 through 9 in numerology by Dr. Abhaey A Kripalani.',
  canonicalPath: '/numbers',
  ogType: 'article',
  keywords: [
    'Good and Bad Effects of Numbers',
    'Expression Numbers 1 to 9',
    'Positive Negative Numerology Traits',
    'Numerology Personality Guide',
    'NUMEROLOGIC',
  ],
  structuredData: [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Good & Challenging Effects of Numbers 1–9 (Expression Traits Guide)',
      description:
        'Explore the positive strengths and shadow challenges of Expression Numbers 1 through 9 in numerology, with balanced guidance for personal growth.',
      author: {
        '@type': 'Person',
        name: 'Dr. Abhaey A Kripalani',
        alternateName: 'Abhhey Kripallani',
      },
      publisher: {
        '@type': 'Organization',
        name: 'NUMEROLOGIC',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.numerologic.co.in/numerologic-logo.jpeg',
        },
      },
      mainEntityOfPage: 'https://www.numerologic.co.in/numbers',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.numerologic.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Numbers 1–9', item: 'https://www.numerologic.co.in/numbers' },
      ],
    },
  ],
};
