import type { Enlace } from '../datos/tipos';
import { lista } from '../datos/regalos';
import s from './enlaces.module.css';

const dominio = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

/** Flechita impresa (no depende de que la tipografía tenga ↗). */
export function FlechaSale({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" />
    </svg>
  );
}

/** Link a tienda: franja ancha, fácil de tocar con el pulgar. */
export function EnlaceTienda({ enlace }: { enlace: Enlace }) {
  return (
    <a className={s.tienda} href={enlace.url} target="_blank" rel="noopener noreferrer">
      <span className={s.tiendaTexto}>{enlace.texto}</span>
      <span className={s.tiendaDominio}>{dominio(enlace.url)}</span>
      <FlechaSale className={s.tiendaFlecha} />
      <span className="sr-only">(se abre en otra pestaña)</span>
    </a>
  );
}

/** Para coordinarse: abre WhatsApp con un mensaje listo para el grupo de la familia. */
export function AvisarGrupo({ id, titulo }: { id: string; titulo: string }) {
  const texto = `¡Yo me encargo de este regalo! 🙋 ${titulo}\n(para que nadie más lo compre)\n${lista.url}#${id}`;
  return (
    <a
      className={s.avisar}
      href={`https://wa.me/?text=${encodeURIComponent(texto)}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={s.avisarPregunta}>¿Tú lo vas a regalar?</span>
      <span className={s.avisarAccion}>
        Avísale al grupo
        <FlechaSale />
      </span>
      <span className="sr-only">(abre WhatsApp con un mensaje listo para enviar)</span>
    </a>
  );
}
