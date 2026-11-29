import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { scrollElementIntoView, scrollToTop } from '@/utils/dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { Preloader } from './Preloader';

export function RootLayout() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef<string>(pathname);
  const mainRef = useRef<HTMLElement>(null);

  useScrollReveal('.scroll-reveal', true, pathname);

  useEffect(() => {
    const isRouteChange = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (hash) {
      const rafId = window.requestAnimationFrame(() => {
        scrollElementIntoView(hash.slice(1));
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    scrollToTop(isRouteChange);

    if (isRouteChange) {
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Preloader />
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <div key={pathname} className="page-transition">
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
