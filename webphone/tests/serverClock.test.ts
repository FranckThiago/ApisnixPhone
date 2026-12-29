import { expect, it } from 'vitest';
import { serverNow, syncServerClock } from '../src/app/serverClock';

const real = Date.UTC(2026, 11, 29, 11, 0, 0);
const server = (date: string | null) => (async () => new Response(null, { headers: date ? { date } : {} })) as unknown as typeof fetch;

it('follows the server when the computer is set to the wrong time, and asks again only later', async () => {
  let pc = real + 3 * 3_600_000; // three hours fast
  await syncServerClock(server(null), () => pc);
  expect(serverNow(pc)).toBe(pc);
  await syncServerClock((async () => { throw new Error('offline'); }) as unknown as typeof fetch, () => pc);
  expect(serverNow(pc)).toBe(pc);
  await syncServerClock(server(new Date(real).toUTCString()), () => pc);
  expect(Math.abs(serverNow(pc) - real)).toBeLessThan(1000);
  pc += 60_000;
  await syncServerClock((() => { throw new Error('asked too soon'); }) as unknown as typeof fetch, () => pc);
  expect(Math.abs(serverNow(pc) - real - 60_000)).toBeLessThan(1000);
  pc -= 3 * 3_600_000; // the agent sets the clock right
  await syncServerClock(server(new Date(real + 60_000).toUTCString()), () => pc);
  expect(Math.abs(serverNow(pc) - real - 60_000)).toBeLessThan(1000);
});
