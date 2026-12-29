import { AsYouType, getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from 'libphonenumber-js';
import { locale, t } from '../i18n';
import { fold } from './format';

/**
 * What the user typed, what will really be dialled, and display-only metadata
 * are kept apart. A leading + uses the PBX format: +33 becomes 0033, otherwise
 * only + is removed. National zeros and every numeric carrier selector stay
 * unchanged. Display normalization must never choose the outgoing route.
 */
export interface DialInput {
  rawInput: string;
  dialTarget: string;
  valid: boolean;
  reason?: 'empty' | 'characters' | 'plus' | 'length';
}

export interface NumberInfo {
  kind: 'international' | 'national' | 'internal' | 'unknown';
  country?: CountryCode;
  countryName?: string;
  /** Pretty version for reading only; never send it to the phone. */
  display: string;
}

const VISUAL_SEPARATORS = /[\s\u00a0().-]/g;
const regionNames = new Map<string, Intl.DisplayNames>();

/** APISNIX has no Philippines route: 633 + nine digits is 6 + French E.164. */
export function customerNumber(value: string): string {
  const match = /^(?:\+|00)?633([1-9]\d{8})$/.exec(value.replace(VISUAL_SEPARATORS, ''));
  return match ? '33' + match[1] : value;
}


export function parseDialInput(rawInput: string): DialInput {
  let dialTarget = rawInput.replace(VISUAL_SEPARATORS, '');
  if (!dialTarget) return { rawInput, dialTarget, valid: false, reason: 'empty' };
  if (!/^[+\d*#]+$/.test(dialTarget)) return { rawInput, dialTarget, valid: false, reason: 'characters' };
  if (dialTarget.lastIndexOf('+') > 0) return { rawInput, dialTarget, valid: false, reason: 'plus' };
  if (dialTarget.length > 32 || dialTarget === '+') return { rawInput, dialTarget, valid: false, reason: 'length' };
  if (dialTarget.startsWith('+')) {
    if (!/^\+\d+$/.test(dialTarget)) return { rawInput, dialTarget, valid: false, reason: 'plus' };
    dialTarget = dialTarget.startsWith('+33') ? '00' + dialTarget.slice(1) : dialTarget.slice(1);
  }
  return { rawInput, dialTarget, valid: true };
}

/** Keeps only what a keypad or a paste may add to the dial field. */
export function filterDialCharacters(value: string): string {
  return value.replace(/[^\d+*#\s().-]/g, '').slice(0, 40);
}

/** Country name in the language of the interface, or in the one given. */
export function countryName(country: CountryCode | undefined, language = locale()): string | undefined {
  if (!country) return undefined;
  try {
    let names = regionNames.get(language);
    if (!names) regionNames.set(language, names = new Intl.DisplayNames([language], { type: 'region' }));
    return names.of(country) ?? country;
  } catch {
    return country;
  }
}

/** Country search on the server uses the numbering plan, not a contact's location. */
export function countrySearchCodes(query: string, language: string): string[] {
  const name = fold(query.trim());
  if (name.length < 2 || /[0-9]/.test(name)) return [];
  return [...new Set(getCountries().filter(country => fold(countryName(country, language) ?? '').includes(name))
    .map(country => getCountryCallingCode(country)))];
}

/** Canadian area codes supplied by APISNIX, completed with those in service at the North American administrator (nanpa.com, 29 December 2026); any other +1 code is read as the United States unless the metadata knows better. */
const CANADIAN_AREA_CODES = new Set([
  '204', '226', '236', '249', '250', '257', '263', '289', '306', '343', '354', '365', '367', '368', '382', '403', '416', '418',
  '428', '431', '437', '438', '450', '468', '474', '506', '514', '519', '548', '579', '581', '584', '587', '600', '604', '613',
  '639', '647', '672', '683', '705', '709', '742', '753', '778', '780', '782', '807', '819', '825', '867', '873', '879', '888',
  '902', '905', '942',
]);

/** Country of the PBX's national dial plan: a number typed `06…` is a French national number here. */
export const NATIONAL_COUNTRY: CountryCode = 'FR';

function northAmerica(digitsAfterOne: string): CountryCode | undefined {
  const area = digitsAfterOne.slice(0, 3);
  if (area.length < 3) return 'CA';
  if (CANADIAN_AREA_CODES.has(area)) return 'CA';
  const typer = new AsYouType();
  typer.input('+1' + digitsAfterOne);
  // Caribbean and other members of the +1 plan keep their own flag.
  const known = typer.getCountry();
  return known && known !== 'CA' ? known : 'US';
}

/** Longest number read as an internal extension when it has no country code. */
const INTERNAL_MAX_LENGTH = 6;

/**
 * The number with its country code in front, or null for a national number or
 * an extension. The PBX dials abroad with the bare country code (`41…` =
 * Switzerland), so a long number without + and without a leading 0 carries one.
 */
function withCountryCode(dialTarget: string): string | null {
  if (dialTarget.startsWith('+')) return dialTarget;
  // `00` is only read as an international prefix to show a country; the dialled digits stay `00…`.
  if (dialTarget.startsWith('00')) return '+' + dialTarget.slice(2);
  // `1` followed by an area code (2–9) is North American from the fourth digit. `1001` stays an extension.
  if (/^1[2-9]\d{2}/.test(dialTarget)) return '+' + dialTarget;
  if (!dialTarget.startsWith('0') && dialTarget.length > INTERNAL_MAX_LENGTH) return '+' + dialTarget;
  return null;
}

/**
 * Display only: the flag describes the numbering plan of the number, not where
 * the person is, and nothing here ever changes the digits that are dialled.
 */
export function describeNumber(dialTarget: string, direction?: 'inbound' | 'outbound' | 'unknown'): NumberInfo {
  dialTarget = customerNumber(dialTarget);
  if (!dialTarget || /[*#]/.test(dialTarget)) return { kind: 'unknown', display: dialTarget };
  if (direction === 'inbound') {
    const compact = dialTarget.replace(VISUAL_SEPARATORS, '');
    // APISNIX currently receives national IDs only from France and Canada.
    // Display-only business rule: never add a prefix to the caller ID or callback.
    const explicit = compact.startsWith('+') || compact.startsWith('00');
    if (!explicit && /^\d{1,6}$/.test(compact)) return { kind: 'internal', display: dialTarget };
    if (!explicit) {
      const country = /^[1-9]\d{8}$/.test(compact) || /^0[1-9]\d{8}$/.test(compact) ? 'FR'
        : /^[1-9]\d{9}$/.test(compact) ? 'CA' : undefined;
      if (country) return { kind: 'national', country, countryName: countryName(country), display: dialTarget };
    }
    const international = explicit ? compact.replace(/^00/, '+')
      : /^[1-9]\d{10,14}$/.test(compact) ? '+' + compact : undefined;
    const number = international && /^\+\d+$/.test(international)
      ? parsePhoneNumberFromString(international) : undefined;
    if (number?.isValid() && number.country) {
      return { kind: 'international', country: number.country, countryName: countryName(number.country), display: dialTarget };
    }
    return { kind: 'unknown', display: dialTarget };
  }
  // Known France carrier selector: metadata only, the leading 9 is still dialled.
  const countryTarget = /^90033[1-9]\d{8}$/.test(dialTarget) ? dialTarget.slice(1) : dialTarget;
  // Callers on the French national DIDs arrive as nine digits, without 0 or 33 (DID history, 11 December 2026).
  // Kept that way in the journal, a callback or the dial pad, such a number is French unless it is a valid
  // international number written with its bare country code. Display only: the digits are not changed.
  if (/^[1-9]\d{8}$/.test(countryTarget) && !parsePhoneNumberFromString('+' + countryTarget)?.isValid()
      && parsePhoneNumberFromString('+33' + countryTarget)?.isValid()) {
    return { kind: 'national', country: NATIONAL_COUNTRY, countryName: countryName(NATIONAL_COUNTRY), display: dialTarget };
  }
  const international = withCountryCode(countryTarget);
  if (international) {
    const typer = new AsYouType();
    const formatted = typer.input(international);
    const country = international.startsWith('+1') ? northAmerica(international.slice(2)) : typer.getCountry();
    // Only a typed + gets the spaced form; `00…` and bare country codes are shown as dialled.
    return { kind: 'international', country, countryName: countryName(country), display: dialTarget.startsWith('+') ? formatted : dialTarget };
  }
  // A leading 0 is the national format of the PBX's country.
  if (/^0[1-9]/.test(dialTarget)) return { kind: 'national', country: NATIONAL_COUNTRY, countryName: countryName(NATIONAL_COUNTRY), display: dialTarget };
  return { kind: 'internal', display: dialTarget };
}

/**
 * Recover an international caller ID only from concordant identities supplied
 * with this call. No address-book guesses, default country, or substring match.
 * Explicit original numbers win; contradictory evidence leaves the ID intact.
 */
export function incomingNumber(raw: string, identities: readonly (string | undefined)[] = []): string {
  const compact = raw.replace(VISUAL_SEPARATORS, '');
  if (!/^[1-9]\d{6,9}$/.test(compact) && !/^0\d{8,9}$/.test(compact)) return raw;
  const matches = new Set<string>();
  for (const identity of identities) {
    if (!identity) continue;
    const value = identity.replace(VISUAL_SEPARATORS, '');
    // A numeric provider name may carry E.164 without its +; never parse free text.
    const international = value.startsWith('00') ? '+' + value.slice(2)
      : /^[1-9]\d{10,14}$/.test(value) ? '+' + value : value;
    if (!/^\+\d{7,15}$/.test(international)) continue;
    const number = parsePhoneNumberFromString(international);
    if (!number?.isValid() || !number.country) continue;
    if (number.nationalNumber === compact || number.number.slice(1) === compact
        || number.formatNational().replace(/\D/g, '') === compact) matches.add(number.number);
  }
  return matches.size === 1 ? [...matches][0]! : raw;
}

export function sameNumber(a: string, b: string): boolean {
  return parseDialInput(customerNumber(a)).dialTarget === parseDialInput(customerNumber(b)).dialTarget;
}

export function countryLabel(info: NumberInfo): string {
  if (info.countryName) return info.countryName;
  if (info.kind === 'internal') return t('number.internal');
  if (info.kind === 'national') return t('number.national');
  return t('number.unknownCountry');
}
