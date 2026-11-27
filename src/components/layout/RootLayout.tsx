import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { Preloader } from './Preloader';
import { Modal } from '@/components/ui/Modal';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const REVEAL_SELECTOR =
  '.scroll-reveal, .home-reveal, .service-reveal, .pricing-reveal, .testimonial-reveal';

export function RootLayout() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef<string>(pathname);
  const mainRef = useRef<HTMLElement>(null);

  useScrollReveal(REVEAL_SELECTOR, true, pathname);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';
    const isRouteChange = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (hash) {
      const rafId = window.requestAnimationFrame(() => {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior, block: 'start' });
        }
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    window.scrollTo({
      top: 0,
      behavior: isRouteChange ? 'auto' : behavior,
    });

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
      <Modal />
    </>
  );
}
