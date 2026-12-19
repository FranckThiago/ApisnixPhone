import { describe, expect, it, vi } from 'vitest';
import { DemoDirectorySource, HttpDirectorySource, parseDirectoryEntry, readableCity } from '../src/directory/client';

describe('APISNIX directory', () => {
  it('keeps only the basic fields and needs a readable name', () => {
    expect(parseDirectoryEntry({ entry: { first_name: ' Jean ', last_name: 'DUPONT', address: '12 rue des  Lilas', postal_code: '75011', city: 'Paris', email: 'j@d.fr', comments: 'secret' } }))
      .toEqual({ name: 'Jean DUPONT', address: '12 rue des Lilas, 75011 Paris', email: 'j@d.fr', street: '12 rue des Lilas', place: '75011 Paris' });
    expect(parseDirectoryEntry({ entry: { last_name: 'VERRIER', postal_code: '69300', city: 'CALUIRE ET CUIRE' } })?.place).toBe('69300 Caluire et Cuire');
    expect(readableCity("L'ISLE-SUR-LA-SORGUE")).toBe("L'Isle-sur-la-Sorgue");
    expect(readableCity('Saint-Denis')).toBe('Saint-Denis');
    expect(parseDirectoryEntry({ entry: { first_name: '', last_name: '123', city: 'Paris' } })).toBeNull();
    expect(parseDirectoryEntry({ entry: null })).toBeNull();
    expect(parseDirectoryEntry({ entry: { last_name: 'Roy', email: 'not-an-email' } })).toEqual({ name: 'Roy', address: '', email: '', street: '', place: '' });
  });
  it('sends the number in the body, never in the address, and stays silent on failure', async () => {
    const fetchImpl = vi.fn(async (url: string) => new Response(JSON.stringify(url.endsWith('/me') ? { csrf: 'jeton' } : { entry: { last_name: 'Roy' } }), { status: 200 }));
    const source = new HttpDirectorySource('/api/', fetchImpl as unknown as typeof fetch);
    expect(await source.lookup('+33 1 42 53 86 97')).toEqual({ name: 'Roy', address: '', email: '', street: '', place: '' });
    const [url, init] = fetchImpl.mock.calls[1] as unknown as [string, RequestInit];
    expect(url).toBe('/api/directory'); expect(init.method).toBe('POST'); expect(init.body).toBe('{"number":"33142538697"}');
    expect((init.headers as Record<string, string>)['X-CSRF-Token']).toBe('jeton');
    const noSession = new HttpDirectorySource('/api', (async () => new Response('{}', { status: 200 })) as unknown as typeof fetch);
    expect(await noSession.lookup('0142538697')).toBeNull();
    expect(await source.lookup('12')).toBeNull();
    const failing = new HttpDirectorySource('/api', (async () => { throw new Error('offline'); }) as unknown as typeof fetch);
    expect(await failing.lookup('0142538697')).toBeNull();
    const refused = new HttpDirectorySource('/api', (async () => new Response('', { status: 403 })) as unknown as typeof fetch);
    expect(await refused.lookup('0142538697')).toBeNull();
  });
  it('demonstration knows one fictional number', async () => {
    expect((await new DemoDirectorySource().lookup('0142538697'))?.name).toBe('Jean Dupont');
    expect(await new DemoDirectorySource().lookup('0611223344')).toBeNull();
  });
});
