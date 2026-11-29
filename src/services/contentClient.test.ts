import { describe, expect, it, vi } from 'vitest';
import {
  fetchPricingCatalog,
  fetchTestimonialsCatalog,
  normalizePricingCatalog,
  normalizeTestimonialsCatalog,
} from './contentClient';
import type { PricingCategory, TestimonialItem } from '@/types';

describe('contentClient normalization & seed fallback', () => {
  describe('normalizePricingCatalog', () => {
    it('sorts categories and items by displayOrder, filters inactive items, and drops empty categories', () => {
      const mockCategories: PricingCategory[] = [
        {
          id: 'cat-b',
          group: 'Second Category',
          displayOrder: 2,
          items: [
            {
              id: 'item-late',
              serviceName: 'LATE',
              displayName: 'Late Item',
              priceINR: 5000,
              priceUSD: 120,
              relatedServiceRoute: '/services',
              bookingService: 'Vaastu Shastra',
              active: true,
              displayOrder: 2,
            },
            {
              id: 'item-hidden',
              serviceName: 'HIDDEN',
              displayName: 'Inactive Item',
              priceINR: 1000,
              priceUSD: 25,
              relatedServiceRoute: '/services',
              bookingService: 'Vaastu Shastra',
              active: false,
              displayOrder: 1,
            },
            {
              id: 'item-early',
              serviceName: 'EARLY',
              displayName: 'Early Item',
              priceINR: 3000,
              priceUSD: 75,
              relatedServiceRoute: '/services',
              bookingService: 'Vaastu Shastra',
              active: true,
              displayOrder: 1,
            },
          ],
        },
        {
          id: 'cat-empty',
          group: 'All Inactive',
          displayOrder: 1,
          items: [
            {
              id: 'only-inactive',
              serviceName: 'OFF',
              displayName: 'Disabled',
              priceINR: 0,
              priceUSD: 0,
              relatedServiceRoute: '/services',
              bookingService: 'Vaastu Shastra',
              active: false,
            },
          ],
        },
        {
          id: 'cat-a',
          group: 'First Category',
          displayOrder: 0,
          items: [
            {
              id: 'item-first',
              serviceName: 'FIRST',
              displayName: 'First Item',
              priceINR: 9100,
              priceUSD: 199,
              relatedServiceRoute: '/services',
              bookingService: 'Indian (Chaldean) Numerology',
            },
          ],
        },
      ];

      const result = normalizePricingCatalog({ categories: mockCategories }, 'api');

      expect(result.source).toBe('api');
      expect(result.categories.map((c) => c.id)).toEqual(['cat-a', 'cat-b']);
      expect(result.categories[1].items.map((i) => i.id)).toEqual([
        'item-early',
        'item-late',
      ]);
      expect(result.pendingClientUpdate).toBe(false);
    });

    it('falls back to seed categories when raw payload is null or incomplete', () => {
      const result = normalizePricingCatalog(null, 'seed');
      expect(result.source).toBe('seed');
      expect(result.categories).toHaveLength(3);
      expect(result.pendingClientUpdate).toBe(true);
    });
  });

  describe('normalizeTestimonialsCatalog', () => {
    const sampleItems: TestimonialItem[] = [
      {
        id: 't-2',
        authorName: 'Second Author',
        serviceTag: 'Vaastu Shastra',
        quote: 'Thoughtful guidance.',
        featured: false,
        published: true,
        displayOrder: 2,
      },
      {
        id: 't-draft',
        authorName: 'Draft Author',
        serviceTag: 'Vaastu Shastra',
        quote: 'Unpublished draft.',
        featured: false,
        published: false,
        displayOrder: 0,
      },
      {
        id: 't-blank',
        authorName: 'Blank Quote',
        serviceTag: 'Vaastu Shastra',
        quote: '    ',
        featured: false,
        published: true,
        displayOrder: 0,
      },
      {
        id: 't-1',
        authorName: 'First Author',
        serviceTag: 'Indian (Chaldean) Numerology',
        quote: 'Clear and practical reading.',
        featured: true,
        published: true,
        displayOrder: 1,
      },
    ];

    it('filters unpublished or blank items, sorts by displayOrder, and marks API arrays as live data', () => {
      const result = normalizeTestimonialsCatalog(sampleItems, 'api');

      expect(result.source).toBe('api');
      expect(result.isDemoData).toBe(false);
      expect(result.items.map((i) => i.id)).toEqual(['t-1', 't-2']);
    });

    it('marks seed catalogs with isDemoData = true', () => {
      const result = normalizeTestimonialsCatalog(undefined, 'seed');

      expect(result.source).toBe('seed');
      expect(result.isDemoData).toBe(true);
      expect(result.items.length).toBeGreaterThan(0);
    });
  });

  describe('fetchPricingCatalog & fetchTestimonialsCatalog (no remote API configured)', () => {
    it('serves normalized local seeds cleanly without calling fetch', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch');

      const pricing = await fetchPricingCatalog();
      const testimonials = await fetchTestimonialsCatalog();

      expect(fetchSpy).not.toHaveBeenCalled();
      expect(pricing.source).toBe('seed');
      expect(pricing.categories).toHaveLength(3);
      expect(testimonials.source).toBe('seed');
      expect(testimonials.items.length).toBeGreaterThan(0);
    });
  });
});
