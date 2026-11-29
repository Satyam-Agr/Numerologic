import type { CSSProperties } from 'react';

export function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__label scroll-reveal" style={{ '--reveal-delay': '40ms' } as CSSProperties}>
            ANCIENT WISDOM FOR MODERN LIVING
          </p>
          <h1 className="hero__heading scroll-reveal" style={{ '--reveal-delay': '120ms' } as CSSProperties}>
            <span className="hero__heading-line">Your numbers hold</span>
            <span className="hero__heading-line">a story worth</span>
            <span className="hero__heading-line">
              <em>knowing.</em>
            </span>
          </h1>
          <p className="hero__sub scroll-reveal" style={{ '--reveal-delay': '200ms' } as CSSProperties}>
            Numerology is a language of patterns. Together, we turn those patterns into
            grounded, personal guidance for the life you are living now.
          </p>
        </div>

        <div className="hero__badge scroll-reveal" style={{ '--reveal-delay': '180ms' } as CSSProperties}>
          <img
            className="hero__logo"
            src="/numerologic-logo.jpeg"
            alt="Numerologic circular emblem by Abhhey Kripallani"
            width={420}
            height={420}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
