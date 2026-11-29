import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { LegalPage } from './index';

describe('LegalPage', () => {
  it('renders Privacy Policy with draft banner, switcher, TOC, and Kolkata Head Office details', () => {
    renderWithRouter(<LegalPage documentKey="privacy" />, { route: '/privacy' });

    expect(
      screen.getByRole('heading', { level: 1, name: /privacy policy/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('note')).toHaveTextContent(
      /pending client legal review/i
    );
    expect(
      screen.getByRole('complementary', { name: /on this page/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Kripalani House/i).length).toBeGreaterThanOrEqual(2);
  });

  it('renders Terms of Service with Kolkata jurisdiction and consultation disclaimer', () => {
    renderWithRouter(<LegalPage documentKey="terms" />, { route: '/terms' });

    expect(
      screen.getByRole('heading', { level: 1, name: /terms of service/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Kolkata/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: /^privacy policy$/i })
    ).toHaveAttribute('href', '/privacy');
  });
});
