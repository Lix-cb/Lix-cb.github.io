import type { ReactNode } from 'react';
import { numero2 } from '../../lib/util';
import { Rodear, Subrayar } from '../pluma/Pluma';
import s from './comunes.module.css';

/** Cabeza de sección: número grande + nombre de sección + paginación. */
export function Folio({ n, total, seccion }: { n: number; total: number; seccion: string }) {
  return (
    <p className={s.folio}>
      <span className={`${s.folioNum} num`} aria-hidden="true">
        {numero2(n)}
      </span>
      <span className={`etiqueta ${s.folioSeccion}`}>{seccion}</span>
      <span className={`etiqueta num ${s.folioPagina}`}>
        <span className="sr-only">Regalo </span>
        {n} de {total}
      </span>
    </p>
  );
}

/** Ficha técnica: pares etiqueta / valor. */
export function Ficha({ filas, className = '' }: { filas: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={`${s.ficha} ${className}`}>
      {filas.map(([k, v]) => (
        <div key={k} className={s.fichaFila}>
          <dt className="etiqueta">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Marcas de pluma dentro de un texto:
 *   **palabra**  → encerrada en un círculo
 *   __palabra__  → subrayada
 */
export function conMarcas(texto: string, semilla = 1): ReactNode[] {
  const partes = texto.split(/(\*\*[^*]+\*\*|__[^_]+__)/g);
  return partes.map((p, i) => {
    if (p.startsWith('**')) return <Rodear key={i} semilla={semilla + i} holgura={0.16}>{p.slice(2, -2)}</Rodear>;
    if (p.startsWith('__')) return <Subrayar key={i} semilla={semilla + i}>{p.slice(2, -2)}</Subrayar>;
    return p;
  });
}

/** Quita las marcas de pluma (para textos planos, alt, WhatsApp…). */
export const sinMarcas = (t: string) => t.replace(/\*\*|__/g, '');
