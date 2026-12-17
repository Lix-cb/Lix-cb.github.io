import { useId, useState } from 'react';
import type { RegaloEfectivo } from '../../datos/tipos';
import { lista } from '../../datos/regalos';
import { dinero } from '../../lib/util';
import { CabeceraSeccion } from '../Comun';
import { Mascota } from '../Mascota';
import { Flecha, Nota } from '../pluma/Pluma';
import type { PropsSeccion } from './Secciones';
import { Tarjeta } from './Tarjeta';
import s from './finanzas.module.css';

const enLetra: Record<number, string> = {
  100: 'cien varos',
  200: 'doscientos varos',
  500: 'quinientos varos',
  1000: 'mil varos',
};
const apodo: Record<number, string> = { 500: 'un quiñón', 1000: 'dos quiñones' };

/** Una cara del billete (ilustración propia, no es un billete real). */
function Cara({ monto, tono }: { monto: number; tono: 'violeta' | 'lima' }) {
  const id = useId().replace(/:/g, '');
  const micro = 'ESTE BILLETE ES DE MENTIRA · EL DE VERDAD LO PONEN USTEDES · '.repeat(5);
  return (
    <span className={s.cara} data-tono={tono}>
      <svg className={s.fondo} viewBox="0 0 440 210" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <path id={`b${id}`} d="M14 14 H426 V196 H14 Z" />
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="0.55" opacity="0.45">
          {Array.from({ length: 26 }, (_, i) => (
            <ellipse key={i} cx="330" cy="105" rx="82" ry="22" transform={`rotate(${i * 7} 330 105)`} />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <ellipse key={`b${i}`} cx="330" cy="105" rx="44" ry="13" transform={`rotate(${i * 12.8 + 4} 330 105)`} />
          ))}
        </g>
        <rect x="9" y="9" width="422" height="192" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <text className={s.microtexto}>
          <textPath href={`#b${id}`}>{micro}</textPath>
        </text>
      </svg>

      <span className={s.holo} aria-hidden="true" />
      <span className={s.retrato} aria-hidden="true">
        <span className={s.retratoDos}>
          <Mascota variante="cumple" />
        </span>
        <span className={s.retratoDos}>
          <Mascota variante="navidad" guino />
        </span>
      </span>
      <span className={s.banco}>
        BANCO DE COSITAS <span lang="ja">コシタス銀行</span>
      </span>
      <span className={`${s.montoGrande} num`}>{monto}</span>
      <span className={`${s.montoChico} num`}>{monto}</span>
      <span className={s.letra}>
        {enLetra[monto] ?? dinero(monto)}
        {apodo[monto] && <span className={s.apodo}>({apodo[monto]})</span>}
      </span>
      <span className={`${s.serie} num`}>
        XD 2512 20{String(lista.fecha.anio).slice(2)}
      </span>
    </span>
  );
}

function Billete({ montos }: { montos: number[] }) {
  const [volteado, setVolteado] = useState(false);
  const [a, b] = montos;
  const sePuede = b != null;
  return (
    <button
      type="button"
      className={s.billete}
      data-volteado={volteado}
      onClick={() => sePuede && setVolteado((v) => !v)}
      aria-pressed={sePuede ? volteado : undefined}
      aria-label={
        sePuede ? `Billete ilustrado de ${dinero(volteado ? b : a)}. Tócalo para voltearlo.` : `Billete ilustrado de ${dinero(a)}`
      }
    >
      <span className={s.caras} aria-hidden="true">
        <span className={s.anverso}>
          <Cara monto={a} tono="violeta" />
        </span>
        {sePuede && (
          <span className={s.reverso}>
            <Cara monto={b} tono="lima" />
          </span>
        )}
      </span>
    </button>
  );
}

function Efectivo({ r }: { r: RegaloEfectivo }) {
  const [primero, segundo] = r.titulo.split(' o ');
  return (
    <article id={r.id} className={s.efectivo} aria-labelledby={`${r.id}-t`}>
      <h3 id={`${r.id}-t`} className={s.titulo}>
        {segundo ? (
          <>
            <span>{primero}</span>
            <span className={s.o}>o</span>
            <span>{segundo}</span>
          </>
        ) : (
          r.titulo
        )}
        {r.remate && (
          <Nota className={s.remate} giro={-8} retraso={0.3}>
            {r.remate}
          </Nota>
        )}
      </h3>
      <div className={s.mesa}>
        <Billete montos={r.montos} />
        {r.montos.length > 1 && (
          <div className={s.voltealo} aria-hidden="true">
            <Nota giro={-4} retraso={0.6}>
              voltéenlo
            </Nota>
            <Flecha w={40} h={36} de={[6, 6]} a={[30, 30]} comba={0.4} semilla={17} retraso={1.1} />
          </div>
        )}
      </div>
    </article>
  );
}

export function Finanzas({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  return (
    <section id={`seccion-${c.id}`} className={s.finanzas} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {sec.regalos.map((r) => (r.tipo === 'efectivo' ? <Efectivo key={r.id} r={r} /> : <Tarjeta key={r.id} r={r} />))}
      </div>
    </section>
  );
}
