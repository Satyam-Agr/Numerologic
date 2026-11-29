import { useCallback, useEffect, useState } from 'react';
import { PRICING_SEED_DATA } from '@/data/pricingData';
import { TESTIMONIALS_SEED_DATA } from '@/data/testimonialsData';
import {
  CMS_API_BASE_URL,
  fetchPricingCatalog,
  fetchTestimonialsCatalog,
  normalizePricingCatalog,
  normalizeTestimonialsCatalog,
} from '@/services/contentClient';
import type {
  ContentResourceState,
  PricingCatalogData,
  TestimonialsCatalogData,
} from '@/types';

function useContentResource<T extends { source: 'api' | 'seed' }>(
  initialData: T,
  fetcher: (signal?: AbortSignal) => Promise<T>
): ContentResourceState<T> {
  const hasRemoteApi = Boolean(CMS_API_BASE_URL);
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState<boolean>(hasRemoteApi);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  const refresh = useCallback(() => {
    setVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    if (!hasRemoteApi) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetcher(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error ? err.message : 'Unable to load latest content right now.';
        setError(message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [fetcher, hasRemoteApi, version]);

  return {
    data: hasRemoteApi ? data : initialData,
    loading,
    error,
    source: hasRemoteApi ? data.source : initialData.source,
    refresh,
  };
}

export function usePricingCatalog(): ContentResourceState<PricingCatalogData> {
  return useContentResource(
    normalizePricingCatalog(PRICING_SEED_DATA, 'seed'),
    fetchPricingCatalog
  );
}

export function useTestimonialsCatalog(): ContentResourceState<TestimonialsCatalogData> {
  return useContentResource(
    normalizeTestimonialsCatalog(TESTIMONIALS_SEED_DATA, 'seed'),
    fetchTestimonialsCatalog
  );
}
