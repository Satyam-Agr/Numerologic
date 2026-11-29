import { describe, expect, it, vi } from 'vitest';
import {
  getTodayISO,
  isValidEmail,
  isValidPhone,
  loadRecords,
  saveRecords,
  submitRecord,
} from './storage';

describe('storage utilities', () => {
  describe('getTodayISO', () => {
    it('returns the current local date formatted as YYYY-MM-DD', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date(2026, 2, 5)); // March 5, 2026

      expect(getTodayISO()).toBe('2026-03-05');

      vi.useRealTimers();
    });
  });

  describe('isValidEmail', () => {
    it.each([
      'numerologic@gmail.com',
      'abhhey@numerologic.co.in',
      'first.last+tag@sub.domain.org',
    ])('accepts valid email %s', (email) => {
      expect(isValidEmail(email)).toBe(true);
    });

    it.each([
      '',
      'plainaddress',
      'missing-domain@',
      '@missing-user.com',
      'space in@email.com',
      'short@tld.c',
    ])('rejects invalid email "%s"', (email) => {
      expect(isValidEmail(email)).toBe(false);
    });
  });

  describe('isValidPhone', () => {
    it.each([
      '+91 98310 28888',
      '(033) 4007-8889',
      '9830888888',
      '+1-604-555-0199',
    ])('accepts valid phone number %s', (phone) => {
      expect(isValidPhone(phone)).toBe(true);
    });

    it.each(['', '12345', 'abc-def-ghij', '+91 98310 abc'])(
      'rejects invalid phone number "%s"',
      (phone) => {
        expect(isValidPhone(phone)).toBe(false);
      }
    );
  });

  describe('loadRecords & saveRecords', () => {
    it('returns an empty array when no key exists', () => {
      expect(loadRecords('nonexistent')).toEqual([]);
    });

    it('round-trips structured records through localStorage', () => {
      const records = [{ id: 1, name: 'Ananya' }];
      saveRecords('test_records', records);

      expect(loadRecords('test_records')).toEqual(records);
    });

    it('gracefully falls back to an empty array on corrupt or non-array JSON', () => {
      localStorage.setItem('corrupt', '{not valid json');
      localStorage.setItem('object_only', JSON.stringify({ key: 'value' }));

      expect(loadRecords('corrupt')).toEqual([]);
      expect(loadRecords('object_only')).toEqual([]);
    });
  });

  describe('submitRecord', () => {
    it('appends the record with an ISO createdAt timestamp to localStorage', async () => {
      await submitRecord('subscribers', { email: 'client@example.com' });
      await submitRecord('subscribers', { email: 'second@example.com' });

      const stored = loadRecords<{ email: string; createdAt: string }>('subscribers');
      expect(stored).toHaveLength(2);
      expect(stored[0].email).toBe('client@example.com');
      expect(stored[1].email).toBe('second@example.com');
      expect(Date.parse(stored[0].createdAt)).not.toBeNaN();
    });
  });
});
