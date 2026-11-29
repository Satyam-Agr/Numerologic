import { SpotlightCard } from '@/components/ui/SpotlightCard';
import type { NumberProfile, NumberValue } from '@/types';

interface NumberSpotlightProps {
  profile: NumberProfile;
  isDefaultOne: boolean;
  onSelect: (num: NumberValue) => void;
}

export function NumberSpotlight({
  profile,
  isDefaultOne,
  onSelect,
}: NumberSpotlightProps) {
  const prevNum = (profile.number === 1 ? 9 : profile.number - 1) as NumberValue;
  const nextNum = (profile.number === 9 ? 1 : profile.number + 1) as NumberValue;

  return (
    <section
      className="number-spotlight-band"
      id="number-spotlight-panel"
      role="tabpanel"
      aria-live="polite"
      aria-label={`Detailed traits for Number ${profile.number}`}
    >
      <div className="number-spotlight-band__inner">
        <SpotlightCard
          key={profile.number}
          watermark={`0${profile.number}`}
          badgeText={String(profile.number)}
          badgeDot
          kicker={`EXPRESSION NUMBER 0${profile.number}${
            isDefaultOne ? ' · BEGINNING OF THE SEQUENCE' : ' · SELECTED VIBRATION'
          }`}
          title={profile.archetype}
          titleAs="h2"
          className="number-spotlight"
          footer={
            <>
              <button
                type="button"
                className="link-arrow spotlight-nav-btn spotlight-nav-btn--prev"
                onClick={() => onSelect(prevNum)}
              >
                <span className="spotlight-nav-btn__arrow" aria-hidden="true">
                  &larr;
                </span>
                <span>NUMBER 0{prevNum}</span>
              </button>

              <button
                type="button"
                className="link-arrow spotlight-nav-btn spotlight-nav-btn--next"
                onClick={() => onSelect(nextNum)}
              >
                <span>NUMBER 0{nextNum}</span>
                <span className="spotlight-nav-btn__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </button>
            </>
          }
        >
          <div className="number-spotlight__grid">
            <div className="trait-panel trait-panel--positive">
              <h3 className="trait-panel__heading">
                <span className="trait-panel__symbol" aria-hidden="true">
                  ✦
                </span>
                Constructive Strengths
              </h3>
              <p className="trait-panel__body">{profile.positiveTraits}</p>
            </div>

            <div className="trait-panel trait-panel--challenging">
              <h3 className="trait-panel__heading">
                <span className="trait-panel__symbol" aria-hidden="true">
                  ◈
                </span>
                Challenging Tendencies
              </h3>
              <p className="trait-panel__body">{profile.challengingTraits}</p>
            </div>
          </div>

          <div className="number-spotlight__growth">
            <span className="number-spotlight__growth-label">GUIDANCE FOR BALANCE</span>
            <p className="number-spotlight__growth-text">{profile.growthTip}</p>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
