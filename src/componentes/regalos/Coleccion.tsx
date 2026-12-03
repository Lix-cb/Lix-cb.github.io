import type { CSSProperties } from 'react';
import type { RegaloColeccion } from '../../datos/tipos';
import { azar } from '../../lib/garabatos';
import { dinero, enumerar } from '../../lib/util';
import { AvisarGrupo, EnlaceTienda } from '../Enlaces';
import { Foto } from '../Foto';
import { Nota, Palomita, Rodear } from '../pluma/Pluma';
import { Folio } from './comunes';
import s from './coleccion.module.css';

type Props = { r: RegaloColeccion; n: number; total: number };

const numeroEnLetra: Record<number, string> = {
  1: 'Un', 2: 'Dos', 3: 'Tres', 4: 'Cuatro', 5: 'Cinco', 6: 'Seis', 7: 'Siete', 8: 'Ocho', 9: 'Nueve',
  10: 'Diez', 11: 'Once', 12: 'Doce', 13: 'Trece', 14: 'Catorce', 15: 'Quince', 16: 'Dieciséis',
};

function Tomo({ tomo, falta, r }: { tomo: number; falta: boolean; r: RegaloColeccion }) {
  const azarTomo = azar(tomo * 31);
  const giro = falta ? (azarTomo() - 0.5) * 3.2 : (azarTomo() - 0.5) * 1.2;
  const portada = falta ? r.portada?.(tomo) : null;
  const estilo = { '--giro': `${giro}deg` } as CSSProperties;

  if (falta) {
    return (
      <li className={s.falta} style={estilo}>
        <span className="sr-only">Tomo {tomo}: me falta.</span>
        <span className={s.portada} aria-hidden="true">
          {portada ? (
            <Foto foto={portada} sizes="(min-width: 60em) 7rem, 17vw" />
          ) : (
            <span className={s.sinPortada}>{tomo}</span>
          )}
        </span>
        <span className={`${s.etiquetaTomo} num`} aria-hidden="true">
          <Rodear semilla={tomo * 7} holgura={0.9} grosor={2}>
            {tomo}
          </Rodear>
        </span>
      </li>
    );
  }
  return (
    <li className={s.tengo} style={estilo}>
      <span className="sr-only">Tomo {tomo}: ya lo tengo.</span>
      <span className={s.lomo} aria-hidden="true">
        <span className={s.lomoTexto}>Steel Ball Run</span>
        <span className={`${s.lomoNum} num`}>{tomo}</span>
      </span>
      <span className={s.etiquetaTomo} aria-hidden="true">
        <Palomita semilla={tomo} className={s.palomita} />
      </span>
    </li>
  );
}

export function Coleccion({ r, n, total }: Props) {
  const tomos = Array.from({ length: r.tomos }, (_, i) => i + 1);
  const mitad = Math.ceil(r.tomos / 2);
  const filas = [tomos.slice(0, mitad), tomos.slice(mitad)];
  const cuantos = r.faltan.length;

  return (
    <article id={r.id} className={s.coleccion} aria-labelledby={`${r.id}-titulo`}>
      <div className="pliego">
        <Folio n={n} total={total} seccion={r.seccion} />

        <div className={s.cartel}>
          <span className={s.clavo} aria-hidden="true" />
          <p className={s.seBuscan}>Se buscan</p>
          <p className={s.cuantos}>
            {numeroEnLetra[cuantos] ?? cuantos} tomos de
          </p>
          <h2 id={`${r.id}-titulo`} className={s.serie}>
            <span className="sr-only">Manga </span>
            {r.serie}
          </h2>
          <p className={`etiqueta ${s.sub}`}>
            {r.subtitulo} · Edición {r.editorial}
          </p>
          <div className={s.recompensa}>
            <p className={s.recompensaRubro}>Recompensa</p>
            <ul className={s.precios}>
              {r.precios.map((p) => (
                <li key={p.donde}>
                  <span className={`${s.cifra} num`}>{dinero(p.precio)}</span>
                  <span className={s.donde}>{p.donde}</span>
                </li>
              ))}
            </ul>
            <p className={s.cu}>cada tomo</p>
          </div>
          <span className={s.gogo} aria-hidden="true">
            ゴ<span>ゴ</span>ゴ
          </span>
        </div>

        <div className={s.repisaCaja}>
          <p className={`etiqueta ${s.repisaRubro}`}>Mi repisa</p>
          <div className={s.repisa} role="group" aria-label={`Mi colección: ${r.tomos} tomos, me faltan ${cuantos}`}>
            {filas.map((fila) => (
              <ol key={fila[0]} start={fila[0]} className={s.tabla}>
                {fila.map((t) => (
                  <Tomo key={t} tomo={t} falta={r.faltan.includes(t)} r={r} />
                ))}
              </ol>
            ))}
          </div>
          <p className={s.leyenda} aria-hidden="true">
            <span>
              <span className={s.leyendaCirculo} /> me falta
            </span>
            <span>
              <Palomita semilla={99} className={s.leyendaPalomita} /> ya lo tengo
            </span>
          </p>
        </div>

        <p className={s.ojo}>
          <span className={s.ojoRubro}>Ojo:</span> me hacen falta los volúmenes{' '}
          <strong className="num">{enumerar(r.faltan)}</strong>.
        </p>
        {r.nota && (
          <Nota como="p" className={s.nota} giro={-2}>
            ({r.nota})
          </Nota>
        )}

        <div className={s.enlaces}>
          {r.enlaces?.map((e) => <EnlaceTienda key={e.url} enlace={e} />)}
        </div>
        <div className={s.acciones}>
          <AvisarGrupo id={r.id} titulo={`${r.titulo}, tomo(s): ___`} />
        </div>
      </div>
    </article>
  );
}
