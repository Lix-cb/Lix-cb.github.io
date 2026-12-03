import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Foto as TFoto } from '../datos/tipos';
import { fuentes } from '../lib/util';
import s from './foto.module.css';

type Props = {
  foto: TFoto;
  /** atributo `sizes` para que el navegador elija el archivo justo */
  sizes: string;
  prioridad?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * Imagen con estados: cargando (se "revela"), lista, o error
 * (en vez de un ícono roto, una nota a mano diciendo qué iba ahí).
 */
export function Foto({ foto, sizes, prioridad = false, className = '', style }: Props) {
  const [estado, setEstado] = useState<'cargando' | 'lista' | 'error'>('cargando');
  const ref = useRef<HTMLImageElement>(null);
  const { src, srcSet } = fuentes(foto);

  // Si la imagen cargó antes de hidratar, onLoad de React no se dispara:
  // revisamos a mano, escuchamos el evento nativo y, por si acaso, a los 4 s
  // la mostramos sí o sí (ningún navegador raro debe dejarla invisible).
  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    const lista = () => setEstado(img.naturalWidth > 0 ? 'lista' : 'error');
    const falla = () => setEstado('error');
    if (img.complete) lista();
    img.addEventListener('load', lista);
    img.addEventListener('error', falla);
    const red = window.setTimeout(() => setEstado((e) => (e === 'cargando' ? 'lista' : e)), 4000);
    return () => {
      img.removeEventListener('load', lista);
      img.removeEventListener('error', falla);
      window.clearTimeout(red);
    };
  }, []);

  return (
    <span
      className={`${s.foto} ${foto.recorte ? s.recorte : s.plana} ${className}`}
      data-estado={estado}
      style={{ aspectRatio: `${foto.w} / ${foto.h}`, ...style }}
    >
      {estado !== 'error' ? (
        <img
          ref={ref}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={foto.w}
          height={foto.h}
          alt={foto.alt}
          loading={prioridad ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={prioridad ? 'high' : 'auto'}
          onLoad={() => setEstado('lista')}
          onError={() => setEstado('error')}
          draggable={false}
        />
      ) : (
        <span className={s.falta} role="img" aria-label={foto.alt}>
          <span className={s.faltaTexto}>(aquí iba una foto: {foto.alt.toLowerCase()})</span>
        </span>
      )}
    </span>
  );
}
