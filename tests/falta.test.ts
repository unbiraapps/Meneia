import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach } from 'vitest';
import { analyze, missedHint, addDays, type Period } from '../src/calc';
import { db, savePeriod, exportBackup, restoreBackup } from '../src/db';

const P = (start: string, extra: Partial<Period> = {}): Period => ({ start, end: '', flow: 'Normal', note: '', ...extra });
// Ciclos de 28 días, con un período sin anotar en el medio (ciclo de 56)
const starts = ['2026-05-01', '2026-05-29', '2026-06-26', '2026-08-21', '2026-09-18'];

describe('período que faltó anotar', () => {
  it('detecta un ciclo de casi el doble y propone una fecha aproximada', () => {
    const A = analyze(starts.map(s => P(s)), [], '2026-10-01');
    const h = missedHint(A.rows)!;
    expect(h.row.start).toBe('2026-06-26');
    expect(h.cycle).toBe(56);
    expect(h.usual).toBe(28);
    expect(h.guess).toBe(addDays('2026-06-26', 28));
  });

  it('no avisa con ciclos normales, con pocos datos ni con un ciclo apenas largo', () => {
    expect(missedHint(analyze(['2026-05-01', '2026-05-29', '2026-06-26', '2026-07-24'].map(s => P(s)), [], '2026-08-01').rows)).toBeNull();
    expect(missedHint(analyze(['2026-05-01', '2026-06-26', '2026-07-24'].map(s => P(s)), [], '2026-08-01').rows)).toBeNull();
    expect(missedHint(analyze(['2026-05-01', '2026-05-29', '2026-06-26', '2026-08-05'].map(s => P(s)), [], '2026-08-10').rows)).toBeNull(); // 40 días
  });

  it('marcado como "falta uno", el ciclo largo no cuenta ni genera alertas', () => {
    const ps = starts.map(s => P(s, s === '2026-06-26' ? { missed: true } : {}));
    const A = analyze(ps, [], '2026-10-01');
    const row = A.rows.find(r => r.start === '2026-06-26')!;
    expect(row.counts).toBe(false);
    expect(row.flags).toEqual([]);
    expect(A.avgCycle).toBe(28);
    expect(missedHint(A.rows)).toBeNull();
  });
});

describe('falta uno: datos locales', () => {
  beforeEach(async () => { await db.periods.clear(); });

  it('al anotar el que faltaba se quita la marca del anterior', async () => {
    await savePeriod(P('2026-06-26', { missed: true }));
    await savePeriod(P('2026-08-21'));
    expect((await db.periods.toArray()).find(p => p.start === '2026-06-26')!.missed).toBeTruthy();
    await savePeriod(P('2026-07-24'));
    expect((await db.periods.toArray()).find(p => p.start === '2026-06-26')!.missed).toBeFalsy();
  });

  it('la marca viaja en la copia de seguridad', async () => {
    await savePeriod(P('2026-06-26', { missed: true }));
    const b = await exportBackup();
    expect(b.periods[0]).toMatchObject({ missed: true });
    await db.periods.clear();
    await restoreBackup(b);
    expect((await db.periods.toArray())[0].missed).toBe(true);
  });
});
