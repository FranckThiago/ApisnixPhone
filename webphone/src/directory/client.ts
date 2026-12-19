import { useEffect, useState } from 'react';
import { sessionFetch } from '../http/embeddedSession';

/** What the APISNIX directory may know about a number: never certain, always shown with « Peut-être ». */
export interface DirectoryEntry { name: string; address: string; email: string; street: string; place: string }

const SMALL_WORDS = new Set(['et', 'de', 'du', 'des', 'la', 'le', 'les', 'sur', 'sous', 'en', 'aux', 'au', 'lès', 'lez']);
/** « CLAYE SOUILLY » → « Claye Souilly »: files often shout the city. A city already in mixed case is kept. */
export function readableCity(city: string): string {
  if (!city || city !== city.toUpperCase() || city === city.toLowerCase()) return city;
  return city.toLowerCase().replace(/[^\s\-']+/g, (word, at: number) => (at > 0 && SMALL_WORDS.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)));
}

export interface DirectorySource { lookup(number: string): Promise<DirectoryEntry | null> }

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** Untrusted server answer → a displayable entry, or null without a readable name. */
export function parseDirectoryEntry(data: unknown): DirectoryEntry | null {
  if (!data || typeof data !== 'object' || !('entry' in data)) return null;
  const entry = (data as { entry: unknown }).entry;
  if (!entry || typeof entry !== 'object') return null;
  const raw = entry as Record<string, unknown>;
  const name = [text(raw.first_name, 30), text(raw.last_name, 30)].filter(Boolean).join(' ');
  if (!/\p{L}/u.test(name)) return null;
  const place = [text(raw.postal_code, 10), readableCity(text(raw.city, 50))].filter(Boolean).join(' ');
  const street = text(raw.address, 100);
  const email = text(raw.email, 70);
  return { name, address: [street, place].filter(Boolean).join(', '), email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? email : '', street, place };
}

/** The number travels in the request body, never in the address. Any failure simply shows nothing. */
export class HttpDirectorySource implements DirectorySource {
  constructor(private readonly base: string, private readonly fetchImpl: typeof fetch = sessionFetch) {}
  async lookup(number: string): Promise<DirectoryEntry | null> {
    const digits = number.replace(/\D/g, '');
    if (digits.length < 6 || digits.length > 18) return null;
    try {
      const base = this.base.replace(/\/$/, '');
      // Same session token as every other write to the supervision service.
      const me = await this.fetchImpl(base + '/me', { credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(6000) });
      const csrf = me.ok ? (await me.json() as { csrf?: string }).csrf : undefined;
      if (!csrf) return null;
      const response = await this.fetchImpl(base + '/directory', {
        method: 'POST', credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(6000),
        headers: { 'X-CSRF-Token': csrf, 'Content-Type': 'application/json' }, body: JSON.stringify({ number: digits }),
      });
      return response.ok ? parseDirectoryEntry(await response.json()) : null;
    } catch { return null; }
  }
}

/** Demonstration: one fictional number is known, so the mention can be seen without any network. */
export class DemoDirectorySource implements DirectorySource {
  lookup(number: string): Promise<DirectoryEntry | null> {
    return Promise.resolve(number.replace(/\D/g, '').endsWith('142538697')
      ? { name: 'Jean Dupont', address: '12 rue des Lilas, 75011 Paris', email: 'jean.dupont@example.org', street: '12 rue des Lilas', place: '75011 Paris' } : null);
  }
}

/** Looked up once per number, only when asked (no saved contact). A late answer for another number is dropped. */
export function useDirectoryEntry(source: DirectorySource, number: string, wanted: boolean): DirectoryEntry | null {
  const [found, setFound] = useState<{ number: string; entry: DirectoryEntry | null } | null>(null);
  useEffect(() => {
    if (!wanted || !number) return;
    let current = true;
    void source.lookup(number).then(entry => { if (current) setFound({ number, entry }); });
    return () => { current = false; };
  }, [source, number, wanted]);
  return wanted && found?.number === number ? found.entry : null;
}
