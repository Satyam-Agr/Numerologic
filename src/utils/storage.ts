import { FORM_ENDPOINT } from '@/data/homeData';

const pad = (value: number): string => String(value).padStart(2, '0');

export function getTodayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function isValidPhone(value: string): boolean {
  return /^\+?[\d\s()-]{7,}$/.test(value);
}

export function loadRecords<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function saveRecords<T>(key: string, records: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(records));
  } catch {
    // Ignore private browsing or storage quota errors.
  }
}

export async function submitRecord<T extends object>(
  type: string,
  payload: T
): Promise<void> {
  const existing = loadRecords<T & { createdAt: string }>(type);
  existing.push({ ...payload, createdAt: new Date().toISOString() });
  saveRecords(type, existing);

  if (FORM_ENDPOINT) {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ type, ...payload }),
    });
    if (!response.ok) {
      throw new Error(`Submission failed with status ${response.status}`);
    }
  }
}
