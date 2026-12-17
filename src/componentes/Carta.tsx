import { lista } from '../datos/regalos';
import { azar } from '../lib/garabatos';
import { SelloOriginal } from './Comun';
import { Mascota } from './Mascota';
import { Firma, Nota, Sello } from './pluma/Pluma';
import s from './carta.module.css';

/** Orillas de papel rasgado (siempre las mismas: semilla fija). */
function rasgado(semilla: number) {
  const r = azar(semilla);
  const arriba: string[] = [];
  const abajo: string[] = [];
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * 100;
    arriba.push(`${x.toFixed(1)}% ${(r() * 1.6).toFixed(2)}%`);
    abajo.unshift(`${x.toFixed(1)}% ${(100 - r() * 1.6).toFixed(2)}%`);
  }
  return `polygon(${[...arriba, ...abajo].join(', ')})`;
}

export function Carta() {
  const c = lista.carta;
  const o = lista.originales;
  return (
    <section className={s.carta} id="carta" aria-labelledby="carta-titulo">
      <div className="pliego">
        <div className={s.hoja} style={{ clipPath: rasgado(22) }}>
          <p className={`micro ${s.rubro}`}>
            <span>Carta de la edición</span>
            <span lang="ja">ごあいさつ</span>
          </p>
          <h2 id="carta-titulo" className={s.saludo}>
            {c.saludo}
          </h2>
          <p className={s.cuerpo}>{c.cuerpo}</p>

          <div className={s.acuerdo}>
            <Sello giro={-5}>{c.acuerdo}</Sello>
            <Nota className={s.remate} giro={-10} retraso={0.5}>
              {c.acuerdoRemate}
            </Nota>
          </div>

          <p className={s.orden}>{c.orden}</p>

          <aside className={s.originales} aria-labelledby="originales-titulo">
            <SelloOriginal className={s.originalesSello} texto="100% ORIGINAL · PORFA · " />
            <div>
              <h3 id="originales-titulo" className={s.originalesTitulo}>
                {o.titulo}
              </h3>
              <p className={s.originalesTexto}>{o.texto}</p>
            </div>
          </aside>

          <div className={s.firmaCaja}>
            <Firma className={s.firma} />
            <div className={s.firmaMascota}>
              <Mascota variante="cumple" guino />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
