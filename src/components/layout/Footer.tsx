import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useModal } from '@/context/ModalContext';
import { ROUTES } from '@/router/routes';
import type { FormStatus } from '@/types';
import { isValidEmail, submitRecord } from '@/utils/storage';

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function Footer() {
  const { openModal } = useModal();
  const { pathname } = useLocation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<FormStatus>({ message: '', kind: '' });
  const inputRef = useRef<HTMLInputElement>(null);
  const currentYear = new Date().getFullYear();

  const isHome = pathname === ROUTES.home;
  const isNumbers =
    pathname === ROUTES.numbers || pathname === ROUTES.numbersLegacyAlias;
  const isServices =
    pathname === ROUTES.services || pathname.startsWith(`${ROUTES.services}/`);
  const isTestimonials = pathname === ROUTES.testimonials;
  const isPricing = pathname === ROUTES.pricing;

  const scrollTopIfCurrent = (isCurrent: boolean) => {
    if (isCurrent) {
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!isValidEmail(trimmed)) {
      setStatus({ message: 'Please enter a valid email address.', kind: 'error' });
      inputRef.current?.focus();
      return;
    }

    try {
      await submitRecord('subscribers', { email: trimmed });
      setEmail('');
      setStatus({ message: 'Thank you — you are on the list.', kind: 'success' });
    } catch {
      setStatus({
        message: 'Could not subscribe right now. Please try again.',
        kind: 'error',
      });
    }
  };

  const statusPrefix =
    status.kind === 'error' ? '⚠ ' : status.kind === 'success' ? '✓ ' : '';

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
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
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">PAGES</h3>
            <Link
              to={ROUTES.home}
              viewTransition={!isHome}
              className="footer__link"
              onClick={() => scrollTopIfCurrent(isHome)}
            >
              Home
            </Link>
            <Link
              to={ROUTES.numbers}
              viewTransition={!isNumbers}
              className="footer__link"
              onClick={() => scrollTopIfCurrent(isNumbers)}
            >
              Numbers 1–9
            </Link>
            <Link
              to={ROUTES.services}
              viewTransition={!isServices}
              className="footer__link"
              onClick={() => scrollTopIfCurrent(isServices)}
            >
              Services
            </Link>
            <Link
              to={ROUTES.testimonials}
              viewTransition={!isTestimonials}
              className="footer__link"
              onClick={() => scrollTopIfCurrent(isTestimonials)}
            >
              Testimonials
            </Link>
            <Link
              to={ROUTES.pricing}
              viewTransition={!isPricing}
              className="footer__link"
              onClick={() => scrollTopIfCurrent(isPricing)}
            >
              Pricing
            </Link>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">CONNECT</h3>
            <a
              href="mailto:hello@numerologic.com"
              className="footer__link footer__link--accent"
            >
              Email
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link footer__link--accent"
            >
              Instagram
            </a>
            <Link
              to="/#booking"
              viewTransition={!isHome}
              className="footer__link footer__link--accent"
              onClick={() => {
                if (isHome) {
                  document.getElementById('booking')?.scrollIntoView({
                    behavior: getScrollBehavior(),
                    block: 'start',
                  });
                }
              }}
            >
              Book a Reading
            </Link>
          </div>

          <div className="footer__newsletter">
            <h3 className="footer__col-title">NOTES FROM NUMEROLOGIC</h3>
            <p className="footer__newsletter-heading">
              A little clarity,
              <br />
              sent occasionally.
            </p>
            <form className="footer__form" onSubmit={handleSubmit} noValidate>
              <input
                ref={inputRef}
                type="email"
                placeholder="Your email address"
                className="footer__input"
                name="email"
                autoComplete="email"
                aria-label="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button type="submit" className="footer__submit" aria-label="Subscribe">
                &rarr;
              </button>
            </form>
            <p
              className={`footer__status${status.kind ? ` ${status.kind}` : ''}`}
              role="status"
              aria-live="polite"
            >
              {status.message ? `${statusPrefix}${status.message}` : ''}
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {currentYear} NUMEROLOGIC BY ABHHEY KRIPALLANI</span>
          <div className="footer__bottom-links">
            <button
              type="button"
              className="footer__legal-btn"
              onClick={() => openModal('privacy')}
            >
              PRIVACY
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="footer__legal-btn"
              onClick={() => openModal('terms')}
            >
              TERMS
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
