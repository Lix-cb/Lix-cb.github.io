import { Fragment, useState, type CSSProperties, type ReactNode } from 'react';
import type { RegaloOpciones, RegaloProducto } from '../../datos/tipos';
import { numero2, precioCorto } from '../../lib/util';
import { AvisarGrupo, BloquePrecio, CabeceraSeccion, Enlaces, Talla } from '../Comun';
import { Foto } from '../Foto';
import { Nota } from '../pluma/Pluma';
import type { PropsSeccion } from './Secciones';
import { Donde, Tarjeta } from './Tarjeta';
import s from './calzado.module.css';

/** Brinquito al tocar un tenis (1 y 2 alternan para poder repetirlo). */
function Brinca({ children, giro = -4 }: { children: ReactNode; giro?: number }) {
  const [b, setB] = useState(0);
  return (
    <div
      className={s.brinca}
      data-brinco={b}
      style={{ '--giro-brinco': `${giro}deg` } as CSSProperties}
      onPointerDown={() => setB((x) => (x === 1 ? 2 : 1))}
      onAnimationEnd={() => setB(0)}
    >
      {children}
    </div>
  );
}

function Par({ r, n }: { r: RegaloProducto; n: number }) {
  const p = r.producto;
  return (
    <article id={r.id} className={s.par} aria-labelledby={`${r.id}-t`}>
      <div className={s.parFoto}>
        <span className={s.trama} aria-hidden="true" />
        <span className={s.no} aria-hidden="true">
          No.{numero2(n)}
        </span>
        {p.foto && (
          <Brinca giro={-5}>
            <Foto foto={p.foto} sizes="(min-width: 60em) 40vw, 92vw" />
          </Brinca>
        )}
        {p.precios?.length ? (
          <span className={s.sticker} aria-hidden="true">
            {p.precios[0].aprox && <span className="micro">aprox.</span>}
            {precioCorto(r).replace('≈ ', '')}
          </span>
        ) : null}
      </div>
      <div className={s.parTexto}>
        <p className={`micro ${s.marca}`}>
          {p.marca}
          {p.codigo && <span className={s.codigo}>{p.codigo}</span>}
        </p>
        <h3 id={`${r.id}-t`} className={s.modelo}>
          {p.modelo}
          {p.variante && <span className={s.variante}>“{p.variante}”</span>}
        </h3>
        {r.talla && <Talla talla={r.talla} />}
        {p.specs?.length ? (
          <ul className={s.specs}>
            {p.specs.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        ) : null}
        <BloquePrecio precios={p.precios} />
        <Enlaces enlaces={r.enlaces} />
        <AvisarGrupo id={r.id} titulo={r.titulo} />
      </div>
    </article>
  );
}

function Pareja({ r }: { r: RegaloOpciones }) {
  const [primera, ...demas] = r.notas ?? [];
  return (
    <article id={r.id} className={s.pareja} aria-labelledby={`${r.id}-t`}>
      <header className={s.parejaCabeza}>
        <p className={`micro ${s.marca}`}>Para el diario</p>
        <h3 id={`${r.id}-t`} className={s.parejaTitulo}>
          {r.titulo}
        </h3>
        {r.talla && <Talla talla={r.talla} nota="la misma en cualquiera de los dos" />}
      </header>
      <div className={s.opciones}>
        {r.opciones.map((o, i) => (
          <Fragment key={o.modelo}>
            {i > 0 && (
              <div className={s.o} aria-hidden="true">
                <span className={s.oLetra}>o</span>
                {i === 1 && primera && (
                  <Nota className={s.oNota} giro={-8}>
                    {primera}
                  </Nota>
                )}
              </div>
            )}
            <div className={s.opcion} data-lado={i % 2 ? 'b' : 'a'}>
              {o.foto && (
                <Brinca giro={i % 2 ? 4 : -4}>
                  <Foto foto={o.foto} sizes="(min-width: 60em) 36vw, 88vw" />
                </Brinca>
              )}
              <p className={s.opcionNombre}>
                <span className="micro">
                  {o.marca}
                  {o.codigo && ` · ${o.codigo}`}
                </span>
                <strong>{o.modelo}</strong>
                <em>{o.variante}</em>
              </p>
              <BloquePrecio precios={o.precios} />
            </div>
          </Fragment>
        ))}
      </div>
      {primera && <p className="sr-only">{primera}</p>}
      <div className={s.parejaPie}>
        <Donde r={r} />
        {demas.map((t) => (
          <Nota key={t} como="p" className={s.parejaNota} giro={-3}>
            {t}
          </Nota>
        ))}
        <Enlaces enlaces={r.enlaces} />
        <AvisarGrupo id={r.id} titulo={r.titulo} />
      </div>
    </article>
  );
}

export function Calzado({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  let n = 0;
  return (
    <section id={`seccion-${c.id}`} className={s.calzado} aria-labelledby={`seccion-${c.id}-titulo`}>
      {c.japones && (
        <span className={s.fondoJp} aria-hidden="true" lang="ja">
          {c.japones}
        </span>
      )}
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        <div className={s.grilla}>
          {sec.regalos.map((r) => {
            n++;
            if (r.tipo === 'producto') return <Par key={r.id} r={r} n={n} />;
            if (r.tipo === 'opciones') return <Pareja key={r.id} r={r} />;
            return <Tarjeta key={r.id} r={r} />;
          })}
        </div>
      </div>
    </section>
  );
}
