// Botón Atrás de Android. Cada pantalla secundaria (SubHeader) y cada hoja (Sheet) registra cómo se cierra;
// Atrás ejecuta la última que se abrió. Si no hay ninguna, decide App.tsx (volver a Hoy o confirmar la salida).
import { useEffect, useRef } from 'react';

type Entry = { run: () => void };
const stack: Entry[] = [];

/** Registra `onBack` mientras el componente está en pantalla. Sin función, no registra nada. */
export function useBack(onBack?: (() => void) | false) {
  const fn = useRef(onBack);
  fn.current = onBack;
  const on = !!onBack;
  useEffect(() => (on ? pushBack(() => { if (fn.current) fn.current(); }) : undefined), [on]);
}

/** Agrega un cierre arriba de la pila. Devuelve la función que lo saca. */
export function pushBack(run: () => void): () => void {
  const entry: Entry = { run };
  stack.push(entry);
  return () => { const i = stack.lastIndexOf(entry); if (i >= 0) stack.splice(i, 1); };
}

/** Atrás: cierra lo último abierto. Devuelve false si no había nada para cerrar. */
export function runBack(): boolean {
  const top = stack[stack.length - 1];
  if (!top) return false;
  top.run();
  return true;
}

/** Solo para pruebas. */
export const backDepth = () => stack.length;
