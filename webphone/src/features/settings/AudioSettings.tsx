import { Headphones, Mic, Play, RotateCcw, Square } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { noteFeature } from '../../telephony/usageCounter';
import { useApp, useData, usePhone } from '../../app/AppContext';
import { AudioOutput } from './AudioOutput';
import { useDevices } from './useDevices';
import { VolumeMark } from '../../components/VolumeMark';
import { MAX_VOLUME, volumeTone } from '../../domain/types';
import { rich, useI18n, type MessageKey } from '../../i18n';
import { MicPipeline, microphoneErrorMessage } from '../../telephony/audio';
import { VOICE_ECHO_SECONDS, VoiceEcho, type VoiceEchoPhase } from '../../telephony/voiceEcho';

type MicAccess = PermissionState | 'unknown';

/** What the browser allows right now; follows a change made from the address bar, without reloading. */
function useMicAccess(enabled: boolean): [MicAccess, (access: MicAccess) => void] {
  const [access, setAccess] = useState<MicAccess>('unknown');
  useEffect(() => {
    if (!enabled || !navigator.permissions?.query) return;
    let alive = true;
    let status: PermissionStatus | undefined;
    const read = () => { if (alive && status) setAccess(status.state); };
    // Some browsers cannot tell for the microphone: the button still asks.
    navigator.permissions.query({ name: 'microphone' as PermissionName }).then(result => {
      status = result;
      read();
      result.addEventListener('change', read);
    }).catch(() => undefined);
    return () => { alive = false; status?.removeEventListener('change', read); };
  }, [enabled]);
  return [access, setAccess];
}

const ACCESS_HINTS: Record<MicAccess, MessageKey> = { granted: 'mic.granted', prompt: 'mic.prompt', denied: 'mic.denied', unknown: 'mic.unknown' };

/**
 * Asks the browser for the microphone again, for someone who refused it by mistake. Once a refusal
 * is remembered, no page can make the browser ask again: the steps to lift it are shown instead.
 */
function MicPermission({ demo, onAllowed }: { demo: boolean; onAllowed(): void }) {
  const { notify } = useApp();
  const { t } = useI18n();
  const [access, setAccess] = useMicAccess(!demo);
  const [asking, setAsking] = useState(false);
  const [problem, setProblem] = useState('');

  const ask = async () => {
    // The demo never asks the browser for a permission.
    if (demo) return notify(t('settings.demoNoPermission'));
    if (!navigator.mediaDevices?.getUserMedia) return setProblem(t('mic.noAccess'));
    setAsking(true);
    setProblem('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      // Only the permission was wanted: nothing keeps listening.
      stream.getTracks().forEach(track => track.stop());
      setAccess('granted');
      onAllowed();
      notify(t('mic.allowedToast'));
    } catch (failure) {
      const name = failure instanceof DOMException ? failure.name : '';
      if (name === 'NotAllowedError' || name === 'SecurityError') setAccess('denied');
      else setProblem(microphoneErrorMessage(failure));
    } finally {
      setAsking(false);
    }
  };

  return (
    <>
      <div className="setting mic-access"><span><b>{t('mic.permission')}</b><small>{problem || t(demo ? 'mic.demoNoAsk' : ACCESS_HINTS[access])}</small></span>
        {access === 'granted'
          ? <span className="pill pill-ok"><i />{t('mic.allowed')}</span>
          : <button type="button" className="ghost" disabled={asking} onClick={() => void ask()}>
              {access === 'denied' ? <><RotateCcw size={15} /> {t('action.retry')}</> : <><Mic size={15} /> {t('mic.allow')}</>}</button>}</div>
      {access === 'denied' && (
        <ol className="callout mic-help">
          <li>{rich('mic.help1', { host: <b>{location.host}</b> })}</li>
          <li>{rich('mic.help2', { microphone: <b>{t('mic.help2Microphone')}</b>, allow: <b>{t('mic.help2Allow')}</b> })}</li>
          <li>{rich('mic.help3', { retry: <b>{t('action.retry')}</b> })}</li>
        </ol>
      )}
    </>
  );
}

/** Opens the microphone only while the test or the voice recording runs, and always releases it. */
export function MicTest({ onAllowed }: { onAllowed(): void }) {
  const { preferences } = useData();
  const { call } = usePhone();
  const { t } = useI18n();
  const [level, setLevel] = useState(0);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [echo, setEcho] = useState<{ phase: VoiceEchoPhase; left: number }>({ phase: 'idle', left: 0 });
  const pipeline = useRef<MicPipeline | null>(null);
  const frame = useRef(0);
  const voiceEcho = useRef<VoiceEcho | null>(null);
  const inCall = Boolean(call);

  const closeMic = () => {
    cancelAnimationFrame(frame.current);
    pipeline.current?.close();
    pipeline.current = null;
    setRunning(false);
    setLevel(0);
  };
  const stop = () => {
    voiceEcho.current?.stop();
    closeMic();
  };
  useEffect(() => stop, []);
  // A call that starts takes over: the recording and its playback never run over a conversation.
  useEffect(() => { if (inCall) voiceEcho.current?.stop(); }, [inCall]);

  const start = async (): Promise<MediaStream | null> => {
    if (pipeline.current) return null;
    setError('');
    const mic = new MicPipeline({ deviceId: preferences.inputDevice,
                                  echoCancellation: preferences.echoCancellation, noiseSuppression: preferences.noiseSuppression });
    pipeline.current = mic;
    setRunning(true);
    let stream: MediaStream;
    try {
      stream = await mic.open(true);
    } catch (failure) {
      mic.close();
      if (pipeline.current !== mic) return null;
      pipeline.current = null;
      setRunning(false);
      setError(microphoneErrorMessage(failure));
      return null;
    }
    if (pipeline.current !== mic) return null;
    onAllowed();
    noteFeature('test_micro');
    const meter = mic.createMeter();
    const tick = () => { if (meter) setLevel(meter()); frame.current = requestAnimationFrame(tick); };
    tick();
    return stream;
  };

  const record = async () => {
    stop();
    const stream = await start();
    if (!stream) return;
    voiceEcho.current ??= new VoiceEcho((phase, left) => setEcho({ phase, left }));
    try {
      voiceEcho.current.start(stream, { sink: preferences.outputDevice, volume: preferences.volume }, closeMic);
    } catch {
      stop();
      setError(t('mic.echoUnavailable'));
    }
  };

  const recording = echo.phase === 'recording';
  const playing = echo.phase === 'playing';
  const hint = error ? error
    : recording ? t('mic.echoRecording', { seconds: echo.left })
    : playing ? t('mic.echoPlaying')
    : running ? t(level > 0.92 ? 'mic.tooLoud' : 'mic.speak')
    : t(inCall ? 'mic.echoInCall' : 'mic.onlyDuringTest');

  return (
    <div className="mic-test">
      <button type="button" className="ghost" disabled={recording || playing} onClick={running ? stop : () => void start()}>{running && !recording ? <><Square size={15} /> {t('mic.stopTest')}</> : <><Mic size={16} /> {t('mic.test')}</>}</button>
      <div className={'meter' + (level > 0.92 ? ' clipping' : '')} role="meter" aria-label={t('mic.level')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(level * 100)}>
        <i style={{ width: `${Math.round(level * 100)}%` }} /></div>
      {VoiceEcho.supported() && (
        <button type="button" className={'ghost mic-echo' + (recording ? ' recording' : '')} disabled={inCall}
          onClick={recording ? () => voiceEcho.current?.listenNow() : playing ? stop : () => void record()}>
          {recording ? <><Play size={15} /> {t('mic.echoListenNow')}</> : playing ? <><Square size={15} /> {t('mic.echoStop')}</>
            : <><Headphones size={16} /> {t('mic.echoStart', { seconds: VOICE_ECHO_SECONDS })}</>}</button>
      )}
      <small aria-live="polite">{hint}</small>
    </div>
  );
}

/** A framed, titled block of the Audio settings, so the microphone, the listening and the sounds are not mistaken for one another. */
export function AudioBlock({ icon, title, hint, children }: { icon: ReactNode; title: string; hint: string; children: ReactNode }) {
  return (
    <div className="audio-block" role="group" aria-label={title}>
      <header>{icon}<b>{title}</b><small>{hint}</small></header>
      {children}
    </div>
  );
}

/** Microphone block, then listening block; `micOptions` are the toggles that belong to the microphone (echo, noise). */
export function AudioSettings({ micOptions }: { micOptions?: ReactNode }) {
  const { store } = useApp();
  const { preferences } = useData();
  const { demo } = usePhone();
  const { t } = useI18n();
  const [devices, refreshDevices] = useDevices(!demo);
  const set = store.setPreferences.bind(store);

  return (
    <>
      {demo && <p className="callout">{t('audio.demo')}</p>}
      <AudioBlock icon={<Mic size={15} />} title={t('audio.micBlock')} hint={t('audio.micBlockHint')}>
      <MicPermission demo={demo} onAllowed={refreshDevices} />
      <label className="setting"><span><b>{t('audio.microphone')}</b><small>{t(devices.inputs.length ? 'audio.nextCall' : 'audio.systemMicHint')}</small></span>
        <span className="output-pick">
        <select value={preferences.inputDevice} onChange={event => set({ inputDevice: event.target.value })}>
          <option value="default">{t('audio.systemMic')}</option>
          {devices.inputs.map(device => <option key={device.deviceId} value={device.deviceId}>{device.label}</option>)}
        </select>
        {/* Same icon as the output list (Franck, 25 Nov 2026): reads the microphones again. */}
        <button type="button" className="icon-button" title={t('audio.refreshMics')} aria-label={t('audio.refreshMics')}
          onClick={refreshDevices}><RotateCcw size={16} aria-hidden="true" /></button>
        </span></label>
      {!demo && <MicTest onAllowed={refreshDevices} />}
      {micOptions}
      </AudioBlock>
      <AudioBlock icon={<Headphones size={15} />} title={t('audio.listenBlock')} hint={t('audio.listenBlockHint')}>
      <AudioOutput />
      {/* Same colours as under the keypad: red, orange, green, then brown from 120 % and black above 150 %; the hint says it in words. */}
      <label className={'setting tone-' + volumeTone(preferences.volume)}><span><b>{t('volume.label')}</b><small>{t('audio.volumeHint', { value: preferences.volume, max: MAX_VOLUME,
          state: t(preferences.volume > 150 ? 'audio.volumeMax' : preferences.volume >= 120 ? 'audio.volumeHigh' : preferences.volume > 100 ? 'audio.volumeAmplified'
            : preferences.volume >= 70 ? 'audio.volumeNormal' : preferences.volume >= 40 ? 'audio.volumeModerate' : 'audio.volumeLow') })}</small></span>
        <span className="volume"><VolumeMark volume={preferences.volume} onChange={volume => set({ volume })} />
          <input type="range" min={0} max={MAX_VOLUME} step={5} value={preferences.volume} aria-label={t('volume.label')} onChange={event => set({ volume: Number(event.target.value) })} /></span></label>
      </AudioBlock>
    </>
  );
}
