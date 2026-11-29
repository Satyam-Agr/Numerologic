import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { loadRecords } from '@/utils/storage';
import { BookingSection } from './BookingSection';

function getFutureDateISO(daysAhead = 7): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

describe('BookingSection', () => {
  it('pre-selects the consultation dropdown from the ?service= query parameter', () => {
    renderWithRouter(<BookingSection />, {
      route: '/?service=Vaastu%20Shastra#booking',
    });

    const select = screen.getByLabelText(/consultation \/ service/i);
    expect(select).toHaveValue('Vaastu Shastra');
  });

  it('validates required fields, marks aria-invalid, focuses first error, and shows accessible status', async () => {
    const user = userEvent.setup();
    renderWithRouter(<BookingSection />);

    await user.click(screen.getByRole('button', { name: /request booking/i }));

    const status = screen.getByRole('status');
    expect(status).toHaveTextContent(/⚠/);
    expect(status).toHaveTextContent(/highlighted fields/i);

    const nameInput = screen.getByLabelText(/full name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveFocus();
  });

  it('submits a valid booking, saves to localStorage, shows confirmation, and marks the slot booked', async () => {
    const user = userEvent.setup();
    const futureDate = getFutureDateISO(10);

    renderWithRouter(<BookingSection />);

    await user.type(screen.getByLabelText(/full name/i), 'Aarav Sen');
    await user.type(screen.getByLabelText(/^email/i), 'aarav@example.com');
    await user.type(screen.getByLabelText(/phone/i), '+91 98310 28888');
    await user.selectOptions(
      screen.getByLabelText(/consultation \/ service/i),
      'Indian (Chaldean) Numerology'
    );
    await user.type(screen.getByLabelText(/preferred date/i), futureDate);
    await user.selectOptions(screen.getByLabelText(/^time/i), '10:00 AM');
    await user.click(screen.getByRole('button', { name: /request booking/i }));

    const status = await screen.findByRole('status');
    expect(status).toHaveTextContent(/✓ Thank you, Aarav\./i);
    expect(status).toHaveTextContent(/10:00 AM/);

    const saved = loadRecords<{ name: string; time: string; date: string }>('bookings');
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({
      name: 'Aarav Sen',
      date: futureDate,
      time: '10:00 AM',
    });

    // Picking the same date again disables the previously booked slot
    await user.type(screen.getByLabelText(/preferred date/i), futureDate);
    const bookedOption = screen.getByRole('option', { name: /10:00 AM \(booked\)/i });
    expect(bookedOption).toBeDisabled();
  });

  it('rejects an invalid optional phone number while keeping valid fields clean', async () => {
    const user = userEvent.setup();
    renderWithRouter(<BookingSection />);

    await user.type(screen.getByLabelText(/full name/i), 'Meera Das');
    await user.type(screen.getByLabelText(/^email/i), 'meera@example.com');
    await user.type(screen.getByLabelText(/phone/i), 'bad');
    await user.selectOptions(
      screen.getByLabelText(/consultation \/ service/i),
      'Baby / Child Names'
    );
    await user.type(screen.getByLabelText(/preferred date/i), getFutureDateISO(5));
    await user.selectOptions(screen.getByLabelText(/^time/i), '11:00 AM');
    await user.click(screen.getByRole('button', { name: /request booking/i }));

    const phoneInput = screen.getByLabelText(/phone/i);
    expect(phoneInput).toHaveAttribute('aria-invalid', 'true');
    expect(phoneInput).toHaveFocus();
  });
});
