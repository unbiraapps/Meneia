import { useState } from 'react';
import { ageOn, canTry, fmtLong, pillsFeatureOn, usesPills } from '../calc';
import { markCurrentTrying, saveProfile } from '../db';
import { useStore } from './store';
import { Avatar, Icon, Switch, useToast } from './ui';
import { Familia } from './Familia';
import { Privacidad } from './Privacidad';
import { Avisos } from './Avisos';
import { Copia } from './Copia';
import { Pastillas } from './Pastillas';
import { PlanSettings } from './Plan';
import { Acerca } from './Acerca';
import { Ayuda, canRate, rateUrl } from './Ayuda';
import { Marca } from './Marca';
import { isIOS } from '../platform';
import { PinSheet } from './Pin';
import { cloudAvailable, currentUser, signOut } from '../cloud';
import { useEffect } from 'react';

type Sub = null | 'familia' | 'privacidad' | 'avisos' | 'copia' | 'pastillas' | 'acerca' | 'ayuda';

export function Perfil({ onLock }: { onLock: () => void }) {
  const { self, profiles, today, refresh, privacy } = useStore();
  const toast = useToast();
  const [sub, setSub] = useState<Sub>(null);
  const [pin, setPin] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [ver, setVer] = useState('');
  useEffect(() => { import('@capacitor/app').then(m => m.App.getInfo()).then(i => setVer(`Versión ${i.version} (${i.build})`)).catch(() => setVer('Versión web')); }, []);
  useEffect(() => { if (cloudAvailable()) currentUser().then(setEmail).catch(() => setEmail(null)); }, [sub]);
  useEffect(() => { window.scrollTo(0, 0); }, [sub]);
  if (!self) return null;
  if (sub === 'familia') return <Familia onBack={() => setSub(null)} />;
  if (sub === 'privacidad') return <Privacidad onBack={() => setSub(null)} />;
  if (sub === 'avisos') return <Avisos onBack={() => setSub(null)} />;
  if (sub === 'copia') return <Copia onBack={() => setSub(null)} />;
  if (sub === 'pastillas') return <Pastillas onBack={() => setSub(null)} />;
  if (sub === 'ayuda') return <Ayuda onBack={() => setSub(null)} />;
  if (sub === 'acerca') return <Acerca onBack={() => setSub(null)} onCopia={() => setSub('copia')} />;

  const me = self.profile;
  const age = ageOn(me.birthDate, today);
  const tryOk = canTry(me, today);
  const kids = profiles.filter(p => p.kind === 'child');
  const ev = self.A.lastPill;

  const pillsOn = usesPills(me, self.A);
  async function setPills(v: boolean) { await saveProfile({ ...me, pills: v }); await refresh(); toast(v ? 'Pastillas activadas' : 'Pastillas apagadas: no se muestran ni avisan'); }
  async function setTrying(v: boolean) { await saveProfile({ ...me, trying: v }); if (v) await markCurrentTrying(me.id!, today); await refresh(); toast(v ? 'Buscar embarazo activado' : 'Buscar embarazo apagado'); }

  return (
    <div className="screen">
      <div className="row"><Avatar name="Yo" color={me.color} lg /><div className="stack"><h1 style={{ fontSize: 22 }}>Mi perfil</h1><span className="muted" style={{ fontSize: 13 }}>Tus registros se guardan en este dispositivo</span></div></div>

      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow">Qué seguís</span>
        <div className="list">
          <div className="setting"><label className="field grow" style={{ gap: 4 }}>Fecha de nacimiento
            <input type="date" value={me.birthDate} max={today} onChange={async e => { const b = e.target.value; const p = { ...me, birthDate: b }; if (!canTry(p, today)) p.trying = false; await saveProfile(p); await refresh(); }} /></label></div>
          <div className="setting" style={me.trying ? { background: 'var(--try-bg)' } : undefined}>
            <div className="stack grow"><b style={{ color: me.trying ? 'var(--try)' : undefined }}>Buscar embarazo</b>
              <small>{!me.birthDate ? 'Cargá tu fecha de nacimiento para activarlo' : !tryOk ? 'Disponible desde los 18 años' : me.trying ? 'Activo: ves los mejores días para buscar' : 'Apagado: no se muestra nada sobre embarazo'}</small></div>
            {tryOk && <Switch on={me.trying} label="Buscar embarazo" variant="try" onChange={setTrying} />}
          </div>
          {pillsFeatureOn() && <div className="setting" style={pillsOn ? { background: 'var(--pill-bg)' } : undefined}>
            <div className="stack grow"><b style={{ color: pillsOn ? 'var(--lavender)' : undefined }}>Pastillas anticonceptivas</b>
              <small>{pillsOn ? 'Activo: toma diaria y aviso para comprar' : 'Apagado: no se muestra ni avisa nada de pastillas'}</small></div>
            <Switch on={pillsOn} label="Pastillas anticonceptivas" onChange={setPills} />
          </div>}
          {pillsOn && (
            <button type="button" className="list-item" onClick={() => setSub('pastillas')}><span style={{ color: 'var(--plum)' }}><Icon.pill /></span>
              <span className="grow"><b>Configurar pastillas</b><small>{ev ? (ev.type === 'stop' ? `Las dejaste el ${fmtLong(ev.date)}` : `${self.A.onPill ? 'Las estás tomando' : 'Tomás'} desde el ${fmtLong(ev.date)}`) : 'Toma diaria y aviso para comprar'}</small></span><Icon.chev /></button>
          )}
        </div>
        {age != null && age < 18 && <p className="muted" style={{ fontSize: 12.5 }}>Tenés {age} años según la fecha cargada.</p>}
      </div>

      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow">Familia</span>
        <button type="button" className="list" style={{ padding: 0, background: 'var(--fam-bg)', borderColor: 'transparent' }} onClick={() => setSub('familia')}>
          <span className="list-item"><span style={{ color: 'var(--fam)' }}><Icon.family /></span>
            <span className="grow"><b style={{ color: 'var(--fam)' }}>Familia</b><small>{kids.length ? kids.map(k => k.name).join(', ') + ' · sus días, avisos y lista de compras' : 'Anotá los días de tus hijas y te aviso antes'}</small></span><Icon.chev /></span>
        </button>
      </div>

      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow">Versión</span>
        <PlanSettings />
      </div>

      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow">Ajustes</span>
        <div className="list">
          <button type="button" className="list-item" onClick={() => setSub('privacidad')}><span style={{ color: 'var(--plum)' }}><Icon.lock /></span><span className="grow"><b>Privacidad</b><small>{privacy.lock ? 'Bloqueo activado' : 'Sin bloqueo'} · {privacy.secureScreen ? 'oculta en recientes' : 'visible en recientes'}</small></span><Icon.chev /></button>
          <button type="button" className="list-item" onClick={() => setSub('avisos')}><span style={{ color: 'var(--plum)' }}><Icon.bell /></span><span className="grow"><b>Avisos</b><small>{privacy.discreet ? 'Discretos' : 'Con detalle'}{privacy.quietFrom !== privacy.quietTo ? ` · sin avisos de ${privacy.quietFrom} a ${privacy.quietTo}` : ''}</small></span><Icon.chev /></button>
          <button type="button" className="list-item" onClick={() => setSub('copia')}><span style={{ color: 'var(--plum)' }}><Icon.save /></span><span className="grow"><b>Copia de seguridad</b><small>Para no perder nada si cambiás de celular</small></span><Icon.chev /></button>
        </div>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow">Sesión</span>
        <div className="list">
          {email != null ? (
            <button type="button" className="list-item" onClick={async () => { await signOut(); setEmail(null); toast('Saliste de tu cuenta. Tu copia sigue guardada'); }}>
              <span style={{ color: 'var(--plum)', display: 'grid', width: 20, height: 20 }}><Icon.user /></span><span className="grow"><b>Salir de mi cuenta</b><small>{email || 'Copia en la nube'} · la copia queda guardada</small></span></button>
          ) : (
            <button type="button" className="list-item" onClick={() => setSub('copia')}>
              <span style={{ color: 'var(--plum)', display: 'grid', width: 20, height: 20 }}><Icon.user /></span><span className="grow"><b>Mi cuenta</b><small>{`Opcional: entrar con ${isIOS() ? 'Apple o Google' : 'Google'} para la copia en la nube`}</small></span><Icon.chev /></button>
          )}
          <button type="button" className="list-item" onClick={() => { if (privacy.lock && privacy.pinHash) onLock(); else setPin(true); }}>
            <span style={{ color: 'var(--plum)' }}><Icon.lock /></span><span className="grow"><b>Cerrar sesión</b><small>{privacy.lock && privacy.pinHash ? 'Bloquea Meneia: para volver a entrar te pide el PIN' : 'Primero elegí un PIN para poder cerrar sesión'}</small></span></button>
        </div>
      </div>
      {pin && <PinSheet onClose={() => setPin(false)} />}
      <div className="list">
        <button type="button" className="list-item" onClick={() => setSub('ayuda')}><span style={{ color: 'var(--plum)', display: 'grid', width: 20, height: 20 }}><Icon.help /></span><span className="grow"><b>Ayuda y comentarios</b><small>Cómo se usa Meneia y cómo escribirnos</small></span><Icon.chev /></button>
        {canRate() && <a className="list-item" href={rateUrl()} target="_blank" rel="noopener"><span style={{ color: 'var(--plum)', display: 'grid', width: 20, height: 20 }}><Icon.star /></span><span className="grow"><b>Valorar Meneia</b><small>Si te gusta, contalo en {isIOS() ? 'la App Store' : 'Google Play'}</small></span><Icon.chev /></a>}
        <button type="button" className="list-item" onClick={() => setSub('acerca')}><Marca size={28} /><span className="grow"><b>Acerca de Meneia</b><small>{ver || 'Versión, privacidad y ayuda'}</small></span><Icon.chev /></button>
      </div>
      <p className="muted" style={{ fontSize: 12, textAlign: 'center' }}>Las fechas son estimaciones según tus ciclos anteriores. No sirven como método anticonceptivo.</p>
    </div>
  );
}
