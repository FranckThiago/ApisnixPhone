import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ManagerDelegate } from '../src/telephony/SipPhoneController';
import { browserSipEnvironment, sipConfigFromEnv } from '../src/telephony/sipEnvironment';

const fake = vi.hoisted(() => ({
  options: undefined as unknown as {
    delegate: ManagerDelegate;
    registerGuard(): Promise<boolean>;
    userAgentOptions: { userAgentString: string; sessionDescriptionHandlerFactory(session: unknown, options: unknown): unknown };
  },
  factoryOptions: [] as unknown[],
  pc: undefined as unknown,
  contacts: [] as string[],
  responds: true,
  connected: true,
  reject: false,
}));
vi.mock('sip.js', () => ({
  UserAgent: { makeURI: (uri: string) => uri },
  Web: {
    defaultSessionDescriptionHandlerFactory: () => (_session: unknown, options: unknown) => { fake.factoryOptions.push(options); return { close() {}, peerConnection: fake.pc }; },
    SessionManager: class {
      managedSessions = [];
      constructor(_url: string, options: typeof fake.options) { fake.options = options; }
      disconnect = vi.fn(async () => undefined);
      userAgent = {
        delegate: { onInvite: vi.fn() },
        contact: { uri: { user: 'this-browser' } },
        transport: { isConnected: () => fake.connected, disconnect: vi.fn(async () => undefined) },
        userAgentCore: {
          makeOutgoingRequestMessage: vi.fn(() => ({})),
          request: (_message: unknown, delegate: { onAccept(response: unknown): void; onReject(): void }) => {
            if (!fake.responds) return;
            if (fake.reject) return delegate.onReject();
            delegate.onAccept({ message: { getHeaders: () => fake.contacts } });
          },
        },
      };
    },
  },
}));

async function setup(embedded = false) {
  const delegate = { onRegistered: vi.fn(), onLineTaken: vi.fn(), canReceiveCall: () => true } as unknown as ManagerDelegate;
  const manager = await browserSipEnvironment.createManager(
    sipConfigFromEnv({ VITE_APP_MODE: 'live', VITE_SIP_DOMAIN: 'pbx.example', VITE_SIP_WSS_URL: 'wss://pbx.example/ws' } as ImportMetaEnv, embedded)!,
    { username: 'test', password: 'fictional-only' }, delegate,
    async () => { throw new Error('No microphone required'); }, undefined,
  );
  return { manager, delegate };
}

describe('audio path of a call, on every line', () => {
  afterEach(() => { fake.pc = undefined; });
  it('is watched without any relay access, and can still be read while the hang-up is acknowledged', async () => {
    const { manager, delegate } = await setup();
    const pc = Object.assign(new EventTarget(), { iceConnectionState: 'new', connectionState: 'new' });
    fake.pc = pc;
    const call = { id: 'call-1' } as never, other = { id: 'call-2' } as never;
    expect(manager.mediaConnected!(call)).toBeUndefined();
    fake.options.userAgentOptions.sessionDescriptionHandlerFactory(call, {});
    expect(manager.mediaConnected!(call)).toBe(false);
    pc.iceConnectionState = 'checking'; pc.dispatchEvent(new Event('iceconnectionstatechange'));
    expect(manager.mediaConnected!(call)).toBe(false);
    pc.iceConnectionState = 'connected'; pc.dispatchEvent(new Event('iceconnectionstatechange'));
    // Once opened, a later loss is another matter (connection quality): the path did exist.
    pc.iceConnectionState = 'disconnected'; pc.dispatchEvent(new Event('iceconnectionstatechange'));
    expect(manager.mediaConnected!(call)).toBe(true);
    let seen: boolean | undefined;
    delegate.onCallHangup = vi.fn(() => { seen = manager.mediaConnected!(call); });
    fake.pc = Object.assign(new EventTarget(), { iceConnectionState: 'failed', connectionState: 'failed' });
    fake.options.userAgentOptions.sessionDescriptionHandlerFactory(other, {});
    expect(manager.mediaConnected!(other)).toBe(false);
    fake.options.delegate.onCallHangup(call);
    expect(seen).toBe(true);
    expect(manager.mediaConnected!(call)).toBeUndefined();
  });
});

describe('SIP registration ownership during recovery', () => {
  it('distinguishes the embedded API phone while preserving the browser guard prefix', async () => {
    await setup();
    expect(fake.options.userAgentOptions.userAgentString).toBe('ApisnixPhoneWeb/0.1.0 SIP.js/0.21.2');
    await setup(true);
    expect(fake.options.userAgentOptions.userAgentString).toBe('ApisnixPhoneWeb/0.1.0 ApisnixPhoneAPI/0.1.0 SIP.js/0.21.2');
  });
  beforeEach(() => { vi.useFakeTimers(); fake.contacts = []; fake.responds = true; fake.connected = true; fake.reject = false; });
  afterEach(() => vi.useRealTimers());
  it('distinguishes an empty binding, our binding, and another device', async () => {
    const { manager } = await setup();
    expect(await manager.holdsLine()).toBe('missing');
    fake.contacts = ['<sip:this-browser@random.invalid;transport=wss>;expires=300'];
    expect(await manager.holdsLine()).toBe(true);
    fake.contacts = ['<sip:another-browser@random.invalid;transport=wss>;expires=300'];
    expect(await manager.holdsLine()).toBe(false);
  });
  it('never interprets timeout, rejection or a closed transport as an empty binding', async () => {
    const { manager } = await setup();
    fake.responds = false;
    const query = manager.holdsLine(); await vi.advanceTimersByTimeAsync(8000);
    expect(await query).toBeNull();
    fake.responds = true; fake.reject = true;
    expect(await manager.holdsLine()).toBeNull();
    fake.reject = false; fake.connected = false;
    expect(await manager.holdsLine()).toBeNull();
  });
  it('allows explicit login, then guards automatic re-registration against another device or uncertainty', async () => {
    const { delegate } = await setup();
    fake.contacts = ['<sip:other@random.invalid>;expires=300'];
    expect(await fake.options.registerGuard()).toBe(false);
    fake.options.delegate.onRegistered();
    expect(await fake.options.registerGuard()).toBe(true);
    expect(delegate.onLineTaken).toHaveBeenCalledTimes(1);
    fake.contacts = [];
    expect(await fake.options.registerGuard()).toBe(false);
    fake.reject = true;
    expect(await fake.options.registerGuard()).toBe(true);
  });
});

describe('media preparation from the server pilot', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('prepares early media on a direct-only line and builds the connection with the default STUN', async () => {
    const settings = { enabled: true, account: 'test', expiresAt: Date.now() + 8 * 3600000, iceTransportPolicy: 'all', earlyMedia: true, csrf: 'c', iceServers: [] };
    vi.stubGlobal('fetch', vi.fn(async () => Response.json(settings)));
    const { manager } = await setup();
    expect(await manager.prepareMedia!()).toEqual({ earlyMedia: true });
    fake.options.userAgentOptions.sessionDescriptionHandlerFactory({ id: 's1' }, {});
    expect(fake.factoryOptions.at(-1)).toEqual({ peerConnectionConfiguration: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }], iceTransportPolicy: 'all' } });
  });
  it('leaves an unpiloted line on its existing path without early media', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ enabled: false })));
    const { manager } = await setup();
    expect(await manager.prepareMedia!()).toEqual({ earlyMedia: false });
    fake.options.userAgentOptions.sessionDescriptionHandlerFactory({ id: 's2' }, { given: true });
    expect(fake.factoryOptions.at(-1)).toEqual({ given: true });
  });
});
