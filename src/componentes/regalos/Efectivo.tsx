import { useId, useState } from 'react';
import type { RegaloEfectivo } from '../../datos/tipos';
import { dinero } from '../../lib/util';
import { Flecha, Nota } from '../pluma/Pluma';
import { Folio } from './comunes';
import s from './efectivo.module.css';

type Props = { r: RegaloEfectivo; n: number; total: number };

const enLetra: Record<number, string> = {
  100: 'cien varos',
  200: 'doscientos varos',
  500: 'quinientos varos',
  1000: 'mil varos',
};

const apodo: Record<number, string> = {
  500: 'un quiñón',
  1000: 'dos quiñones',
};

/** Una cara del billete (ilustración propia, no es un billete real). */
function Cara({ monto, tono }: { monto: number; tono: 'a' | 'b' }) {
  const id = useId().replace(/:/g, '');
  const tinta = tono === 'a' ? '#1d4a63' : '#4b2c62';
  const fondo = tono === 'a' ? '#d3e5ec' : '#e8dcee';
  const brillo = tono === 'a' ? '#eaf4f6' : '#f4edf6';
  const micro = 'ESTE BILLETE ES DE MENTIRA · EL DE VERDAD LO PONEN USTEDES · '.repeat(6);
  return (
    <svg viewBox="0 0 440 210" className={s.svg} aria-hidden="true">
      <defs>
        <pattern id={`l${id}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={tinta} strokeWidth="0.45" opacity="0.35" />
        </pattern>
        <radialGradient id={`g${id}`} cx="0.72" cy="0.5" r="0.6">
          <stop offset="0" stopColor={brillo} />
          <stop offset="1" stopColor={fondo} />
        </radialGradient>
        <path id={`b${id}`} d="M16 16 H424 V194 H16 Z" />
      </defs>

      <rect width="440" height="210" rx="9" fill={`url(#g${id})`} />
      <rect x="6" y="6" width="428" height="198" rx="6" fill={`url(#l${id})`} />
      <rect x="11" y="11" width="418" height="188" rx="4" fill="none" stroke={tinta} strokeWidth="1.3" />
      <text className={s.sans} fontSize="4.3" letterSpacing="0.6" fill={tinta} opacity="0.75">
        <textPath href={`#b${id}`}>{micro}</textPath>
      </text>

      {/* roseta (guilloché) */}
      <g transform="translate(318 112)" fill="none" stroke={tinta} strokeWidth="0.6" opacity="0.5">
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse key={i} rx="78" ry="24" transform={`rotate(${i * 7.5})`} />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <ellipse key={`b${i}`} rx="44" ry="15" transform={`rotate(${i * 11.25 + 4})`} />
        ))}
      </g>

      {/* óvalo central */}
      <g transform="translate(122 112)">
        <ellipse rx="54" ry="64" fill={brillo} stroke={tinta} strokeWidth="1.4" />
        <ellipse rx="48" ry="58" fill="none" stroke={tinta} strokeWidth="0.6" strokeDasharray="1.5 2" />
        <text
          y="12"
          textAnchor="middle"
          className={s.serif}
          fontWeight="900"
          fontSize="38"
          fill={tinta}
          style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}
        >
          XXII
        </text>
        <text y="36" textAnchor="middle" className={s.sans} fontSize="8.5" letterSpacing="1.6" fill={tinta}>
          25 · DIC · 2026
        </text>
      </g>

      {/* números */}
      <text
        x="26"
        y="56"
        className={s.serif}
        fontWeight="900"
        fontSize="40"
        fill={tinta}
        style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144", letterSpacing: '-1px' }}
      >
        {monto}
      </text>
      <text
        x="414"
        y="192"
        textAnchor="end"
        className={s.serif}
        fontWeight="900"
        fontSize="30"
        fill={tinta}
        style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144", letterSpacing: '-1px' }}
      >
        {monto}
      </text>

      <text x="318" y="44" textAnchor="middle" className={s.sans} fontWeight="700" fontSize="12.5" letterSpacing="3" fill={tinta}>
        BANCO DE COSITAS
      </text>
      <text
        x="318"
        y="119"
        textAnchor="middle"
        className={s.serif}
        fontStyle="italic"
        fontWeight="600"
        fontSize="21"
        fill={tinta}
      >
        {enLetra[monto] ?? dinero(monto)}
      </text>
      {apodo[monto] && (
        <text x="318" y="138" textAnchor="middle" className={s.sans} fontSize="8.5" letterSpacing="2.2" fill={tinta}>
          ({apodo[monto].toUpperCase()})
        </text>
      )}
      <text x="30" y="190" className={s.sans} fontWeight="700" fontSize="11" letterSpacing="1.5" fill="#c0392b">
        XD 2512 2026
      </text>
    </svg>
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
        sePuede
          ? `Billete ilustrado de ${dinero(volteado ? b : a)}. Tócalo para voltearlo.`
          : `Billete ilustrado de ${dinero(a)}`
      }
    >
      <span className={s.caras}>
        <span className={`${s.cara} ${s.anverso}`}>
          <Cara monto={a} tono="a" />
        </span>
        {sePuede && (
          <span className={`${s.cara} ${s.reverso}`}>
            <Cara monto={b} tono="b" />
          </span>
        )}
      </span>
    </button>
  );
}

export function Efectivo({ r, n, total }: Props) {
  const [primero, segundo] = r.titulo.split(' o ');
  return (
    <article id={r.id} className={s.efectivo} aria-labelledby={`${r.id}-titulo`}>
      <div className="pliego">
        <Folio n={n} total={total} seccion={r.seccion} />
        <div className={s.rejilla}>
          <h2 id={`${r.id}-titulo`} className={s.titulo}>
            {segundo ? (
              <>
                {primero} <span className={s.o}>o</span> {segundo}
              </>
            ) : (
              r.titulo
            )}{' '}
            {r.remate && (
              <Nota className={s.remate} giro={-8} retraso={0.3}>
                {r.remate}
              </Nota>
            )}
          </h2>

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
        </div>
      </div>
    </article>
  );
}
