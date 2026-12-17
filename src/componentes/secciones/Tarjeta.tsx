/**
 * Tarjeta genérica: sabe mostrar cualquier tipo de regalo.
 * La usan el diseño 'catalogo' (categorías nuevas) y cualquier sección
 * cuando le llega un tipo de regalo que no tiene diseño propio.
 */
import type { Producto, Regalo } from '../../datos/tipos';
import { dinero, enumerar } from '../../lib/util';
import { BloquePrecio, conMarcas, Enlaces, Ficha, Talla } from '../Comun';
import { Foto } from '../Foto';
import { Nota } from '../pluma/Pluma';
import s from './tarjeta.module.css';

export function Notas({ notas, className = '' }: { notas?: string[]; className?: string }) {
  if (!notas?.length) return null;
  return (
    <div className={`${s.notas} ${className}`}>
      {notas.map((n, i) => (
        <Nota key={n} como="p" giro={-3 + i * 2} retraso={0.15 * i}>
          {conMarcas(n, 30 + i)}
        </Nota>
      ))}
    </div>
  );
}

export function Donde({ r }: { r: Regalo }) {
  if (!r.dondeConseguir) return null;
  return (
    <p className={s.donde}>
      <span className={`micro ${s.dondeRubro}`}>Dónde conseguir</span>
      {r.dondeConseguir}
      {r.tiendas?.length ? ` ${r.tiendas.join(', ')}` : ''}
      {r.tiendas?.at(-1)?.endsWith('.') || r.dondeConseguir.endsWith('.') ? '' : '.'}
    </p>
  );
}

function ProductoMini({ p }: { p: Producto }) {
  return (
    <div className={s.opcion}>
      {p.foto && <Foto foto={p.foto} sizes="(min-width: 60em) 24vw, 44vw" />}
      <p className={s.opcionNombre}>
        <span className="micro">{p.marca}</span>
        {p.modelo} {p.variante && <em>{p.variante}</em>}
      </p>
      <BloquePrecio precios={p.precios} />
    </div>
  );
}

export function Tarjeta({ r }: { r: Regalo }) {
  return (
    <article id={r.id} className={s.tarjeta} aria-labelledby={`${r.id}-t`}>
      {r.tipo === 'producto' && r.producto.foto && (
        <div className={s.foto}>
          <Foto foto={r.producto.foto} sizes="(min-width: 60em) 36vw, 88vw" />
        </div>
      )}
      <div className={s.texto}>
        {r.tipo === 'producto' && (
          <p className={`micro ${s.marca}`}>
            {r.producto.marca}
            {r.producto.codigo && ` · ${r.producto.codigo}`}
          </p>
        )}
        <h3 id={`${r.id}-t`} className={s.titulo}>
          {r.titulo}
        </h3>

        {r.tipo === 'producto' && (
          <>
            {r.talla && <Talla talla={r.talla} />}
            {r.tallas?.map((t) => (
              <Talla key={t.prenda} talla={t.talla} nota={t.prenda} />
            ))}
            {r.aviso && <p className={s.aviso}>{r.aviso}</p>}
            {r.producto.specs?.length ? <Ficha datos={r.producto.specs.map((x, i) => [`0${i + 1}`, x])} /> : null}
            <BloquePrecio precios={r.producto.precios} />
          </>
        )}

        {r.tipo === 'opciones' && (
          <>
            {r.talla && <Talla talla={r.talla} />}
            <div className={s.opciones}>
              {r.opciones.map((p) => (
                <ProductoMini key={p.modelo} p={p} />
              ))}
            </div>
          </>
        )}

        {r.tipo === 'coleccion' && (
          <p className={s.parrafo}>
            Me faltan los tomos <strong>{enumerar(r.faltan)}</strong> de {r.serie} ({r.editorial}).{' '}
            {r.precios.map((p) => `${dinero(p.precio)} ${p.donde}`).join(' · ')}
          </p>
        )}

        {r.tipo === 'efectivo' && <p className={s.parrafo}>{r.montos.map(dinero).join(' o ')}</p>}

        {r.tipo === 'clasificado' && (
          <p className={s.parrafo}>
            {r.texto} {r.informes}
          </p>
        )}

        <Notas notas={r.notas} />
        <Donde r={r} />
        <Enlaces enlaces={r.enlaces} />
      </div>
    </article>
  );
}
