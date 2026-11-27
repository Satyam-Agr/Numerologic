import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { formatPriceINR, formatPriceUSD, PRICING_SEO } from '@/data/pricingData';
import { usePricingCatalog } from '@/hooks/useContentResource';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';
import type { PricingCurrency, PricingItem } from '@/types';
import '@/styles/pricing.css';

const CURRENCY_OPTIONS: { value: PricingCurrency; label: string }[] = [
  { value: 'BOTH', label: 'INR & USD' },
  { value: 'INR', label: 'INR (Rs.)' },
  { value: 'USD', label: 'USD (US$)' },
];

function PriceDisplay({
  item,
  currency,
}: {
  item: PricingItem;
  currency: PricingCurrency;
}) {
  const inr = formatPriceINR(item);
  const usd = formatPriceUSD(item);

  if (currency === 'INR') {
    return (
      <div className="pricing-card__price-group">
        <span className="pricing-card__price-primary">{inr}</span>
        <span className="pricing-card__price-secondary">India · Domestic Consultation</span>
      </div>
    );
  }

  if (currency === 'USD') {
    return (
      <div className="pricing-card__price-group">
        <span className="pricing-card__price-primary">{usd}</span>
        <span className="pricing-card__price-secondary">International · Outside India</span>
      </div>
    );
  }

  return (
    <div className="pricing-card__price-group">
      <span className="pricing-card__price-primary">{inr}</span>
      <span className="pricing-card__price-secondary">International: {usd}</span>
    </div>
  );
}

export function PricingPage() {
  usePageMeta(PRICING_SEO);

  const { data, loading, error, refresh } = usePricingCatalog();
  const [currency, setCurrency] = useState<PricingCurrency>('BOTH');
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const handleCopyAccount = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAccount(accountNumber);
      window.setTimeout(() => {
        setCopiedAccount((current) => (current === accountNumber ? null : current));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail quietly.
    }
  };

  return (
    <div className="pricing-page">
      <ScrollProgress />

      {/* ---------- Hero ---------- */}
      <section className="pricing-hero">
        <div className="pricing-hero__inner">
          <p className="pricing-hero__label scroll-reveal" style={{ '--reveal-delay': '40ms' } as CSSProperties}>
            CONSULTATIONS &amp; FEES
          </p>
          <h1 className="pricing-hero__heading scroll-reveal" style={{ '--reveal-delay': '110ms' } as CSSProperties}>
            Transparent fees, <em>meaningful purpose.</em>
          </h1>
          <p className="pricing-hero__sub scroll-reveal" style={{ '--reveal-delay': '180ms' } as CSSProperties}>
            All funds generated from NUMEROLOGIC support the welfare and specialized
            education of children with multiple disabilities through our residential school
            &ldquo;MOTHER AND CHILD&rdquo;.
          </p>

          <div className="pricing-hero__bar scroll-reveal" style={{ '--reveal-delay': '240ms' } as CSSProperties}>
            <div
              className="currency-toggle"
              role="group"
              aria-label="Choose fee display currency"
            >
              {CURRENCY_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`currency-toggle__btn${
                    currency === option.value ? ' is-active' : ''
                  }`}
                  aria-pressed={currency === option.value}
                  onClick={() => setCurrency(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="pricing-hero__anchors">
              <a href="#consultation-fees" className="pricing-hero__jump">
                Fee Schedule
              </a>
              <span aria-hidden="true">·</span>
              <a href="#mother-and-child-pledge" className="pricing-hero__jump">
                NGO Pledge
              </a>
              <span aria-hidden="true">·</span>
              <a href="#payment-details" className="pricing-hero__jump">
                Bank Transfer Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Consultation Fee Categories (API-Editable) ---------- */}
      <section
        id="consultation-fees"
        className="pricing-catalog"
        aria-labelledby="pricing-catalog-heading"
      >
        <div className="pricing-catalog__inner">
          <div className="pricing-catalog__header scroll-reveal">
            <div>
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

          {error && (
            <div className="cms-notice" role="status">
              <span>
                ⚠ Showing saved fee schedule while live pricing refreshes.
              </span>
              <button type="button" className="cms-notice__retry" onClick={refresh}>
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="pricing-skeleton-grid" aria-busy="true" aria-label="Loading pricing">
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
                  className="pricing-category pricing-reveal"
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
                      <article
                        key={item.id}
                        className={`pricing-card scroll-reveal${
                          item.featured ? ' pricing-card--featured' : ''
                        }`}
                        style={{ '--reveal-delay': `${itemIdx * 75}ms` } as CSSProperties}
                      >
                        <header className="pricing-card__head">
                          <span className="pricing-card__code">{item.serviceName}</span>
                          <h4 className="pricing-card__title">{item.displayName}</h4>
                        </header>

                        <div className="pricing-card__content">
                          <PriceDisplay item={item} currency={currency} />
                          {item.description && (
                            <p className="pricing-card__desc">{item.description}</p>
                          )}
                        </div>

                        <footer className="pricing-card__footer">
                          <Link
                            to={`/?service=${encodeURIComponent(item.bookingService)}#booking`}
                            viewTransition
                            className="pricing-card__cta"
                          >
                            BOOK READING
                            <span className="sr-only"> for {item.displayName}</span>
                            &nbsp;<span aria-hidden="true">&rarr;</span>
                          </Link>
                          <Link
                            to={item.relatedServiceRoute}
                            viewTransition
                            className="pricing-card__discipline"
                          >
                            About discipline
                            <span className="sr-only">: {item.displayName}</span>
                          </Link>
                        </footer>
                      </article>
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
        <div className="pricing-pledge__inner pricing-reveal">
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

      {/* ---------- Bank / Donation Transfer Details ---------- */}
      <section
        id="payment-details"
        className="pricing-payments"
        aria-labelledby="payment-details-heading"
      >
        <div className="pricing-payments__inner">
          <div className="pricing-payments__header pricing-reveal">
            <p className="pricing-section__label">DONATIONS · DEPOSITS · SPONSORSHIPS</p>
            <h2 id="payment-details-heading" className="pricing-section__heading">
              Bank transfer &amp; <em>payment details.</em>
            </h2>
            <p className="pricing-payments__instructions">{data.paymentInstructions}</p>
          </div>

          <div className="bank-accordion" aria-label="Beneficiary trust bank accounts">
            {data.beneficiaries.map((beneficiary, index) => {
              const captionId = `bank-caption-${beneficiary.id}`;
              return (
                <details
                  key={beneficiary.id}
                  className="bank-disclosure pricing-reveal"
                  open={index === 0}
                >
                  <summary className="bank-disclosure__summary">
                    <span className="bank-disclosure__title">
                      {beneficiary.beneficiaryName}
                    </span>
                    <span className="bank-disclosure__count">
                      {beneficiary.accounts.length} accounts
                    </span>
                  </summary>

                  <div className="bank-disclosure__body">
                    <div
                      tabIndex={0}
                      role="region"
                      aria-labelledby={captionId}
                      className="bank-table-wrap"
                    >
                      <table className="bank-table">
                        <caption id={captionId} className="sr-only">
                          Savings account numbers for {beneficiary.beneficiaryName}
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Bank</th>
                            <th scope="col">Account Type</th>
                            <th scope="col">Account Number</th>
                            <th scope="col">Branch / SWIFT</th>
                          </tr>
                        </thead>
                        <tbody>
                          {beneficiary.accounts.map((account) => {
                            const isCopied = copiedAccount === account.accountNumber;
                            return (
                              <tr key={`${beneficiary.id}-${account.bank}-${account.accountNumber}`}>
                                <th scope="row">{account.bank}</th>
                                <td>{account.accountType}</td>
                                <td>
                                  <div className="bank-account-cell">
                                    <code className="bank-account-num">
                                      {account.accountNumber}
                                    </code>
                                    <button
                                      type="button"
                                      className="bank-copy-btn"
                                      onClick={() => handleCopyAccount(account.accountNumber)}
                                      aria-label={`Copy ${account.bank} account number ${account.accountNumber}`}
                                    >
                                      {isCopied ? '✓ Copied' : 'Copy'}
                                    </button>
                                  </div>
                                </td>
                                <td>
                                  {account.branch || account.swift ? (
                                    <div className="bank-branch-info">
                                      {account.branch && <strong>{account.branch}</strong>}
                                      {account.swift && <span>SWIFT: {account.swift}</span>}
                                      {account.branchAddress && (
                                        <span className="bank-branch-addr">
                                          {account.branchAddress}
                                        </span>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="bank-branch-muted">Any branch deposit</span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {copiedAccount ? `Account number ${copiedAccount} copied to clipboard.` : ''}
          </p>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="pricing-cta">
        <div className="pricing-cta__inner scroll-reveal">
          <p className="pricing-cta__kicker">BEGIN YOUR CONSULTATION</p>
          <h2 className="pricing-cta__heading">
            Ready to schedule your <em>reading?</em>
          </h2>
          <p className="pricing-cta__desc">
            Share your preferred date, service, and birth details through our booking form,
            or explore client stories and our verified corporate clientele first.
          </p>
          <div className="pricing-cta__actions">
            <Link to="/#booking" viewTransition className="cta-section__btn">
              BOOK A READING &nbsp;<span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              to={ROUTES.testimonials}
              viewTransition
              className="pricing-cta__secondary"
            >
              READ TESTIMONIALS &amp; CLIENTELE &nbsp;<span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
