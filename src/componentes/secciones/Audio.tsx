import { useId, useState, type CSSProperties } from 'react';
import type { RegaloProducto } from '../../datos/tipos';
import { azar } from '../../lib/garabatos';
import { movimientoReducido } from '../../lib/movimiento';
import { AvisarGrupo, BloquePrecio, CabeceraSeccion, Enlaces } from '../Comun';
import { Foto } from '../Foto';
import type { PropsSeccion } from './Secciones';
import { Notas, Tarjeta } from './Tarjeta';
import s from './audio.module.css';

function Ecualizador() {
  const r = azar(77);
  return (
    <div className={s.eq} aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} style={{ '--h': `${25 + r() * 75}%`, '--d': `${(r() * 0.9).toFixed(2)}s` } as CSSProperties} />
      ))}
    </div>
  );
}

function Disco({ r }: { r: RegaloProducto }) {
  const p = r.producto;
  const id = useId().replace(/:/g, '');
  const [bajo, setBajo] = useState(0);
  const texto = `${p.marca} ✦ ${p.modelo} ✦ Sensory Bass ✦ `.toUpperCase();
  const golpe = () => {
    setBajo((b) => (b === 1 ? 2 : 1));
    // el Crusher Evo tiene bajos que vibran: si el teléfono puede, también vibra tantito
    if (!movimientoReducido()) navigator.vibrate?.([45, 35, 70]);
  };
  const [linea1, ...resto] = p.modelo.split(' ');
  return (
    <article id={r.id} className={s.disco} aria-labelledby={`${r.id}-t`}>
      <div className={s.escena} data-bajo={bajo} onAnimationEnd={(e) => e.animationName.includes('bass') && setBajo(0)}>
        <div className={s.cd} aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path id={`cd${id}`} d="M100 100 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0" />
            </defs>
            <text className={s.cdTexto}>
              <textPath href={`#cd${id}`} textLength="508">
                {texto.repeat(2)}
              </textPath>
            </text>
          </svg>
        </div>
        <button type="button" className={s.audifonos} onClick={golpe} aria-label="Subirle a los bajos">
          {p.foto && <Foto foto={p.foto} sizes="(min-width: 60em) 30vw, 70vw" />}
        </button>
        <span className={s.bass} aria-hidden="true">
          BASS!!
        </span>
        <Ecualizador />
      </div>

      <div className={s.texto}>
        <p className={`micro ${s.marca}`}>{p.marca}</p>
        <h3 id={`${r.id}-t`} className={s.titulo}>
          <span>{linea1}</span>
          <span className={s.tituloB}>{resto.join(' ')}</span>
          <span className="sr-only"> ({p.variante})</span>
        </h3>
        {p.variante && <p className={s.variante}>Color: {p.variante}</p>}
        {p.specs?.length ? (
          <ol className={s.tracklist}>
            {p.specs.map((x, i) => (
              <li key={x}>
                <span className={`${s.pista} num`}>{String(i + 1).padStart(2, '0')}</span>
                {x}
              </li>
            ))}
          </ol>
        ) : null}
        <Notas notas={r.notas} />
        <BloquePrecio precios={p.precios} />
        <Enlaces enlaces={r.enlaces} />
        <AvisarGrupo id={r.id} titulo={r.titulo} />
      </div>
    </article>
  );
}

export function Audio({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  return (
    <section id={`seccion-${c.id}`} className={s.audio} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {sec.regalos.map((r) => (r.tipo === 'producto' ? <Disco key={r.id} r={r} /> : <Tarjeta key={r.id} r={r} />))}
      </div>
    </section>
  );
}
