import { sessionFetch } from '../http/embeddedSession';
import { MAX_VOLUME } from '../domain/types';
import type { PhoneController } from './types';

/** Gestures counted by the supervision service: a measure of use, nothing about the other party. */
export type UsageAction = 'attente' | 'reprise' | 'transfert' | 'consultation' | 'transfert_accompagne' | 'conference' | 'volume';
export type UsageReporter = (action: UsageAction, value?: number) => void;

/** Posts one gesture to the supervision service; a failure is silent, the call never depends on it. */
export function httpUsageReporter(base: string, fetchImpl: typeof fetch = sessionFetch): UsageReporter {
  return (action, value) => {
    void (async () => {
      try {
        const me = await fetchImpl(base + '/me', { credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(10000) });
        const csrf = me.ok ? (await me.json() as { csrf?: string }).csrf : undefined;
        if (!csrf) return;
        await fetchImpl(base + '/phone-usage', { method: 'POST', credentials: 'include', cache: 'no-store', keepalive: true,
          headers: { 'X-CSRF-Token': csrf, 'Content-Type': 'application/json' }, body: JSON.stringify(value === undefined ? { action } : { action, value }), signal: AbortSignal.timeout(10000) });
      } catch { /* the measure never disturbs the phone */ }
    })();
  };
}

/**
 * Reports the listening volume once the phone is open, then after each change that lasted `settle` ms:
 * dragging the slider gives one level, not twenty. Returns the listener to call with every known level.
 */
export function watchVolume(report: UsageReporter, settle = 2000): (volume: number) => void {
  let told: number | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  return volume => {
    const level = Math.max(0, Math.min(MAX_VOLUME, Math.round(volume)));
    clearTimeout(timer);
    if (level === told || Number.isNaN(level)) return;
    timer = setTimeout(() => { told = level; try { report('volume', level); } catch { /* never the phone's problem */ } }, settle);
  };
}

/**
 * Counts holds and transfers asked from the interface. A hold counts when the conversation really changes side
 * (active → held, held → active); a transfer, a consultation or a conference counts once the PBX accepted it.
 */
export function countUsage<T extends PhoneController>(phone: T, report: UsageReporter): T {
  const tell = (action: UsageAction) => { try { report(action); } catch { /* never the phone's problem */ } };
  const setHeld = phone.setHeld.bind(phone);
  phone.setHeld = held => {
    const call = phone.getSnapshot().call;
    if (call && !call.holdPending && call.phase === (held ? 'active' : 'held')) tell(held ? 'attente' : 'reprise');
    setHeld(held);
  };
  const after = <A extends unknown[]>(method: ((...args: A) => Promise<void>) | undefined, action: UsageAction) =>
    method && (async (...args: A) => { await method.apply(phone, args); tell(action); });
  phone.transfer = after(phone.transfer, 'transfert');
  phone.callSecond = after(phone.callSecond, 'consultation');
  phone.completeTransfer = after(phone.completeTransfer, 'transfert_accompagne');
  phone.startConference = after(phone.startConference, 'conference');
  return phone;
}
