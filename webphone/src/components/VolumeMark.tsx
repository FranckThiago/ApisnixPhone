import type { ReactNode } from 'react';
import { Volume, Volume1, Volume2, VolumeX } from 'lucide-react';
import { toggledVolume, volumeTone, type VolumeTone } from '../domain/types';
import { useI18n } from '../i18n';

const ICONS: Record<VolumeTone, typeof Volume2> = { bad: Volume, warn: Volume1, ok: Volume2, hot: Volume2, max: Volume2 };

// Shared by the dock and the settings: muting in one place and restoring in the other gives the same level back.
let before = 0;

/**
 * Speaker of the listening volume: its waves follow the level; its colour comes from the `tone-*` class around it.
 * It is a button (with its caption, when one is given as children): one click mutes what the user hears (crossed speaker), a second click restores the previous level.
 */
export function VolumeMark({ volume, onChange, size = 20, children }: { volume: number; onChange: (volume: number) => void; size?: number; children?: ReactNode }) {
  const { t } = useI18n();
  const muted = volume === 0;
  const Icon = muted ? VolumeX : ICONS[volumeTone(volume)];
  const label = t(muted ? 'volume.unmute' : 'volume.mute');
  return (
    <button type="button" className={'volume-mark' + (muted ? ' muted' : '') + (children ? ' with-text' : '')} title={label} aria-label={label} aria-pressed={muted}
      onClick={event => { event.preventDefault(); const next = toggledVolume(volume, before); before = next.before; onChange(next.volume); }}>
      <span className="volume-mark-icon"><Icon size={size} strokeWidth={2.6} aria-hidden="true" /></span>
      {children}
    </button>
  );
}
