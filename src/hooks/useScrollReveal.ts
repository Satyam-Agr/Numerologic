import { useEffect, useState } from 'react';

/**
 * Progressive scroll-appear animation controller.
 * Uses IntersectionObserver for smooth one-shot staggered reveals across all pages,
 * automatically respecting `prefers-reduced-motion: reduce`.
 */
export function useScrollReveal(
  selector = '.scroll-reveal',
  forceObserver = false,
  depKey = ''
) {
  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const rafId = window.requestAnimationFrame(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const supportsNative =
        !forceObserver &&
        typeof CSS !== 'undefined' &&
        CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

      const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
      if (nodes.length === 0) return;

      if (prefersReduced || supportsNative || !('IntersectionObserver' in window)) {
        nodes.forEach((node) => {
          node.classList.remove('is-reveal-pending');
          node.classList.add('is-visible');
        });
        return;
      }

      nodes.forEach((node) => {
        if (!node.classList.contains('is-visible')) {
          node.classList.add('is-reveal-pending');
        }
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              entry.target.classList.remove('is-reveal-pending');
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -2% 0px', threshold: 0.01 }
      );

      nodes.forEach((node) => {
        if (!node.classList.contains('is-visible')) {
          observer?.observe(node);
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [selector, forceObserver, depKey]);
}

/**
 * Tracks which section ID is currently centered in the viewport for subtle chapter indicators.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    if (!('IntersectionObserver' in window) || sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
