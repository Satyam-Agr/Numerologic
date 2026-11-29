import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/ui/PageHero';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { LEGAL_CONTACT, LEGAL_DOCUMENTS, LEGAL_SEO } from '@/data/legalData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';
import type { LegalDocumentKey } from '@/types';
import './legal.css';

interface LegalPageProps {
  documentKey: LegalDocumentKey;
}

export function LegalPage({ documentKey }: LegalPageProps) {
  usePageMeta(LEGAL_SEO[documentKey]);

  const doc = LEGAL_DOCUMENTS[documentKey];
  const isPrivacy = documentKey === 'privacy';
  const siblingRoute = isPrivacy ? ROUTES.terms : ROUTES.privacy;
  const siblingLabel = isPrivacy ? 'Read Terms of Service' : 'Read Privacy Policy';

  return (
    <div className="legal-page">
      <ScrollProgress />

      <PageHero
        kicker={doc.kicker}
        title={
          <>
            {doc.title} <em>{doc.accentWord}</em>
          </>
        }
        subtitle={doc.summary}
      >
        <div
          className="legal-hero__bar scroll-reveal"
          style={{ '--reveal-delay': '240ms' } as CSSProperties}
        >
          <p className="legal-hero__meta">{doc.effectiveDateLabel}</p>

          <nav className="legal-hero__switch" aria-label="Legal documents">
            <Link
              to={ROUTES.privacy}
              viewTransition={!isPrivacy}
              className={`legal-hero__switch-link${isPrivacy ? ' is-active' : ''}`}
              aria-current={isPrivacy ? 'page' : undefined}
            >
              Privacy Policy
            </Link>
            <span className="legal-hero__switch-sep" aria-hidden="true">
              ·
            </span>
            <Link
              to={ROUTES.terms}
              viewTransition={isPrivacy}
              className={`legal-hero__switch-link${!isPrivacy ? ' is-active' : ''}`}
              aria-current={!isPrivacy ? 'page' : undefined}
            >
              Terms of Service
            </Link>
          </nav>
        </div>
      </PageHero>

      <section className="legal-body" aria-label={`${doc.title} ${doc.accentWord}`}>
        <div className="legal-body__inner">
          {doc.pendingClientReview && (
            <aside className="legal-review-banner scroll-reveal" role="note">
              <span className="legal-review-banner__title">
                Draft Document · Pending Client Legal Review
              </span>
              <p>{doc.reviewNotice}</p>
            </aside>
          )}

          <div className="legal-grid">
            <aside className="legal-toc scroll-reveal" aria-label="On this page">
              <h2 className="legal-toc__title">Contents</h2>
              <ol className="legal-toc__list">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="legal-toc__link">
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>

            <article className="legal-article">
              {doc.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="legal-section scroll-reveal"
                  aria-labelledby={`${section.id}-heading`}
                >
                  <h2 id={`${section.id}-heading`} className="legal-section__heading">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="legal-section__para">
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="legal-section__list">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <aside
                className="legal-contact-card scroll-reveal"
                aria-labelledby="legal-contact-heading"
              >
                <p className="legal-contact-card__kicker">QUESTIONS &amp; REQUESTS</p>
                <h2 id="legal-contact-heading" className="legal-contact-card__heading">
                  Contact {LEGAL_CONTACT.brand}
                </h2>
                <address className="legal-contact-card__details">
                  <strong>{LEGAL_CONTACT.founder}</strong>
                  <br />
                  {LEGAL_CONTACT.headOffice}
                  <br />
                  Email:{' '}
                  <a href={`mailto:${LEGAL_CONTACT.primaryEmail}`}>
                    {LEGAL_CONTACT.primaryEmail}
                  </a>{' '}
                  &middot;{' '}
                  <a href={`mailto:${LEGAL_CONTACT.secondaryEmail}`}>
                    {LEGAL_CONTACT.secondaryEmail}
                  </a>
                  <br />
                  Appointment Policy: {LEGAL_CONTACT.appointmentPolicy}
                </address>
                <div className="legal-contact-card__actions">
                  <Link to="/#booking" viewTransition className="legal-contact-card__btn">
                    Book a Consultation
                  </Link>
                  <Link
                    to={siblingRoute}
                    viewTransition
                    className="legal-contact-card__link"
                  >
                    {siblingLabel}
                  </Link>
                </div>
              </aside>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
