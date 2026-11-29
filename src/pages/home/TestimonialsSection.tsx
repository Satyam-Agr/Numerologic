import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { getTestimonialExcerpt } from '@/data/testimonialsData';
import { useTestimonialsCatalog } from '@/hooks/useContentResource';
import { ROUTES } from '@/router/routes';

const HOME_FEATURED_LIMIT = 3;
const HOME_EXCERPT_CHARS = 180;

export function TestimonialsSection() {
  const { data, loading } = useTestimonialsCatalog();

  const featuredItems = (() => {
    const flagged = data.items.filter((item) => item.featured);
    const source = flagged.length > 0 ? flagged : data.items;
    return source.slice(0, HOME_FEATURED_LIMIT);
  })();

  if (!loading && featuredItems.length === 0) {
    return null;
  }

  return (
    <section
      className="home-testimonials"
      id="testimonials"
      aria-labelledby="home-testimonials-heading"
    >
      <div className="home-testimonials__inner">
        <div className="home-testimonials__header scroll-reveal">
          <div>
            <p className="home-testimonials__label">CLIENT REFLECTIONS</p>
            <h2 id="home-testimonials-heading" className="home-testimonials__heading">
              Words carried <em>forward.</em>
            </h2>
          </div>

          <div className="home-testimonials__intro">
            <p className="home-testimonials__desc">
              Since 1997, Dr. Abhaey A Kripalani has advised over 120 corporate houses,
              families, and individuals across India, the UAE, Canada, and the UK.
            </p>
            {data.isDemoData && (
              <p className="home-testimonials__demo-note">
                Preview reflections · Live testimonials connect via the Numerologic
                Dashboard
              </p>
            )}
          </div>
        </div>

        {loading ? (
          <div
            className="home-testimonials__grid"
            aria-busy="true"
            aria-label="Loading featured testimonials"
          >
            {[1, 2, 3].map((slot) => (
              <div key={slot} className="testimonial-preview-skeleton" />
            ))}
          </div>
        ) : (
          <div className="home-testimonials__grid">
            {featuredItems.map((item, index) => {
              const { text, isTruncated } = getTestimonialExcerpt(
                item,
                HOME_EXCERPT_CHARS
              );

              return (
                <article
                  key={item.id}
                  className="testimonial-preview-card scroll-reveal"
                  style={{ '--reveal-delay': `${80 + index * 85}ms` } as CSSProperties}
                >
                  <header className="testimonial-preview-card__head">
                    <span className="testimonial-preview-card__mark" aria-hidden="true">
                      &ldquo;
                    </span>
                    <span className="testimonial-preview-card__tag">
                      {item.serviceTag}
                    </span>
                  </header>

                  <blockquote className="testimonial-preview-card__quote">
                    <p>{text}</p>
                  </blockquote>

                  <footer className="testimonial-preview-card__footer">
                    <div className="testimonial-preview-card__author">
                      <strong>{item.authorName}</strong>
                      <span>
                        {[item.authorRole, item.location].filter(Boolean).join(' · ')}
                      </span>
                    </div>

                    {isTruncated && (
                      <Link
                        to={`${ROUTES.testimonials}#${item.id}`}
                        viewTransition
                        className="testimonial-preview-card__more"
                      >
                        Read full testimony
                        <span className="sr-only"> from {item.authorName}</span>
                        &nbsp;<span aria-hidden="true">&rarr;</span>
                      </Link>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        )}

        <div className="home-testimonials__footer scroll-reveal" style={{ '--reveal-delay': '240ms' } as CSSProperties}>
          <p className="home-testimonials__trust">
            Trusted by <strong>122+ named corporate &amp; prominent clients</strong>{' '}
            worldwide since 1997.
          </p>
          <Link
            to={ROUTES.testimonials}
            viewTransition
            className="link-arrow link-arrow--underline"
          >
            VIEW ALL TESTIMONIALS &amp; CLIENTELE &nbsp;
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
