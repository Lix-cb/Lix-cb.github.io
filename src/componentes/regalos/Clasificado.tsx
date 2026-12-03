import { useRef, type CSSProperties } from 'react';
import { useVisto } from '../../lib/movimiento';
import type { RegaloClasificado } from '../../datos/tipos';
import { AvisarGrupo } from '../Enlaces';
import { Folio } from './comunes';
import s from './clasificado.module.css';

type Props = { r: RegaloClasificado; n: number; total: number };

/** Dibujo a pluma: mochila con la laptop asomándose. */
function MochilaDibujo() {
  const ref = useRef<SVGSVGElement>(null);
  const visto = useVisto(ref, 0.5);
  const trazos = [
    // laptop asomándose
    'M66 52 L70 14 Q71 10 75 10 L127 10 Q131 10 132 14 L136 52',
    'M99 26 q3 -3 6 0 q-3 3 -6 0',
    // asa
    'M86 46 Q87 28 101 28 Q115 28 116 46',
    // cuerpo
    'M48 72 Q47 50 68 48 L134 48 Q155 50 154 73 L156 196 Q156 211 140 212 L63 212 Q46 211 46 195 Z',
    // cierre principal
    'M52 80 Q101 62 150 80',
    'M139 76 l4 9',
    // bolsa delantera
    'M64 140 Q64 130 74 130 L128 130 Q138 130 138 141 L138 188 Q138 198 128 198 L75 198 Q64 198 64 187 Z',
    'M70 146 Q101 140 132 146',
    'M120 144 l3 8',
    // tirante
    'M47 92 Q30 130 40 176 Q43 188 47 190',
    // espalda acolchada (ergonómica)
    'M156 98 q6 6 0 12 M156 120 q6 6 0 12 M156 142 q6 6 0 12',
  ];
  return (
    <svg
      ref={ref}
      className={s.dibujo}
      viewBox="0 0 200 222"
      data-pluma=""
      data-visto={String(visto)}
      aria-hidden="true"
    >
      {trazos.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ '--retraso': `${i * 0.13}s`, '--dur': '0.6s' } as CSSProperties}
        />
      ))}
    </svg>
  );
}

export function Clasificado({ r, n, total }: Props) {
  return (
    <article id={r.id} className={s.clasificados} aria-labelledby={`${r.id}-titulo`}>
      <div className="pliego">
        <Folio n={n} total={total} seccion={r.seccion} />
        <div className={s.pagina}>
          <div className={s.anuncio}>
            <p className={s.encabezado}>{r.encabezado}</p>
            <h2 id={`${r.id}-titulo`} className={s.texto}>
              {r.texto}
            </h2>
            <p className={s.informes}>{r.informes}</p>
          </div>
          <MochilaDibujo />
        </div>
        <div className={s.acciones}>
          <AvisarGrupo id={r.id} titulo={r.titulo} />
        </div>
      </div>
    </article>
  );
}
