import { useEffect, useState } from 'react';
import { PasosCard } from './Ayuda';
import { daysBetween, fmtLong, fmtShort, plural, ageOn, showsFertility, patterns, canSayNotYet, isPending, usesPills, CONFIDENCE_TEXT } from '../calc';
import { PendingCard, TestsCard, useNotYet, AwaitingCard } from './Embarazo';
import { GestationView, PauseToday, PostpartumToday, PregnancyToday, type GestView } from './Gestacion';
import { afterStage } from '../embarazo';
import { savePeriod, saveProfile } from '../db';
import { useStore } from './store';
import { Avatar, Icon, useToast } from './ui';
import { SymptomSheet } from './SymptomSheet';
import { MarginSheet } from './MarginSheet';
import { PillToday } from './Pastillas';
import { DuplicateCard } from './Duplicado';
import { PinSheet } from './Pin';
import { PeriodSheet } from './PeriodSheet';
import { FuentesLink } from './Fuentes';
import { getSetting, setSetting } from '../db';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Fila de perfiles para cambiar entre "Yo" y las hijas. Solo aparece si hay más de uno. */


export function Hoy({ onCover, goTo }: { onCover: () => void; goTo: (t: 'salud' | 'perfil') => void }) {
  const { active, today, refresh, migrated, health, profiles, afterSave } = useStore();
  const toast = useToast();
  const [sheet, setSheet] = useState<false | 'sym' | 'margin' | 'pin' | 'period'>(false);
  const [view, setView] = useState<GestView | null>(null);
  const { privacy, setActive } = useStore();
  const [pinNag, setPinNag] = useState(false);
  useEffect(() => { if (!privacy.lock) getSetting('pinPromptDismissed', false).then(d => setPinNag(!d)); else setPinNag(false); }, [privacy.lock]);
  const notYet = useNotYet(active);
  if (!active) return null;
  const { profile, A } = active;
  if (view) return <GestationView view={view} d={active} onBack={() => setView(null)} open={setView} />;
  const stage = A.awaitingPeriod ? afterStage(active.registros, active.periods.map(p => p.start)).stage : null;
  const pending = isPending(A);
  // Con período pendiente o después de un embarazo, "Me vino" pregunta la fecha real
  const askDate = pending || A.awaitingPeriod;
  const fertility = showsFertility(profile) && !A.onPill;
  const last = A.last;
  const ongoing = !!last && !last.end && daysBetween(last.start, today) <= 10;

  async function meVino() {
    if (askDate && !ongoing) { setSheet('period'); return; }
    if (ongoing && last) {
      await savePeriod({ ...last, end: today });
      await refresh(); toast('Listo, anotado que terminó hoy');
      return;
    }
    const prevRange = A.rangeStart && A.rangeEnd && A.next ? { from: A.rangeStart, to: A.rangeEnd, next: A.next } : null;
    await savePeriod({ profileId: profile.id, start: today, end: '', flow: 'Normal', note: '', trying: profile.trying });
    if (profile.notYet) await saveProfile({ ...profile, notYet: false });
    await refresh();
    // Cuánto acertó la estimación
    let msg = profile.kind === 'child' ? 'Anotado para ' + profile.name : 'Anotado: te vino hoy';
    if (prevRange) {
      const diff = daysBetween(prevRange.next, today);
      msg += today >= prevRange.from && today <= prevRange.to ? (diff === 0 ? ' · la app acertó el día' : ` · dentro de los posibles días (${Math.abs(diff)} ${Math.abs(diff) === 1 ? 'día' : 'días'} ${diff > 0 ? 'después' : 'antes'})`) : ` · se corrió ${plural(Math.abs(diff), 'día', 'días')}`;
    }
    toast(msg);
    afterSave();
  }

  // Alertas del perfil
  const alerts: { kind: string; text: string }[] = [];
  if (migrated) alerts.push({ kind: 'ok', text: 'Pasamos tus registros de la versión anterior.' });
  // Durante un embarazo, el posparto o la pausa no se marcan cambios del ciclo
  if (last && profile.kind === 'self' && !A.pregnantSince && !stage) {
    const prev = A.rows[A.rows.length - 2];
    // Si los dos últimos están a 10 días o menos, se pregunta si es el mismo período en lugar de marcar "fuera del rango"
    if (prev && daysBetween(prev.start, last.start) > 10) prev.flags.filter(f => !f.text.startsWith('Sangrado')).forEach(f => alerts.push({ kind: f.level === 'alert' ? 'bad' : 'warn', text: `Cambio en tu último ciclo: ${f.text} (${prev.cycle} días).` }));
    last.flags.filter(f => f.text.startsWith('Sangrado')).forEach(f => alerts.push({ kind: f.level === 'alert' ? 'bad' : 'warn', text: `Último período: ${f.text}.` }));
  }
  const afterPreg = active.registros.some(r => r.tipo === 'embarazo' && r.fin && (!A.lastPill || r.fin > A.lastPill.date));
  if (A.adapting && profile.kind === 'self') alerts.push({ kind: 'info', text: `Estás en los primeros ciclos después ${afterPreg ? 'del embarazo' : 'de dejar las pastillas'}: es normal que varíen. El rango es más amplio y no te marco alertas de cambio.` });
  const reps = profile.kind === 'self' ? patterns(active.symptoms, A.rows) : [];

  const consultOld = profile.kind === 'self' && health.lastConsult && daysBetween(health.lastConsult, today) > 330;
  const age = ageOn(profile.birthDate, today);

  // Anillo del ciclo
  const cycleDay = last ? daysBetween(last.start, today) + 1 : 0;
  const len = A.avgCycle;
  const C = 2 * Math.PI * 100;
  const prog = last ? Math.min(1, cycleDay / len) : 0;
  const periodArc = last ? Math.min(1, (last.dur ?? A.avgDur) / len) : 0;
  const fertStart = fertility && A.fertile && last ? daysBetween(last.start, A.fertile[0]) / len : 0;
  const fertLen = fertility && A.fertile ? 7 / len : 0;
  const daysLeft = A.next ? daysBetween(today, A.next) : null;

  return (
    <div className="screen">
      <div className="top">
        <div className="top-left">
          <Avatar name={profile.name} color={profile.color} /><h1 style={{ fontSize: 24 }}>Hoy</h1>
        </div>
        <button type="button" className="icon-btn round" aria-label="Tapar la pantalla" onClick={onCover}><Icon.eyeOff /></button>
      </div>
      {profile.kind === 'child' && (
        <div className="alert famnote" role="status"><Icon.pen /><div className="grow">Estás anotando los días de <b>{profile.name}</b></div>
          <button type="button" className="btn link" style={{ color: 'inherit', minHeight: 36, fontSize: 13.5 }} onClick={() => setActive(1)}>Volver a mí</button></div>
      )}

      {pinNag && (
        <div className="alert info"><span className="dot" /><div><b>Poné un PIN.</b> Así nadie puede abrir Meneia si dejás el celular desbloqueado.
          <div className="row" style={{ marginTop: 8, gap: 8 }}>
            <button type="button" className="btn small" onClick={() => setSheet('pin')}>Poner PIN</button>
            <button type="button" className="btn link" style={{ fontSize: 13 }} onClick={() => { setSetting('pinPromptDismissed', true); setPinNag(false); }}>Ahora no</button>
          </div></div></div>
      )}
      <DuplicateCard d={active} />
      {alerts.length > 0 && <div className="alerts">{alerts.map((a, i) => <div key={i} className={'alert ' + a.kind}><span className="dot" /><div>{a.text}</div></div>)}</div>}

      {A.pregnantSince ? (
        <PregnancyToday d={active} open={setView} onSym={() => setSheet('sym')} />
      ) : stage === 'posparto' && !ongoing ? (
        <PostpartumToday d={active} onSym={() => setSheet('sym')} onCameIn={() => setSheet('period')} />
      ) : stage === 'pausa' && !ongoing ? (
        <PauseToday onCameIn={() => setSheet('period')} />
      ) : A.awaitingPeriod && !ongoing ? (
        <>
          <AwaitingCard onCameIn={() => setSheet('period')} />
          <button type="button" className="btn ghost" onClick={() => setSheet('sym')}>Cómo estoy</button>
        </>
      ) : profile.notYet ? (
        <div className="card fam">
          <span className="eyebrow">{profile.name}{age != null ? ` · ${age} años` : ''}</span>
          <h2>Todavía no le vino</h2>
          <p className="muted" style={{ fontSize: 14 }}>Cuando le venga por primera vez, anotalo y la app empieza a estimar sus fechas. Mientras tanto, conviene que tenga un kit en la mochila: una toallita, una bombacha de repuesto y algo para el dolor.</p>
          <button type="button" className="btn fam" onClick={() => setSheet('period')}>Le vino</button>
        </div>
      ) : (
        <>
          <div className="ring" role="img" aria-label={last ? `Día ${cycleDay} del ciclo${daysLeft != null ? `, faltan ${daysLeft} días para el período` : ''}` : 'Sin datos todavía'}>
            <svg viewBox="0 0 236 236" aria-hidden="true">
              <circle cx="118" cy="118" r="100" fill="none" stroke="var(--soft)" strokeWidth="16" />
              {fertLen > 0 && <circle cx="118" cy="118" r="100" fill="none" stroke="var(--fertile)" strokeWidth="16" strokeDasharray={`${fertLen * C} ${C}`} strokeDashoffset={-fertStart * C} transform="rotate(-90 118 118)" />}
              {last && <circle cx="118" cy="118" r="100" fill="none" stroke="var(--period)" strokeWidth="16" strokeLinecap="round" strokeDasharray={`${periodArc * C} ${C}`} transform="rotate(-90 118 118)" />}
              {last && <circle cx={118 + 100 * Math.sin(prog * 2 * Math.PI)} cy={118 - 100 * Math.cos(prog * 2 * Math.PI)} r="9" fill="var(--fg)" />}
            </svg>
            <div className="ring-in">
              {last ? (
                <>
                  <span className="eyebrow">Día {cycleDay} del ciclo</span>
                  <span className="ring-big num">{daysLeft != null && daysLeft > 0 ? daysLeft : A.late > 0 ? A.late : (A.rangeEnd ? Math.max(0, daysBetween(today, A.rangeEnd)) : 0)}</span>
                  <span className="muted" style={{ fontSize: 14 }}>{daysLeft != null && daysLeft > 0 ? 'días para el período' : A.late > 0 ? (A.late === 1 ? 'día después de lo estimado' : 'días después de lo estimado') : daysLeft === 0 ? 'hoy es el día más probable' : 'posibles días que quedan'}</span>
                </>
              ) : <span className="muted" style={{ fontSize: 14, maxWidth: 150 }}>Todavía no hay fechas estimadas</span>}
            </div>
          </div>
          {!last && (
            <div className="card soft">
              <p className="muted">Cuando anotes el último período, acá vas a ver el día del ciclo y una fecha estimada para el próximo.</p>
              <button type="button" className="btn ghost" onClick={() => setSheet('period')}>Anotar un período anterior</button>
            </div>
          )}
          {pending && <PendingCard d={active} onCameIn={() => setSheet('period')} />}
          {A.next && A.rangeStart && A.rangeEnd && !pending && (
            <div className="next">
              <span className="eyebrow">{A.next < today ? 'Tu próximo período' : profile.kind === 'child' ? `Cuándo le viene a ${profile.name}` : 'Cuándo te viene'}</span>
              {A.irregular || A.margin >= 4 ? <><b>Entre el {fmtShort(A.rangeStart)} y el {fmtShort(A.rangeEnd)}</b><span className="muted" style={{ fontSize: 13.5 }}>Lo más probable: alrededor del {fmtLong(A.next)}</span></>
                : <><b>{A.next === today ? 'Hoy' : `Alrededor del ${fmtLong(A.next)}`}</b><span className="muted" style={{ fontSize: 13.5 }}>Puede venir entre el {fmtShort(A.rangeStart)} y el {fmtShort(A.rangeEnd)}</span></>}
              <div className="row" style={{ justifyContent: 'center', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
                <span className="flag" style={{ background: 'var(--soft)', color: 'var(--plum)' }}>{CONFIDENCE_TEXT[A.confidence]}{A.valid.length ? ` · ${plural(A.valid.length, 'ciclo', 'ciclos')}` : ''}</span>
                {A.irregular && <span className="flag warn">Ciclos irregulares</span>}
                <button type="button" className="btn link" style={{ minHeight: 32, fontSize: 13 }} onClick={() => setSheet('margin')}>Ajustar{profile.margin != null ? ` (±${A.margin})` : ''}</button>
              </div>
            </div>
          )}
          {fertility && A.ovu && A.fertile && !pending && (
            <div className="grid2">
              <div className="mini"><span>Ovulación estimada</span><b>{fmtShort(A.ovu)}</b></div>
              <div className={'mini' + (profile.trying ? ' try' : '')}><span>{profile.trying ? '♥ Mejores días para buscar' : 'Días fértiles'}</span><b>{fmtShort(A.fertile[0])} – {fmtShort(A.fertile[1])}</b></div>
            </div>
          )}
          {fertility && A.ovu && A.fertile && !pending && <FuentesLink />}
          {A.onPill && usesPills(profile, A) && <p className="muted" style={{ fontSize: 13, textAlign: 'center' }}>Con pastillas la ovulación estimada no aplica.</p>}
          {!pending && <div className="btns">
            {profile.kind === 'child' && !ongoing
              ? <button type="button" className="btn fam" onClick={() => setSheet('period')}>Le vino a {profile.name}</button>
              : <button type="button" className="btn period" onClick={meVino}>{ongoing ? 'Terminó hoy' : 'Me vino'}</button>}
            {canSayNotYet(A, today) && !ongoing
              ? <button type="button" className="btn ghost" onClick={notYet}>Todavía no {profile.kind === 'child' ? 'le' : 'me'} vino</button>
              : <button type="button" className="btn ghost" style={{ flex: 'none' }} onClick={() => setSheet('sym')}>Cómo estoy</button>}
          </div>}
          {(pending || (canSayNotYet(A, today) && !ongoing)) && <button type="button" className="btn link" onClick={() => setSheet('sym')}>Cómo estoy</button>}
          {profile.kind === 'self' && <PasosCard periods={A.rows.length} />}
          <TestsCard d={active} />
        </>
      )}

      {profile.kind === 'self' && usesPills(profile, A) && <PillToday />}
      {reps.length > 0 && !A.pregnantSince && !stage && (
        <div className="card soft" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: 12 }}>Suele pasarte</span>
          {reps.slice(0, 2).map((r, i) => <span key={i} style={{ fontSize: 14 }}>En {r.hits} de tus últimos {r.of} ciclos tuviste <b>{r.what.toLowerCase()}</b> {r.when}.</span>)}
        </div>
      )}
      {consultOld && (
        <button type="button" className="list" onClick={() => goTo('salud')} style={{ padding: 0, textAlign: 'left' }}>
          <span className="list-item"><span className="dot" style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--plum)', flex: 'none' }} /><span className="grow"><b>Control con la ginecóloga</b><small>La última fue hace más de 11 meses</small></span><Icon.chev /></span>
        </button>
      )}
      {sheet === 'sym' && <SymptomSheet date={today} onClose={() => setSheet(false)} />}
      {sheet === 'margin' && <MarginSheet onClose={() => setSheet(false)} />}
      {sheet === 'pin' && <PinSheet onClose={() => setSheet(false)} />}
      {sheet === 'period' && <PeriodSheet defaultStart={today} startOpen={askDate} onClose={() => setSheet(false)} />}
    </div>
  );
}
