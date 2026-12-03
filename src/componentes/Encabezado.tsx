import { useEffect, useState } from 'react';
import { lista, regalos } from '../datos/regalos';
import { numero2 } from '../lib/util';
import s from './encabezado.module.css';

/**
 * Cornisa (running header) de revista: aparece al pasar la portada
 * y dice en qué página/regalo vas. Un toque y regresas al índice.
 */
export function Encabezado() {
  const [visible, setVisible] = useState(false);
  const [actual, setActual] = useState<number | null>(null);

  useEffect(() => {
    const portada = document.getElementById('portada');
    const ioPortada = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), {
      rootMargin: '-35% 0px 0px 0px',
    });
    if (portada) ioPortada.observe(portada);

    const secciones = regalos.map((r) => document.getElementById(r.id)).filter((x): x is HTMLElement => !!x);
    const ioSec = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActual(secciones.indexOf(e.target as HTMLElement));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    secciones.forEach((el) => ioSec.observe(el));
    // en la carta, el índice y el cierre no se muestra número de regalo
    const ioIndice = new IntersectionObserver(
      (entradas) => entradas.some((e) => e.isIntersecting) && setActual(null),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of ['indice', 'cierre']) {
      const el = document.getElementById(id);
      if (el) ioIndice.observe(el);
    }

    return () => {
      ioPortada.disconnect();
      ioSec.disconnect();
      ioIndice.disconnect();
    };
  }, []);

  const r = actual != null ? regalos[actual] : null;

  return (
    <div className={s.cornisa} data-visible={visible} aria-hidden={!visible}>
      <div className={`pliego ${s.dentro}`}>
        <a href="#portada" className={s.marca} tabIndex={visible ? 0 : -1}>
          {lista.nombre} <span className="num">Nº {lista.numero}</span>
        </a>
        <span className={`etiqueta ${s.donde}`} aria-live="off">
          {r ? (
            <>
              <span className="num">
                {numero2((actual ?? 0) + 1)}/{numero2(regalos.length)}
              </span>{' '}
              {r.seccion}
            </>
          ) : null}
        </span>
        <a href="#indice" className={`etiqueta ${s.aIndice}`} tabIndex={visible ? 0 : -1}>
          Índice
        </a>
      </div>
    </div>
  );
}
