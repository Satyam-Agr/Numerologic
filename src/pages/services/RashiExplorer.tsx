import { useState } from 'react';
import { RASHIS } from '@/data/rashiData';
import './rashi-explorer.css';

export function RashiExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = RASHIS[selectedIndex];

  return (
    <div className="rashi-explorer scroll-reveal">
      <div className="rashi-explorer__pills" role="tablist" aria-label="12 Indian Rashis">
        {RASHIS.map((item, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={item.rashi}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`rashi-pill${isSelected ? ' is-active' : ''}`}
              onClick={() => setSelectedIndex(index)}
            >
              <span className="rashi-pill__name">{item.rashi}</span>
              <span className="rashi-pill__zodiac">{item.zodiac}</span>
            </button>
          );
        })}
      </div>

      <div key={current.rashi} className="rashi-card" role="tabpanel" aria-live="polite">
        <div className="rashi-card__head">
          <div>
            <p className="rashi-card__meta">
              {current.dateRange} · LORD: {current.lord.toUpperCase()}
            </p>
            <h4 className="rashi-card__title">
              {current.rashi} <em>({current.zodiac})</em>
            </h4>
          </div>
          <div className="rashi-card__compat">
            <span className="rashi-card__label">HARMONIOUS SIGNS</span>
            <p>{current.compatible.join(' · ')}</p>
          </div>
        </div>

        <div className="rashi-card__syllables">
          <span className="rashi-card__label">AUSPICIOUS STARTING SYLLABLES</span>
          <div className="syllable-list">
            {current.syllables.map((syllable) => (
              <span key={syllable} className="syllable-chip">
                {syllable}
              </span>
            ))}
          </div>
        </div>

        <div className="rashi-card__grid">
          <div>
            <span className="rashi-card__label">CORE TEMPERAMENT</span>
            <ul className="rashi-card__list">
              {current.traits.map((trait) => (
                <li key={trait}>{trait}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="rashi-card__label">NATURAL APTITUDES</span>
            <p className="rashi-card__careers">{current.careers.join(' · ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
