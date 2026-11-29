import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { NumbersPage } from './index';

describe('NumbersPage', () => {
  it('implements the 1 -> N -> M -> 1 deduplication state machine', async () => {
    const user = userEvent.setup();
    renderWithRouter(<NumbersPage />, { route: '/numbers' });

    // Initial state (default 1): Spotlight is 1, list shows 02–09 (8 cards, no #number-1)
    expect(screen.getByText(/continuing the sequence · 02 – 09/i)).toBeInTheDocument();
    expect(document.querySelectorAll('.number-card')).toHaveLength(8);
    expect(document.getElementById('number-1')).toBeNull();

    // Shift from 1 -> 4: Spotlight switches to 4, list prepends 1 to show full 01–09 (9 cards)
    await user.click(screen.getByRole('tab', { name: /4/ }));
    expect(screen.getByText(/complete sequence · 01 – 09/i)).toBeInTheDocument();
    expect(document.querySelectorAll('.number-card')).toHaveLength(9);
    expect(document.getElementById('number-1')).not.toBeNull();

    // Subsequent non-1 switch (4 -> 7): list stays complete 01–09 (9 cards)
    await user.click(screen.getByRole('tab', { name: /7/ }));
    expect(document.querySelectorAll('.number-card')).toHaveLength(9);

    // Return to 1: resets back to 02–09 (8 cards)
    await user.click(screen.getByRole('tab', { name: /1/ }));
    expect(screen.getByText(/continuing the sequence · 02 – 09/i)).toBeInTheDocument();
    expect(document.querySelectorAll('.number-card')).toHaveLength(8);
    expect(document.getElementById('number-1')).toBeNull();
  });

  it('honors the ?n= URL query parameter on initial load', () => {
    renderWithRouter(<NumbersPage />, { route: '/numbers?n=5' });

    expect(screen.getByRole('tab', { name: /5/ })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(document.querySelectorAll('.number-card')).toHaveLength(9);
  });
});
