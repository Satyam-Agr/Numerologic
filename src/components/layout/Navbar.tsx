import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ROUTES } from '@/router/routes';

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.home;
  const isNumbers =
    pathname === ROUTES.numbers || pathname === ROUTES.numbersLegacyAlias;
  const isServices =
    pathname === ROUTES.services || pathname.startsWith(`${ROUTES.services}/`);
  const isTestimonials = pathname === ROUTES.testimonials;
  const isPricing = pathname === ROUTES.pricing;

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }

    const SCROLL_THRESHOLD = 24;
    const syncScrolled = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    syncScrolled();
    window.addEventListener('scroll', syncScrolled, { passive: true });
    return () => window.removeEventListener('scroll', syncScrolled);
  }, [isHome]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
    return () => document.body.classList.remove('nav-open');
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleSamePageTop = (isCurrent: boolean) => {
    closeMenu();
    if (isCurrent) {
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    }
  };

  const handleHomeSection = (sectionId: string) => {
    closeMenu();
    if (isHome) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: getScrollBehavior(),
        block: 'start',
      });
    }
  };

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`} id="navbar">
      <div className="navbar__inner">
        <Link
          to={ROUTES.home}
          viewTransition={!isHome}
          className="navbar__logo"
          onClick={() => handleSamePageTop(isHome)}
        >
          <div className="logo-badge-small">
            <img
              className="logo-image-small"
              src="/numerologic-logo.jpeg"
              alt="Numerologic by Abhhey Kripallani"
              width={40}
              height={40}
            />
          </div>
          <div className="navbar__logo-text">
            <span className="navbar__brand">NUMEROLOGIC</span>
            <span className="navbar__sub">BY ABHHEY KRIPALLANI</span>
          </div>
        </Link>

        <nav
          className={`navbar__nav${menuOpen ? ' open' : ''}`}
          id="navMenu"
          aria-label="Primary navigation"
        >
          <NavLink
            to={ROUTES.home}
            end
            viewTransition={!isHome}
            className="navbar__link"
            onClick={() => handleSamePageTop(isHome)}
          >
            HOME
          </NavLink>
          {isHome ? (
            <>
              <Link
                to="/#about"
                className="navbar__link"
                onClick={() => handleHomeSection('about')}
              >
                NUMBERS
              </Link>
              <Link
                to="/#readings"
                className="navbar__link"
                onClick={() => handleHomeSection('readings')}
              >
                SERVICES
              </Link>
              <Link
                to="/#testimonials"
                className="navbar__link"
                onClick={() => handleHomeSection('testimonials')}
              >
                TESTIMONIALS
              </Link>
            </>
          ) : (
            <>
              <NavLink
                to={ROUTES.numbers}
                viewTransition={!isNumbers}
                className="navbar__link"
                onClick={() => handleSamePageTop(isNumbers)}
              >
                NUMBERS
              </NavLink>
              <NavLink
                to={ROUTES.services}
                viewTransition={!isServices}
                className="navbar__link"
                onClick={() => handleSamePageTop(isServices)}
              >
                SERVICES
              </NavLink>
              <NavLink
                to={ROUTES.testimonials}
                viewTransition={!isTestimonials}
                className="navbar__link"
                onClick={() => handleSamePageTop(isTestimonials)}
              >
                TESTIMONIALS
              </NavLink>
            </>
          )}
          <NavLink
            to={ROUTES.pricing}
            viewTransition={!isPricing}
            className="navbar__link"
            onClick={() => handleSamePageTop(isPricing)}
          >
            PRICING
          </NavLink>
          <Link
            to="/#booking"
            viewTransition={!isHome}
            className="navbar__cta"
            onClick={() => handleHomeSection('booking')}
          >
            BOOK A READING
          </Link>
        </nav>

        <button
          ref={hamburgerRef}
          type="button"
          className={`navbar__hamburger${menuOpen ? ' active' : ''}`}
          id="hamburger"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="navMenu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
