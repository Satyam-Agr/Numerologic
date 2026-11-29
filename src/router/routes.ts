/**
 * Canonical site routes aligned with `.agents/skills/project-memory/references/site-architecture.md`.
 */
export const ROUTES = {
  home: '/',
  numbers: '/numbers',
  services: '/services',
  serviceDetail: '/services/:slug',
  testimonials: '/testimonials',
  pricing: '/pricing',
  contact: '/contact',
  blog: '/blog',
  blogPost: '/blog/:slug',
  privacy: '/privacy',
  terms: '/terms',
  numbersLegacyAlias: '/blog/good-and-bad-effects-of-numbers',
} as const;
