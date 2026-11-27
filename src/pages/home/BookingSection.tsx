import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties, FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BOOKING_SERVICES, TIME_SLOTS } from '@/data/homeData';
import { ROUTES } from '@/router/routes';
import type { BookingPayload, FormStatus, StoredBooking } from '@/types';
import {
  getTodayISO,
  isValidEmail,
  isValidPhone,
  loadRecords,
  submitRecord,
} from '@/utils/storage';

const INITIAL_FORM: BookingPayload = {
  name: '',
  email: '',
  phone: '',
  dob: '',
  reading: '',
  date: '',
  time: '',
  notes: '',
};

type BookingField = keyof BookingPayload;

export function BookingSection() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState<BookingPayload>(() => {
    const requestedService = searchParams.get('service');
    if (
      requestedService &&
      (BOOKING_SERVICES as readonly string[]).includes(requestedService)
    ) {
      return { ...INITIAL_FORM, reading: requestedService };
    }
    return INITIAL_FORM;
  });
  const [invalidFields, setInvalidFields] = useState<Set<BookingField>>(new Set());
  const [status, setStatus] = useState<FormStatus>({ message: '', kind: '' });
  const [submitting, setSubmitting] = useState(false);
  const [bookingVersion, setBookingVersion] = useState(0);

  const formRef = useRef<HTMLFormElement>(null);
  const today = getTodayISO();

  useEffect(() => {
    const requestedService = searchParams.get('service');
    if (
      requestedService &&
      (BOOKING_SERVICES as readonly string[]).includes(requestedService)
    ) {
      setFormData((prev) => ({ ...prev, reading: requestedService }));
      setInvalidFields((prev) => {
        if (!prev.has('reading')) return prev;
        const next = new Set(prev);
        next.delete('reading');
        return next;
      });
    }
  }, [searchParams]);

  const takenSlots = useMemo(() => {
    if (!formData.date) return new Set<string>();
    const booked = loadRecords<StoredBooking>('bookings')
      .filter((entry) => entry.date === formData.date)
      .map((entry) => entry.time);
    return new Set(booked);
  }, [formData.date, bookingVersion]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as BookingField;

    setFormData((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'date' ? { time: '' } : {}),
    }));

    setInvalidFields((prev) => {
      if (!prev.has(field)) return prev;
      const next = new Set(prev);
      next.delete(field);
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const invalid: BookingField[] = [];
    if (formData.name.trim().length < 2) invalid.push('name');
    if (!isValidEmail(formData.email.trim())) invalid.push('email');
    if (formData.phone.trim() && !isValidPhone(formData.phone.trim())) {
      invalid.push('phone');
    }
    if (!formData.reading) invalid.push('reading');
    if (!formData.date || formData.date < getTodayISO()) invalid.push('date');
    if (!formData.time) invalid.push('time');

    if (invalid.length > 0) {
      setInvalidFields(new Set(invalid));
      const firstControl = formRef.current?.elements.namedItem(invalid[0]);
      if (firstControl instanceof HTMLElement) firstControl.focus();
      setStatus({
        message:
          'Please check the highlighted fields (a future date and an available time are required).',
        kind: 'error',
      });
      return;
    }

    setInvalidFields(new Set());
    setSubmitting(true);
    setStatus({ message: 'Sending your request…', kind: '' });

    try {
      await submitRecord('bookings', formData);
      const formattedDate = new Date(`${formData.date}T00:00`).toLocaleDateString(
        undefined,
        { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
      );
      const firstName = formData.name.trim().split(/\s+/)[0];
      setStatus({
        message: `Thank you, ${firstName}. Your ${formData.reading} request for ${formattedDate} at ${formData.time} has been received. You'll hear back at ${formData.email.trim()} to confirm.`,
        kind: 'success',
      });
      setFormData(INITIAL_FORM);
      setBookingVersion((v) => v + 1);
    } catch {
      setStatus({
        message:
          'Something went wrong sending your request. Please try again or use the Email link below.',
        kind: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const statusPrefix =
    status.kind === 'error' ? '⚠ ' : status.kind === 'success' ? '✓ ' : '';

  return (
    <section className="booking" id="booking">
      <div className="booking__inner">
        <div className="booking__intro home-reveal">
          <p className="booking__label">BOOK A READING</p>
          <h2 className="booking__heading">
            Choose your <em>moment.</em>
          </h2>
          <p className="booking__desc">
            Share a few details and pick a time that suits you. Your date of birth and
            full name help prepare your reading in advance.
          </p>
          <div className="booking__pricing-cta">
            <Link
              to={ROUTES.pricing}
              viewTransition
              className="link-arrow link-arrow--underline"
            >
              VIEW CONSULTATION FEES &amp; PAYMENT DETAILS &nbsp;
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <form
          ref={formRef}
          className="booking__form home-reveal"
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          id="bookingForm"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="bName">FULL NAME *</label>
              <input
                id="bName"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                className={invalidFields.has('name') ? 'invalid' : undefined}
                aria-invalid={invalidFields.has('name') || undefined}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="bEmail">EMAIL *</label>
              <input
                id="bEmail"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className={invalidFields.has('email') ? 'invalid' : undefined}
                aria-invalid={invalidFields.has('email') || undefined}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="bPhone">PHONE</label>
              <input
                id="bPhone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                className={invalidFields.has('phone') ? 'invalid' : undefined}
                aria-invalid={invalidFields.has('phone') || undefined}
              />
            </div>

            <div className="form-field">
              <label htmlFor="bDob">DATE OF BIRTH</label>
              <input
                id="bDob"
                name="dob"
                type="date"
                max={today}
                value={formData.dob}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-field">
            <div className="form-field__head">
              <label htmlFor="bReading">CONSULTATION / SERVICE *</label>
              <Link
                to={`${ROUTES.pricing}#consultation-fees`}
                viewTransition
                className="form-field__pricing-link"
              >
                View fees &rarr;
              </Link>
            </div>
            <select
              id="bReading"
              name="reading"
              value={formData.reading}
              onChange={handleChange}
              className={invalidFields.has('reading') ? 'invalid' : undefined}
              aria-invalid={invalidFields.has('reading') || undefined}
              required
            >
              <option value="">Select a consultation</option>
              {BOOKING_SERVICES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="bDate">PREFERRED DATE *</label>
              <input
                id="bDate"
                name="date"
                type="date"
                min={today}
                value={formData.date}
                onChange={handleChange}
                className={invalidFields.has('date') ? 'invalid' : undefined}
                aria-invalid={invalidFields.has('date') || undefined}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="bTime">TIME *</label>
              <select
                id="bTime"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={invalidFields.has('time') ? 'invalid' : undefined}
                aria-invalid={invalidFields.has('time') || undefined}
                required
              >
                {!formData.date ? (
                  <option value="">Pick a date first</option>
                ) : (
                  <>
                    <option value="">Select a time</option>
                    {TIME_SLOTS.map((slot) => {
                      const isTaken = takenSlots.has(slot);
                      return (
                        <option key={slot} value={slot} disabled={isTaken}>
                          {isTaken ? `${slot} (booked)` : slot}
                        </option>
                      );
                    })}
                  </>
                )}
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="bNotes">ANYTHING YOU&apos;D LIKE ME TO KNOW</label>
              <textarea
                id="bNotes"
                name="notes"
                rows={2}
                value={formData.notes}
                onChange={handleChange}
              />
          </div>

          <button
            type="submit"
            className="cta-section__btn booking__submit"
            disabled={submitting}
          >
            REQUEST BOOKING &nbsp;<span aria-hidden="true">&rarr;</span>
          </button>

          <p
            className={`form-status${status.kind ? ` ${status.kind}` : ''}`}
            role="status"
            aria-live="polite"
          >
            {status.message ? `${statusPrefix}${status.message}` : ''}
          </p>
        </form>
      </div>
    </section>
  );
}
