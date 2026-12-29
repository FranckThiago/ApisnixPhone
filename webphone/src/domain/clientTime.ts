import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { locale } from '../i18n';
import { customerNumber, describeNumber } from './numbers';
import { ZONE_PREFIXES } from './timezones.data';

const zones = new Map(Object.entries(ZONE_PREFIXES).flatMap(([zone, prefixes]) => prefixes.split(' ').map(prefix => [prefix, zone] as const)));

/** French overseas numbers are often dialled as French ones (`0690…`, `33 690…`): their own country code gives their clock. */
const OVERSEAS: Array<[RegExp, string]> = [
  [/^(590|690|691)/, '590'], [/^(594|694)/, '594'], [/^(596|696|697)/, '596'], [/^(262|692|693|269|639)/, '262'],
];

/**
 * Time zone of the called or calling number, from its numbering plan. Empty while the number is incomplete, internal,
 * or spread over several clocks. A mobile number keeps its first region when its owner moves: display only.
 */
export function clientTimeZone(dialTarget: string, direction?: 'inbound' | 'outbound' | 'unknown'): string {
  const info = describeNumber(dialTarget, direction);
  if (!info.country) return '';
  let digits = customerNumber(dialTarget).replace(/\D/g, '').replace(/^90033(?=[1-9]\d{8}$)/, '33').replace(/^00/, '');
  // Route 8 followed by a North American number, not a call to Japan (81): APISNIX sells the former.
  if (/^81[2-9]\d{9}$/.test(digits)) return '';
  if (info.kind === 'national') digits = info.country === 'CA' ? '1' + digits : '33' + digits.replace(/^0/, '');
  const french = /^330?([1-9]\d{8})$/.exec(digits)?.[1];
  if (digits.startsWith('33')) {
    if (!french) return '';
    const overseas = OVERSEAS.find(([start]) => start.test(french));
    digits = (overseas?.[1] ?? '33') + french;
  } else if (digits.startsWith('1') ? !/^1[2-9]\d{9}$/.test(digits)
    // Only a complete, valid number is trusted.
    : !parsePhoneNumberFromString('+' + digits)?.isValid()) return '';
  for (let length = 8; length; length--) {
    const zone = zones.get(digits.slice(0, length));
    if (zone !== undefined) return zone;
  }
  return '';
}

/** Clock at the customer's, and whether it is a bad moment to call: before 8:00 or from 20:00. */
export function clientTime(zone: string, now: number): { text: string; unsocial: boolean } | null {
  if (!zone) return null;
  try {
    const hour = Number(new Intl.DateTimeFormat('en', { timeZone: zone, hour: 'numeric', hourCycle: 'h23' }).format(now));
    return { text: new Intl.DateTimeFormat(locale(), { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now), unsocial: hour < 8 || hour >= 20 };
  } catch {
    return null; // zone unknown to this browser
  }
}
