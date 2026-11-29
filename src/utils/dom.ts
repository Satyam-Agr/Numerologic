export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}

export function scrollToTop(immediate = false): void {
  window.scrollTo({ top: 0, behavior: immediate ? 'auto' : getScrollBehavior() });
}

export function scrollElementIntoView(elementId: string): void {
  document.getElementById(elementId)?.scrollIntoView({
    behavior: getScrollBehavior(),
    block: 'start',
  });
}
