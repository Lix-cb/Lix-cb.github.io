import { regalos } from '../datos/regalos';
import { numero2, precioIndice } from '../lib/util';
import { Flecha, Nota } from './pluma/Pluma';
import s from './indice.module.css';

export function Indice() {
  return (
    <nav className={`pliego ${s.indice}`} id="indice" aria-labelledby="indice-titulo">
      <div className={s.cabeza}>
        <h2 id="indice-titulo" className={s.titulo}>
          En este número
        </h2>
        <div className={s.orden} aria-hidden="true">
          <Nota giro={-3}>de mayor a menor precio</Nota>
          <Flecha w={30} h={60} de={[10, 4]} a={[16, 54]} comba={0.18} semilla={4} retraso={0.8} />
        </div>
        <p className="sr-only">Ordenados de mayor a menor precio.</p>
      </div>

      <ol className={s.lista}>
        {regalos.map((r, i) => (
          <li key={r.id}>
            <a href={`#${r.id}`} className={s.fila}>
              <span className={`${s.num} num`}>{numero2(i + 1)}</span>
              <span className={s.linea}>
                <span className={s.seccion}>{r.seccion}</span>
                <span className={s.puntos} aria-hidden="true" />
                <span className={`${s.precio} num`}>
                  <span className="sr-only">Precio: </span>
                  {precioIndice(r)}
                </span>
              </span>
              <span className={s.titulo2}>{r.titulo}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
