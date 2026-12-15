import type React from 'react';
import { syncIfChanged } from '../cloud';
import { useCallback, useEffect, useRef, useState } from 'react';
import { App as CapApp } from '@capacitor/app';
import { setSecureScreen } from '../privacy';
import { isNative } from '../notify';
import { bannerAllowed } from '../adrules';
import { ADS_TESTING, hideBanner, showBanner } from '../ads';
import { StoreProvider, useStore } from './store';
import { Icon, ToastProvider, useToast } from './ui';
import { runBack } from './back';
import { Hoy } from './Hoy';
import { Calendario } from './Calendario';
import { Historial } from './Historial';
import { Salud } from './Salud';
import { Perfil } from './Perfil';
import { Inicio } from './Inicio';
import { Bienvenida } from './Bienvenida';
import { Copia } from './Copia';
import { Lock } from './Lock';
import { Familia } from './Familia';
import { SimBanner } from './Prueba';

type Tab = 'hoy' | 'calendario' | 'historial' | 'salud' | 'perfil';
const TABS: [Tab, string, () => React.JSX.Element][] = [
  ['hoy', 'Hoy', Icon.today], ['calendario', 'Calendario', Icon.cal], ['historial', 'Historial', Icon.list], ['salud', 'Salud', Icon.heart], ['perfil', 'Perfil', Icon.user],
];

function Shell() {
  const { ready, privacy, onboarded, ads, today, active, afterNav } = useStore();
  const navRef = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<Tab>('hoy');
  // Solo en la compilación de capturas (VITE_DEMO_TOUR=1): recorre las pestañas sola, una cada 6 segundos.
  // Solo en la compilación de capturas: el simulador escribe la pestaña a mostrar en demo-tab.txt (dentro de la app de prueba).
  useEffect(() => {
    if (import.meta.env.VITE_DEMO_TOUR !== '1') return;
    fetch('demo-tab.txt').then(r => (r.ok ? r.text() : '')).then(t => {
      t = t.trim();
      if (t === 'familia') { setTab('perfil'); setFamFirst(true); }
      else if (['hoy', 'calendario', 'historial', 'salud', 'perfil'].includes(t)) setTab(t as Tab);
    }).catch(() => {});
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);
  const [famFirst, setFamFirst] = useState(false);
  // Solo para quien todavía no terminó Inicio: bienvenida, recuperar una copia o los pasos.
  const [pre, setPre] = useState<'bienvenida' | 'recuperar' | 'inicio'>('bienvenida');
  const [restored, setRestored] = useState(false);
  const [covered, setCovered] = useState(false);
  const [locked, setLocked] = useState(true);
  const lockOn = useRef(false);
  lockOn.current = !!(privacy.lock && privacy.pinHash);

  // Al cargar: aplicar pantalla segura y decidir si arranca bloqueada.
  const started = useRef(false);
  useEffect(() => {
    if (!ready || started.current) return;
    started.current = true;
    setSecureScreen(privacy.secureScreen);
    setLocked(lockOn.current);
  }, [ready, privacy.secureScreen]);

  // Al salir de la app, se bloquea (si el bloqueo está activo).
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState !== 'hidden') return;
      if (lockOn.current) setLocked(true);
      syncIfChanged(); // copia en la nube, si está activada y algo cambió
    };
    document.addEventListener('visibilitychange', onHide);
    let off: (() => void) | undefined;
    if (isNative()) CapApp.addListener('pause', () => { if (lockOn.current) setLocked(true); }).then(h => { off = () => h.remove(); });
    return () => { document.removeEventListener('visibilitychange', onHide); off?.(); };
  }, []);

  const unlock = useCallback(() => { setLocked(false); setCovered(false); }, []);

  // Botón Atrás de Android: cierra la hoja o la pantalla abierta; en otra pestaña vuelve a Hoy;
  // en Hoy pide tocar dos veces para salir. Bloqueada o tapada, solo minimiza (no toca el PIN).
  const toast = useToast();
  const nav = useRef({ tab, onboarded, blocked: false, famFirst, lastBack: 0 });
  nav.current = { ...nav.current, tab, onboarded, famFirst, blocked: (lockOn.current && locked) || covered };
  useEffect(() => {
    if (!isNative()) return;
    let off: (() => void) | undefined;
    CapApp.addListener('backButton', () => {
      const n = nav.current;
      if (n.blocked) { CapApp.minimizeApp(); return; }
      if (runBack()) return;
      if (n.onboarded && n.famFirst) { setFamFirst(false); return; }
      if (n.onboarded && n.tab !== 'hoy') { setTab('hoy'); window.scrollTo(0, 0); return; }
      const now = Date.now();
      if (now - n.lastBack < 2500) { n.lastBack = 0; CapApp.minimizeApp(); return; }
      n.lastBack = now;
      toast('Tocá Atrás otra vez para salir');
    }).then(h => { off = () => h.remove(); });
    return () => off?.();
  }, [toast]);

  // Banner: solo al pie de Calendario e Historial, nunca bloqueada, tapada ni en perfiles de hijas.
  const isLocked = (lockOn.current && locked) || covered;
  const banner = ready && onboarded && bannerAllowed(ads, { today, childActive: active?.profile.kind === 'child', locked: isLocked, testing: ADS_TESTING }, tab);
  useEffect(() => {
    if (banner) showBanner(navRef.current?.offsetHeight ?? 72); else hideBanner();
  }, [banner]);

  if (!ready) return <div className="screen" aria-busy="true" />;
  if (lockOn.current && locked) return <Lock pinHash={privacy.pinHash} onUnlock={unlock} />;
  if (covered) return <button type="button" className="cover" aria-label="Pantalla tapada. Tocá para seguir" onClick={() => { if (lockOn.current) setLocked(true); setCovered(false); }}><span className="dot" /><span style={{ fontSize: 12.5 }}>Tocá para seguir</span></button>;
  if (!onboarded) {
    if (pre === 'bienvenida') return <Bienvenida onStart={() => setPre('inicio')} onRestore={() => setPre('recuperar')} />;
    if (pre === 'recuperar') return <Copia recuperar onBack={() => setPre('bienvenida')} onRestored={() => { setRestored(true); setPre('inicio'); }} />;
    return <Inicio restored={restored} onBack={() => setPre('bienvenida')} onDone={fam => { setFamFirst(fam); setTab(fam ? 'perfil' : 'hoy'); }} />;
  }

  return (
    <div className={'app' + (banner ? ' with-ad' : '')}>
      <SimBanner />
      {tab === 'hoy' && <Hoy onCover={() => setCovered(true)} goTo={t => setTab(t)} />}
      {tab === 'calendario' && <Calendario />}
      {tab === 'historial' && <Historial />}
      {tab === 'salud' && <Salud />}
      {tab === 'perfil' && (famFirst ? <Familia onBack={() => setFamFirst(false)} /> : <Perfil onLock={() => setLocked(true)} />)}
      <nav className="nav" aria-label="Secciones" ref={navRef}>
        <div className="nav-in">
          {TABS.map(([id, label, Ico]) => (
            <button key={id} type="button" className={'tab' + (tab === id ? ' on' : '')} aria-current={tab === id ? 'page' : undefined} onClick={() => { if (id !== tab) afterNav(); setTab(id); setFamFirst(false); window.scrollTo(0, 0); }}><Ico />{label}</button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export function App() {
  return <StoreProvider><ToastProvider><Shell /></ToastProvider></StoreProvider>;
}
