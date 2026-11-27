import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/router/routes';

interface ServiceChapterProps {
  id: string;
  indexLabel: string;
  title: string;
  tagline: string;
  bestFor: readonly string[];
  bookingValue: string;
  theme: 'light' | 'dark' | 'tint' | 'tint-soft';
  children: ReactNode;
}

export function ServiceChapter({
  id,
  indexLabel,
  title,
  tagline,
  bestFor,
  bookingValue,
  theme,
  children,
}: ServiceChapterProps) {
  return (
    <section
      id={id}
      className={`service-chapter service-chapter--${theme}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="service-chapter__inner">
        <aside className="service-chapter__rail">
          <div className="service-chapter__sticky service-reveal">
            <span className="service-chapter__num" aria-hidden="true">
              {indexLabel}
            </span>
            <p className="service-chapter__eyebrow">CORE DISCIPLINE · {indexLabel}</p>
            <h2 className="service-chapter__title" id={`${id}-heading`}>
              {title}
            </h2>
            <p className="service-chapter__tagline">{tagline}</p>

            <div className="service-divider" aria-hidden="true" />

            <div className="service-chapter__best">
              <span className="service-chapter__best-label">IDEAL FOR</span>
              <ul>
                {bestFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="service-chapter__actions">
              <Link
                to={`/?service=${encodeURIComponent(bookingValue)}#booking`}
                viewTransition
                className="service-chapter__cta"
              >
                BOOK THIS CONSULTATION &nbsp;<span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to={`${ROUTES.pricing}#consultation-fees`}
                viewTransition
                className="service-chapter__pricing"
              >
                VIEW CONSULTATION FEES &nbsp;<span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </aside>

        <div className="service-chapter__body">{children}</div>
      </div>
    </section>
  );
}
