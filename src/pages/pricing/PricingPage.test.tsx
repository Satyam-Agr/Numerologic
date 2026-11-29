import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { PricingPage } from './index';

describe('PricingPage', () => {
  it('renders all 3 consultation categories, 8 packages, and the Mother & Child NGO pledge', () => {
    renderWithRouter(<PricingPage />, { route: '/pricing' });

    expect(screen.getByText('Numerology Consultations')).toBeInTheDocument();
    expect(screen.getByText('Vaastu Consultations')).toBeInTheDocument();
    expect(screen.getByText('Astrology & Horoscope Reports')).toBeInTheDocument();

    // 8 Book Reading CTAs (1 per package)
    expect(screen.getAllByRole('link', { name: /book reading/i })).toHaveLength(8);
    expect(
      screen.getByRole('link', { name: /visit mother and child school/i })
    ).toHaveAttribute('href', 'http://www.motherandchildschool.com');
  });

  it('switches displayed fees cleanly between Both, INR only, and USD only', async () => {
    const user = userEvent.setup();
    renderWithRouter(<PricingPage />, { route: '/pricing' });

    const bothBtn = screen.getByRole('button', { name: 'INR & USD' });
    const inrBtn = screen.getByRole('button', { name: 'INR (Rs.)' });
    const usdBtn = screen.getByRole('button', { name: 'USD (US$)' });

    expect(bothBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Rs. 9,100/-')).toBeInTheDocument();
    expect(screen.getByText('International: US$ 199')).toBeInTheDocument();

    await user.click(usdBtn);
    expect(usdBtn).toHaveAttribute('aria-pressed', 'true');
    expect(bothBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText('US$ 199')).toBeInTheDocument();
    expect(screen.queryByText('Rs. 9,100/-')).not.toBeInTheDocument();

    await user.click(inrBtn);
    expect(inrBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Rs. 9,100/-')).toBeInTheDocument();
    expect(screen.queryByText('International: US$ 199')).not.toBeInTheDocument();
  });
});
