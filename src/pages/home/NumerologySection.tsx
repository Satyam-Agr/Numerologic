import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { NumberBar } from '@/components/ui/NumberBar';
import { ROUTES } from '@/router/routes';

export function NumerologySection() {
  return (
    <section className="numerology" id="about">
      <div className="numerology__inner">
        <p className="numerology__label scroll-reveal">THE ART OF NUMEROLOGY</p>
        <div className="numerology__content">
          <div className="numerology__left scroll-reveal" style={{ '--reveal-delay': '80ms' } as CSSProperties}>
            <h2 className="numerology__heading">
              Not prediction.
              <br />
              <em>Perspective.</em>
            </h2>
          </div>

          <div className="numerology__right scroll-reveal" style={{ '--reveal-delay': '160ms' } as CSSProperties}>
            <div className="numerology__big-number" aria-hidden="true">
              01
            </div>
            <p className="numerology__text">
              Your date of birth and name carry a unique numerical signature. When read
              with care, it can illuminate your strengths, your cycles, and the deeper
              themes of your journey.
            </p>
            <div className="numerology__actions">
              <Link to={ROUTES.numbers} viewTransition className="link-arrow link-arrow--underline">
                EXPLORE NUMBERS &nbsp;<span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="scroll-reveal" style={{ '--reveal-delay': '220ms' } as CSSProperties}>
          <p className="numerology__strip-caption">
            Select any number below to explore its traits &amp; challenges
          </p>
          <NumberBar mode="navigate" />
        </div>
      </div>
    </section>
  );
}
