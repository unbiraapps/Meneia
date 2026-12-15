import { useState } from 'react';
import { ageOn } from '../calc';
import { saveProfile, setSetting } from '../db';
import { PAID_ENABLED } from '../ads';
import { GRACE_TEXT, SubTerms, SubscribeButton, usePrice } from './Plan';
import { PinForm } from './Pin';
import { useStore } from './store';
import { useBack } from './back';

/** Primera vez: fecha de nacimiento y qué querés seguir. Buscar embarazo solo con 18 años o más. */
export function Inicio({ onDone, onBack, restored }: { onDone: (fam: boolean) => void; onBack?: () => void; restored?: boolean }) {
  const { self, profiles, today, refresh, ads, setAds } = useStore();
  const [step, setStep] = useState(1);
  const [birth, setBirth] = useState(self?.profile.birthDate ?? '');
  const [tryOn, setTryOn] = useState(false);
  const [fam, setFam] = useState(!!restored && profiles.some(p => p.kind === 'child'));
  const age = ageOn(birth, today);
  const adult = age != null && age >= 18;
  // Atrás de Android: vuelve un paso (en el primero, a la bienvenida)
  useBack(step > 1 ? () => setStep(step - 1) : onBack);

  const price = usePrice();
  async function finish(premium = false) {
    if (!premium) await setAds({ ...ads, plan: 'free' });
    await saveProfile({ ...self!.profile, birthDate: birth, trying: adult && tryOn });
    await setSetting('familyMode', fam);
    await setSetting('onboarded', true);
    await refresh();
    onDone(fam);
  }

  return (
    <div className="screen plain">
      <span className="eyebrow">Meneia · paso {step} de 4</span>
      {step === 1 ? (
        <>
          <h1 style={{ fontSize: 30 }}>¿Cuándo naciste?</h1>
          {restored && <div className="alert ok"><span className="dot" /><div>Recuperamos tu copia. Revisá estos pasos para terminar.</div></div>}
          <p className="muted" style={{ fontSize: 14.5 }}>La usamos solo para mostrarte lo que corresponde a tu edad. Se guarda en este dispositivo.</p>
          <label className="field">Fecha de nacimiento<input type="date" value={birth} max={today} onChange={e => setBirth(e.target.value)} /></label>
          <div style={{ marginTop: 'auto' }} className="stack">
            <button type="button" className="btn" onClick={() => setStep(2)}>Continuar</button>
            <button type="button" className="btn link" onClick={() => { setBirth(''); setStep(2); }}>Prefiero no decirlo</button>
            {onBack && <button type="button" className="btn link" onClick={onBack}>Volver</button>}
          </div>
        </>
      ) : step === 2 ? (
        <>
          <h1 style={{ fontSize: 30 }}>¿Qué querés seguir?</h1>
          <p className="muted" style={{ fontSize: 14.5 }}>Lo cambiás cuando quieras desde Perfil.</p>
          <div className="choice on" aria-label="Mi ciclo, siempre activo">
            <span className="ico" style={{ background: 'var(--plum)' }}>C</span>
            <span className="stack grow"><b style={{ font: '700 17px var(--display)' }}>Mi ciclo</b><span className="muted" style={{ fontSize: 13 }}>Períodos, próximo período y avisos.</span></span>
            <span className="check" style={{ background: 'var(--plum)', color: '#120b23', borderColor: 'transparent' }}>✓</span>
          </div>
          <button type="button" className={'choice try' + (tryOn && adult ? ' on' : '')} aria-pressed={tryOn && adult} disabled={!adult} onClick={() => setTryOn(!tryOn)}>
            <span className="ico" style={{ background: 'var(--try)' }}>E</span>
            <span className="stack grow"><b style={{ font: '700 17px var(--display)', color: 'var(--try)' }}>Buscar embarazo</b><span className="muted" style={{ fontSize: 13 }}>{adult ? 'Mejores días para buscar y cuántos ciclos llevás.' : 'Solo para mayores de 18 años.'}</span></span>
            <span className="check" style={tryOn && adult ? { background: 'var(--try)', color: '#2A1024', borderColor: 'transparent' } : undefined}>{tryOn && adult ? '✓' : ''}</span>
          </button>
          <button type="button" className={'choice fam' + (fam ? ' on' : '')} aria-pressed={fam} onClick={() => setFam(!fam)}>
            <span className="ico" style={{ background: 'var(--fam)' }}>F</span>
            <span className="stack grow"><b style={{ font: '700 17px var(--display)', color: 'var(--fam)' }}>Ciclos de mis hijas</b><span className="muted" style={{ fontSize: 13 }}>Sus fechas y un aviso para comprar lo que haga falta.</span></span>
            <span className="check" style={fam ? { background: 'var(--fam)', color: '#14231F', borderColor: 'transparent' } : undefined}>{fam ? '✓' : ''}</span>
          </button>
          <p className="muted" style={{ fontSize: 13 }}>Si no elegís "Buscar embarazo", la app no te muestra nada sobre embarazo. Los perfiles de tus hijas nunca muestran fertilidad.</p>
          <div style={{ marginTop: 'auto' }} className="stack">
            <button type="button" className="btn" onClick={() => setStep(3)}>Continuar</button>
            <button type="button" className="btn link" onClick={() => setStep(1)}>Volver</button>
          </div>
        </>
      ) : null}
      {step === 3 && (
        <>
          <h1 style={{ fontSize: 30 }}>Protegé tu información</h1>
          <p className="muted" style={{ fontSize: 14.5 }}>Con un PIN, nadie puede abrir Meneia si dejás el celular desbloqueado. Se pide al abrir la app y cada vez que volvés a ella.</p>
          <PinForm cta="Activar PIN" onSaved={() => setStep(4)} />
          <button type="button" className="btn link" onClick={() => setStep(4)}>Ahora no</button>
        </>
      )}
      {step === 4 && (
        <>
          <h1 style={{ fontSize: 30 }}>{PAID_ENABLED ? '¿Cómo querés usarla?' : 'Meneia es gratis'}</h1>
          <div className="card">
            <b style={{ font: '700 18px var(--display)' }}>Gratis con anuncios</b>
            <p className="muted" style={{ fontSize: 13.5 }}>{GRACE_TEXT} Sin compromiso.</p>
            <button type="button" className="btn" onClick={() => finish(false)}>Continuar gratis con anuncios</button>
          </div>
          {PAID_ENABLED && <div className="card">
            <b style={{ font: '700 18px var(--display)' }}>Sin anuncios</b>
            <SubTerms price={price} />
            <SubscribeButton onDone={() => finish(true)} />
          </div>}
          <p className="muted" style={{ fontSize: 12.5 }}>Los anuncios nunca usan lo que anotás en la app.{PAID_ENABLED ? ' Podés cambiar de opción cuando quieras desde Perfil.' : ''}</p>
          <button type="button" className="btn link" onClick={() => setStep(3)}>Volver</button>
        </>
      )}
    </div>
  );
}
