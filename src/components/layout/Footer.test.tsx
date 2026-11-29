import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { loadRecords } from '@/utils/storage';
import { Footer } from './Footer';

describe('Footer', () => {
  it('renders official connect links and direct routes to Privacy and Terms', () => {
    renderWithRouter(<Footer />);

    expect(
      screen.getByRole('link', { name: /numerologic@gmail\.com/i })
    ).toHaveAttribute('href', 'mailto:numerologic@gmail.com');
    expect(screen.getByRole('link', { name: /instagram/i })).toHaveAttribute(
      'href',
      'https://www.instagram.com/numerologic.in'
    );
    expect(screen.getByRole('link', { name: /^privacy$/i })).toHaveAttribute(
      'href',
      '/privacy'
    );
    expect(screen.getByRole('link', { name: /^terms$/i })).toHaveAttribute(
      'href',
      '/terms'
    );
  });

  it('rejects an invalid newsletter email and focuses the email input', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Footer />);

    const input = screen.getByLabelText(/email address/i);
    await user.type(input, 'not-an-email');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));

    expect(screen.getByRole('status')).toHaveTextContent(
      /⚠ Please enter a valid email address\./i
    );
    expect(input).toHaveFocus();
  });

  it('subscribes a valid email address, clears the field, and persists to localStorage', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Footer />);

    const input = screen.getByLabelText(/email address/i);
    await user.type(input, 'reader@example.com');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      /✓ Thank you — you are on the list\./i
    );
    expect(input).toHaveValue('');

    const subscribers = loadRecords<{ email: string }>('subscribers');
    expect(subscribers).toHaveLength(1);
    expect(subscribers[0].email).toBe('reader@example.com');
  });
});
