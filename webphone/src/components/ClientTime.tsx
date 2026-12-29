import { Clock } from 'lucide-react';
import { useEffect } from 'react';
import { useNow } from '../app/clock';
import { serverNow, serverZone, syncServerClock } from '../app/serverClock';
import { clientTime, clientTimeZone } from '../domain/clientTime';
import { useI18n } from '../i18n';
import { noteFeature } from '../telephony/usageCounter';

/** « 09:42 chez le client », orange early in the morning and late in the evening. Never blocks a call. */
export function ClientTime({ number, direction }: { number: string; direction?: 'inbound' | 'outbound' | 'unknown' }) {
  const { t } = useI18n();
  const now = useNow();
  const zone = clientTimeZone(number, direction);
  useEffect(() => { if (zone) void syncServerClock(); }, [zone]);
  const time = clientTime(zone, serverNow(now), serverZone(zone));
  const shown = Boolean(time);
  useEffect(() => { if (shown) noteFeature('heure_client'); }, [shown]);
  if (!time) return null;
  return <span className={'client-time' + (time.unsocial ? ' is-unsocial' : '')} title={t(time.unsocial ? 'number.clientTimeLate' : 'number.clientTimeHint')}>
    <Clock size={13} aria-hidden="true" />{t('number.clientTime', { time: time.text })}</span>;
}
