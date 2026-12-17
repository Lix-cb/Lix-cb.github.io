import type { CSSProperties } from 'react';
import type { RegaloColeccion } from '../../datos/tipos';
import { azar } from '../../lib/garabatos';
import { dinero, enumerar } from '../../lib/util';
import { AvisarGrupo, CabeceraSeccion, Enlaces } from '../Comun';
import { Foto } from '../Foto';
import { Nota, Palomita, Rodear } from '../pluma/Pluma';
import type { PropsSeccion } from './Secciones';
import { Tarjeta } from './Tarjeta';
import s from './lecturas.module.css';

const enLetra: Record<number, string> = {
  1: 'Un', 2: 'Dos', 3: 'Tres', 4: 'Cuatro', 5: 'Cinco', 6: 'Seis', 7: 'Siete', 8: 'Ocho', 9: 'Nueve',
  10: 'Diez', 11: 'Once', 12: 'Doce', 13: 'Trece', 14: 'Catorce', 15: 'Quince', 16: 'Dieciséis',
};

function Tomo({ tomo, r }: { tomo: number; r: RegaloColeccion }) {
  const falta = r.faltan.includes(tomo);
  const prioridad = r.prioridad?.includes(tomo);
  const a = azar(tomo * 31);
  const estilo = { '--giro': `${(a() - 0.5) * (falta ? 3.2 : 1.2)}deg` } as CSSProperties;
  if (!falta)
    return (
      <li className={s.tengo} style={estilo}>
        <span className="sr-only">Tomo {tomo}: ya lo tengo.</span>
        <span className={s.lomo} aria-hidden="true">
          <span className={s.lomoTexto}>Steel Ball Run</span>
          <span className={`${s.lomoNum} num`}>{tomo}</span>
        </span>
        <span className={s.marcaTomo} aria-hidden="true">
          <Palomita semilla={tomo} className={s.palomita} />
        </span>
      </li>
    );
  const portada = r.portada?.(tomo);
  return (
    <li className={s.falta} data-prioridad={prioridad} style={estilo}>
      <span className="sr-only">
        Tomo {tomo}: me falta{prioridad ? ' (prioridad)' : ''}.
      </span>
      <span className={s.portadaRepisa} aria-hidden="true">
        {portada ? <Foto foto={portada} sizes="(min-width: 60em) 6rem, 16vw" /> : <span className={s.sinPortada}>{tomo}</span>}
      </span>
      <span className={`${s.marcaTomo} num`} aria-hidden="true">
        <Rodear semilla={tomo * 7} holgura={0.9} grosor={2}>
          {tomo}
        </Rodear>
      </span>
    </li>
  );
}

function Coleccion({ r }: { r: RegaloColeccion }) {
  const prioridad = (r.prioridad ?? []).filter((t) => r.faltan.includes(t));
  const otros = r.faltan.filter((t) => !prioridad.includes(t));
  const cuantos = r.faltan.length;
  const tomos = Array.from({ length: r.tomos }, (_, i) => i + 1);
  const mitad = Math.ceil(r.tomos / 2);
  const filas = [tomos.slice(0, mitad), tomos.slice(mitad)];

  return (
    <article id={r.id} className={s.coleccion} aria-labelledby={`${r.id}-t`}>
      {/* cartel de "se buscan" */}
      <div className={s.cartel}>
        <span className={s.clavo} aria-hidden="true" />
        <p className={s.seBuscan}>{cuantos === 1 ? 'Se busca' : 'Se buscan'}</p>
        <p className={s.cuantos}>
          {enLetra[cuantos] ?? cuantos} {cuantos === 1 ? 'tomo' : 'tomos'} de
        </p>
        <h3 id={`${r.id}-t`} className={s.serie}>
          <span className="sr-only">Manga </span>
          {r.serie}
        </h3>
        {r.serieJapones && (
          <span className={s.serieJp} lang="ja" aria-hidden="true">
            {r.serieJapones}
          </span>
        )}
        <p className={`micro ${s.sub}`}>
          {r.subtitulo} · {r.editorial}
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
          <p className={`micro ${s.cu}`}>cada tomo</p>
        </div>
        <span className={s.gogo} aria-hidden="true">
          ゴ<span>ゴ</span>ゴ
        </span>
      </div>

      {/* prioridad */}
      {prioridad.length > 0 && (
        <div className={s.prioridad}>
          <p className={s.prioridadRubro}>
            <span className={s.prioridadSello}>Prioridad</span>
            <span className="micro">para seguir la historia</span>
          </p>
          {r.motivoPrioridad && (
            <Nota como="p" className={s.motivo} giro={-2}>
              {r.motivoPrioridad}
            </Nota>
          )}
          <ul className={s.urgentes}>
            {prioridad.map((t, i) => {
              const f = r.portada?.(t);
              return (
                <li key={t} className={s.urgente} style={{ '--giro': `${i % 2 ? 2.5 : -2.5}deg` } as CSSProperties}>
                  <span className={s.rafaga} aria-hidden="true" />
                  {f && <Foto foto={f} sizes="(min-width: 60em) 12rem, 40vw" />}
                  <span className={s.vol}>
                    Vol.<strong className="num">{t}</strong>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* los demás que faltan */}
      {otros.length > 0 && (
        <div className={s.otros}>
          <p className={s.otrosRubro}>
            También me faltan <span className="micro">(igual cuentan como regalo)</span>
          </p>
          <ul className={s.otrosLista}>
            {otros.map((t) => {
              const f = r.portada?.(t);
              return (
                <li key={t}>
                  {f && <Foto foto={f} sizes="(min-width: 60em) 7rem, 24vw" />}
                  <span className={`micro ${s.otroVol}`}>Vol.{t}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* repisa con la colección completa */}
      <div className={s.repisaCaja}>
        <p className={`micro ${s.repisaRubro}`}>Mi repisa · {r.tomos} tomos</p>
        <div className={s.repisa} role="group" aria-label={`Mi colección: ${r.tomos} tomos, me faltan ${cuantos}`}>
          {filas.map((fila) => (
            <ol key={fila[0]} start={fila[0]} className={s.tabla}>
              {fila.map((t) => (
                <Tomo key={t} tomo={t} r={r} />
              ))}
            </ol>
          ))}
        </div>
        <p className={s.leyenda} aria-hidden="true">
          <span>
            <span className={s.leyendaCirculo} /> me falta
          </span>
          <span>
            <span className={s.leyendaPrioridad} /> prioridad
          </span>
          <span>
            <Palomita semilla={99} className={s.leyendaPalomita} /> ya lo tengo
          </span>
        </p>
      </div>

      <p className={s.ojo}>
        <span className={s.ojoRubro}>Ojo:</span> {cuantos === 1 ? 'me hace falta el volumen' : 'me hacen falta los volúmenes'}{' '}
        {r.faltan.map((t, i) => (
          <span key={t}>
            <strong className={`num ${prioridad.includes(t) ? s.marcaPrioridad : s.marcaNormal}`}>{t}</strong>
            {i < r.faltan.length - 2 ? ', ' : i === r.faltan.length - 2 ? ' y ' : ''}
          </span>
        ))}
        .
      </p>
      <p className="sr-only">Los que más urgen: {enumerar(prioridad)}.</p>
      {r.notas?.map((n) => (
        <Nota key={n} como="p" className={s.nota} giro={-2}>
          ({n})
        </Nota>
      ))}
      <div className={s.acciones}>
        <Enlaces enlaces={r.enlaces} />
        <AvisarGrupo id={r.id} titulo={`${r.titulo}, tomo(s): ___`} />
      </div>
    </article>
  );
}

export function Lecturas({ sec, total }: PropsSeccion) {
  const c = sec.categoria;
  return (
    <section id={`seccion-${c.id}`} className={s.lecturas} aria-labelledby={`seccion-${c.id}-titulo`}>
      <div className="pliego">
        <CabeceraSeccion seccion={sec} total={total} />
        {sec.regalos.map((r) => (r.tipo === 'coleccion' ? <Coleccion key={r.id} r={r} /> : <Tarjeta key={r.id} r={r} />))}
      </div>
    </section>
  );
}
