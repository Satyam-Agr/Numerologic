import { describe, expect, it } from 'vitest';
import { BOOKING_SERVICES, HOME_SERVICES } from './homeData';
import { LEGAL_DOCUMENTS } from './legalData';
import { NUMBER_BAR_ITEMS, NUMBER_PROFILES } from './numbersData';
import {
  formatPriceINR,
  formatPriceUSD,
  PRICING_SEED_DATA,
} from './pricingData';
import { RASHIS } from './rashiData';
import {
  ALLIED_CONSULTATIONS,
  CHALDEAN_CHART,
  PYTHAGOREAN_CHART,
  RAHUKAAL_TABLE,
  SERVICE_HIGHLIGHTS,
} from './servicesData';
import {
  getTestimonialExcerpt,
  VERIFIED_CLIENTELE,
  VERIFIED_PRESS_MENTIONS,
} from './testimonialsData';

describe('Pricing formatters', () => {
  it('formats numeric INR prices using Indian digit grouping', () => {
    expect(formatPriceINR({ priceINR: 9100 })).toBe('Rs. 9,100/-');
    expect(formatPriceINR({ priceINR: 51000 })).toBe('Rs. 51,000/-');
    expect(formatPriceINR({ priceINR: 150000 })).toBe('Rs. 1,50,000/-');
  });

  it('formats numeric USD prices using US digit grouping', () => {
    expect(formatPriceUSD({ priceUSD: 199 })).toBe('US$ 199');
    expect(formatPriceUSD({ priceUSD: 1299 })).toBe('US$ 1,299');
  });

  it('falls back to explicit display strings when numeric prices are non-finite', () => {
    expect(formatPriceINR({ priceINR: Number.NaN, displayINR: 'Custom INR Quote' })).toBe(
      'Custom INR Quote'
    );
    expect(formatPriceUSD({ priceUSD: Number.NaN, displayUSD: 'Custom USD Quote' })).toBe(
      'Custom USD Quote'
    );
    expect(formatPriceINR({ priceINR: Number.NaN })).toBe('');
    expect(formatPriceUSD({ priceUSD: Number.NaN })).toBe('');
  });
});

describe('getTestimonialExcerpt', () => {
  it('returns short quotes unmodified with isTruncated = false', () => {
    const result = getTestimonialExcerpt(
      { quote: 'A calm, grounded consultation.' },
      180
    );
    expect(result).toEqual({
      text: 'A calm, grounded consultation.',
      isTruncated: false,
    });
  });

  it('truncates long quotes cleanly on a word boundary with ellipsis', () => {
    const longQuote =
      'Numerologic walked us through our birth vibrations and business naming options with remarkable clarity, explaining every single compound number and its practical alignment over time.';
    const result = getTestimonialExcerpt({ quote: longQuote }, 80);

    expect(result.isTruncated).toBe(true);
    expect(result.text.endsWith('…')).toBe(true);
    expect(result.text.length).toBeLessThanOrEqual(81);
    expect(result.text).not.toMatch(/[,;:\s—–-]…$/);
  });

  it('honors excerptOverride when provided', () => {
    const result = getTestimonialExcerpt(
      {
        quote: 'A very long full testimonial that goes on for multiple sentences.',
        excerptOverride: 'Short custom summary.',
      },
      180
    );
    expect(result).toEqual({
      text: 'Short custom summary.',
      isTruncated: true,
    });
  });
});

describe('Immutable business & domain data integrity', () => {
  it('preserves all 122 named clients verbatim with expected archival boundaries', () => {
    expect(VERIFIED_CLIENTELE).toHaveLength(122);
    expect(VERIFIED_CLIENTELE[0]).toBe('A & B CORP');
    expect(VERIFIED_CLIENTELE[VERIFIED_CLIENTELE.length - 1]).toBe('ZUMURUDA (DUBAI)');
    expect(new Set(VERIFIED_CLIENTELE).size).toBe(122);
  });

  it('preserves both August 2007 Hindustan Times press records', () => {
    expect(VERIFIED_PRESS_MENTIONS).toHaveLength(2);
    expect(
      VERIFIED_PRESS_MENTIONS.every((m) => m.publication === 'Hindustan Times')
    ).toBe(true);
  });

  it('maintains 4 core disciplines consistently across Home, Services, and Booking', () => {
    expect(HOME_SERVICES).toHaveLength(4);
    expect(SERVICE_HIGHLIGHTS).toHaveLength(4);
    expect(HOME_SERVICES.map((s) => s.slug)).toEqual(
      SERVICE_HIGHLIGHTS.map((s) => s.slug)
    );
    for (const highlight of SERVICE_HIGHLIGHTS) {
      expect(BOOKING_SERVICES).toContain(highlight.bookingValue);
    }
    expect(ALLIED_CONSULTATIONS).toHaveLength(12);
  });

  it('maintains complete 1–9 expression numbers, 12 Rashis, and authentic charts', () => {
    expect(NUMBER_PROFILES.map((p) => p.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(NUMBER_BAR_ITEMS.map((i) => i.value)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(RASHIS).toHaveLength(12);
    for (const rashi of RASHIS) {
      expect(rashi.syllables.length).toBeGreaterThan(0);
      expect(rashi.traits.length).toBeGreaterThan(0);
      expect(rashi.compatible.length).toBeGreaterThan(0);
    }

    // Chaldean numerology holds 9 sacred and maps only 1–8; Pythagorean maps 1–9.
    expect(CHALDEAN_CHART.map((c) => c.num)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(PYTHAGOREAN_CHART.map((c) => c.num)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(RAHUKAAL_TABLE).toHaveLength(7);
  });

  it('preserves pricing categories, 8 packages, and Mother & Child NGO pledge', () => {
    expect(PRICING_SEED_DATA.categories).toHaveLength(3);
    const totalPackages = PRICING_SEED_DATA.categories.reduce(
      (sum, cat) => sum + cat.items.length,
      0
    );
    expect(totalPackages).toBe(8);
    expect(PRICING_SEED_DATA.ngoPledge.schoolWebsite).toBe(
      'http://www.motherandchildschool.com'
    );
    expect(PRICING_SEED_DATA.ngoPledge.organization).toContain('MOTHER AND CHILD');
  });

  it('provides complete Privacy Policy and Terms of Service drafts', () => {
    expect(LEGAL_DOCUMENTS.privacy.sections.length).toBeGreaterThanOrEqual(8);
    expect(LEGAL_DOCUMENTS.terms.sections.length).toBeGreaterThanOrEqual(8);
  });
});
