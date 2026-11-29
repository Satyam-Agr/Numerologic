import { useRef } from 'react';
import { useSlidingPill } from '@/hooks/useSlidingPill';
import type { PricingCurrency } from '@/types';

const CURRENCY_OPTIONS: { value: PricingCurrency; label: string }[] = [
  { value: 'BOTH', label: 'INR & USD' },
  { value: 'INR', label: 'INR (Rs.)' },
  { value: 'USD', label: 'USD (US$)' },
];

interface CurrencyToggleProps {
  currency: PricingCurrency;
  onChange: (currency: PricingCurrency) => void;
}

export function CurrencyToggle({ currency, onChange }: CurrencyToggleProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    CURRENCY_OPTIONS.findIndex((option) => option.value === currency)
  );

  const { thumb, trackSize, ready } = useSlidingPill(
    trackRef,
    btnRefs,
    CURRENCY_OPTIONS.length,
    activeIndex
  );

  return (
    <div
      ref={trackRef}
      className={`currency-toggle${ready ? ' is-ready' : ''}`}
      role="group"
      aria-label="Choose fee display currency"
    >
      {CURRENCY_OPTIONS.map((option, idx) => (
        <button
          key={option.value}
          ref={(el) => {
            btnRefs.current[idx] = el;
          }}
          type="button"
          className={`currency-toggle__btn${
            currency === option.value ? ' is-active' : ''
          }`}
          aria-pressed={currency === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}

      <span
        className={`currency-toggle__thumb${ready ? ' is-ready' : ''}`}
        aria-hidden="true"
        style={{
          width: ready ? `${thumb.width}px` : undefined,
          transform: ready ? `translate3d(${thumb.x}px, 0, 0)` : undefined,
        }}
      >
        <span
          className="currency-toggle__overlay"
          style={{
            width: ready ? `${trackSize.width}px` : undefined,
            height: ready ? `${trackSize.height}px` : undefined,
            transform: ready ? `translate3d(${-thumb.x}px, 0, 0)` : undefined,
          }}
        >
          {CURRENCY_OPTIONS.map((option) => (
            <span key={option.value} className="currency-toggle__overlay-item">
              {option.label}
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}
