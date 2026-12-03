import { useState, type CSSProperties, type ReactNode } from 'react';
import type { RegaloPerfume } from '../../datos/tipos';
import { azar } from '../../lib/garabatos';
import { movimientoReducido } from '../../lib/movimiento';
import { dinero, rango } from '../../lib/util';
import { AvisarGrupo, EnlaceTienda } from '../Enlaces';
import { Foto } from '../Foto';
import { Flecha, Nota } from '../pluma/Pluma';
import { conMarcas, Ficha, Folio, sinMarcas } from './comunes';
import s from './perfume.module.css';

type Props = { r: RegaloPerfume; n: number; total: number };

/** Una "rociada": puntitos que salen de la boquilla y se desvanecen. */
function useRociar() {
  const [nubes, setNubes] = useState<number[]>([]);
  const rociar = () => {
    if (movimientoReducido()) return;
    const id = Date.now();
    setNubes((n) => [...n.slice(-2), id]);
    window.setTimeout(() => setNubes((n) => n.filter((x) => x !== id)), 1400);
  };
  return { nubes, rociar };
}

function Nube({ semilla, hacia }: { semilla: number; hacia: 1 | -1 }) {
  const r = azar(semilla);
  return (
    <span className={s.nube} aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => {
        const ang = (r() - 0.5) * 0.9 - (hacia === 1 ? 0.15 : Math.PI - 0.15);
        const dist = 40 + r() * 110;
        const estilo = {
          '--x': `${Math.cos(ang) * dist}px`,
          '--y': `${Math.sin(ang) * dist * 0.6 - 10}px`,
          '--t': `${0.6 + r() * 0.7}s`,
          '--d': `${r() * 0.12}s`,
          '--s': `${3 + r() * 7}px`,
        } as CSSProperties;
        return <span key={i} style={estilo} />;
      })}
    </span>
  );
}

export function Perfume({ r, n, total }: Props) {
  const { nubes, rociar } = useRociar();
  const oro = r.tema === 'oro';
  const nombre = r.titulo.replace(/^Perfume\s+/i, '');

  const filas: [string, ReactNode][] = [
    ['Marca', r.marca],
    ['Qué es', `${r.producto} · ${r.concentracion}${oro ? ' (el tradicional)' : ''}`],
  ];
  if (r.presentacion)
    filas.push([
      'Tamaño',
      <>
        <strong>{r.presentacion.ideal}</strong>
        {r.presentacion.siNo && <> — si no, {r.presentacion.siNo}</>}
      </>,
    ]);
  if (r.precio != null) filas.push(['Precio', dinero(r.precio)]);
  else if (r.precioAprox?.length)
    filas.push([
      'Precio aprox.',
      <>
        {r.precioAprox.map((p, i) => (
          <span key={i} className={s.precioLinea}>
            <strong className="num">{rango(p)}</strong>
            {p.presentacion && <span className={s.precioPres}> · {p.presentacion}</span>}
          </span>
        ))}
        {r.precioNota && <span className={s.precioNota}>{r.precioNota}</span>}
      </>,
    ]);
  if (r.dondeConseguir) filas.push(['Dónde', r.dondeConseguir]);

  return (
    <article id={r.id} className={s.perfume} data-tema={r.tema} aria-labelledby={`${r.id}-titulo`}>
      <div className={`pliego ${s.rejilla}`}>
        <div className={s.cabeza}>
          <Folio n={n} total={total} seccion={r.seccion} />
        </div>

        <div className={s.escena}>
          {r.fondo && (
            <span className={s.fondo} aria-hidden="true">
              {r.fondo}
            </span>
          )}
          {r.foto && (
            <div className={s.frascoMov}>
              <button
                type="button"
                className={s.frasco}
                onClick={rociar}
                aria-label={`Echarle tantito perfume (${nombre})`}
              >
                <Foto foto={r.foto} sizes={oro ? '(min-width: 60em) 22vw, 46vw' : '(min-width: 60em) 18vw, 40vw'} />
                {nubes.map((id) => (
                  <Nube key={id} semilla={id} hacia={oro ? 1 : -1} />
                ))}
              </button>
            </div>
          )}
          {oro && r.nota && (
            <div className={s.notaOro} aria-hidden="true">
              <Flecha w={70} h={50} de={[64, 6]} a={[10, 40]} comba={-0.28} semilla={12} retraso={0.9} />
              <Nota giro={-5} retraso={0.2}>
                {sinMarcas(r.nota)}
              </Nota>
            </div>
          )}
        </div>

        <div className={s.texto}>
          <p className={`etiqueta ${s.antetitulo}`}>Perfume · {r.concentracion}</p>
          <h2 id={`${r.id}-titulo`} className={s.titulo}>
            <span className="sr-only">Perfume </span>
            {nombre}
          </h2>

          {!oro && r.nota && <blockquote className={s.cita}>«{conMarcas(r.nota, 21)}.»</blockquote>}
          {oro && r.nota && <p className="sr-only">{sinMarcas(r.nota)}</p>}

          <Ficha filas={filas} className={s.ficha} />

          {r.aviso && (
            <div className={s.aviso}>
              <span className={s.cinta} aria-hidden="true" />
              <Nota como="p" giro={-2.5} className={s.avisoTexto}>
                ¡{r.aviso}!
              </Nota>
            </div>
          )}

          {r.fotoCaja && (
            <figure className={s.caja}>
              <Foto foto={r.fotoCaja} sizes="9rem" />
              <figcaption>
                <Nota giro={-4}>{r.fotoCaja.pie}</Nota>
              </figcaption>
            </figure>
          )}

          <div className={s.enlaces}>
            {r.enlaces?.map((e) => <EnlaceTienda key={e.url} enlace={e} />)}
          </div>
          <div className={s.acciones}>
            <AvisarGrupo id={r.id} titulo={r.titulo} />
          </div>
        </div>
      </div>
    </article>
  );
}
