import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { HOME_SERVICES } from '@/data/homeData';
import { ROUTES } from '@/router/routes';

export function ReadingsSection() {
  return (
    <section className="readings" id="readings">
      <div className="readings__inner">
        <div className="readings__header home-reveal">
          <h2 className="readings__heading">
            Readings for every
            <br />
            <em>season of life.</em>
          </h2>
          <p className="readings__desc">
            Each session is a calm, considered space to explore your numbers and leave
            with meaningful guidance you can carry forward.
          </p>
        </div>

        <div className="readings__cards--five">
          {HOME_SERVICES.map((service, index) => (
            <Link
              key={service.slug}
              to={`${ROUTES.services}#${service.slug}`}
              viewTransition
              className={`service-card home-reveal${service.featured ? ' service-card--featured' : ''}`}
              style={{ '--reveal-delay': `${70 + index * 65}ms` } as CSSProperties}
            >
              <div className="service-card__top">
                <span className="service-card__num-label">{service.indexLabel}</span>
                <div className="service-card__circle" aria-hidden="true">
                  <span className="service-card__digit">{service.digit}</span>
                </div>
              </div>

              <div className="service-card__body">
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__tagline">{service.tagline}</p>
                <p className="service-card__desc">{service.summary}</p>
                <span className="service-card__explore">
                  Explore discipline &nbsp;<span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="readings__footer home-reveal" style={{ '--reveal-delay': '260ms' } as CSSProperties}>
          <Link to={ROUTES.pricing} viewTransition className="link-arrow">
            VIEW CONSULTATION FEES &nbsp;<span aria-hidden="true">&rarr;</span>
          </Link>
          <Link to={ROUTES.services} viewTransition className="link-arrow link-arrow--underline">
            VIEW ALL SERVICES &amp; ALLIED CONSULTATIONS &nbsp;
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
