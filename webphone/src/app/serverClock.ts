/**
 * Clock of the server that serves the page. A computer set to the wrong time must not give a wrong time at the
 * customer's (Franck, 29 December 2026): the page asks its own server and keeps the difference. Without an answer,
 * the computer's clock is used as before.
 */
const REFRESH = 30 * 60_000;
let offset = 0;
let askedAt: number | undefined;

export const serverNow = (now: number) => now + offset;

export async function syncServerClock(ask: typeof fetch = fetch, clock: () => number = Date.now): Promise<void> {
  const sent = clock();
  // `sent < askedAt`: the computer's clock was put back meanwhile, the difference is no longer right.
  if (askedAt !== undefined && sent >= askedAt && sent - askedAt < REFRESH) return;
  askedAt = sent;
  try {
    const answer = await ask('/', { method: 'HEAD', cache: 'no-store' });
    const date = Date.parse(answer.headers.get('date') ?? '');
    const received = clock();
    // The answer took too long to say what time it is: keep what we had.
    if (!Number.isFinite(date) || received - sent > 20_000) throw new Error('no usable time');
    // The header is cut to the second, hence the half second.
    offset = date + 500 - (sent + received) / 2;
  } catch {
    askedAt = undefined; // asked again with the next number
  }
}
