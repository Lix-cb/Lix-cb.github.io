import { CabeceraSeccion } from '../Comun';
import type { PropsSeccion } from './Secciones';
import { Tarjeta } from './Tarjeta';
import s from './catalogo.module.css';

/** Diseño genérico para categorías nuevas: catálogo sobre papel cuadriculado. */
export function Catalogo({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  return (
    <section id={`seccion-${c.id}`} className={s.catalogo} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {sec.regalos.map((r) => (
          <Tarjeta key={r.id} r={r} />
        ))}
      </div>
    </section>
  );
}
