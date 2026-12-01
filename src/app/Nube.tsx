import { useEffect, useState } from 'react';
import { MIN_PASSWORD, type Envelope } from '../crypt';
import { isIOS } from '../platform';
import { activate, appleAvailable, cloudAvailable, googleAvailable, signInWithApple, currentUser, deleteAccount, fetchEnvelope, getCloud, restoreFromCloud, signInWithGoogle, signOut, unlockExisting, uploadNow, type CloudState } from '../cloud';
import { restoreBackup, type Backup } from '../db';
import { plural } from '../calc';
import { useStore } from './store';
import { useToast } from './ui';

type Step =
  | { s: 'loading' } | { s: 'off' } | { s: 'out' }
  | { s: 'new'; email: string } | { s: 'found'; email: string; env: Envelope }
  | { s: 'confirm'; email: string; data: Backup }
  | { s: 'on'; c: CloudState };

const when = (iso: string) => iso ? new Date(iso).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'todavía no';
const errText = (e: unknown) => {
  const m = String((e as Error)?.message ?? e);
  if (/cancel/i.test(m)) return 'Cancelaste el ingreso.';
  if (/rate limit|too many/i.test(m)) return 'Demasiados intentos. Esperá unos minutos.';
  if (/network|fetch|failed to/i.test(m)) return 'No hay conexión. Probá de nuevo en un rato.';
  return 'No se pudo completar. Probá de nuevo.';
};

/** Copia cifrada en la nube: opcional, con Google, cifrada con una contraseña que solo sabe ella. */
export function CloudCard({ recuperar, onRestored }: { recuperar?: boolean; onRestored?: () => void } = {}) {
  const { refresh } = useStore();
  const toast = useToast();
  const [step, setStep] = useState<Step>({ s: 'loading' });
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [sure, setSure] = useState<'' | 'restore' | 'delete'>('');

  async function load() {
    if (!cloudAvailable()) return setStep({ s: 'off' });
    const c = await getCloud();
    const email = await currentUser().catch(() => null);
    if (c && email != null) return setStep({ s: 'on', c });
    if (email == null) return setStep({ s: 'out' });
    await afterLogin(email);
  }
  async function afterLogin(email: string) {
    const env = await fetchEnvelope();
    setStep(env ? { s: 'found', email, env } : { s: 'new', email });
  }
  useEffect(() => { load(); }, []);

  async function run(f: () => Promise<void>) {
    setBusy(true); setErr('');
    try { await f(); } catch (e) { setErr(errText(e)); } finally { setBusy(false); }
  }

  const head = <><h2>Copia en la nube</h2></>;

  if (step.s === 'loading') return null;
  if (step.s === 'off' || step.s === 'out') return (
    <div className="card">
      <p className="step-caption">{recuperar ? 'Paso 1 de 2 · Entrá con tu cuenta' : 'Paso 1 de 2 · Conectá una cuenta'}</p>
      <h2 className="serif-title" style={{ fontSize: 26 }}>Tu cuenta es la puerta de entrada.</h2>
      <p style={{ fontSize: 14, margin: 0 }}>La usás para encontrar tu copia cuando quieras recuperarla. Entrá con {isIOS() ? (googleAvailable() ? 'Apple o Google' : 'Apple') : 'Google'}{recuperar ? ', la misma cuenta que usaste antes' : ''}.</p>
      <p className="muted" style={{ fontSize: 13, margin: 0 }}>Es opcional: para usar Meneia no hace falta cuenta.</p>
      {step.s === 'off' && <div className="alert info"><span className="dot" /><div>Todavía no está activa: falta terminar de configurar el servidor. Mientras tanto podés usar la copia en un archivo.</div></div>}
      <Login disabled={step.s === 'off'} onIn={email => run(() => afterLogin(email))} />
    </div>
  );

  if (step.s === 'new' && recuperar) return (
    <div className="card">
      <p className="step-caption">Entraste como {step.email || 'tu cuenta'}</p>
      <h2 className="serif-title" style={{ fontSize: 26 }}>No hay una copia en esta cuenta.</h2>
      <p style={{ fontSize: 14, margin: 0 }}>Probá con la cuenta que usabas en tu celular anterior, o empezá de cero y activá la copia más adelante desde Perfil.</p>
      <button type="button" className="btn ghost" onClick={() => run(async () => { await signOut(); setStep({ s: 'out' }); })}>Probar con otra cuenta</button>
    </div>
  );

  if (step.s === 'new') {
    const valid = pw.length >= MIN_PASSWORD && pw === pw2 && ok;
    return (
      <div className="card">
        <p className="step-caption">Paso 2 de 2 · Entraste como {step.email || 'tu cuenta'}</p>
        <h2 className="serif-title" style={{ fontSize: 26 }}>Una contraseña solo para tu copia.</h2>
        <p style={{ fontSize: 14, margin: 0 }}>Protege tus registros antes de guardarlos en la nube: se cifran en tu celular con esta contraseña. <b>Es distinta de la contraseña de tu cuenta</b>{' '}(la de {isIOS() ? 'Apple' : 'Google'} o la de tu email).</p>
        <label className="field">Contraseña de copia<input type="password" autoComplete="new-password" value={pw} onChange={e => { setPw(e.target.value); setErr(''); }} /></label>
        <label className="field">Repetila<input type="password" autoComplete="new-password" value={pw2} onChange={e => { setPw2(e.target.value); setErr(''); }} /></label>
        {pw.length > 0 && pw.length < MIN_PASSWORD && <small className="muted">Tiene que tener al menos {MIN_PASSWORD} caracteres.</small>}
        {pw2.length > 0 && pw !== pw2 && <small className="muted">No coinciden.</small>}
        <div className="alert warn"><span className="dot" /><div><b>Guardala en un lugar seguro: si la perdés, no podemos recuperar el contenido de tu copia.</b> Nadie más la conoce, ni Meneia. Recuperar la cuenta no recupera esta contraseña.</div></div>
        <label className="row" style={{ gap: 10, fontSize: 14 }}><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} style={{ width: 22, height: 22, margin: 0, flex: 'none', accentColor: 'var(--plum)' }} />Entiendo que si la olvido, pierdo la copia</label>
        {err && <p className="err" role="alert">{err}</p>}
        <button type="button" className="btn" disabled={!valid || busy} onClick={() => run(async () => { const c = await activate(pw, step.email); setPw(''); setPw2(''); setStep({ s: 'on', c }); toast('Copia en la nube activada'); })}>{busy ? 'Cifrando y subiendo…' : 'Activar copia'}</button>
        <button type="button" className="btn link" onClick={() => run(async () => { await signOut(); setStep({ s: 'out' }); })}>Salir sin activar</button>
      </div>
    );
  }

  if (step.s === 'found') return (
    <div className="card">
      <p className="step-caption">Paso 2 de 2 · Encontramos tu copia</p>
      <h2 className="serif-title" style={{ fontSize: 26 }}>Abrí tu copia.</h2>
      <p style={{ fontSize: 14, margin: 0 }}>Hay una copia guardada con {step.email || 'tu cuenta'}. Escribí la <b>contraseña de la copia</b> que elegiste al activarla, no la de tu cuenta.</p>
      <label className="field">Contraseña de copia<input type="password" autoComplete="current-password" value={pw} onChange={e => { setPw(e.target.value); setErr(''); }} /></label>
      {err && <p className="err" role="alert">{err}</p>}
      <button type="button" className="btn" disabled={!pw || busy} onClick={() => run(async () => {
        const data = await unlockExisting(step.env, pw, step.email);
        if (!data) { setErr('Esa no es la contraseña de esta copia. Acordate de que es distinta de la de tu cuenta.'); return; }
        setPw(''); setStep({ s: 'confirm', email: step.email, data });
      })}>{busy ? 'Abriendo…' : 'Abrir copia'}</button>
      <button type="button" className="btn link" onClick={() => run(async () => { await signOut(); setStep({ s: 'out' }); })}>Salir</button>
    </div>
  );

  if (step.s === 'confirm') return (
    <div className="card">{head}
      <p style={{ fontSize: 14, margin: 0 }}>La copia tiene {plural(step.data.periods.length, 'período', 'períodos')}{step.data.profiles?.length ? ` y ${plural(step.data.profiles.length, 'perfil', 'perfiles')}` : ''}.</p>
      <button type="button" className="btn" disabled={busy} onClick={() => run(async () => { await restoreBackup(step.data); await refresh(); await load(); toast('Copia recuperada'); onRestored?.(); })}>Recuperar y reemplazar lo de este celular</button>
      {!recuperar && <button type="button" className="btn ghost" disabled={busy} onClick={() => run(async () => { const c = await uploadNow(); if (c) setStep({ s: 'on', c }); toast('Seguís con lo de este celular'); })}>Seguir con lo de este celular</button>}
    </div>
  );

  const c = step.c;
  return (
    <div className="card">{head}
      <div className="alert ok"><span className="dot" /><div>Activada{c.email ? ` con ${c.email}` : ''}. Se sube sola, cifrada, cuando cambia algo.<br /><small>Última copia: {when(c.lastUpload)}</small></div></div>
      {err && <p className="err" role="alert">{err}</p>}
      <button type="button" className="btn ghost" disabled={busy} onClick={() => run(async () => { const n = await uploadNow(); if (n) setStep({ s: 'on', c: n }); toast('Copia subida'); })}>{busy ? 'Subiendo…' : 'Subir copia ahora'}</button>
      <button type="button" className={'btn ' + (sure === 'restore' ? '' : 'ghost')} disabled={busy} onClick={() => {
        if (sure !== 'restore') return setSure('restore');
        setSure(''); run(async () => { if (await restoreFromCloud()) { await refresh(); toast('Copia recuperada'); } else setErr('No se pudo abrir la copia de la nube.'); });
      }}>{sure === 'restore' ? '¿Reemplazar lo de este celular con la copia?' : 'Recuperar desde la nube'}</button>
      <button type="button" className="btn link" disabled={busy} onClick={() => run(async () => { await signOut(); setStep({ s: 'out' }); toast('Sesión cerrada. Tu copia sigue guardada'); })}>Cerrar sesión</button>
      <button type="button" className={'btn ' + (sure === 'delete' ? 'danger' : 'link')} style={sure === 'delete' ? undefined : { color: 'var(--alert-ink)' }} disabled={busy} onClick={() => {
        if (sure !== 'delete') return setSure('delete');
        setSure(''); run(async () => { await deleteAccount(); setStep({ s: 'out' }); toast('Copia y cuenta borradas. Tus datos siguen en este celular'); });
      }}>{sure === 'delete' ? '¿Borrar la copia y la cuenta para siempre?' : 'Borrar mi copia y mi cuenta'}</button>
    </div>
  );
}

/** Entrar con Apple (iPhone) o Google. Sin email ni contraseña de cuenta: no hace falta mandar mails. */
function Login({ disabled, onIn }: { disabled: boolean; onIn: (email: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function go(f: () => Promise<void>) {
    setBusy(true); setErr('');
    try { await f(); } catch (e) { setErr(errText(e)); } finally { setBusy(false); }
  }
  return (
    <div className="stack" style={{ gap: 12 }}>
      {appleAvailable() && (
        <button type="button" className="btn apple" disabled={busy} onClick={() => go(async () => onIn(await signInWithApple()))}>
          <svg width="16" height="19" viewBox="0 0 17 20" aria-hidden="true" style={{ marginRight: 8 }}><path fill="currentColor" d="M14.2 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.3-.1 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.1-4.2zM11.7 3c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" /></svg>
          Iniciar sesión con Apple</button>
      )}
      {(googleAvailable() || (disabled && !isIOS())) && (
        <button type="button" className={'btn' + (isIOS() ? ' ghost' : '')} disabled={disabled || busy} onClick={() => go(async () => onIn(await signInWithGoogle()))}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ marginRight: 8 }}><path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" /><path fill="currentColor" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" opacity=".75" /><path fill="currentColor" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14z" opacity=".55" /><path fill="currentColor" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.3 3-4.1 5.6-4.1z" opacity=".9" /></svg>
          {isIOS() ? 'Iniciar sesión con Google' : 'Entrar con Google'}</button>
      )}
      {busy && <p className="muted" style={{ fontSize: 13, margin: 0 }}>Un momento…</p>}
      {err && <p className="err" role="alert">{err}</p>}
    </div>
  );
}
