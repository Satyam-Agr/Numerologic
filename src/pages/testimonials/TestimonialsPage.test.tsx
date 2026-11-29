import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { TestimonialsPage } from './index';

describe('TestimonialsPage', () => {
  it('filters testimonials by discipline and supports deep-link highlight + auto-expanded <details>', async () => {
    const user = userEvent.setup();
    renderWithRouter(<TestimonialsPage />, {
      route: '/testimonials#sample-chaldean-name',
    });

    const targetCard = document.getElementById('sample-chaldean-name');
    expect(targetCard).toHaveClass('is-highlighted');
    expect(targetCard?.querySelector('details')).toHaveAttribute('open');

    // Filter down to Vaastu Shastra only
    await user.click(screen.getByRole('button', { name: 'Vaastu Shastra' }));
    expect(document.getElementById('sample-chaldean-name')).toBeNull();
    expect(document.getElementById('sample-vaastu-residence')).not.toBeNull();

    // Reset back to All
    await user.click(screen.getByRole('button', { name: /^All \(/i }));
    expect(document.getElementById('sample-chaldean-name')).not.toBeNull();
  });

  it('filters the 122-client directory by search query, A-Z letter, and empty-state reset', async () => {
    const user = userEvent.setup();
    renderWithRouter(<TestimonialsPage />, { route: '/testimonials' });

    const searchInput = screen.getByLabelText(/search verified clientele/i);
    expect(document.querySelectorAll('.clientele-grid__item')).toHaveLength(122);

    await user.type(searchInput, 'Dubai');
    expect(document.querySelectorAll('.clientele-grid__item')).toHaveLength(6);

    await user.clear(searchInput);
    await user.type(searchInput, 'NonexistentCompanyXYZ');
    expect(screen.getByText(/no clientele entries match/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset directory filter/i }));
    expect(document.querySelectorAll('.clientele-grid__item')).toHaveLength(122);

    // Filter by letter 'Z'
    await user.click(screen.getByRole('button', { name: 'Z' }));
    const zItems = document.querySelectorAll('.clientele-grid__item');
    expect(zItems.length).toBeGreaterThan(0);
    for (const item of zItems) {
      expect(item.textContent?.startsWith('Z')).toBe(true);
    }
  });
});
