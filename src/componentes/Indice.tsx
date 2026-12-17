import type { Regalo } from '../datos/tipos';
import { fotoDe, numero2, precioCorto, regalosOrdenados, seccionDe } from '../lib/util';
import { Foto } from './Foto';
import { Flecha, Nota } from './pluma/Pluma';
import s from './indice.module.css';

/** Miniatura para regalos sin foto. */
function Mini({ r }: { r: Regalo }) {
  if (r.tipo === 'efectivo')
    return (
      <svg viewBox="0 0 60 40" className={s.mini} aria-hidden="true">
        <rect x="4" y="9" width="52" height="24" rx="3" fill="var(--lima)" stroke="var(--negro)" strokeWidth="2" transform="rotate(-8 30 21)" />
        <text x="30" y="27" textAnchor="middle" fontSize="13" fontWeight="900" fill="var(--negro)" transform="rotate(-8 30 21)" style={{ fontFamily: 'var(--f-logo)' }}>
          $
        </text>
      </svg>
    );
  const trazo = {
    viewBox: '0 0 60 60',
    className: s.mini,
    'aria-hidden': true,
    fill: 'none',
    stroke: 'var(--lila)',
    strokeWidth: 2.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;
  // mochila
  if (r.tipo === 'clasificado')
    return (
      <svg {...trazo}>
        <path d="M17 20q0-7 8-7h10q8 0 8 7v28q0 5-5 5H22q-5 0-5-5Z" />
        <path d="M24 13q0-6 6-6t6 6" />
        <path d="M21 35h18v10H21Z" />
        <path d="M19 24q11-5 22 0" />
      </svg>
    );
  // algo de audio sin foto: un par de almohadillas
  if (r.categoria === 'audio')
    return (
      <svg {...trazo}>
        <ellipse cx="20" cy="30" rx="11" ry="15" />
        <ellipse cx="20" cy="30" rx="5" ry="8" />
        <ellipse cx="40" cy="30" rx="11" ry="15" />
        <ellipse cx="40" cy="30" rx="5" ry="8" />
      </svg>
    );
  // cualquier otra cosa: una caja de regalo
  return (
    <svg {...trazo}>
      <path d="M13 26h34v24H13Z" />
      <path d="M10 19h40v7H10Z" />
      <path d="M30 19v31" />
      <path d="M30 19q-12-12-14-4t14 4q12-12 14-4t-14 4" />
    </svg>
  );
}

export function Indice() {
  return (
    <nav className={s.indice} id="indice" aria-labelledby="indice-titulo">
      <div className="pliego">
        <div className={s.cabeza}>
          <h2 id="indice-titulo" className={s.titulo}>
            <span className={s.tituloJp} lang="ja">
              目次
            </span>
            <span className={s.tituloEs}>En este número</span>
          </h2>
          <div className={s.orden} aria-hidden="true">
            <Nota giro={-4}>de mayor a menor precio</Nota>
            <Flecha w={26} h={52} de={[8, 4]} a={[14, 48]} comba={0.2} semilla={4} retraso={0.8} />
          </div>
          <p className="sr-only">Ordenados de mayor a menor precio.</p>
        </div>

        <ol className={s.lista}>
          {regalosOrdenados.map((r, i) => {
            const foto = fotoDe(r);
            const sec = seccionDe(r);
            return (
              <li key={r.id}>
                <a href={`#${r.id}`} className={s.fila}>
                  <span className={`${s.num} num`}>{numero2(i + 1)}</span>
                  <span className={s.miniatura} aria-hidden="true">
                    {foto ? <Foto foto={foto} sizes="4.5rem" /> : <Mini r={r} />}
                  </span>
                  <span className={s.texto}>
                    <span className={`micro ${s.seccion}`}>
                      {sec.categoria.nombre}
                      {sec.categoria.japones && <span lang="ja"> · {sec.categoria.japones}</span>}
                    </span>
                    <span className={s.nombre}>{r.titulo}</span>
                    <span className={`${s.precio} num`}>
                      <span className="sr-only">Precio: </span>
                      {precioCorto(r)}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
