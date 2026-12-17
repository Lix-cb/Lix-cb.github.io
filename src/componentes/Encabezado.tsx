import { useEffect, useState } from 'react';
import { lista } from '../datos/regalos';
import { numero2, secciones } from '../lib/util';
import s from './encabezado.module.css';

/**
 * Cornisa de revista: aparece al pasar la portada y dice en qué
 * sección vas. Un toque y regresas al índice.
 */
export function Encabezado() {
  const [visible, setVisible] = useState(false);
  const [actual, setActual] = useState<number | null>(null);

  useEffect(() => {
    const portada = document.getElementById('portada');
    const ioPortada = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), {
      rootMargin: '-30% 0px 0px 0px',
    });
    if (portada) ioPortada.observe(portada);

    const banda = { rootMargin: '-45% 0px -50% 0px' };
    const els = secciones.map((sec) => document.getElementById(`seccion-${sec.categoria.id}`));
    const ioSec = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) setActual(els.indexOf(e.target as HTMLElement));
    }, banda);
    els.forEach((el) => el && ioSec.observe(el));

    // en la carta, el índice y el cierre no se muestra sección
    const ioFuera = new IntersectionObserver((entradas) => entradas.some((e) => e.isIntersecting) && setActual(null), banda);
    for (const id of ['indice', 'cierre', 'carta']) {
      const el = document.getElementById(id);
      if (el) ioFuera.observe(el);
    }
    return () => {
      ioPortada.disconnect();
      ioSec.disconnect();
      ioFuera.disconnect();
    };
  }, []);

  const sec = actual != null ? secciones[actual] : null;

  return (
    <div className={s.cornisa} data-visible={visible} aria-hidden={!visible}>
      <div className={`pliego ${s.dentro}`}>
        <a href="#portada" className={s.marca} tabIndex={visible ? 0 : -1}>
          {lista.nombre.toUpperCase()}
          <span className={s.marcaNum}>No.{lista.numero}</span>
        </a>
        <span className={`micro ${s.donde}`} aria-live="off">
          {sec && (
            <>
              <span className="num">
                {numero2(sec.numero)}/{numero2(secciones.length)}
              </span>{' '}
              {sec.categoria.nombre}
              {sec.categoria.japones && <span className={s.dondeJp}> {sec.categoria.japones}</span>}
            </>
          )}
        </span>
        <a href="#indice" className={s.aIndice} tabIndex={visible ? 0 : -1}>
          <span lang="ja">目次</span> Índice
        </a>
      </div>
    </div>
  );
}
