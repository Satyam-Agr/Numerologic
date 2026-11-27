import { useEffect } from 'react';

const SITE_ORIGIN = 'https://www.numerologic.co.in';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/numerologic-logo.jpeg`;

export interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function usePageMeta({
  title,
  description,
  canonicalPath,
  keywords,
  ogType = 'website',
  noIndex = false,
  structuredData,
}: PageMetaOptions) {
  useEffect(() => {
    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    if (keywords && keywords.length > 0) {
      upsertMeta('name', 'keywords', keywords.join(', '));
    }

    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'NUMEROLOGIC by Abhhey Kripallani');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', DEFAULT_IMAGE);

    // Twitter / X Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', DEFAULT_IMAGE);

    // Page-level JSON-LD Structured Data
    const existingScript = document.head.querySelector<HTMLScriptElement>(
      'script[data-page-schema="true"]'
    );
    if (structuredData) {
      const script = existingScript ?? document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-schema', 'true');
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, canonicalPath, keywords, ogType, noIndex, structuredData]);
}
