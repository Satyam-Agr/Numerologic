import { useEffect, useState } from 'react';
import { LO_SHU_NUMBERS } from '@/data/homeData';

export function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let timerId: number | undefined;

    const dismiss = () => {
      timerId = window.setTimeout(() => setHidden(true), 350);
    };

    if (document.readyState === 'complete') {
      dismiss();
    } else {
      window.addEventListener('load', dismiss, { once: true });
    }

    return () => {
      window.removeEventListener('load', dismiss);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return (
    <div
      className={`preloader${hidden ? ' is-hidden' : ''}`}
      id="preloader"
      role="status"
      aria-label="Loading Numerologic"
      aria-hidden={hidden}
    >
      <div className="lo-shu-grid" aria-hidden="true">
        {LO_SHU_NUMBERS.map((num) => (
          <span key={num}>{num}</span>
        ))}
      </div>
    </div>
  );
}
