import type { RegaloProducto } from '../../datos/tipos';
import { rango } from '../../lib/util';
import { CabeceraSeccion, Enlaces, Ficha, SelloOriginal } from '../Comun';
import { Foto } from '../Foto';
import type { PropsSeccion } from './Secciones';
import { Donde, Notas, Tarjeta } from './Tarjeta';
import s from './ropa.module.css';

/** Las tallas como etiquetas de cuello (una por prenda). */
function Tallas({ tallas }: { tallas: NonNullable<RegaloProducto['tallas']> }) {
  return (
    <div className={s.tallas}>
      <p className={`micro ${s.tallasRubro}`}>Mis tallas</p>
      <ul className={s.tallasLista}>
        {tallas.map((t) => (
          <li key={t.prenda} className={s.cuello}>
            <span className={`micro ${s.cuelloPrenda}`}>{t.prenda}</span>
            <strong className={s.cuelloTalla}>{t.talla}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Etiqueta colgante de cartón con el precio. */
function Colgante({ r }: { r: RegaloProducto }) {
  const p = r.producto;
  const precio = p.precios?.[0];
  if (!precio) return null;
  return (
    <div className={s.colgante}>
      <svg className={s.hilo} viewBox="0 0 60 90" aria-hidden="true">
        <path d="M30 88 C 26 60, 52 40, 40 4" />
      </svg>
      <span className={s.ojal} aria-hidden="true" />
      <span className={`micro ${s.colganteMarca}`}>
        {p.marca}
        {p.codigo && ` · No.${p.codigo}`}
      </span>
      <span className={`micro ${s.colganteRubro}`}>{precio.aprox ? 'Precio aprox.' : 'Precio'}</span>
      <strong className={`${s.colgantePrecio} num`}>
        {precio.aprox && '≈'}
        {rango(precio)}
      </strong>
      {precio.fuente && <span className={s.colganteFuente}>{precio.fuente}</span>}
    </div>
  );
}

/** Página de lookbook: la prenda grande, su colgante y las tallas. */
function Look({ r }: { r: RegaloProducto }) {
  const p = r.producto;
  const datos = (p.specs ?? []).map((x, i): [string, string] => [`0${i + 1}`, x]);
  return (
    <article id={r.id} className={s.look} aria-labelledby={`${r.id}-t`}>
      <div className={s.escena}>
        <span className={s.trama} aria-hidden="true" />
        {r.fondo && (
          <span className={s.fondo} aria-hidden="true">
            {r.fondo}
          </span>
        )}
        {p.foto && (
          <div className={s.prenda}>
            <Foto foto={p.foto} sizes="(min-width: 60em) 40vw, 92vw" />
          </div>
        )}
        <Colgante r={r} />
      </div>

      <div className={s.texto}>
        <p className={`micro ${s.marca}`}>{p.marca} · desde su página</p>
        <h3 id={`${r.id}-t`} className={s.titulo}>
          {r.titulo}
        </h3>
        <p className={s.delLink}>
          <span className={`micro ${s.delLinkRubro}`}>La del link</span>
          <strong>{p.modelo}</strong>
          {p.variante && <em>{p.variante}</em>}
        </p>
        {r.tallas?.length ? <Tallas tallas={r.tallas} /> : null}
        {datos.length > 0 && <Ficha datos={datos} className={s.ficha} />}
        <Notas notas={r.notas} className={s.notas} />
        <Donde r={r} />
        <Enlaces enlaces={r.enlaces} />
      </div>
    </article>
  );
}

/** Ropa: lookbook de streetwear sobre morado eléctrico. */
export function Ropa({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  return (
    <section id={`seccion-${c.id}`} className={s.ropa} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {c.aviso && (
          <aside className={s.parche} aria-labelledby={`aviso-${c.id}`}>
            <p className={`micro ${s.parcheRubro}`}>Official store only · 公式ストア</p>
            <h3 id={`aviso-${c.id}`} className={s.parcheTitulo}>
              {c.aviso.titulo}
            </h3>
            <p className={s.parcheTexto}>{c.aviso.texto}</p>
            {c.aviso.detalle && <p className={s.parcheDetalle}>{c.aviso.detalle}</p>}
            <SelloOriginal className={s.parcheSello} texto="PÁGINA OFICIAL · PORFA · " />
          </aside>
        )}
        {sec.regalos.map((r) => (r.tipo === 'producto' ? <Look key={r.id} r={r} /> : <Tarjeta key={r.id} r={r} />))}
      </div>
    </section>
  );
}
