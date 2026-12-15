// Ayuda dentro de la app: cómo se usa lo principal, comentarios y valorar. Sin datos de salud en ningún enlace.
import { useEffect, useState } from 'react';
import { getSetting, setSetting } from '../db';
import { isIOS } from '../platform';
import { Icon, SubHeader, useToast } from './ui';

const SITE = 'https://meneia.unbiraapps.com';
const MAIL = 'contacto@unbiraapps.com';
const PLAY = 'https://play.google.com/store/apps/details?id=app.meneia';
/** En iPhone se muestra recién cuando Meneia esté publicada en la App Store. */
export const RATE_ON_IOS = false;
export const canRate = () => !isIOS() || RATE_ON_IOS;
export const rateUrl = () => (isIOS() ? 'https://apps.apple.com/app/id6831992382?action=write-review' : PLAY);

const GUIA: [string, string][] = [
  ['Anotar tu período', 'En Hoy, tocá "Me vino" el día que empieza. Si ya empezó otro día, o querés cargar períodos anteriores, tocá ese día en Calendario. Cuando termina, tocá "Terminó hoy" o corregí la fecha desde Historial.'],
  ['Cómo te sentís', 'En Hoy, "Cómo estoy" anota síntomas y ánimo del día. Con unos ciclos anotados, Meneia te muestra lo que se repite y en qué días.'],
  ['Historial', 'Ahí están tus períodos con su duración y lo que anotaste en cada ciclo. Desde cada período podés editarlo o borrarlo. Con varios ciclos anotados aparece "Tus síntomas", para compararlos.'],
  ['Calendario', 'Muestra los días de período, los posibles próximos días y, si corresponde, los días fértiles estimados. Tocá un día para anotar o ver qué pasó.'],
  ['Fechas estimadas', 'Se calculan con tus ciclos anteriores: con más períodos anotados, mejor la estimación. Son una guía, no un método anticonceptivo.'],
  ['Tus datos', 'Se guardan en este celular. Podés poner un PIN en Perfil › Privacidad y hacer una copia en Perfil › Copia de seguridad.'],
];

export function Ayuda({ onBack }: { onBack: () => void }) {
  const toast = useToast();
  const [ver, setVer] = useState('');
  useEffect(() => { import('@capacitor/app').then(m => m.App.getInfo()).then(i => setVer(`${i.version} (${i.build})`)).catch(() => setVer('web')); }, []);
  // Solo la versión y el sistema: nada de lo que anotaste.
  const mail = `mailto:${MAIL}?subject=${encodeURIComponent('Comentario sobre Meneia')}&body=${encodeURIComponent(`\n\n—\nMeneia ${ver} · ${isIOS() ? 'iPhone' : 'Android'}\nPor favor, no incluyas datos de salud.`)}`;
  async function showSteps() { await setSetting('pasosVistos', 'ver'); toast('Vas a ver los primeros pasos en Hoy'); onBack(); }
  return (
    <div className="screen">
      <SubHeader title="Ayuda" onBack={onBack} />
      <div className="stack" style={{ gap: 8 }}>
        {GUIA.map(([t, d]) => (
          <details key={t} className="card soft help">
            <summary><b>{t}</b></summary>
            <p className="muted" style={{ fontSize: 14, margin: '6px 0 0' }}>{d}</p>
          </details>
        ))}
      </div>
      <div className="list">
        <button type="button" className="list-item" onClick={showSteps}><span className="grow"><b>Ver los primeros pasos</b><small>Vuelven a aparecer en Hoy</small></span><Icon.chev /></button>
        <a className="list-item" href={mail}><span className="grow"><b>Mandar un comentario</b><small>Un problema o una idea: lo leemos</small></span><Icon.chev /></a>
        {canRate() && <a className="list-item" href={rateUrl()} target="_blank" rel="noopener"><span className="grow"><b>Valorar Meneia</b><small>En {isIOS() ? 'la App Store' : 'Google Play'}, si te dan ganas</small></span><Icon.chev /></a>}
        <a className="list-item" href={`${SITE}/soporte/`} target="_blank" rel="noopener"><span className="grow"><b>Preguntas frecuentes</b><small>Copia, PIN, cambio de celular</small></span><Icon.chev /></a>
      </div>
      <p className="muted" style={{ fontSize: 12.5, textAlign: 'center' }}>Si nos escribís, no mandes datos de salud ni contraseñas.</p>
    </div>
  );
}

/** Primeros pasos en Hoy: solo en el perfil propio, mientras haya pocos períodos, hasta tocar "Entendido". */
export function PasosCard({ periods }: { periods: number }) {
  // false: nunca los cerró (se muestran con pocos períodos); 'ver': los pidió desde Ayuda (se muestran siempre)
  const [seen, setSeen] = useState<boolean | 'ver' | null>(null);
  useEffect(() => { getSetting<boolean | 'ver'>('pasosVistos', false).then(setSeen); }, []);
  if (seen === null || seen === true || (seen === false && periods >= 3)) return null;
  async function ok() { setSeen(true); await setSetting('pasosVistos', true); }
  return (
    <div className="card soft" role="note" aria-label="Primeros pasos">
      <b style={{ font: '700 17px var(--display)' }}>Primeros pasos</b>
      <ol className="steps">
        <li>Anotá tu período: tocá <b>Me vino</b> el día que empieza. Si ya pasó, tocá ese día en <b>Calendario</b>.</li>
        <li>Tocá <b>Cómo estoy</b> para anotar síntomas y ánimo del día.</li>
        <li>En <b>Historial</b> ves tus períodos y, con el tiempo, lo que se repite.</li>
      </ol>
      <p className="muted" style={{ fontSize: 13, margin: 0 }}>Las fechas se estiman con tus ciclos: cuantos más anotes, mejor. Lo volvés a ver en Perfil › Ayuda.</p>
      <button type="button" className="btn ghost" onClick={ok}>Entendido</button>
    </div>
  );
}
