import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VOICE_ECHO_SECONDS, VoiceEcho, type VoiceEchoPhase } from '../src/telephony/voiceEcho';

class Recorder {
  static last: Recorder;
  state = 'inactive';
  mimeType = 'audio/webm';
  ondataavailable?: (event: { data: Blob }) => void;
  onstop?: () => void;
  constructor() { Recorder.last = this; }
  start() { this.state = 'recording'; }
  stop() { this.state = 'inactive'; this.ondataavailable?.({ data: new Blob(['voice']) }); this.onstop?.(); }
}
class Player {
  static last: Player;
  src = ''; volume = 1;
  onended: (() => void) | null = null; onerror: (() => void) | null = null;
  setSinkId = vi.fn(async () => undefined);
  play = vi.fn(async () => undefined);
  pause = vi.fn();
  removeAttribute = vi.fn();
  constructor() { Player.last = this; }
}

describe('record my voice, then hear it', () => {
  let phases: [VoiceEchoPhase, number][];
  let echo: VoiceEcho;
  const stream = {} as MediaStream;
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('MediaRecorder', Recorder);
    vi.stubGlobal('Audio', Player);
    vi.stubGlobal('URL', { createObjectURL: vi.fn(() => 'blob:voice'), revokeObjectURL: vi.fn() });
    phases = [];
    echo = new VoiceEcho((phase, left) => phases.push([phase, left]));
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it('records ten seconds, releases the microphone, then plays once on the chosen output', async () => {
    const released = vi.fn();
    echo.start(stream, { sink: 'headset', volume: 80 }, released);
    expect(VOICE_ECHO_SECONDS).toBe(10);
    expect(phases.at(-1)).toEqual(['recording', 10]);
    await vi.advanceTimersByTimeAsync(9000);
    expect(phases.at(-1)).toEqual(['recording', 1]);
    expect(released).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1000);
    expect(released).toHaveBeenCalledOnce();
    expect(phases.at(-1)).toEqual(['playing', 0]);
    expect(Player.last.setSinkId).toHaveBeenCalledWith('headset');
    expect(Player.last.play).toHaveBeenCalledOnce();
    expect(Player.last.volume).toBeCloseTo(0.8);
    Player.last.onended!();
    expect(phases.at(-1)).toEqual(['idle', 0]);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:voice');
  });

  it('plays at once when the person does not wait for the ten seconds', async () => {
    echo.start(stream, { sink: 'default', volume: 0 }, vi.fn());
    await vi.advanceTimersByTimeAsync(3000);
    echo.listenNow();
    await vi.advanceTimersByTimeAsync(0);
    expect(phases.at(-1)).toEqual(['playing', 0]);
    expect(Player.last.setSinkId).not.toHaveBeenCalled();
    // A listening volume at zero must not make the test look like a dead microphone.
    expect(Player.last.volume).toBeCloseTo(0.3);
  });

  it('a stop during the recording never plays anything', async () => {
    const released = vi.fn();
    echo.start(stream, { sink: 'default', volume: 100 }, released);
    const before = Player.last;
    echo.stop();
    await vi.advanceTimersByTimeAsync(20000);
    expect(phases.at(-1)).toEqual(['idle', 0]);
    expect(Player.last).toBe(before);
    expect(Recorder.last.state).toBe('inactive');
  });

  it('a stop during playback silences it', async () => {
    echo.start(stream, { sink: 'default', volume: 100 }, vi.fn());
    echo.listenNow();
    await vi.advanceTimersByTimeAsync(0);
    echo.stop();
    expect(Player.last.pause).toHaveBeenCalled();
    expect(phases.at(-1)).toEqual(['idle', 0]);
  });
});
