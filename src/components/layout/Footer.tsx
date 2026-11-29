import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandMark } from '@/components/ui/BrandMark';
import { ROUTES } from '@/router/routes';
import type { FormStatus } from '@/types';
import { scrollElementIntoView, scrollToTop } from '@/utils/dom';
import { isValidEmail, submitRecord } from '@/utils/storage';

export function Footer() {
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
  const isPrivacy = pathname === ROUTES.privacy;
  const isTerms = pathname === ROUTES.terms;

  const scrollTopIfCurrent = (isCurrent: boolean) => {
    if (isCurrent) scrollToTop();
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
            <BrandMark />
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
              Numbers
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
              href="mailto:numerologic@gmail.com"
              className="footer__link footer__link--accent"
            >
              Email: numerologic@gmail.com
            </a>
            <a
              href="https://www.instagram.com/numerologic.in"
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
                if (isHome) scrollElementIntoView('booking');
              }}
            >
              Book a Consultation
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
            <Link
              to={ROUTES.privacy}
              viewTransition={!isPrivacy}
              className="footer__legal-btn"
              onClick={() => scrollTopIfCurrent(isPrivacy)}
            >
              PRIVACY
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to={ROUTES.terms}
              viewTransition={!isTerms}
              className="footer__legal-btn"
              onClick={() => scrollTopIfCurrent(isTerms)}
            >
              TERMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
