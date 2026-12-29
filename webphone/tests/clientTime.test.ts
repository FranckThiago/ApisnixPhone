import { afterEach, describe, expect, it } from 'vitest';
import { clientTime, clientTimeZone } from '../src/domain/clientTime';
import { describeNumber } from '../src/domain/numbers';
import { setLanguage } from '../src/i18n';

const winter = Date.UTC(2026, 11, 29, 14, 42), summer = Date.UTC(2027, 6, 1, 14, 42);
const at = (number: string, now = winter, direction?: 'inbound') => clientTime(clientTimeZone(number, direction), now)?.text;
afterEach(() => setLanguage('fr'));

describe('time at the customer’s', () => {
  it('reads every way of writing a French number, and its overseas ones', () => {
    for (const n of ['0612345678', '33612345678', '0033612345678', '+33612345678', '612345678', '633612345678', '90033612345678']) expect(at(n), n).toBe('15:42');
    expect(at('0612345678', summer)).toBe('16:42');
    for (const [n, time] of [['0690123456', '10:42'], ['0590901234', '10:42'], ['0696123456', '10:42'], ['0694123456', '11:42'], ['0692123456', '18:42'], ['0639123456', '17:42'], ['262692123456', '18:42']] as const) expect(at(n), n).toBe(time);
  });
  it('reads the Canadian provinces, with the 2026 end of clock changes', () => {
    for (const [n, w, s] of [['15145550100', '09:42', '10:42'], ['14165550100', '09:42', '10:42'], ['16045550100', '07:42', '07:42'], ['14035550100', '08:42', '08:42'],
      ['12045550100', '09:42', '09:42'], ['13065550100', '08:42', '08:42'], ['14745550100', '08:42', '08:42'], ['14235550100', '09:42', '10:42'], ['19025550100', '10:42', '11:42'], ['17095550100', '11:12', '12:12'], ['18075550100', '09:42', '10:42'], ['18072230100', '09:42', '09:42']] as const) {
      expect(at(n), n).toBe(w); expect(at(n, summer), n).toBe(s);
    }
    expect(at('5145550100', winter, 'inbound')).toBe('09:42');
    expect(at('18675550100')).toBeUndefined();
    for (const n of ['12575550100', '18735550100', '19425550100', '14285550100']) expect(describeNumber(n).country, n).toBe('CA');
  });
  it('reads the United States and the other countries sold', () => {
    for (const [n, time] of [['12125550100', '09:42'], ['16895550100', '09:42'], ['13125550100', '08:42'], ['13105550100', '06:42'], ['16025550100', '07:42'],
      ['32475123456', '15:42'], ['41442201515', '15:42'], ['34912345678', '15:42'], ['442079460000', '14:42'], ['525512345678', '08:42'], ['576011234567', '09:42'], ['237699000001', '15:42'], ['212612345678', undefined]] as const)
      if (time) expect(at(n), n).toBe(time); else expect(clientTimeZone(n)).toBe('Africa/Casablanca');
  });
  it('shows nothing for an extension, an unfinished number or a route prefix', () => {
    for (const n of ['', '8523', '06123', '1514555', '815145550100', '*72#']) expect(clientTimeZone(n), n).toBe('');
  });
  it('warns before 8:00 and from 20:00', () => {
    const paris = (h: number) => clientTime('Europe/Paris', Date.UTC(2026, 11, 29, h - 1, 0))?.unsocial;
    expect([7, 8, 19, 20].map(paris)).toEqual([true, false, false, true]);
    expect(clientTime('Mars/Base', winter)).toBeNull();
  });
  it('trusts the server over the browser and over what is settled here', () => {
    expect(clientTime('America/Vancouver', winter, -480)?.text).toBe('06:42');
    expect(clientTime('Europe/Paris', winter, 0)?.text).toBe('14:42');
  });
});
