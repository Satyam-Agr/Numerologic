import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { RashiExplorer } from './RashiExplorer';

describe('RashiExplorer', () => {
  it('renders all 12 Rashi tabs and updates the panel when selecting a different Rashi', async () => {
    const user = userEvent.setup();
    renderWithRouter(<RashiExplorer />);

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(12);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(/Mesh/i);

    await user.click(screen.getByRole('tab', { name: /Vrishabh/i }));
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(/Vrishabh/i);
    expect(screen.getByText(/LORD: SUKRA \(VENUS\)/i)).toBeInTheDocument();
  });
});
