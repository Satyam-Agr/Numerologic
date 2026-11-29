import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHero } from '@/components/ui/PageHero';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import {
  ALLIED_CONSULTATIONS,
  CHALDEAN_CHART,
  CHAPTER_IDS,
  CHAPTER_NAV,
  PAANCHBHOOTAS,
  PYTHAGOREAN_CHART,
  RAHUKAAL_TABLE,
  SERVICE_HIGHLIGHTS,
  SERVICES_SEO,
} from '@/data/servicesData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useActiveSection } from '@/hooks/useScrollReveal';
import { ROUTES } from '@/router/routes';
import type { ServiceSlug } from '@/types';
import { scrollElementIntoView } from '@/utils/dom';
import { RashiExplorer } from './RashiExplorer';
import { ServiceChapter } from './ServiceChapter';
import { ServiceHighlight } from './ServiceHighlight';
import './services.css';

function isServiceSlug(value: string | undefined): value is ServiceSlug {
  return SERVICE_HIGHLIGHTS.some((item) => item.slug === value);
}

export function ServicesPage() {
  usePageMeta(SERVICES_SEO);

  const { slug } = useParams();
  const activeChapter = useActiveSection(CHAPTER_IDS);
  const [selectedHighlight, setSelectedHighlight] = useState<ServiceSlug>(() =>
    isServiceSlug(slug) ? slug : 'indian-numerology'
  );

  useEffect(() => {
    if (isServiceSlug(slug)) {
      setSelectedHighlight(slug);
    }
    if (!slug) return;
    window.requestAnimationFrame(() => scrollElementIntoView(slug));
  }, [slug]);

  return (
    <div className="services-page">
      <ScrollProgress />

      <PageHero
        kicker="SPECIALIZED CONSULTANCIES"
        title={
          <>
            Ancient wisdom, <em>practical modern guidance.</em>
          </>
        }
        subtitle="Whether you are choosing a child’s name, launching a business, or balancing a home and workplace, glide down through our four core disciplines and allied consultations."
        glowOrigin="bottom-left"
      >
        <nav
          className="services-jump scroll-reveal"
          style={{ '--reveal-delay': '240ms' } as CSSProperties}
          aria-label="Jump to service chapter"
        >
          {CHAPTER_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`services-jump__link${activeChapter === item.id ? ' is-active' : ''}`}
            >
              <span className="services-jump__num">{item.num}</span>
              <span>{item.short}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <ServiceHighlight
        selectedSlug={selectedHighlight}
        onSelect={setSelectedHighlight}
      />

      <ServiceChapter
        id="indian-numerology"
        indexLabel="01"
        title="Indian (Chaldean) Numerology"
        tagline="Compound vibrations, name correction & auspicious timing."
        bestFor={[
          'Personal name optimization',
          'Business & brand naming',
          'Auspicious timing & destiny mapping',
        ]}
        bookingValue="Indian (Chaldean) Numerology"
        theme="light"
      >
        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">
            A Practical Bridge Between Name, Birth Date &amp; Destiny
          </h3>
          <p>
            Originally developed in ancient Babylon and deeply embraced within Indian
            practice, Chaldean Numerology unites phonetic sound vibrations with planetary
            astrology. It requires no exact birth time or mandatory gemstones—thoughtful
            name alignment focuses on the vibrational name people actually call you.
          </p>
          <p>
            While a single digit reflects your outward personality, the underlying
            double-digit <strong>compound number</strong> uncovers deeper karmic patterns
            and unseen forces shaping long-term outcomes. Number <strong>9</strong> is
            held sacred and never assigned to an individual letter.
          </p>
        </div>

        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">Chaldean Alphabet Vibration Chart (1–8)</h3>
          <div className="vibration-grid">
            {CHALDEAN_CHART.map((entry) => (
              <div key={entry.num} className="vibration-cell">
                <span className="vibration-cell__num">{entry.num}</span>
                <span className="vibration-cell__letters">{entry.letters}</span>
              </div>
            ))}
          </div>
          <p className="service-note">
            No letter maps to 9 in traditional Chaldean numerology; 9 emerges exclusively
            through compound totals.
          </p>
        </div>

        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">
            Weekly Inauspicious Windows: Rahukaal &amp; Ketukaal
          </h3>
          <p className="service-block__intro">
            Traditionally referenced when scheduling new launches, signings (avoid
            Rahukaal), or journeys to unfamiliar destinations (avoid Ketukaal).
          </p>
          <div className="timing-table-wrap">
            <table className="timing-table">
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Rahukaal</th>
                  <th scope="col">Ketukaal</th>
                </tr>
              </thead>
              <tbody>
                {RAHUKAAL_TABLE.map((row) => (
                  <tr key={row.day}>
                    <td>{row.day}</td>
                    <td>{row.rahu}</td>
                    <td>{row.ketu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ServiceChapter>

      <ServiceChapter
        id="western-numerology"
        indexLabel="02"
        title="Western (Pythagorean) Numerology"
        tagline="Sacred geometry of numbers 1–9 & Master Numbers 11 and 22."
        bestFor={[
          'Self-discovery & career alignment',
          'Birth date & expression profiling',
          'Understanding Master Numbers 11 & 22',
        ]}
        bookingValue="Western (Pythagorean) Numerology"
        theme="tint-soft"
      >
        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">The Heritage of Pythagoras</h3>
          <p>
            Attributed to the 6th-century BCE Greek mathematician and philosopher
            Pythagoras, Western Numerology treats numbers as living symbols of character,
            talent, and life cycles. Letters A through Z map sequentially across 1–9,
            while multi-digit totals reduce to reveal your core psychological blueprint.
          </p>
        </div>

        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">Master Numbers 11 &amp; 22</h3>
          <div className="master-grid">
            <div className="master-card">
              <span className="master-card__num">11</span>
              <h4>The Intuitive Illuminator</h4>
              <p>
                Amplifies 2 sensitivity with visionary insight, inspiration, and
                heightened spiritual or creative awareness—never reduced to a single
                digit.
              </p>
            </div>
            <div className="master-card">
              <span className="master-card__num">22</span>
              <h4>The Master Builder</h4>
              <p>
                Unites the disciplined practicality of 4 with sweeping vision—capable of
                turning ambitious ideals into lasting real-world institutions.
              </p>
            </div>
          </div>
        </div>

        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">Pythagorean A–Z Conversion Table</h3>
          <div className="vibration-grid vibration-grid--three">
            {PYTHAGOREAN_CHART.map((entry) => (
              <div key={entry.num} className="vibration-cell">
                <span className="vibration-cell__num">{entry.num}</span>
                <span className="vibration-cell__letters">{entry.letters}</span>
              </div>
            ))}
          </div>
          <p className="service-note">
            Want to inspect all nine Expression Number traits?{' '}
            <Link to={ROUTES.numbers} viewTransition className="inline-accent-link">
              Open the interactive Numbers 1–9 guide &rarr;
            </Link>
          </p>
        </div>
      </ServiceChapter>

      <ServiceChapter
        id="vaastu-shastra"
        indexLabel="03"
        title="Vaastu Shastra"
        tagline="Balancing the Paanchbhootas for homes, offices & factories."
        bestFor={[
          'Residential homes & flats',
          'Corporate offices & retail spaces',
          'Industrial factories & new plot planning',
        ]}
        bookingValue="Vaastu Shastra"
        theme="light"
      >
        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">
            The Ancient Indian Science of Harmonious Architecture
          </h3>
          <p>
            From Sanskrit <em>Vasthu</em> (dwelling) and <em>Shastra</em> (organized
            knowledge), Vaastu Shastra aligns built environments with sunlight,
            prevailing winds, Earth&rsquo;s magnetic field, and the five elements of
            nature. Practical remedial guidance allows existing flats and offices to be
            harmonized without unnecessary structural demolition.
          </p>
        </div>

        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">The Five Elements (Paanchbhootas)</h3>
          <div className="elements-list">
            {PAANCHBHOOTAS.map((element) => (
              <div key={element.num} className="element-row">
                <span className="element-row__num">{element.num}</span>
                <div className="element-row__title">
                  <strong>{element.name}</strong>
                  <span>{element.sanskrit}</span>
                </div>
                <div className="element-row__desc">
                  <em>{element.role}</em>
                  <p>{element.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">Directional Principles &amp; Consultancy Scope</h3>
          <div className="feature-grid">
            <div className="feature-card">
              <h4>East · Morning Sun</h4>
              <p>
                Illumination, vitality, willpower, and fresh beginnings powered by gentle
                morning solar rays.
              </p>
            </div>
            <div className="feature-card">
              <h4>North · Magnetic Polarity</h4>
              <p>
                Aligned with Earth&rsquo;s north-south magnetic axis—supporting clarity,
                opportunity, and steady resource flow.
              </p>
            </div>
            <div className="feature-card">
              <h4>Homes, Offices &amp; Factories</h4>
              <p>
                Room-by-room residential audits, executive &amp; finance zoning for
                offices, and macro machinery/dispatch alignment for industrial units.
              </p>
            </div>
            <div className="feature-card">
              <h4>Vaastu + Numerology</h4>
              <p>
                Harmonizing property orientation alongside the occupants&rsquo; personal
                or business numbers for deeper alignment.
              </p>
            </div>
          </div>
        </div>
      </ServiceChapter>

      <ServiceChapter
        id="baby-names"
        indexLabel="04"
        title="Baby / Child Names"
        tagline="Harmonious, meaningful naming guided by Numerology & Rashi."
        bestFor={[
          'Newborn naming consultations',
          'Rashi & syllable matching',
          'Spelling harmonization for young children',
        ]}
        bookingValue="Baby / Child Names"
        theme="tint-soft"
      >
        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">
            Because &ldquo;A Name Is Forever&rdquo;
          </h3>
          <p>
            A child&rsquo;s name is the first lasting gift parents bestow—spoken
            thousands of times across a lifetime. Every name combines two interconnected
            forces: its cultural meaning and its acoustic numerical vibration. We guide
            families across Hindu, Sikh, Muslim, Christian, Jain, Sanskrit, and modern
            global traditions to select or fine-tune a name aligned with their
            child&rsquo;s birth blueprint.
          </p>
        </div>

        <div className="service-block scroll-reveal">
          <h3 className="service-block__heading">12-Rashi Naming &amp; Syllable Guide</h3>
          <p className="service-block__intro">
            Select a Rashi below to inspect its planetary lord, auspicious starting
            syllables, temperament, and harmonious sign matches.
          </p>
          <RashiExplorer />
        </div>
      </ServiceChapter>

      <section
        id="allied-consultations"
        className="allied-section"
        aria-labelledby="allied-heading"
      >
        <div className="allied-section__inner">
          <div className="allied-section__header scroll-reveal">
            <p className="allied-section__label">EXTENDED PORTFOLIO · 05</p>
            <h2 className="allied-section__heading" id="allied-heading">
              Additional allied <em>consultations.</em>
            </h2>
            <p className="allied-section__sub">
              Alongside our four flagship disciplines, Dr. Abhaey A Kripalani offers a
              comprehensive range of complementary consultations tailored to your
              questions.
            </p>
          </div>

          <ol className="allied-ledger scroll-reveal">
            {ALLIED_CONSULTATIONS.map((item, idx) => (
              <li key={item} className="allied-ledger__item">
                <span className="allied-ledger__num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="allied-ledger__text">{item}</span>
              </li>
            ))}
          </ol>

          <div className="allied-section__cta scroll-reveal">
            <p>Not sure which discipline fits your situation best?</p>
            <div className="allied-section__actions">
              <Link
                to={ROUTES.pricing}
                viewTransition
                className="allied-section__pricing"
              >
                VIEW CONSULTATION FEES &nbsp;<span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/?service=Allied%20Consultation#booking"
                viewTransition
                className="cta-section__btn"
              >
                BOOK A CONSULTATION &nbsp;<span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
