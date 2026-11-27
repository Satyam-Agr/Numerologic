import { PRICING_SEED_DATA } from '@/data/pricingData';
import { TESTIMONIALS_SEED_DATA } from '@/data/testimonialsData';
import type {
  PricingCatalogData,
  PricingCategory,
  TestimonialItem,
  TestimonialsCatalogData,
} from '@/types';

/**
 * Future Dashboard CMS API base URL.
 * Leave `VITE_CMS_API_BASE_URL` unset until the backend dashboard API is built;
 * when configured, the frontend will fetch live editable pricing and testimonials
 * from `${CMS_API_BASE_URL}/pricing` and `${CMS_API_BASE_URL}/testimonials`
 * without requiring any UI component rewrites.
 */
export const CMS_API_BASE_URL = (import.meta.env.VITE_CMS_API_BASE_URL ?? '').replace(/\/+$/, '');

export const CMS_ENDPOINTS = {
  pricing: `${CMS_API_BASE_URL}/pricing`,
  testimonials: `${CMS_API_BASE_URL}/testimonials`,
} as const;

function sortByOrder<T extends { displayOrder?: number }>(list: readonly T[]): T[] {
  return [...list].sort(
    (a, b) => (a.displayOrder ?? Number.MAX_SAFE_INTEGER) - (b.displayOrder ?? Number.MAX_SAFE_INTEGER)
  );
}

/**
 * Normalizes a pricing response from either the future dashboard API or local seed:
 * filters out inactive items/empty categories and respects `displayOrder`.
 */
export function normalizePricingCatalog(
  raw: Partial<PricingCatalogData> | null | undefined,
  source: 'api' | 'seed'
): PricingCatalogData {
  const categoriesSource = Array.isArray(raw?.categories)
    ? raw.categories
    : PRICING_SEED_DATA.categories;

  const categories: PricingCategory[] = sortByOrder(categoriesSource)
    .map((category) => ({
      ...category,
      items: sortByOrder(category.items ?? []).filter((item) => item.active !== false),
    }))
    .filter((category) => category.items.length > 0);

  return {
    categories,
    paymentInstructions: raw?.paymentInstructions ?? PRICING_SEED_DATA.paymentInstructions,
    beneficiaries:
      Array.isArray(raw?.beneficiaries) && raw.beneficiaries.length > 0
        ? raw.beneficiaries
        : PRICING_SEED_DATA.beneficiaries,
    ngoPledge: raw?.ngoPledge ?? PRICING_SEED_DATA.ngoPledge,
    pendingClientUpdate:
      source === 'api' ? Boolean(raw?.pendingClientUpdate) : PRICING_SEED_DATA.pendingClientUpdate,
    updatedAt: raw?.updatedAt,
    source,
  };
}

/**
 * Normalizes a testimonials response from either the future dashboard API or local seed:
 * filters unpublished drafts and sorts by `displayOrder`.
 */
export function normalizeTestimonialsCatalog(
  raw: Partial<TestimonialsCatalogData> | TestimonialItem[] | null | undefined,
  source: 'api' | 'seed'
): TestimonialsCatalogData {
  const isArrayPayload = Array.isArray(raw);
  const rawItems = isArrayPayload ? raw : Array.isArray(raw?.items) ? raw.items : TESTIMONIALS_SEED_DATA.items;

  const items = sortByOrder(rawItems).filter(
    (item) => item.published !== false && item.quote.trim().length > 0
  );

  return {
    items,
    isDemoData: source === 'api' ? (isArrayPayload ? false : Boolean(raw?.isDemoData)) : true,
    updatedAt: isArrayPayload ? undefined : raw?.updatedAt,
    source,
  };
}

export async function fetchPricingCatalog(signal?: AbortSignal): Promise<PricingCatalogData> {
  if (!CMS_API_BASE_URL) {
    return normalizePricingCatalog(PRICING_SEED_DATA, 'seed');
  }

  const response = await fetch(CMS_ENDPOINTS.pricing, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Pricing API responded with status ${response.status}`);
  }

  const payload = (await response.json()) as Partial<PricingCatalogData>;
  return normalizePricingCatalog(payload, 'api');
}

export async function fetchTestimonialsCatalog(
  signal?: AbortSignal
): Promise<TestimonialsCatalogData> {
  if (!CMS_API_BASE_URL) {
    return normalizeTestimonialsCatalog(TESTIMONIALS_SEED_DATA, 'seed');
  }

  const response = await fetch(CMS_ENDPOINTS.testimonials, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Testimonials API responded with status ${response.status}`);
  }

  const payload = (await response.json()) as
    | Partial<TestimonialsCatalogData>
    | TestimonialItem[];
  return normalizeTestimonialsCatalog(payload, 'api');
}
