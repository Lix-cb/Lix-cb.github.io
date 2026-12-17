import { useId, useState, type CSSProperties } from 'react';
import type { RegaloProducto } from '../../datos/tipos';
import { azar } from '../../lib/garabatos';
import { movimientoReducido } from '../../lib/movimiento';
import { numero2 } from '../../lib/util';
import { BloquePrecio, CabeceraSeccion, Enlaces } from '../Comun';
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
  // el texto del CD sale de los datos ("Sensory Bass" solo si viene en la ficha)
  const bajos = p.specs?.some((x) => /sensory bass/i.test(x)) ? 'Sensory Bass ✦ ' : '';
  const texto = `${p.marca} ✦ ${p.modelo} ✦ ${bajos}`.toUpperCase();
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
      </div>
    </article>
  );
}

/** Dibujo esquemático de un par de almohadillas (cuando no hay foto). */
function Almohadillas() {
  return (
    <svg className={s.esquema} viewBox="0 0 240 156" aria-hidden="true">
      {[
        { x: 64, giro: -8, lado: 'L' },
        { x: 176, giro: 8, lado: 'R' },
      ].map(({ x, giro, lado }) => (
        <g key={lado}>
          <g transform={`rotate(${giro} ${x} 72)`}>
            <ellipse cx={x} cy="72" rx="48" ry="62" className={s.esquemaCojin} />
            <ellipse cx={x} cy="72" rx="37" ry="50" className={s.esquemaCostura} />
            <ellipse cx={x} cy="72" rx="24" ry="36" className={s.esquemaHueco} />
            <path d={`M${x - 36} 38 q10 -22 30 -26`} className={s.esquemaBrillo} />
          </g>
          <text x={x} y="152" className={s.esquemaLado}>
            {lado}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Lo demás de la sección: CD sencillo japonés de 8 cm (formato tanzaku),
 * con su obi (la tira de papel) que dice "bonus track".
 */
function Bonus({ r, n }: { r: RegaloProducto; n: number }) {
  const p = r.producto;
  return (
    <article id={r.id} className={s.bonus} aria-labelledby={`${r.id}-t`}>
      <div className={s.obi} aria-hidden="true">
        <span className={s.obiJp}>ボーナストラック</span>
        <span className={s.obiEn}>Bonus track {numero2(n)}</span>
      </div>
      <div className={s.bonusCuerpo}>
        <div className={s.bonusArte}>
          {p.foto ? <Foto foto={p.foto} sizes="(min-width: 60em) 22vw, 70vw" /> : <Almohadillas />}
          {!p.foto && <span className={`micro ${s.bonusPie}`}>Esquema, no es foto</span>}
        </div>
        <div className={s.bonusTexto}>
          <p className={`micro ${s.bonusMarca}`}>
            {p.marca}
            {p.codigo && ` · ${p.codigo}`}
          </p>
          <h3 id={`${r.id}-t`} className={s.bonusTitulo}>
            {r.titulo}
          </h3>
          {r.aviso && <p className={s.bonusAviso}>{r.aviso}</p>}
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
        </div>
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
        {(() => {
          // el primero (el más caro) es el disco; lo demás, bonus tracks
          let bonus = 0;
          return sec.regalos.map((r, i) => {
            if (r.tipo !== 'producto') return <Tarjeta key={r.id} r={r} />;
            if (i === 0) return <Disco key={r.id} r={r} />;
            return <Bonus key={r.id} r={r} n={++bonus} />;
          });
        })()}
      </div>
    </section>
  );
}
