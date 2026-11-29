import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import type { TestimonialsCatalogData } from '@/types';

const FULL_CARD_PREVIEW_CHARS = 250;

function splitLongQuote(quote: string): { lead: string; rest: string | null } {
  const trimmed = quote.trim();
  if (trimmed.length <= FULL_CARD_PREVIEW_CHARS + 45) {
    return { lead: trimmed, rest: null };
  }

  // Prefer splitting on a natural sentence boundary near the threshold.
  const searchWindow = trimmed.slice(0, FULL_CARD_PREVIEW_CHARS + 55);
  const sentenceMatch = [...searchWindow.matchAll(/[.!?]\s+/g)]
    .map((m) => (m.index ?? 0) + 1)
    .filter((idx) => idx >= 120 && idx <= FULL_CARD_PREVIEW_CHARS + 45);

  const splitAt =
    sentenceMatch.length > 0
      ? sentenceMatch[sentenceMatch.length - 1]
      : searchWindow.lastIndexOf(' ', FULL_CARD_PREVIEW_CHARS);

  if (splitAt <= 80 || splitAt >= trimmed.length - 30) {
    return { lead: trimmed, rest: null };
  }

  const lead = trimmed.slice(0, splitAt).trim();
  const rest = trimmed.slice(splitAt).trim();
  return rest ? { lead, rest } : { lead: trimmed, rest: null };
}

interface StoriesSectionProps {
  data: TestimonialsCatalogData;
  loading: boolean;
  error: string | null;
  refresh: () => void;
  targetId: string;
}

export function StoriesSection({
  data,
  loading,
  error,
  refresh,
  targetId,
}: StoriesSectionProps) {
  const [activeDiscipline, setActiveDiscipline] = useState<string>('ALL');

  // If navigated via /testimonials#<id>, ensure filter is reset so the target card is visible.
  useEffect(() => {
    if (targetId && data.items.some((item) => item.id === targetId)) {
      setActiveDiscipline('ALL');
    }
  }, [targetId, data.items]);

  const disciplines = useMemo(() => {
    const tags = new Set<string>();
    for (const item of data.items) {
      if (item.serviceTag) tags.add(item.serviceTag);
    }
    return ['ALL', ...Array.from(tags)];
  }, [data.items]);

  const filteredTestimonials = useMemo(() => {
    if (activeDiscipline === 'ALL') return data.items;
    return data.items.filter((item) => item.serviceTag === activeDiscipline);
  }, [activeDiscipline, data.items]);

  return (
    <section
      id="client-stories"
      className="testimonials-stories"
      aria-labelledby="stories-heading"
    >
      <div className="testimonials-stories__inner">
        <div className="testimonials-stories__header scroll-reveal">
          <div>
            <p className="testimonials-section__label">CLIENT STORIES</p>
            <h2 id="stories-heading" className="testimonials-section__heading">
              Reflections from <em>consultations.</em>
            </h2>
          </div>

          {data.isDemoData && (
            <p className="testimonials-demo-banner" role="note">
              <strong>Sample reflections preview:</strong> Representative testimonials
              are displayed below and will automatically update once live client
              testimonials are published from the Numerologic Dashboard.
            </p>
          )}
        </div>

        {error && (
          <div className="cms-notice" role="status">
            <span>⚠ Showing saved testimonials while live reflections refresh.</span>
            <button type="button" className="cms-notice__retry" onClick={refresh}>
              Retry
            </button>
          </div>
        )}

        {disciplines.length > 2 && (
          <div
            className="discipline-filters"
            role="group"
            aria-label="Filter testimonials by discipline"
          >
            {disciplines.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`discipline-pill${
                  activeDiscipline === tag ? ' is-active' : ''
                }`}
                aria-pressed={activeDiscipline === tag}
                onClick={() => setActiveDiscipline(tag)}
              >
                {tag === 'ALL' ? `All (${data.items.length})` : tag}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div
            className="testimonials-grid"
            aria-busy="true"
            aria-label="Loading client testimonials"
          >
            {[1, 2, 3].map((slot) => (
              <div key={slot} className="testimonial-skeleton-card" />
            ))}
          </div>
        ) : filteredTestimonials.length === 0 ? (
          <div className="testimonials-empty">
            <p>No testimonials found for this discipline yet.</p>
            <button
              type="button"
              className="discipline-pill is-active"
              onClick={() => setActiveDiscipline('ALL')}
            >
              Show all reflections
            </button>
          </div>
        ) : (
          <div className="testimonials-grid">
            {filteredTestimonials.map((item, idx) => {
              const { lead, rest } = splitLongQuote(item.quote);
              const isTarget = targetId === item.id;

              return (
                <article
                  key={item.id}
                  id={item.id}
                  className={`testimonial-card scroll-reveal${
                    item.featured ? ' testimonial-card--featured' : ''
                  }${isTarget ? ' is-highlighted' : ''}`}
                  style={{ '--reveal-delay': `${(idx % 2) * 85}ms` } as CSSProperties}
                >
                  <header className="testimonial-card__head">
                    <span className="testimonial-card__mark" aria-hidden="true">
                      &ldquo;
                    </span>
                    <div className="testimonial-card__badges">
                      <span className="testimonial-card__tag">{item.serviceTag}</span>
                      {item.dateLabel && (
                        <span className="testimonial-card__meta">{item.dateLabel}</span>
                      )}
                    </div>
                  </header>

                  <div className="testimonial-card__body">
                    <blockquote className="testimonial-card__quote">
                      <p>{lead}</p>
                      {rest && (
                        <details
                          className="testimonial-expand"
                          open={isTarget || undefined}
                        >
                          <summary className="testimonial-expand__summary">
                            <span className="testimonial-expand__more">
                              Read full testimony
                            </span>
                            <span className="testimonial-expand__less">
                              Show shorter view
                            </span>
                          </summary>
                          <p className="testimonial-expand__rest">{rest}</p>
                        </details>
                      )}
                    </blockquote>
                  </div>

                  <footer className="testimonial-card__footer">
                    <div className="testimonial-card__author">
                      <strong>{item.authorName}</strong>
                      <span>
                        {[item.authorRole, item.location].filter(Boolean).join(' · ')}
                      </span>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
