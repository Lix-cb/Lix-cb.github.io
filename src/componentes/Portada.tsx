import { useEffect, useRef, useState } from 'react';
import { lista, regalos } from '../datos/regalos';
import type { Foto as TFoto } from '../datos/tipos';
import { azar } from '../lib/garabatos';
import { diasPara } from '../lib/util';
import { Foto } from './Foto';
import { Flecha, Nota } from './pluma/Pluma';
import s from './portada.module.css';

/* fotos del bodegón de portada (salen de los mismos datos de la lista) */
function fotoDe(id: string): TFoto | undefined {
  const r = regalos.find((x) => x.id === id);
  if (!r) return undefined;
  if (r.diseno === 'perfume') return r.foto;
  if (r.diseno === 'opciones') return r.opciones[0]?.foto;
  if (r.diseno === 'coleccion') return r.portada?.(r.faltan[0]) ?? undefined;
  return undefined;
}

function Vela({ retraso }: { retraso: number }) {
  const [apagada, setApagada] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const soplar = () => {
    if (apagada) return;
    setApagada(true);
    t.current = window.setTimeout(() => setApagada(false), 2600);
  };
  return (
    <span className={s.vela} data-apagada={apagada}>
      <button type="button" className={s.soplo} onClick={soplar} aria-label="Soplarle a la vela">
        <svg className={s.llama} viewBox="0 0 20 34" aria-hidden="true" style={{ animationDelay: `${retraso}s` }}>
          <path
            d="M10 1C13 9 19 14 18 22c-.5 7-4.5 11-8 11s-7.5-4-8-11C1.5 15 8 11 10 1Z"
            fill="#f6a524"
          />
          <path d="M10 13c2 5 4 8 3.5 12-.5 4-2 6-3.5 6s-3-2-3.4-6c-.2-4 2.4-7 3.4-12Z" fill="#ffe27a" />
        </svg>
        <svg className={s.humo} viewBox="0 0 24 60" aria-hidden="true">
          <path d="M12 58c-6-8 6-12 0-20s6-12 0-20 4-10 2-16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength={1} />
        </svg>
      </button>
      <span className={s.mecha} aria-hidden="true" />
      <span className={s.digito} aria-hidden="true">
        2
      </span>
    </span>
  );
}

function CodigoDeBarras() {
  const r = azar(2512);
  const barras: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < 38; i++) {
    const w = [1, 1, 2, 3][Math.floor(r() * 4)];
    const hueco = [1, 1, 2][Math.floor(r() * 3)];
    barras.push({ x, w });
    x += w + hueco;
  }
  return (
    <svg className={s.barras} viewBox={`0 0 ${x} 30`} preserveAspectRatio="none" aria-hidden="true">
      {barras.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={i % 9 === 0 ? 30 : 26} fill="currentColor" />
      ))}
    </svg>
  );
}

function Estallido({ dias }: { dias: number }) {
  const puntas = 16;
  const pts = Array.from({ length: puntas * 2 }, (_, i) => {
    const ang = (Math.PI * i) / puntas - Math.PI / 2;
    const rad = i % 2 === 0 ? 50 : 41;
    return `${(50 + Math.cos(ang) * rad).toFixed(1)},${(50 + Math.sin(ang) * rad).toFixed(1)}`;
  }).join(' ');
  const [arriba, grande, abajo] =
    dias > 1 ? ['faltan', String(dias), 'días'] : dias === 1 ? ['¡es', 'mañana', '!'] : ['¡es', 'hoy', '!'];
  return (
    <div className={s.estallido} role="note" aria-label={dias > 1 ? `Faltan ${dias} días para el 25` : `¡Es ${grande}!`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <polygon points={pts} fill="currentColor" />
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

  const blazer = fotoDe('tenis');
  const millon = fotoDe('one-million');
  const halloween = fotoDe('halloween-man-x');
  const manga = fotoDe('steel-ball-run');

  return (
    <header className={s.portada} id="portada">
      <div className={`pliego ${s.marco}`}>
        <p className={`etiqueta ${s.franja}`}>
          <span>Nº {lista.numero}</span>
          <span className={s.franjaCentro}>Navidad + cumpleaños</span>
          <span>25 · XII · {lista.fecha.anio}</span>
        </p>

        <h1 className={s.cabecera}>
          <span className={s.mancheta}>{lista.nombre}</span>
          <span className="sr-only">: mi lista de deseos para Navidad y mi cumpleaños</span>
        </h1>
        <p className={s.lema}>que me harían feliz</p>

        <div className={s.arte}>
          <div className={s.velas} role="group" aria-label="Velitas de cumpleaños: 22">
            <Vela retraso={0} />
            <Vela retraso={0.37} />
          </div>
          <div className={s.soplen} aria-hidden="true">
            <Nota giro={-8} retraso={0.9}>
              sóplenle
            </Nota>
            <Flecha w={46} h={34} de={[4, 30]} a={[40, 6]} comba={-0.3} semilla={9} retraso={1.4} />
          </div>

          {manga && (
            <div className={`${s.objeto} ${s.manga}`}>
              <Foto foto={manga} sizes="(min-width: 60em) 11vw, 22vw" prioridad />
            </div>
          )}
          {millon && (
            <div className={`${s.objeto} ${s.millon}`}>
              <Foto foto={millon} sizes="(min-width: 60em) 12vw, 25vw" prioridad />
            </div>
          )}
          {halloween && (
            <div className={`${s.objeto} ${s.halloween}`}>
              <Foto foto={halloween} sizes="(min-width: 60em) 9vw, 18vw" prioridad />
            </div>
          )}
          {blazer && (
            <div className={`${s.objeto} ${s.blazer}`}>
              <Foto foto={blazer} sizes="(min-width: 60em) 36vw, 78vw" prioridad />
            </div>
          )}

          {dias !== null && dias >= 0 && <Estallido dias={dias} />}
          {dias === 22 && (
            <Nota className={s.coincidencia} giro={4} retraso={1.2}>
              (22, como los que cumplo)
            </Nota>
          )}
        </div>

        <p className={s.entrada}>
          Mi lista de deseos para <em>Navidad</em> y para <em>mi cumpleaños</em>. Caen el mismo día: el 25 de diciembre.
        </p>

        <ul className={s.llamadas}>
          <li>
            <a href="#tenis">
              <span className="etiqueta">No hay fijón</span>
              <span className={s.llamada}>Blazer o Converse</span>
            </a>
          </li>
          <li>
            <a href="#one-million">
              <span className="etiqueta">Exclusiva</span>
              <span className={s.llamada}>Pídanle ayuda a René</span>
            </a>
          </li>
          <li>
            <a href="#steel-ball-run">
              <span className="etiqueta">Se buscan</span>
              <span className={s.llamada}>9 tomos de Steel Ball Run</span>
            </a>
          </li>
          <li>
            <a href="#efectivo">
              <span className="etiqueta">Finanzas</span>
              <span className={s.llamada}>500 o 1000 varos xD</span>
            </a>
          </li>
        </ul>

        <div className={s.pie}>
          <CodigoDeBarras />
          <p className="etiqueta">
            Ejemplar único · hecho en casa
            <br />
            Precio: $0.00
          </p>
        </div>
      </div>
    </header>
  );
}
