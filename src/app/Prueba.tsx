// Herramientas de prueba (ocultas): simular otra fecha para ver cómo cambia la app con el tiempo.
// Se abren tocando 7 veces la versión en Acerca de. La fecha simulada dura hasta cerrar la app.
import { useState } from 'react';
import { addDays, fmtLong, localToday } from '../calc';
import { setSimDate, simDate } from '../simdate';
import { useStore } from './store';
import { DateField } from './ui';

export function SimBanner() {
  const { refresh } = useStore();
  const sim = simDate();
  if (!sim) return null;
  return (
    <div className="sim-banner" role="status">
      <span>Fecha simulada: <b>{fmtLong(sim)}</b></span>
      <button type="button" onClick={async () => { setSimDate(null); await refresh(); }}>Volver a hoy</button>
    </div>
  );
}

export function TestTools() {
  const { today, refresh } = useStore();
  const [pick, setPick] = useState('');
  const go = async (d: string | null) => { setSimDate(d && d !== localToday() ? d : null); await refresh(); };
  return (
    <div className="card" style={{ gap: 10 }}>
      <span className="eyebrow">Herramientas de prueba</span>
      <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>Mirá la app como si fuera otro día: el embarazo semana a semana, el próximo período o el posparto. Lo que anotes se guarda de verdad con esas fechas. Mientras tanto no se programan avisos, y al cerrar la app vuelve sola a hoy.</p>
      <p style={{ fontSize: 14, margin: 0 }}>Hoy para la app: <b>{fmtLong(today)}</b>{simDate() ? ' (simulado)' : ''}</p>
      <div className="btns" style={{ flexWrap: 'wrap' }}>
        <button type="button" className="btn ghost small" onClick={() => go(addDays(today, 7))}>+1 semana</button>
        <button type="button" className="btn ghost small" onClick={() => go(addDays(today, 28))}>+4 semanas</button>
        <button type="button" className="btn ghost small" onClick={() => go(addDays(today, 91))}>+3 meses</button>
      </div>
      <DateField label="Ir a una fecha" value={pick} min="2020-01-01" max="2035-12-31" optional onChange={v => { setPick(v); if (v) go(v); }} />
      {simDate() && <button type="button" className="btn" onClick={() => go(null)}>Volver a hoy</button>}
    </div>
  );
}
