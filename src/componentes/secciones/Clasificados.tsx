import { useRef, type CSSProperties } from 'react';
import type { RegaloClasificado } from '../../datos/tipos';
import { lista } from '../../datos/regalos';
import { useVisto } from '../../lib/movimiento';
import { AvisarGrupo, CabeceraSeccion } from '../Comun';
import type { PropsSeccion } from './Secciones';
import { Notas, Tarjeta } from './Tarjeta';
import s from './clasificados.module.css';

/** Plano técnico de una mochila genérica (no es ningún modelo en particular). */
function Plano({ requisitos }: { requisitos: string[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const visto = useVisto(ref, 0.35);
  const trazos = [
    // laptop asomándose
    'M78 66 L83 22 Q84 17 89 17 L151 17 Q156 17 157 22 L162 66',
    'M117 36 q4 -4 8 0 q-4 4 -8 0',
    // asa
    'M102 60 Q103 38 120 38 Q137 38 138 60',
    // cuerpo
    'M58 88 Q57 62 82 60 L158 60 Q183 62 182 89 L184 238 Q184 256 165 257 L75 257 Q56 256 56 237 Z',
    // cierre principal
    'M63 98 Q120 76 177 98',
    // bolsa delantera
    'M76 168 Q76 156 88 156 L152 156 Q164 156 164 169 L164 226 Q164 238 152 238 L89 238 Q76 238 76 225 Z',
    'M83 176 Q120 168 157 176',
    // tirantes (vista de 3/4)
    'M57 110 Q36 158 48 212 Q51 226 56 228',
    'M183 110 Q204 158 192 212 Q189 226 184 228',
  ];
  const cotas = [
    // ancho
    'M56 276 L184 276 M56 270 L56 282 M184 270 L184 282',
    // alto
    'M212 60 L212 257 M206 60 L218 60 M206 257 L218 257',
  ];
  return (
    <svg ref={ref} className={s.plano} viewBox="0 0 300 300" data-pluma="" data-visto={String(visto)} aria-hidden="true">
      {trazos.map((d, i) => (
        <path key={i} d={d} pathLength={1} className={s.trazo} style={{ '--retraso': `${i * 0.12}s` } as CSSProperties} />
      ))}
      {cotas.map((d, i) => (
        <path key={`c${i}`} d={d} pathLength={1} className={s.cota} style={{ '--retraso': `${1 + i * 0.2}s` } as CSSProperties} />
      ))}
      <text x="120" y="292" className={s.cotaTexto} textAnchor="middle">
        ANCHO: A SU CRITERIO
      </text>
      <text x="232" y="160" className={s.cotaTexto} transform="rotate(90 232 160)" textAnchor="middle">
        ALTO: QUE QUEPA LA LAPTOP
      </text>
      {/* llamadas a los requisitos */}
      {requisitos[0] && (
        <g className={s.llamada}>
          <path d="M44 170 L14 150 L14 128" pathLength={1} className={s.cota} style={{ '--retraso': '1.4s' } as CSSProperties} />
          <circle cx="44" cy="170" r="3.5" />
        </g>
      )}
      {requisitos[1] && (
        <g className={s.llamada}>
          <path d="M150 30 L210 18 L270 18" pathLength={1} className={s.cota} style={{ '--retraso': '1.6s' } as CSSProperties} />
          <circle cx="150" cy="30" r="3.5" />
        </g>
      )}
    </svg>
  );
}

function Anuncio({ r }: { r: RegaloClasificado }) {
  const reqs = r.requisitos ?? [];
  return (
    <article id={r.id} className={s.anuncio} aria-labelledby={`${r.id}-t`}>
      <div className={s.aviso}>
        <p className={s.encabezado}>{r.encabezado}</p>
        <h3 id={`${r.id}-t`} className={s.texto}>
          {r.texto}
        </h3>
        <p className={`micro ${s.informes}`}>{r.informes}</p>
      </div>

      <div className={s.hoja}>
        <div className={s.dibujo}>
          <Plano requisitos={reqs} />
          {reqs[0] && <span className={`${s.etiqueta} ${s.etiquetaA}`}>{reqs[0]}</span>}
          {reqs[1] && <span className={`${s.etiqueta} ${s.etiquetaB}`}>{reqs[1]}</span>}
        </div>
        <dl className={s.cajetin}>
          <div>
            <dt>Proyecto</dt>
            <dd>{r.titulo}</dd>
          </div>
          <div>
            <dt>Modelo</dt>
            <dd>el que ustedes escojan</dd>
          </div>
          <div>
            <dt>Requisitos</dt>
            <dd>{reqs.join(' · ') || '—'}</dd>
          </div>
          <div>
            <dt>Escala</dt>
            <dd>1:1 (más o menos)</dd>
          </div>
          <div>
            <dt>Hoja</dt>
            <dd className="num">{lista.numero}</dd>
          </div>
        </dl>
      </div>

      <Notas notas={r.notas} />
      <AvisarGrupo id={r.id} titulo={r.titulo} />
    </article>
  );
}

export function Clasificados({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  return (
    <section id={`seccion-${c.id}`} className={s.clasificados} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {sec.regalos.map((r) => (r.tipo === 'clasificado' ? <Anuncio key={r.id} r={r} /> : <Tarjeta key={r.id} r={r} />))}
      </div>
    </section>
  );
}
