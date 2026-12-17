import { useEffect, useRef, useState } from 'react';
import { lista } from '../datos/regalos';
import { azar } from '../lib/garabatos';
import { buscar, conMarcadores, diasPara, fotoDe, secciones } from '../lib/util';
import { Foto } from './Foto';
import { Mascota } from './Mascota';
import { Flecha, Nota } from './pluma/Pluma';
import s from './portada.module.css';

/** Una de "Los 22" como velita: tócala y se apaga. */
function Vela({ variante, etiqueta }: { variante: 'cumple' | 'navidad'; etiqueta: string }) {
  const [soplada, setSoplada] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const soplar = () => {
    if (soplada) return;
    setSoplada(true);
    t.current = window.setTimeout(() => setSoplada(false), 2600);
  };
  return (
    <div className={s.vela} data-variante={variante}>
      <button type="button" className={s.soplo} onClick={soplar} aria-label={`Soplarle a la velita de ${etiqueta.toLowerCase()}`}>
        <Mascota variante={variante} vela soplada={soplada} />
      </button>
      <span className={s.placa}>{etiqueta}</span>
    </div>
  );
}

function CodigoDeBarras({ semilla = 2512, className = '' }: { semilla?: number; className?: string }) {
  const r = azar(semilla);
  const barras: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < 34; i++) {
    const w = [1, 1, 2, 3][Math.floor(r() * 4)];
    barras.push({ x, w });
    x += w + [1, 1, 2][Math.floor(r() * 3)];
  }
  return (
    <svg className={className} viewBox={`0 0 ${x} 30`} preserveAspectRatio="none" aria-hidden="true">
      {barras.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={i % 9 === 0 ? 30 : 26} fill="currentColor" />
      ))}
    </svg>
  );
}

function Estallido({ dias }: { dias: number }) {
  const puntas = 14;
  const pts = Array.from({ length: puntas * 2 }, (_, i) => {
    const a = (Math.PI * i) / puntas - Math.PI / 2;
    const rad = i % 2 === 0 ? 50 : 39;
    return `${(50 + Math.cos(a) * rad).toFixed(1)},${(50 + Math.sin(a) * rad).toFixed(1)}`;
  }).join(' ');
  const [arriba, grande, abajo] =
    dias > 1 ? ['faltan', String(dias), 'días'] : dias === 1 ? ['¡es', 'mañana', '!'] : ['¡es', 'hoy', '!'];
  return (
    <div className={s.estallido} role="note" aria-label={dias > 1 ? `Faltan ${dias} días para el 25` : `¡Es ${grande}!`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <polygon points={pts} />
      </svg>
      <span className={s.estallidoTexto} aria-hidden="true" data-largo={grande.length > 2}>
        <span>{arriba}</span>
        <strong>{grande}</strong>
        <span>{abajo}</span>
      </span>
    </div>
  );
}

export function Portada() {
  const [dias, setDias] = useState<number | null>(null);
  useEffect(() => setDias(diasPara(lista.fecha)), []);

  // productos del bodegón (salen de los datos)
  const unc = buscar('jordan-1-unc-reimagined');
  const audio = buscar('skullcandy-crusher-evo');
  const manga = buscar('steel-ball-run');
  const fUnc = unc && fotoDe(unc);
  const fAudio = audio && fotoDe(audio);
  const fManga = manga && fotoDe(manga);

  const llamadas = secciones
    .filter((sec) => sec.categoria.portada)
    .map((sec) => ({
      id: sec.categoria.id,
      etiqueta: sec.categoria.portada!.etiqueta,
      texto: conMarcadores(sec.categoria.portada!.texto, sec.regalos),
    }));

  return (
    <header className={s.portada} id="portada">
      <div className={`pliego ${s.marco}`}>
        <div className={s.franja}>
          <p className="micro">
            <span>Vol.{lista.numero}</span>
            <span>
              {lista.fecha.anio}.{lista.fecha.mes}.{lista.fecha.dia}
            </span>
            <span>Navidad + cumpleaños</span>
          </p>
          <p className={`micro ${s.franjaJp}`} lang="ja">
            特別号 · 第{lista.numero}号
          </p>
        </div>

        <h1 className={s.cabecera}>
          <span className={s.mancheta}>
            <span className={s.manchetaSombra} aria-hidden="true">
              {lista.nombre.toUpperCase()}
            </span>
            <span className={s.manchetaCromo}>{lista.nombre.toUpperCase()}</span>
          </span>
          <span className="sr-only">: mi lista de deseos para Navidad y mi cumpleaños</span>
        </h1>

        <div className={s.numero} aria-hidden="true">
          <span className={s.numeroNo}>No.</span>
          <span className={s.numeroVal}>{lista.numero}</span>
        </div>

        <div className={s.arte}>
          <div className={s.trama} aria-hidden="true" />
          {fManga && (
            <div className={`${s.objeto} ${s.manga}`}>
              <Foto foto={fManga} sizes="(min-width: 60em) 9vw, 20vw" prioridad />
            </div>
          )}
          <div className={s.velas} role="group" aria-label="Velitas de 22 años: una por el cumpleaños y otra por la Navidad">
            <Vela variante="cumple" etiqueta="Cumple" />
            <Vela variante="navidad" etiqueta="Navidad" />
          </div>
          <div className={s.soplen} aria-hidden="true">
            <Nota giro={-7} retraso={0.8}>
              sóplenle
            </Nota>
            <Flecha w={40} h={30} de={[4, 6]} a={[34, 26]} comba={0.35} semilla={9} retraso={1.3} />
          </div>
          {fUnc && (
            <div className={`${s.objeto} ${s.jordan}`}>
              <Foto foto={fUnc} sizes="(min-width: 60em) 30vw, 62vw" prioridad />
            </div>
          )}
          {fAudio && (
            <div className={`${s.objeto} ${s.audio}`}>
              <Foto foto={fAudio} sizes="(min-width: 60em) 16vw, 34vw" prioridad />
            </div>
          )}
          {dias !== null && dias >= 0 && <Estallido dias={dias} />}
          <p className={s.katakana} lang="ja" aria-hidden="true">
            {lista.nombreJapones}
          </p>
        </div>

        <p className={s.entrada}>
          Mi lista de deseos para <em>Navidad</em> y para <em>mi cumpleaños</em>. Caen el mismo día: el 25 de diciembre.
        </p>

        <ul className={s.llamadas}>
          {llamadas.map((l) => (
            <li key={l.id}>
              <a href={`#seccion-${l.id}`}>
                <span className={`micro ${s.llamadaEtiqueta}`}>{l.etiqueta}</span>
                <span className={s.llamada}>{l.texto}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className={s.pie}>
          <CodigoDeBarras className={s.barras} />
          <p className="micro">
            Ejemplar único · hecho en casa
            <br />
            Precio: $0.00 · ¥0
          </p>
        </div>
      </div>
    </header>
  );
}
