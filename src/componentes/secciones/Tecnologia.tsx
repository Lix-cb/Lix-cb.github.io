import type { RegaloProducto } from '../../datos/tipos';
import { rango } from '../../lib/util';
import { AvisarGrupo, CabeceraSeccion, Enlaces } from '../Comun';
import { Foto } from '../Foto';
import type { PropsSeccion } from './Secciones';
import { Notas, Tarjeta } from './Tarjeta';
import s from './tecnologia.module.css';

/** Teclas que se hunden al tocarlas (decorativas). */
function Teclas({ texto }: { texto: string }) {
  return (
    <div className={s.teclas} aria-hidden="true">
      {[...texto].map((l, i) => (
        <span key={i} className={s.tecla}>
          {l}
        </span>
      ))}
    </div>
  );
}

/**
 * La palabra de las teclas sale del título ("Teclado Redragon…" → TECLADO).
 * Si es muy larga para un celular, usa la marca; si tampoco cabe, no hay teclas.
 */
function rotulo(r: RegaloProducto): string | null {
  for (const palabra of [r.titulo.split(/\s+/)[0], r.producto.marca]) {
    const t = palabra.toLocaleUpperCase('es-MX');
    if ([...t].length <= 7) return t;
  }
  return null;
}

/** Pantallita LCD con el precio. */
function Lcd({ r }: { r: RegaloProducto }) {
  const p = r.producto.precios?.[0];
  if (!p) return null;
  return (
    <div className={s.lcd}>
      <span className={s.lcdRubro}>{p.aprox ? 'PRECIO APROX.' : 'PRECIO'}</span>
      <span className={`${s.lcdCifra} num`}>
        {p.aprox && '≈'}
        {rango(p)}
      </span>
      {p.variable && <span className={s.lcdFuente}>{p.variable}</span>}
      {p.fuente && <span className={s.lcdFuente}>{p.fuente}</span>}
    </div>
  );
}

/** Página de catálogo de electrónica: foto con llamadas + ficha + LCD. */
function Catalogo({ r }: { r: RegaloProducto }) {
  const p = r.producto;
  const puntos = p.puntos ?? [];
  const teclas = rotulo(r);
  return (
    <article id={r.id} className={s.ficha} aria-labelledby={`${r.id}-t`}>
      <div className={s.cabeza}>
        {teclas && <Teclas texto={teclas} />}
        <span className={s.nuevo} aria-hidden="true">
          NEW!
        </span>
      </div>

      <div className={s.foto}>
        {p.foto && <Foto foto={p.foto} sizes="(min-width: 60em) 60vw, 96vw" />}
        {puntos.map((pt, i) => (
          <span key={pt.texto} className={s.punto} style={{ left: `${pt.x}%`, top: `${pt.y}%` }} aria-hidden="true">
            {i + 1}
          </span>
        ))}
      </div>

      <div className={s.cuerpo}>
        <div className={s.titulos}>
          <p className={`micro ${s.marca}`}>
            {p.marca}
            {p.codigo && ` · Modelo ${p.codigo}`}
          </p>
          <h3 id={`${r.id}-t`} className={s.nombre}>
            {p.modelo}
          </h3>
          {p.variante && <p className={s.color}>Color: {p.variante}</p>}
        </div>

        <ul className={s.specs}>
          {puntos.map((pt, i) => (
            <li key={pt.texto}>
              <span className={s.puntoMini} aria-hidden="true">
                {i + 1}
              </span>
              {pt.texto}
            </li>
          ))}
          {p.specs?.map((x) => (
            <li key={x}>
              <span className={s.puntoMini} aria-hidden="true">
                ✦
              </span>
              {x}
            </li>
          ))}
        </ul>

        {r.fotoExtra && (
          <figure className={s.extra}>
            <Foto foto={r.fotoExtra} sizes="(min-width: 60em) 14rem, 42vw" />
            <figcaption className="micro">{r.fotoExtra.pie}</figcaption>
          </figure>
        )}

        <Lcd r={r} />
        <Notas notas={r.notas} />
        <Enlaces enlaces={r.enlaces} />
        <AvisarGrupo id={r.id} titulo={r.titulo} />
      </div>
    </article>
  );
}

export function Tecnologia({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  return (
    <section id={`seccion-${c.id}`} className={s.tecnologia} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {sec.regalos.map((r) => (r.tipo === 'producto' ? <Catalogo key={r.id} r={r} /> : <Tarjeta key={r.id} r={r} />))}
      </div>
    </section>
  );
}
