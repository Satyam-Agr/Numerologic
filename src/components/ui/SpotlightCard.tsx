import type { ReactNode } from 'react';
import '@/styles/spotlight.css';

interface SpotlightCardProps {
  watermark: string;
  badgeText: string;
  kicker: string;
  title: string;
  titleAs?: 'h2' | 'h3';
  tagline?: string;
  badgeDot?: boolean;
  className?: string;
  children: ReactNode;
  footer: ReactNode;
}

export function SpotlightCard({
  watermark,
  badgeText,
  kicker,
  title,
  titleAs = 'h3',
  tagline,
  badgeDot = false,
  className,
  children,
  footer,
}: SpotlightCardProps) {
  const Heading = titleAs;

  return (
    <article className={`spotlight-card${className ? ` ${className}` : ''}`}>
      <span className="spotlight-card__watermark" aria-hidden="true">
        {watermark}
      </span>

      <div className="spotlight-card__header">
        <div
          className={`spotlight-card__badge${badgeDot ? ' spotlight-card__badge--dot' : ''}`}
          aria-hidden="true"
        >
          <span>{badgeText}</span>
        </div>
        <div className="spotlight-card__titles">
          <p className="spotlight-card__kicker">{kicker}</p>
          <Heading className="spotlight-card__title">{title}</Heading>
          {tagline && <p className="spotlight-card__tagline">{tagline}</p>}
        </div>
      </div>

      {children}

      <footer className="spotlight-card__footer">{footer}</footer>
    </article>
  );
}
