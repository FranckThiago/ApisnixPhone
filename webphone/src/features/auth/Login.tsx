import { takeRemoteSignOut } from '../../connection/signOutOrder';
import { phoneHint } from '../../embed/protocol';
import { clearRecoveryMarker } from './recovery';
import { ArrowRight, Eye, EyeOff, Headphones, Languages, Link2, ShieldCheck, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { newYearToWish } from '../../app/noel';
import { useApp, usePhone } from '../../app/AppContext';
import { LANGUAGES, setLanguage, useI18n } from '../../i18n';
import { primeAudio } from '../../telephony/audio';
import { consumeReconnect, consumeSignInLink, offerToSave, onSignInLink, pendingReconnect, pendingSignInLink, savedCredentials } from './credentials';

// Read once per page, before any rendering: StrictMode builds the first screen twice.
const remoteSignOut = takeRemoteSignOut();

/** Public home page listing the four APISNIX sign-in pages: the way back for someone who opened the wrong one. */
const HOME_URL = 'https://apisnix-crm.com/';

/** Each language under its own name; the choice is remembered by this browser. */
export function LanguagePicker() {
  const { t, language } = useI18n();
  return (
    <div className="language-picker" role="group" aria-label={t('language.label')}>
      <Languages size={16} aria-hidden="true" />
      {LANGUAGES.map(({ id, name }) => (
        <button key={id} type="button" lang={id} aria-pressed={language === id} className={language === id ? 'active' : ''} onClick={() => setLanguage(id)}>{name}</button>
      ))}
    </div>
  );
}

/** « Bonne année 2027 » in large beside the mark, on the same dates as the top bar (Franck, 28 December 2026). */
function NewYearWish() {
  const { t } = useI18n();
  const year = newYearToWish(new Date());
  if (year === null) return null;
  return <p className="login-wish"><span>{t('calendar.newYear', { year: '' }).trim()}</span> <strong>{year}</strong><i aria-hidden="true">🎉</i></p>;
}

export function Login({ embedded = false }: { embedded?: boolean }) {
  const { login, signingIn, signingOut } = useApp();
  const { connection, error, demo } = usePhone();
  const [link] = useState(() => embedded ? null : pendingSignInLink());
  // After a sign-out: the form comes back filled, one click reconnects. Nothing is sent until that click.
  const [again] = useState(() => embedded || link ? null : pendingReconnect());
  const [username, setUsername] = useState(link?.username ?? again?.username ?? (embedded ? phoneHint(location.search) : ''));
  const [password, setPassword] = useState(link?.password ?? again?.password ?? '');
  const reconnecting = Boolean(again) && username === again?.username && password === again?.password;
  const [remote] = useState(() => !embedded && remoteSignOut);
  const [visible, setVisible] = useState(false);
  const [setupFailed, setSetupFailed] = useState(false);
  // Each sign-in link to send: the one that opened the page, then any pasted into this open tab.
  const [linkRound, setLinkRound] = useState(link ? 1 : 0);
  const sentRound = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const { t } = useI18n();
  const busy = signingIn || connection === 'connecting' || connection === 'registering';

  useEffect(() => embedded ? undefined : onSignInLink(pasted => {
    setUsername(pasted.username);
    setPassword(pasted.password);
    setLinkRound(round => round + 1);
  }), [embedded]);

  // A sign-in link has filled the form: send it as the person would, same checks, same offer to save.
  useEffect(() => {
    if (linkRound === sentRound.current) return;
    sentRound.current = linkRound;
    consumeSignInLink();
    form.current?.requestSubmit();
  }, [linkRound]);

  // Otherwise, after a reload, an access the person saved in the browser signs back in by itself (real line only).
  const tried = useRef(false);
  useEffect(() => {
    if (embedded || link || again || demo || tried.current || connection !== 'offline') return;
    tried.current = true;
    void savedCredentials().then(async saved => { if (saved) await login(saved); }).catch(() => setSetupFailed(true));
  }, [embedded, link, again, demo, connection, login]);

  const submit = async () => {
    if (busy) return;
    primeAudio();
    const credentials = { username, password };
    consumeReconnect();
    setSetupFailed(false);
    try {
      if (await login(credentials)) {
        clearRecoveryMarker();
        if (!demo && !embedded) void offerToSave(credentials);
      }
    } catch { setSetupFailed(true); }
  };

  if (signingOut && !embedded) return (
    <main className="login login-solo">
      <section className="login-form">
        <form onSubmit={event => event.preventDefault()} aria-busy="true">
          {/* Franck, 19 décembre : ce qui tourne, c'est l'anneau bleu et jaune autour du logo. */}
          <span className="mark-spinner" aria-hidden="true"><img src="/apisnix-mark.png" alt="" width={56} height={56} /></span>
          <p className="eyebrow">ApisnixPhone</p>
          <h1 role="status">{t('login.signingOut')}</h1>
          <p className="lead">{t('login.signingOutLead')}</p>
        </form>
      </section>
    </main>
  );
  return (
    <main className="login">
      <section className="login-brand">
        <div className="login-glow" aria-hidden="true" />
        <div className="login-feast">
          {embedded
            ? <img src="/apisnix-mark.png" alt="" width={120} height={120} />
            : <a className="login-home" href={HOME_URL} title={t('login.home')}><img src="/apisnix-mark.png" alt={t('login.home')} width={120} height={120} /></a>}
          {!embedded && <NewYearWish />}
        </div>
        <h2>{t('login.brandLine1')}<br /><span className="swoosh">{t('login.brandLine2')}</span></h2>
        <ul>
          <li><Zap size={18} /> {t('login.point1')}</li>
          <li><Headphones size={18} /> {t('login.point2')}</li>
          <li><ShieldCheck size={18} /> {t('login.point3')}</li>
        </ul>
      </section>
      <section className="login-form">
        <form ref={form} onSubmit={event => { event.preventDefault(); void submit(); }}>
          <LanguagePicker />
          <div className="login-feast">
            {embedded
              ? <img src="/apisnix-mark.png" alt="APISNIX" width={56} height={56} className="login-mark" />
              : <a className="login-home login-mark" href={HOME_URL} title={t('login.home')}><img src="/apisnix-mark.png" alt={t('login.home')} width={56} height={56} /></a>}
            {!embedded && <NewYearWish />}
          </div>
          <p className="eyebrow">ApisnixPhone</p>
          <h1>{t('login.title')}</h1>
          <p className="lead">{t(embedded ? 'embed.loginLead' : 'login.lead')}</p>
          {demo && <p className="callout">{t('login.demo')}</p>}
          {(reconnecting || remote) && <p className="callout">{t(remote ? 'login.signedOutRemote' : 'login.signedOut')}</p>}
          <label>{t('login.username')}<input name="username" value={username} onChange={event => setUsername(event.target.value)} autoComplete="username" maxLength={100} required autoFocus={!embedded} /></label>
          <label>{t('login.password')}
            <span className="password"><input name="password" type={visible ? 'text' : 'password'} value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" maxLength={256} required />
              <button type="button" className="icon-button" aria-label={t(visible ? 'login.hidePassword' : 'login.showPassword')} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
          {setupFailed && <p className="form-error" role="alert">{t('recovery.loginFailed')}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          {/* Franck, 20 décembre : pendant la connexion le bouton se remplit comme une barre ; son texte suit l'étape, comme avant. */}
          <button type="submit" className={busy ? (connection === 'ready' ? 'primary big is-filling is-full' : 'primary big is-filling') : 'primary big'} disabled={busy} aria-busy={busy}><span>{busy ? t(connection === 'ready' ? 'login.opening' : connection === 'connecting' ? 'login.connecting' : 'login.registering') : <>{t(reconnecting ? 'login.reconnect' : 'login.submit')} <ArrowRight size={18} /></>}</span></button>
          <p className="fine">{t('login.help')}</p>
          {/* For the administrator, out of the way: the page that prepares a customer's sign-in link. */}
          {!embedded && <a className="discreet-link" href="/lien"><Link2 size={13} /> {t('login.linkGenerator')}</a>}
        </form>
      </section>
    </main>
  );
}
