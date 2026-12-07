/** Length of the "hear my own voice" recording (Franck, 7 Dec 2026: ten seconds, some people are slow to start). */
export const VOICE_ECHO_SECONDS = 10;

export type VoiceEchoPhase = 'idle' | 'recording' | 'playing';

export interface VoiceEchoOutput {
  /** Chosen output device, or 'default'. */
  sink: string;
  /** Listening volume in percent; the playback stays audible even when it is set very low. */
  volume: number;
}

type SinkElement = HTMLAudioElement & { setSinkId?(id: string): Promise<void> };

/**
 * Records the microphone for a few seconds, then plays it back once on the chosen output.
 * Nothing loops live from the microphone to the headset: there is nothing to forget to switch off,
 * and no feedback without a headset. The recording stays in memory and is dropped when it ends.
 */
export class VoiceEcho {
  private recorder?: MediaRecorder;
  private player?: SinkElement;
  private url?: string;
  private ticker?: ReturnType<typeof setInterval>;
  private generation = 0;

  constructor(private onPhase: (phase: VoiceEchoPhase, secondsLeft: number) => void) {}

  static supported(): boolean {
    return typeof MediaRecorder !== 'undefined' && typeof Audio !== 'undefined';
  }

  /** `onRecorded` runs once the recording is over, before playback: the caller releases the microphone there. */
  start(stream: MediaStream, output: VoiceEchoOutput, onRecorded: () => void, seconds = VOICE_ECHO_SECONDS) {
    this.stop();
    const generation = ++this.generation;
    const chunks: Blob[] = [];
    const recorder = new MediaRecorder(stream);
    this.recorder = recorder;
    recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    recorder.onstop = () => {
      if (generation !== this.generation) return;
      this.clearTicker();
      this.recorder = undefined;
      onRecorded();
      if (!chunks.length) return this.finish();
      void this.play(new Blob(chunks, { type: recorder.mimeType || chunks[0]!.type }), output, generation);
    };
    let left = seconds;
    this.onPhase('recording', left);
    this.ticker = setInterval(() => {
      left -= 1;
      if (left <= 0) this.listenNow();
      else this.onPhase('recording', left);
    }, 1000);
    recorder.start();
  }

  /** Ends the recording early and plays what was said so far. */
  listenNow() {
    this.clearTicker();
    if (this.recorder?.state === 'recording') this.recorder.stop();
  }

  /** Drops everything, silently: a call started, the settings closed, or the person pressed stop. */
  stop() {
    this.generation++;
    this.clearTicker();
    const recorder = this.recorder;
    this.recorder = undefined;
    if (recorder?.state === 'recording') recorder.stop();
    this.release();
    this.onPhase('idle', 0);
  }

  private async play(blob: Blob, output: VoiceEchoOutput, generation: number) {
    const player: SinkElement = new Audio();
    this.player = player;
    this.url = URL.createObjectURL(blob);
    player.src = this.url;
    player.volume = Math.min(1, Math.max(0.3, output.volume / 100));
    player.onended = player.onerror = () => { if (generation === this.generation) this.finish(); };
    this.onPhase('playing', 0);
    try {
      // Same route as the calls; an unreachable headset falls back to the system output.
      if (output.sink !== 'default' && player.setSinkId) await player.setSinkId(output.sink).catch(() => undefined);
      if (generation !== this.generation) return;
      await player.play();
    } catch {
      if (generation === this.generation) this.finish();
    }
  }

  private finish() {
    this.generation++;
    this.release();
    this.onPhase('idle', 0);
  }

  private release() {
    if (this.player) {
      this.player.onended = this.player.onerror = null;
      this.player.pause();
      this.player.removeAttribute('src');
      this.player = undefined;
    }
    if (this.url) URL.revokeObjectURL(this.url);
    this.url = undefined;
  }

  private clearTicker() {
    if (this.ticker) clearInterval(this.ticker);
    this.ticker = undefined;
  }
}
