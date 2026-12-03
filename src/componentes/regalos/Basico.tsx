import type { RegaloBasico } from '../../datos/tipos';
import { dinero } from '../../lib/util';
import { AvisarGrupo, EnlaceTienda } from '../Enlaces';
import { Foto } from '../Foto';
import { Nota } from '../pluma/Pluma';
import { conMarcas, Ficha, Folio } from './comunes';
import s from './basico.module.css';

type Props = { r: RegaloBasico; n: number; total: number };

/** Diseño genérico para regalos nuevos: foto, ficha, nota y links. */
export function Basico({ r, n, total }: Props) {
  const filas: [string, string][] = [];
  if (r.precio != null) filas.push(['Precio', dinero(r.precio)]);
  if (r.dondeConseguir) filas.push(['Dónde', r.dondeConseguir]);

  return (
    <article id={r.id} className={s.basico} aria-labelledby={`${r.id}-titulo`}>
      <div className={`pliego ${s.rejilla}`}>
        <div className={s.cabeza}>
          <Folio n={n} total={total} seccion={r.seccion} />
        </div>
        {r.foto && (
          <div className={s.foto}>
            <Foto foto={r.foto} sizes="(min-width: 60em) 40vw, 90vw" />
          </div>
        )}
        <div className={s.texto}>
          <h2 id={`${r.id}-titulo`} className={s.titulo}>
            {r.titulo}
          </h2>
          {r.nota && (
            <Nota como="p" className={s.nota} giro={-2}>
              {conMarcas(r.nota)}
            </Nota>
          )}
          {filas.length > 0 && <Ficha filas={filas} className={s.ficha} />}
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
