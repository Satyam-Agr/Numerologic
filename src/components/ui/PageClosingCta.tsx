import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PageClosingCtaProps {
  kicker: string;
  heading: ReactNode;
  description: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel: string;
  secondaryTo: string;
  surface?: 'dark' | 'elevated';
}

export function PageClosingCta({
  kicker,
  heading,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  surface = 'dark',
}: PageClosingCtaProps) {
  return (
    <section
      className={`page-cta${surface === 'elevated' ? ' page-cta--elevated' : ''}`}
    >
      <div className="page-cta__inner scroll-reveal">
        <p className="page-cta__kicker">{kicker}</p>
        <h2 className="page-cta__heading">{heading}</h2>
        <p className="page-cta__desc">{description}</p>
        <div className="page-cta__actions">
          <Link to={primaryTo} viewTransition className="cta-section__btn">
            {primaryLabel} &nbsp;<span aria-hidden="true">&rarr;</span>
          </Link>
          <Link to={secondaryTo} viewTransition className="page-cta__secondary">
            {secondaryLabel} &nbsp;<span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
