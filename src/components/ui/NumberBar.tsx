import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { NUMBER_BAR_ITEMS } from '@/data/numbersData';
import { ROUTES } from '@/router/routes';
import type { NumberValue } from '@/types';

type NumberBarProps =
  | {
      mode: 'navigate';
      selectedNumber?: never;
      onSelect?: never;
    }
  | {
      mode: 'select';
      selectedNumber: NumberValue;
      onSelect: (num: NumberValue) => void;
    };

export function NumberBar(props: NumberBarProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (props.mode !== 'select') return;

    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % NUMBER_BAR_ITEMS.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + NUMBER_BAR_ITEMS.length) % NUMBER_BAR_ITEMS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = NUMBER_BAR_ITEMS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const targetItem = NUMBER_BAR_ITEMS[nextIndex];
      props.onSelect(targetItem.value);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="number-bar">
      <div className="number-bar__line" aria-hidden="true" />
      <div
        className="number-bar__row"
        role={props.mode === 'select' ? 'tablist' : undefined}
        aria-label="Explore numbers 1 through 9"
      >
        {NUMBER_BAR_ITEMS.map((item, index) => {
          const toneClass =
            item.tone === 'accent'
              ? ' num--accent'
              : item.tone === 'muted'
                ? ' num--muted'
                : '';

          if (props.mode === 'navigate') {
            return (
              <Link
                key={item.value}
                to={`${ROUTES.numbers}?n=${item.value}`}
                viewTransition
                className={`num num--interactive${toneClass}`}
                data-size={item.size}
                aria-label={`Explore Number ${item.value}: ${item.hint}`}
              >
                <span className="num__digit">{item.value}</span>
                <span className="num__hint" aria-hidden="true">
                  {item.hint}
                </span>
              </Link>
            );
          }

          const isSelected = props.selectedNumber === item.value;
          return (
            <button
              key={item.value}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="number-spotlight-panel"
              tabIndex={isSelected ? 0 : -1}
              className={`num num--interactive${toneClass}${isSelected ? ' is-active' : ''}`}
              data-size={item.size}
              onClick={() => props.onSelect(item.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="num__digit">{item.value}</span>
              <span className="num__hint" aria-hidden="true">
                {item.hint}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
