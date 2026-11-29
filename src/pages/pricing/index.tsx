import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { PageClosingCta } from '@/components/ui/PageClosingCta';
import { PageHero } from '@/components/ui/PageHero';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { PRICING_SEO } from '@/data/pricingData';
import { usePricingCatalog } from '@/hooks/useContentResource';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';
import type { PricingCurrency } from '@/types';
import { CurrencyToggle } from './CurrencyToggle';
import { PricingCard } from './PricingCard';
import './pricing.css';

export function PricingPage() {
  usePageMeta(PRICING_SEO);

  const { data, loading, error, refresh } = usePricingCatalog();
  const [currency, setCurrency] = useState<PricingCurrency>('BOTH');

  return (
    <div className="pricing-page">
      <ScrollProgress />

      <PageHero
        kicker="CONSULTATIONS & FEES"
        title={
          <>
            Transparent fees, <em>meaningful purpose.</em>
          </>
        }
        subtitle="All funds generated from NUMEROLOGIC support the welfare and specialized education of children with multiple disabilities through our residential school “MOTHER AND CHILD”."
      >
        <div
          className="pricing-hero__bar scroll-reveal"
          style={{ '--reveal-delay': '240ms' } as CSSProperties}
        >
          <CurrencyToggle currency={currency} onChange={setCurrency} />

          <div className="pricing-hero__anchors">
            <a href="#consultation-fees" className="pricing-hero__jump">
              Fee Schedule
            </a>
            <span aria-hidden="true">·</span>
            <a href="#mother-and-child-pledge" className="pricing-hero__jump">
              NGO Pledge
            </a>
          </div>
        </div>
      </PageHero>

      {/* ---------- Consultation Schedule Intro Band ---------- */}
      <section
        id="consultation-fees"
        className="pricing-intro-band"
        aria-labelledby="pricing-catalog-heading"
      >
        <div className="pricing-intro-band__inner scroll-reveal">
          <div className="pricing-intro-band__title-col">
            <span className="pricing-intro-band__rule" aria-hidden="true" />
            <p className="pricing-section__label">CONSULTATION SCHEDULE</p>
            <h2 id="pricing-catalog-heading" className="pricing-section__heading">
              Select your <em>consultation.</em>
            </h2>
          </div>
          <p className="pricing-catalog__note">
            Consultations are conducted by prior appointment in Kolkata or remotely for
            clients worldwide. Choose any reading below to pre-fill your booking request.
          </p>
        </div>
      </section>

      {/* ---------- Consultation Fee Categories (API-Editable) ---------- */}
      <section className="pricing-catalog" aria-label="Consultation fee categories">
        <div className="pricing-catalog__inner">
          {error && (
            <div className="cms-notice" role="status">
              <span>⚠ Showing saved fee schedule while live pricing refreshes.</span>
              <button type="button" className="cms-notice__retry" onClick={refresh}>
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div
              className="pricing-skeleton-grid"
              aria-busy="true"
              aria-label="Loading pricing"
            >
              {[1, 2, 3].map((slot) => (
                <div key={slot} className="pricing-skeleton-card" />
              ))}
            </div>
          ) : data.categories.length === 0 ? (
            <div className="pricing-empty">
              <p>Consultation charges are currently being updated.</p>
              <Link to="/#booking" viewTransition className="cta-section__btn">
                ENQUIRE DIRECTLY &nbsp;<span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ) : (
            <div className="pricing-categories">
              {data.categories.map((category, categoryIndex) => (
                <section
                  key={category.id}
                  className="pricing-category scroll-reveal"
                  aria-labelledby={`cat-${category.id}`}
                >
                  <header className="pricing-category__header">
                    <span className="pricing-category__num" aria-hidden="true">
                      {String(categoryIndex + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 id={`cat-${category.id}`} className="pricing-category__title">
                        {category.group}
                      </h3>
                      {category.subtitle && (
                        <p className="pricing-category__sub">{category.subtitle}</p>
                      )}
                    </div>
                  </header>

                  <div className="pricing-grid">
                    {category.items.map((item, itemIdx) => (
                      <PricingCard
                        key={item.id}
                        item={item}
                        currency={currency}
                        revealDelayMs={itemIdx * 75}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Mother & Child NGO Pledge ---------- */}
      <section
        id="mother-and-child-pledge"
        className="pricing-pledge"
        aria-labelledby="pledge-heading"
      >
        <div className="pricing-pledge__inner scroll-reveal">
          <div className="pricing-pledge__lead">
            <p className="pricing-pledge__label">CONSULTANCY WITH A PURPOSE</p>
            <h2 id="pledge-heading" className="pricing-pledge__heading">
              Every consultation supports <em>Mother &amp; Child.</em>
            </h2>
            <blockquote className="pricing-pledge__quote">
              &ldquo;{data.ngoPledge.quote}&rdquo;
            </blockquote>
          </div>

          <div className="pricing-pledge__body">
            <p className="pricing-pledge__org">{data.ngoPledge.organization}</p>
            <p className="pricing-pledge__desc">{data.ngoPledge.description}</p>
            <a
              href={data.ngoPledge.schoolWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="pricing-pledge__link"
            >
              VISIT MOTHER AND CHILD SCHOOL &nbsp;<span aria-hidden="true">&nearr;</span>
            </a>
          </div>
        </div>
      </section>

      <PageClosingCta
        kicker="BEGIN YOUR CONSULTATION"
        heading={
          <>
            Ready to schedule your <em>reading?</em>
          </>
        }
        description="Share your preferred date, service, and birth details through our booking form, or explore client stories and our verified corporate clientele first."
        primaryLabel="BOOK A CONSULTATION"
        primaryTo="/#booking"
        secondaryLabel="READ TESTIMONIALS & CLIENTELE"
        secondaryTo={ROUTES.testimonials}
        surface="elevated"
      />
    </div>
  );
}
