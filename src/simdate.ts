// Fecha simulada para probar la app "como si pasara el tiempo" (herramienta oculta en Acerca de).
// Vive solo en esta sesión (sessionStorage): al cerrar la app vuelve sola a la fecha real.
// Mientras está activa no se programan avisos, para no dejar notificaciones con fechas falsas.
import { localToday } from './calc';

const KEY = 'meneia-fecha-simulada';
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function simDate(): string | null {
  try { const v = sessionStorage.getItem(KEY); return v && DATE_RE.test(v) ? v : null; } catch { return null; }
}
export function setSimDate(v: string | null) {
  try { if (v) sessionStorage.setItem(KEY, v); else sessionStorage.removeItem(KEY); } catch { /* sin almacenamiento: no se simula */ }
}
/** Hoy para la app: la fecha simulada si hay una, si no la real. */
export const appToday = () => simDate() ?? localToday();
