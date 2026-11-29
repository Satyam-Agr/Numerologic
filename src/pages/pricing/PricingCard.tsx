import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { formatPriceINR, formatPriceUSD } from '@/data/pricingData';
import type { PricingCurrency, PricingItem } from '@/types';

interface PricingCardProps {
  item: PricingItem;
  currency: PricingCurrency;
  revealDelayMs: number;
}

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

export function PricingCard({ item, currency, revealDelayMs }: PricingCardProps) {
  return (
    <article
      className={`pricing-card scroll-reveal${
        item.featured ? ' pricing-card--featured' : ''
      }`}
      style={{ '--reveal-delay': `${revealDelayMs}ms` } as CSSProperties}
    >
      <header className="pricing-card__head">
        <span className="pricing-card__code">{item.serviceName}</span>
        <h4 className="pricing-card__title">{item.displayName}</h4>
      </header>

      <div className="pricing-card__content">
        <PriceDisplay item={item} currency={currency} />
        {item.description && <p className="pricing-card__desc">{item.description}</p>}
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
  );
}
