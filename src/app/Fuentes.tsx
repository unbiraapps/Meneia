import { useState } from 'react';
import { Icon, Sheet, SubHeader } from './ui';

// Fuentes de la información de salud que muestra la app (Apple, guía 1.4.1: citas fáciles de encontrar).
// Cómo se usan: la ovulación estimada es 14 días antes del próximo período estimado y la ventana fértil son
// los 5 días previos, el día de la ovulación y el siguiente (calc.ts).
export const FUENTES: { title: string; org: string; url: string; about: string }[] = [
  {
    title: 'Periods and fertility in the menstrual cycle',
    org: 'NHS (Servicio Nacional de Salud del Reino Unido)',
    url: 'https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/',
    about: 'Cuándo ocurre la ovulación y cuáles son los días fértiles.',
  },
  {
    title: 'Your menstrual cycle',
    org: "Office on Women's Health, Departamento de Salud de EE. UU.",
    url: 'https://www.womenshealth.gov/menstrual-cycle/your-menstrual-cycle',
    about: 'Duración habitual del ciclo y del período, y ovulación.',
  },
  {
    title: 'Timing of sexual intercourse in relation to ovulation (Wilcox, Weinberg y Baird, N Engl J Med, 1995)',
    org: 'PubMed, Biblioteca Nacional de Medicina de EE. UU.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/7477165/',
    about: 'Estudio que define la ventana fértil de 6 días que termina el día de la ovulación.',
  },
  {
    title: 'Desarrollo fetal',
    org: 'MedlinePlus, Biblioteca Nacional de Medicina de EE. UU.',
    url: 'https://medlineplus.gov/spanish/ency/article/002398.htm',
    about: 'Cambios semana a semana durante el embarazo.',
  },
];

const NOTE = 'Las fechas de Meneia son estimaciones según tus ciclos anteriores. No reemplazan una consulta médica ni sirven como método anticonceptivo.';

function Lista() {
  return (
    <>
      <p className="muted" style={{ fontSize: 13.5 }}>La ovulación estimada se calcula 14 días antes de tu próximo período estimado. Los días fértiles son los 5 días previos, el día de la ovulación y el día siguiente.</p>
      <div className="list">
        {FUENTES.map(f => (
          <a key={f.url} className="list-item" href={f.url} target="_blank" rel="noopener">
            <span className="grow"><b>{f.title}</b><small>{f.org}. {f.about}</small></span><Icon.chev />
          </a>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 12.5 }}>{NOTE}</p>
    </>
  );
}

/** Pantalla completa (desde Perfil › Acerca de). */
export function Fuentes({ onBack }: { onBack: () => void }) {
  return (
    <div className="screen">
      <SubHeader title="Fuentes médicas" onBack={onBack} />
      <Lista />
    </div>
  );
}

/** Enlace corto junto a la ovulación y los días fértiles: abre las fuentes. */
export function FuentesLink({ label = 'Cómo se calcula · Fuentes' }: { label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn link" style={{ minHeight: 32, fontSize: 13, alignSelf: 'center' }} onClick={() => setOpen(true)}>{label}</button>
      {open && <Sheet title="Fuentes médicas" onClose={() => setOpen(false)}><Lista /></Sheet>}
    </>
  );
}
