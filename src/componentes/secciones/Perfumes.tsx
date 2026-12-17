import { useState, type CSSProperties, type ReactNode } from 'react';
import type { RegaloProducto } from '../../datos/tipos';
import { azar } from '../../lib/garabatos';
import { movimientoReducido } from '../../lib/movimiento';
import { AvisarGrupo, BloquePrecio, CabeceraSeccion, conMarcas, Enlaces, Ficha, SelloOriginal, sinMarcas } from '../Comun';
import { Foto } from '../Foto';
import { Flecha, Nota } from '../pluma/Pluma';
import type { PropsSeccion } from './Secciones';
import { Donde, Tarjeta } from './Tarjeta';
import s from './perfumes.module.css';

/** Una rociada: puntitos que salen de la boquilla y se desvanecen. */
function Nube({ semilla, hacia }: { semilla: number; hacia: 1 | -1 }) {
  const r = azar(semilla);
  return (
    <span className={s.nube} aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => {
        const ang = (r() - 0.5) * 0.9 - (hacia === 1 ? 0.15 : Math.PI - 0.15);
        const dist = 40 + r() * 120;
        return (
          <span
            key={i}
            style={
              {
                '--x': `${Math.cos(ang) * dist}px`,
                '--y': `${Math.sin(ang) * dist * 0.6 - 10}px`,
                '--t': `${0.6 + r() * 0.7}s`,
                '--d': `${r() * 0.12}s`,
                '--s': `${3 + r() * 8}px`,
              } as CSSProperties
            }
          />
        );
      })}
    </span>
  );
}

function Anuncio({ r, n }: { r: RegaloProducto; n: number }) {
  const p = r.producto;
  const [nubes, setNubes] = useState<number[]>([]);
  const rociar = () => {
    if (movimientoReducido()) return;
    const id = Date.now();
    setNubes((x) => [...x.slice(-2), id]);
    window.setTimeout(() => setNubes((x) => x.filter((y) => y !== id)), 1500);
  };
  const lado = n % 2 ? 'b' : 'a';
  const datos: [string, ReactNode][] = [
    ['Marca', p.marca],
    ['Qué es', `${p.modelo} · ${p.variante ?? ''}`],
  ];
  if (r.presentacion)
    datos.push([
      'Tamaño',
      <>
        <strong>{r.presentacion.ideal}</strong>
        {r.presentacion.siNo && <> — si no, {r.presentacion.siNo}</>}
      </>,
    ]);

  return (
    <article id={r.id} className={s.anuncio} data-lado={lado} aria-labelledby={`${r.id}-t`}>
      <div className={s.escena}>
        {r.fondo && (
          <span className={s.fondo} data-largo={r.fondo.length > 1} aria-hidden="true">
            {r.fondo}
          </span>
        )}
        <span className={s.foco} aria-hidden="true" />
        {p.foto && (
          <button type="button" className={s.frasco} onClick={rociar} aria-label={`Echarle tantito perfume (${p.modelo})`}>
            <Foto foto={p.foto} sizes="(min-width: 60em) 18vw, 40vw" />
            {nubes.map((id) => (
              <Nube key={id} semilla={id} hacia={lado === 'a' ? 1 : -1} />
            ))}
          </button>
        )}
        {r.notas?.[0] && (
          <div className={s.notaEscena} aria-hidden="true">
            <Nota giro={-5} retraso={0.2}>
              {sinMarcas(r.notas[0])}
            </Nota>
            <Flecha w={60} h={44} de={[8, 6]} a={[52, 36]} comba={0.3} semilla={12} retraso={0.9} />
          </div>
        )}
      </div>

      <div className={s.texto}>
        <p className={`micro ${s.marca}`}>
          {p.marca} · {p.variante}
        </p>
        <h3 id={`${r.id}-t`} className={s.nombre}>
          <span className="sr-only">Perfume </span>
          {r.titulo.replace(/^Perfume\s+/i, '')}
        </h3>
        {r.cita && <blockquote className={s.cita}>«{conMarcas(r.cita, 21)}.»</blockquote>}
        {r.notas?.[0] && <p className="sr-only">{sinMarcas(r.notas[0])}</p>}
        <Ficha datos={datos} className={s.ficha} />
        <BloquePrecio precios={p.precios} />
        <Donde r={r} />
        {r.aviso && (
          <p className={s.sticker}>
            <span className={s.cinta} aria-hidden="true" />¡{r.aviso}!
          </p>
        )}
        {r.fotoExtra && (
          <figure className={s.extra}>
            <Foto foto={r.fotoExtra} sizes="8.5rem" />
            <figcaption>
              <Nota giro={-4}>{r.fotoExtra.pie}</Nota>
            </figcaption>
          </figure>
        )}
        <Enlaces enlaces={r.enlaces} />
        <AvisarGrupo id={r.id} titulo={r.titulo} />
      </div>
    </article>
  );
}

export function Perfumes({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  let n = 0;
  return (
    <section id={`seccion-${c.id}`} className={s.perfumes} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {c.aviso && (
          <aside className={s.aviso} aria-labelledby={`aviso-${c.id}`}>
            <div className={s.avisoCinta} aria-hidden="true" />
            <div className={s.avisoCuerpo}>
              <p className={`micro ${s.avisoRubro}`}>⚠ Aviso importante</p>
              <h3 id={`aviso-${c.id}`} className={s.avisoTitulo}>
                {c.aviso.titulo}
              </h3>
              <p className={s.avisoTexto}>{c.aviso.texto}</p>
              {c.aviso.detalle && <p className={s.avisoDetalle}>{c.aviso.detalle}</p>}
              <SelloOriginal className={s.avisoSello} texto="SOLO ORIGINALES · PORFA · " />
            </div>
            <div className={s.avisoCinta} aria-hidden="true" />
          </aside>
        )}
        {sec.regalos.map((r) => {
          n++;
          return r.tipo === 'producto' ? <Anuncio key={r.id} r={r} n={n} /> : <Tarjeta key={r.id} r={r} />;
        })}
      </div>
    </section>
  );
}
