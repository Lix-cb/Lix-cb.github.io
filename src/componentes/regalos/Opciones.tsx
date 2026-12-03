import { useState } from 'react';
import type { RegaloOpciones } from '../../datos/tipos';
import { dinero } from '../../lib/util';
import { AvisarGrupo } from '../Enlaces';
import { Foto } from '../Foto';
import { Nota } from '../pluma/Pluma';
import { Folio } from './comunes';
import s from './opciones.module.css';

type Props = { r: RegaloOpciones; n: number; total: number };

export function Opciones({ r, n, total }: Props) {
  const [primeraNota, ...demasNotas] = r.notas ?? [];
  // brinquito al tocar un tenis (1 o 2 alternan para poder repetir la animación)
  const [brincos, setBrincos] = useState<Record<number, number>>({});
  const brincar = (i: number) => setBrincos((b) => ({ ...b, [i]: b[i] === 1 ? 2 : 1 }));
  return (
    <article id={r.id} className={s.opcionesSeccion} aria-labelledby={`${r.id}-titulo`}>
      <div className="pliego">
        <Folio n={n} total={total} seccion={r.seccion} />
        <h2 id={`${r.id}-titulo`} className={s.titulo}>
          {r.titulo}
        </h2>

        {r.talla && (
          <p className={s.tallaGeneral}>
            <span className={`etiqueta ${s.tallaRubro}`}>Talla</span>
            <strong className={`${s.tallaValor} num`}>{r.talla}</strong>
            {r.opciones.length > 1 && <span className={s.tallaPara}>la misma en cualquiera de los dos</span>}
          </p>
        )}

        <div className={s.opciones}>
          {r.opciones.map((o, i) => (
            <div key={o.modelo} className={s.bloque} data-lado={i % 2 ? 'b' : 'a'}>
              {i > 0 && (
                <div className={s.o} aria-hidden="true">
                  <span className={s.oLetra}>o</span>
                  {primeraNota && (
                    <Nota className={s.oNota} giro={-6}>
                      {primeraNota}
                    </Nota>
                  )}
                </div>
              )}
              <figure className={s.opcion}>
                {o.foto && (
                  <div
                    className={s.zapato}
                    data-brinco={brincos[i] ?? 0}
                    onPointerDown={() => brincar(i)}
                    onAnimationEnd={() => setBrincos((b) => ({ ...b, [i]: 0 }))}
                  >
                    <Foto foto={o.foto} sizes="(min-width: 60em) 40vw, 92vw" />
                  </div>
                )}
                <figcaption className={s.pie}>
                  <span className={`etiqueta ${s.marca}`}>{o.marca}</span>
                  <span className={s.modelo}>{o.modelo}</span>
                  <span className={s.detalle}>{o.detalle}</span>
                  {o.precio != null && <span className={`${s.precio} num`}>{dinero(o.precio)}</span>}
                  {o.talla && (
                    <span className={s.talla}>
                      <span className="etiqueta">Talla</span> {o.talla}
                    </span>
                  )}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>

        <div className={s.donde}>
          <p className={`etiqueta ${s.dondeRubro}`}>Dónde conseguir</p>
          <p className={s.dondeTexto}>
            {r.dondeConseguir}{' '}
            {r.tiendas?.map((t, i) => (
              <span key={t}>
                {i > 0 && ', '}
                <span className={t === 'etc.' ? undefined : s.tienda}>{t}</span>
              </span>
            ))}
            {r.tiendas?.at(-1)?.endsWith('.') ? '' : '.'}
          </p>
          {demasNotas.map((t, i) => (
            <Nota key={t} como="p" className={s.dondeNota} giro={-3 + i * 2} retraso={0.2}>
              {t}
            </Nota>
          ))}
          {/* la primera nota ("no hay fijón") también va aquí para lectores de pantalla */}
          {primeraNota && <p className="sr-only">{primeraNota}</p>}
        </div>

        <div className={s.acciones}>
          <AvisarGrupo id={r.id} titulo={r.titulo} />
        </div>
      </div>
    </article>
  );
}
