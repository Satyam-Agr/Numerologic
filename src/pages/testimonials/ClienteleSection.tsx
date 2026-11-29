import { useMemo, useState } from 'react';
import {
  FEATURED_CLIENTELE,
  VERIFIED_CLIENTELE,
  VERIFIED_PRESS_MENTIONS,
} from '@/data/testimonialsData';

export function ClienteleSection() {
  const [clientQuery, setClientQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState<string>('ALL');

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
    <>
      {/* ---------- Verified 122-Clientele Showcase (Immutable Business Data) ---------- */}
      <section
        id="verified-clientele"
        className="clientele-section"
        aria-labelledby="clientele-heading"
      >
        <div className="clientele-section__inner">
          <div className="clientele-section__header scroll-reveal">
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

          <div className="clientele-marquee" aria-label="Notable clientele highlights">
            {FEATURED_CLIENTELE.map((client) => (
              <span key={client} className="clientele-marquee__item">
                {client}
              </span>
            ))}
          </div>

          <div className="clientele-directory scroll-reveal">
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
          <div className="press-section__header scroll-reveal">
            <p className="testimonials-section__label">ARCHIVAL MEDIA FEATURES</p>
            <h2 id="press-heading" className="testimonials-section__heading">
              Featured in <em>Hindustan Times.</em>
            </h2>
          </div>

          <div className="press-grid scroll-reveal">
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
    </>
  );
}
