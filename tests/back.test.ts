import { describe, expect, it } from 'vitest';
import { backDepth, pushBack, runBack } from '../src/app/back';

describe('botón Atrás', () => {
  it('cierra lo último que se abrió y avisa cuando no hay nada', () => {
    const calls: string[] = [];
    const offScreen = pushBack(() => calls.push('pantalla'));
    const offSheet = pushBack(() => calls.push('hoja'));
    expect(backDepth()).toBe(2);
    expect(runBack()).toBe(true);
    expect(calls).toEqual(['hoja']);
    offSheet();
    expect(runBack()).toBe(true);
    expect(calls).toEqual(['hoja', 'pantalla']);
    offScreen();
    expect(backDepth()).toBe(0);
    expect(runBack()).toBe(false);
  });
  it('sacar una entrada del medio no desarma la pila', () => {
    const calls: string[] = [];
    const a = pushBack(() => calls.push('a'));
    const b = pushBack(() => calls.push('b'));
    const c = pushBack(() => calls.push('c'));
    b();
    runBack();
    c(); runBack();
    a();
    expect(calls).toEqual(['c', 'a']);
    expect(backDepth()).toBe(0);
  });
});
