import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import {
  FEATURED_CLIENTELE,
  TESTIMONIALS_SEO,
  VERIFIED_CLIENTELE,
  VERIFIED_PRESS_MENTIONS,
} from '@/data/testimonialsData';
import { useTestimonialsCatalog } from '@/hooks/useContentResource';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';
import '@/styles/testimonials.css';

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

export function TestimonialsPage() {
  usePageMeta(TESTIMONIALS_SEO);

  const { hash } = useLocation();
  const targetId = hash ? hash.slice(1) : '';

  const { data, loading, error, refresh } = useTestimonialsCatalog();
  const [activeDiscipline, setActiveDiscipline] = useState<string>('ALL');
  const [clientQuery, setClientQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState<string>('ALL');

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

  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    for (const client of VERIFIED_CLIENTELE) {
      const first = client.charAt(0).toUpperCase();
      if (/[A-Z]/.test(first)) letters.add(first);
    }
    return ['ALL', ...Array.from(letters).sort()];
  }, []);

  const filteredClients = useMemo(() => {
    const q = clientQuery.trim().toLowerCase();
    return VERIFIED_CLIENTELE.filter((name) => {
      const matchesLetter =
        activeLetter === 'ALL' || name.charAt(0).toUpperCase() === activeLetter;
      const matchesQuery = !q || name.toLowerCase().includes(q);
      return matchesLetter && matchesQuery;
    });
  }, [activeLetter, clientQuery]);

  return (
    <div className="testimonials-page">
      <ScrollProgress />

      {/* ---------- Hero ---------- */}
      <section className="testimonials-hero">
        <div className="testimonials-hero__inner">
          <p className="testimonials-hero__label scroll-reveal" style={{ '--reveal-delay': '40ms' } as CSSProperties}>
            CLIENT REFLECTIONS &amp; CLIENTELE
          </p>
          <h1 className="testimonials-hero__heading scroll-reveal" style={{ '--reveal-delay': '110ms' } as CSSProperties}>
            Trusted guidance, <em>lasting resonance.</em>
          </h1>
          <p className="testimonials-hero__sub scroll-reveal" style={{ '--reveal-delay': '180ms' } as CSSProperties}>
            From personal name alignment and family consultations to global enterprises in
            India, the UAE, Canada, Germany, and the United Kingdom—explore reflections
            and our verified clientele roster since 1997.
          </p>

          <dl
            className="testimonials-metrics scroll-reveal"
            style={{ '--reveal-delay': '230ms' } as CSSProperties}
            aria-label="Consultancy trust highlights"
          >
            <div className="testimonials-metric">
              <dt>Journey Began</dt>
              <dd>1997</dd>
            </div>
            <div className="testimonials-metric">
              <dt>Named Clients</dt>
              <dd>{VERIFIED_CLIENTELE.length}+</dd>
            </div>
            <div className="testimonials-metric">
              <dt>International Presence</dt>
              <dd>4 Countries</dd>
            </div>
            <div className="testimonials-metric">
              <dt>Social Mission</dt>
              <dd>100% NGO Pledge</dd>
            </div>
          </dl>

          <nav className="testimonials-hero__anchors" aria-label="Jump to section">
            <a href="#client-stories" className="testimonials-hero__jump">
              Client Reflections
            </a>
            <span aria-hidden="true">·</span>
            <a href="#verified-clientele" className="testimonials-hero__jump">
              Verified Clientele ({VERIFIED_CLIENTELE.length})
            </a>
            <span aria-hidden="true">·</span>
            <a href="#press-recognition" className="testimonials-hero__jump">
              Press Archive
            </a>
          </nav>
        </div>
      </section>

      {/* ---------- Client Testimonials (API-Editable) ---------- */}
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

      {/* ---------- Verified 122-Clientele Showcase (Immutable Business Data) ---------- */}
      <section
        id="verified-clientele"
        className="clientele-section"
        aria-labelledby="clientele-heading"
      >
        <div className="clientele-section__inner">
          <div className="clientele-section__header testimonial-reveal">
            <div>
              <p className="testimonials-section__label">
                VERIFIED ROSTER · {VERIFIED_CLIENTELE.length} NAMED CLIENTS
              </p>
              <h2 id="clientele-heading" className="testimonials-section__heading">
                Organizations &amp; families <em>advised.</em>
              </h2>
            </div>
            <p className="clientele-section__sub">
              Preserved directly from NUMEROLOGIC&rsquo;s archival clientele record—spanning
              industry leaders, heritage jewellers, export houses, hospitality groups, and
              international ventures across India, UAE, Germany, and Canada.
            </p>
          </div>

          {/* Iconic Featured Strip */}
          <div className="clientele-marquee" aria-label="Notable clientele highlights">
            {FEATURED_CLIENTELE.map((client) => (
              <span key={client} className="clientele-marquee__item">
                {client}
              </span>
            ))}
          </div>

          {/* Interactive Search & A–Z Directory */}
          <div className="clientele-directory testimonial-reveal">
            <div className="clientele-controls">
              <div className="clientele-search">
                <label htmlFor="clientSearch" className="sr-only">
                  Search verified clientele
                </label>
                <input
                  id="clientSearch"
                  type="search"
                  placeholder="Filter 122 clients by name or city (e.g. Dubai, Tata, Steel)…"
                  value={clientQuery}
                  onChange={(event) => setClientQuery(event.target.value)}
                  className="clientele-search__input"
                />
              </div>
              <p className="clientele-count" role="status" aria-live="polite">
                Showing <strong>{filteredClients.length}</strong> of{' '}
                {VERIFIED_CLIENTELE.length} named clients
              </p>
            </div>

            <div
              className="clientele-letters"
              role="group"
              aria-label="Filter clientele by starting letter"
            >
              {availableLetters.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  className={`letter-pill${activeLetter === letter ? ' is-active' : ''}`}
                  aria-pressed={activeLetter === letter}
                  onClick={() => setActiveLetter(letter)}
                >
                  {letter}
                </button>
              ))}
            </div>

            {filteredClients.length === 0 ? (
              <div className="clientele-empty">
                <p>No clientele entries match &ldquo;{clientQuery}&rdquo;.</p>
                <button
                  type="button"
                  className="discipline-pill is-active"
                  onClick={() => {
                    setClientQuery('');
                    setActiveLetter('ALL');
                  }}
                >
                  Reset directory filter
                </button>
              </div>
            ) : (
              <ul className="clientele-grid">
                {filteredClients.map((client) => (
                  <li key={client} className="clientele-grid__item">
                    {client}
                  </li>
                ))}
              </ul>
            )}

            <p className="clientele-footnote">&hellip;and more individuals worldwide.</p>
          </div>
        </div>
      </section>

      {/* ---------- Press Recognition ---------- */}
      <section
        id="press-recognition"
        className="press-section"
        aria-labelledby="press-heading"
      >
        <div className="press-section__inner">
          <div className="press-section__header testimonial-reveal">
            <p className="testimonials-section__label">ARCHIVAL MEDIA FEATURES</p>
            <h2 id="press-heading" className="testimonials-section__heading">
              Featured in <em>Hindustan Times.</em>
            </h2>
          </div>

          <div className="press-grid testimonial-reveal">
            {VERIFIED_PRESS_MENTIONS.map((mention) => (
              <article key={mention.id} className="press-card">
                <header className="press-card__head">
                  <span className="press-card__pub">{mention.publication}</span>
                  <span className="press-card__date">{mention.displayDate}</span>
                </header>
                <h3 className="press-card__title">{mention.title}</h3>
                <p className="press-card__caption">{mention.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="testimonials-cta">
        <div className="testimonials-cta__inner scroll-reveal">
          <p className="testimonials-cta__kicker">BEGIN YOUR OWN CHAPTER</p>
          <h2 className="testimonials-cta__heading">
            Ready to explore your <em>numbers?</em>
          </h2>
          <p className="testimonials-cta__desc">
            Review our transparent consultation fees or schedule a private reading with
            Dr. Abhaey A Kripalani—every consultation directly supports the Mother &amp;
            Child special school.
          </p>
          <div className="testimonials-cta__actions">
            <Link to="/#booking" viewTransition className="cta-section__btn">
              BOOK A READING &nbsp;<span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              to={ROUTES.pricing}
              viewTransition
              className="testimonials-cta__secondary"
            >
              VIEW CONSULTATION FEES &nbsp;<span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
