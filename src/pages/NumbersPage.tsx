import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { NumberBar } from '@/components/ui/NumberBar';
import { NUMBER_PROFILES, NUMBERS_SEO } from '@/data/numbersData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';
import type { NumberValue } from '@/types';
import { NumberDetailCard } from './numbers/NumberDetailCard';
import { NumberSpotlight } from './numbers/NumberSpotlight';
import '@/styles/numbers.css';

function parseNumberParam(raw: string | null): NumberValue {
  const parsed = Number(raw);
  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 9) {
    return parsed as NumberValue;
  }
  return 1;
}

export function NumbersPage() {
  usePageMeta(NUMBERS_SEO);

  const [searchParams, setSearchParams] = useSearchParams();
  const initialFromUrl = parseNumberParam(searchParams.get('n'));

  const [selectedNumber, setSelectedNumber] = useState<NumberValue>(initialFromUrl);
  const [hasShiftedFromOne, setHasShiftedFromOne] = useState<boolean>(
    initialFromUrl !== 1
  );

  useEffect(() => {
    const paramNum = parseNumberParam(searchParams.get('n'));
    setSelectedNumber(paramNum);
    setHasShiftedFromOne(paramNum !== 1);
  }, [searchParams]);

  const handleSelectNumber = useCallback(
    (nextNumber: NumberValue) => {
      setSelectedNumber((prevNumber) => {
        if (nextNumber === 1) {
          setHasShiftedFromOne(false);
        } else if (prevNumber === 1) {
          setHasShiftedFromOne(true);
        }
        return nextNumber;
      });

      if (nextNumber === 1) {
        setSearchParams({}, { replace: true });
      } else {
        setSearchParams({ n: String(nextNumber) }, { replace: true });
      }
    },
    [setSearchParams]
  );

  const activeProfile = NUMBER_PROFILES[selectedNumber - 1];
  const isDefaultOne = !hasShiftedFromOne && selectedNumber === 1;
  const sequentialProfiles = isDefaultOne
    ? NUMBER_PROFILES.slice(1)
    : NUMBER_PROFILES;

  return (
    <div className="numbers-page">
      <section className="numbers-hero">
        <div className="numbers-hero__inner">
          <p className="numbers-hero__label scroll-reveal" style={{ '--reveal-delay': '40ms' } as CSSProperties}>
            PERSONAL NUMEROLOGY · EXPRESSION TRAITS 1–9
          </p>
          <h1 className="numbers-hero__heading scroll-reveal" style={{ '--reveal-delay': '110ms' } as CSSProperties}>
            Good &amp; challenging effects of <em>numbers.</em>
          </h1>
          <p className="numbers-hero__sub scroll-reveal" style={{ '--reveal-delay': '180ms' } as CSSProperties}>
            No number is purely &ldquo;lucky&rdquo; or &ldquo;unlucky&rdquo;&mdash;each
            vibration carries extraordinary strengths when balanced and predictable
            pitfalls when pushed to extremes.
          </p>
          <p className="numbers-hero__intro scroll-reveal" style={{ '--reveal-delay': '240ms' } as CSSProperties}>
            Select any digit below to inspect it immediately, or scroll through the
            complete sequence from 1 to 9.
          </p>
        </div>
      </section>

      <div className="numbers-interactive-stage scroll-reveal">
        <div className="numbers-bar-band" id="numbers-bar-anchor">
          <div className="numbers-bar-band__inner">
            <NumberBar
              mode="select"
              selectedNumber={selectedNumber}
              onSelect={handleSelectNumber}
            />
          </div>
        </div>

        <NumberSpotlight
          profile={activeProfile}
          isDefaultOne={isDefaultOne}
          onSelect={handleSelectNumber}
        />
      </div>

      <section className="numbers-directory" aria-label="All expression numbers in sequence">
        <div className="numbers-directory__inner">
          <div className="numbers-directory__header scroll-reveal">
            <p className="numbers-directory__label">
              {isDefaultOne ? 'CONTINUING THE SEQUENCE · 02 – 09' : 'COMPLETE SEQUENCE · 01 – 09'}
            </p>
            <h2 className="numbers-directory__heading">
              Read the numbers in <em>order.</em>
            </h2>
          </div>

          <div className="numbers-directory__list">
            {sequentialProfiles.map((profile) => (
              <NumberDetailCard key={profile.number} profile={profile} />
            ))}
          </div>
        </div>
      </section>

      <section className="numbers-cta">
        <div className="numbers-cta__inner scroll-reveal">
          <p className="numbers-cta__kicker">PERSONALIZED INTERPRETATION</p>
          <h2 className="numbers-cta__heading">
            Discover how your numbers work <em>together.</em>
          </h2>
          <p className="numbers-cta__desc">
            Every date of birth and name weaves multiple vibrations into one signature.
            Explore our five specialized disciplines or request a personal consultation.
          </p>
          <div className="numbers-cta__actions">
            <Link to="/#booking" viewTransition className="cta-section__btn">
              BOOK A CONSULTATION &nbsp;<span aria-hidden="true">&rarr;</span>
            </Link>
            <Link to={ROUTES.services} viewTransition className="numbers-cta__secondary">
              EXPLORE SERVICES &nbsp;<span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
