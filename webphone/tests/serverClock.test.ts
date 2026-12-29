import { beforeEach, expect, it, vi } from 'vitest';

const real = Date.UTC(2026, 11, 29, 11, 0, 0);
let clock: typeof import('../src/app/serverClock');
beforeEach(async () => { vi.resetModules(); clock = await import('../src/app/serverClock'); });
type Answers = { api?: () => Response | Promise<Response>; page?: () => Response | Promise<Response> };
const missing = () => new Response('', { status: 404 });
const server = ({ api = missing, page = missing }: Answers) => vi.fn(async (url: string) => (url === '/' ? page() : api())) as unknown as typeof fetch;
const dated = (at: number) => () => new Response(null, { headers: { date: new Date(at).toUTCString() } });
const near = (value: number, wanted: number) => expect(Math.abs(value - wanted)).toBeLessThan(1000);

it('takes the time and the zones from the server when the computer is wrong, and asks again only later', async () => {
  let pc = real + 3 * 3_600_000;
  const ask = server({ api: () => Response.json({ now: real, rules: '2026f', offsets: { 'America/Vancouver': -420, 'Bad/Zone': 'x' } }) });
  await clock.syncServerClock(ask, () => pc);
  near(clock.serverNow(pc), real);
  expect(clock.serverZone('America/Vancouver')).toBe(-420);
  expect(clock.serverZone('Bad/Zone')).toBeUndefined();
  expect(clock.serverZone('constructor')).toBeUndefined();
  pc += 60_000;
  await clock.syncServerClock(ask, () => pc);
  expect(ask).toHaveBeenCalledTimes(1);
  pc += 30 * 60_000;
  await clock.syncServerClock(ask, () => pc);
  expect(ask).toHaveBeenCalledTimes(2);
});

it('reads the page’s own header when the server does not have the answer', async () => {
  const pc = real - 7_200_000;
  await clock.syncServerClock(server({ page: dated(real) }), () => pc);
  near(clock.serverNow(pc), real);
  expect(clock.serverZone('America/Vancouver')).toBeUndefined();
});

it('keeps the computer’s clock without any usable answer, then asks again', async () => {
  const offline = () => { throw new Error('offline'); };
  await clock.syncServerClock(server({ api: offline, page: offline }), () => real);
  await clock.syncServerClock(server({ api: () => new Response('<html>', { status: 200 }) }), () => real);
  expect(clock.serverNow(real)).toBe(real);
  let pc = real; // an answer that takes a minute says nothing about the time
  await clock.syncServerClock(server({ api: () => { pc += 60_000; return Response.json({ now: real, offsets: {} }); } }), () => pc);
  expect(clock.serverNow(pc)).toBe(pc);
  await clock.syncServerClock(server({ api: () => Response.json({ now: real + 3_600_000, offsets: {} }) }), () => pc);
  near(clock.serverNow(pc), real + 3_600_000);
});
