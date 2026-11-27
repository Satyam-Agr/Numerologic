import type { NumberProfile } from '@/types';

interface NumberDetailCardProps {
  profile: NumberProfile;
}

export function NumberDetailCard({ profile }: NumberDetailCardProps) {
  return (
    <article id={`number-${profile.number}`} className="number-card scroll-reveal">
      <div className="number-card__rail">
        <div className="number-card__circle" aria-hidden="true">
          <span className="number-card__digit">{profile.number}</span>
        </div>
        <div className="number-card__meta">
          <span className="number-card__kicker">NUMBER 0{profile.number}</span>
          <h3 className="number-card__title">{profile.archetype}</h3>
        </div>
      </div>

      <div className="number-card__content">
        <div className="number-card__columns">
          <div className="number-card__col number-card__col--positive">
            <h4 className="number-card__subhead">
              <span aria-hidden="true">✦</span> Positive Expression
            </h4>
            <p>{profile.positiveTraits}</p>
          </div>

          <div className="number-card__col number-card__col--challenging">
            <h4 className="number-card__subhead">
              <span aria-hidden="true">◈</span> Shadow Challenges
            </h4>
            <p>{profile.challengingTraits}</p>
          </div>
        </div>

        <p className="number-card__tip">
          <strong>Guidance:</strong> {profile.growthTip}
        </p>
      </div>
    </article>
  );
}
