/**
 * Time and time zones given by the APISNIX server (Franck, 29 December 2026): a computer set to the wrong time, or a
 * browser that does not know a province stopped changing its clocks, must not give a wrong time at the customer's.
 * Without `/api/client-time` (another host, an older server) the clock is read from the page's own `Date` header and the
 * zones from the browser; without any answer, the computer's clock is used.
 */
const REFRESH = 30 * 60_000;
const SLOW = 20_000;
let offset = 0;
let zones: Record<string, number> = {};
let askedAt: number | undefined;

export const serverNow = (now: number) => now + offset;
/** Minutes ahead of UTC in this zone, when the server said so. */
export const serverZone = (zone: string): number | undefined => Object.hasOwn(zones, zone) ? zones[zone] : undefined;

export async function syncServerClock(ask: typeof fetch = fetch, clock: () => number = Date.now): Promise<void> {
  const sent = clock();
  // `sent < askedAt`: the computer's clock was put back meanwhile, the difference is no longer right.
  if (askedAt !== undefined && sent >= askedAt && sent - askedAt < REFRESH) return;
  askedAt = sent;
  /** The answer took too long to say what time it is: keep what we had. */
  const learn = (time: number, from: number) => {
    const received = clock();
    if (!Number.isFinite(time) || time <= 0 || received - from > SLOW) return false;
    offset = time - (from + received) / 2;
    return true;
  };
  try {
    const answer = await ask('/api/client-time', { cache: 'no-store' });
    if (answer.ok) {
      const body = await answer.json() as { now?: unknown; offsets?: unknown };
      if (body.offsets && typeof body.offsets === 'object') {
        zones = Object.fromEntries(Object.entries(body.offsets).filter(([, minutes]) => Number.isFinite(minutes) && Math.abs(minutes as number) <= 900)) as Record<string, number>;
      }
      if (learn(Number(body.now), sent)) return;
    }
  } catch { /* the page's own header, below */ }
  try {
    const from = clock();
    const answer = await ask('/', { method: 'HEAD', cache: 'no-store' });
    // The header is cut to the second, hence the half second.
    if (learn(Date.parse(answer.headers.get('date') ?? '') + 500, from)) return;
  } catch { /* the computer's clock */ }
  askedAt = undefined; // asked again with the next number
}
