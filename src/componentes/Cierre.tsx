import { useRef } from 'react';
import { useVisto } from '../lib/movimiento';
import { lista } from '../datos/regalos';
import { FlechaSale } from './Enlaces';
import { Nota } from './pluma/Pluma';
import s from './cierre.module.css';

function Continuara() {
  const ref = useRef<HTMLDivElement>(null);
  // se observa la caja quieta; la flecha entra deslizándose dentro de ella
  const visto = useVisto(ref, 0.6);
  return (
    <div ref={ref} className={s.continuaraCaja} data-visto={visto}>
      <div className={s.continuara}>
        <svg viewBox="0 0 300 64" aria-hidden="true">
          <path d="M4 32 L40 4 L40 18 L296 18 L296 46 L40 46 L40 60 Z" fill="currentColor" />
        </svg>
        <span className={s.continuaraTexto}>
          To Be Continued
          <span className="sr-only"> — capítulo {lista.numero + 1} el próximo año</span>
        </span>
      </div>
    </div>
  );
}

export function Cierre() {
  const c = lista.cierre;
  const mensaje = `Les paso la lista de deseos para el 25 🎁 (Navidad + cumpleaños). Pónganse de acuerdo para no repetir regalo:\n${lista.url}`;
  return (
    <footer className={s.cierre} id="cierre">
      <div className={`pliego ${s.rejilla}`}>
        <h2 className={s.gracias}>{c.titulo}</h2>
        <div className={s.texto}>
          <p className={s.parrafo}>{c.texto}</p>
          <Nota como="p" className={s.posdata} giro={-3} retraso={0.3}>
            {c.posdata}
          </Nota>

          <a
            className={s.compartir}
            href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={s.compartirPregunta}>¿Ya se pusieron de acuerdo?</span>
            <span className={s.compartirAccion}>
              Mandar la lista al grupo de la familia <FlechaSale />
            </span>
            <span className="sr-only">(abre WhatsApp)</span>
          </a>
        </div>

        <dl className={s.colofon}>
          <div>
            <dt className="etiqueta">Edición</dt>
            <dd>
              {lista.nombre} Nº {lista.numero}. Edición única, diciembre de {lista.fecha.anio}. Hecha en casa para la
              familia. Tiraje: un ejemplar (y un link).
            </dd>
          </div>
          <div>
            <dt className="etiqueta">Fotografía de producto</dt>
            <dd>Nike, Converse México, Panini México, Lookfantastic, Perfumes Club y Druni.</dd>
          </div>
          <div>
            <dt className="etiqueta">Tipografía</dt>
            <dd>Fraunces, Archivo, Shantell Sans y Rye.</dd>
          </div>
        </dl>

        <Continuara />
      </div>
    </footer>
  );
}
