/**
 * Piezas compartidas por todas las secciones: link de tienda con sello
 * de "original", bloque de precio, ficha, cabecera de sección y marcas de pluma.
 */
import { useId, type ReactNode } from 'react';
import type { Enlace, Precio } from '../datos/tipos';
import { lista } from '../datos/regalos';
import { numero2, rango, type Seccion } from '../lib/util';
import { Rodear, Subrayar } from './pluma/Pluma';
import s from './comun.module.css';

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
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

/** Sello holográfico de autenticidad (como el de las cajas originales). */
export function SelloOriginal({ className = '', texto = 'ORIGINAL · LINK DIRECTO · ' }: { className?: string; texto?: string }) {
  const id = `sello${useId().replace(/:/g, '')}`;
  return (
    <span className={`${s.sello} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <defs>
          <path id={id} d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
        </defs>
        <text className={s.selloTexto}>
          <textPath href={`#${id}`} textLength="226">
            {texto.repeat(2)}
          </textPath>
        </text>
        <path d="M37 51 l9 9 l18 -20" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Link a tienda: boleto grande con sello, fácil de tocar con el pulgar. */
export function EnlaceTienda({ enlace }: { enlace: Enlace }) {
  return (
    <a className={s.tienda} href={enlace.url} target="_blank" rel="noopener noreferrer">
      <SelloOriginal className={s.tiendaSello} />
      <span className={s.tiendaCuerpo}>
        <span className={s.tiendaTexto}>{enlace.texto ?? `Ver en ${enlace.tienda}`}</span>
        <span className={`micro ${s.tiendaDominio}`}>
          {dominio(enlace.url)} · link directo
        </span>
        {enlace.nota && <span className={s.tiendaNota}>{enlace.nota}</span>}
      </span>
      <FlechaSale className={s.tiendaFlecha} />
      <span className="sr-only">(se abre en otra pestaña)</span>
    </a>
  );
}

export function Enlaces({ enlaces }: { enlaces?: Enlace[] }) {
  if (!enlaces?.length) return null;
  return (
    <div className={s.enlaces}>
      {enlaces.map((e) => (
        <EnlaceTienda key={e.url} enlace={e} />
      ))}
    </div>
  );
}

/** Para coordinarse: WhatsApp con mensaje listo para el grupo de la familia. */
export function AvisarGrupo({ id, titulo }: { id: string; titulo: string }) {
  const texto = `¡Yo me encargo de este regalo! 🙋 ${titulo}\n(para que nadie más lo compre)\n${lista.url}#${id}`;
  return (
    <a className={s.avisar} href={`https://wa.me/?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener noreferrer">
      <span className={s.avisarPregunta}>¿Tú lo vas a regalar?</span>
      <span className={s.avisarAccion}>
        Avísale al grupo <FlechaSale />
      </span>
      <span className="sr-only">(abre WhatsApp con un mensaje listo para enviar)</span>
    </a>
  );
}

/** Precio(s) con su contexto: aproximado, variable, de dónde salió. */
export function BloquePrecio({ precios, className = '' }: { precios?: Precio[]; className?: string }) {
  if (!precios?.length) return null;
  const nota = precios.find((p) => p.variable)?.variable;
  const fuente = precios.find((p) => p.fuente)?.fuente;
  const aprox = precios.some((p) => p.aprox);
  return (
    <div className={`${s.precio} ${className}`}>
      <span className={`micro ${s.precioRubro}`}>{aprox ? 'Precio aprox.' : 'Precio'}</span>
      {precios.map((p, i) => (
        <span key={i} className={s.precioLinea}>
          <span className={`${s.precioCifra} num`}>
            {p.aprox && <span className={s.precioAprox}>≈</span>}
            {rango(p)}
          </span>
          {p.etiqueta && <span className={s.precioEtiqueta}>{p.etiqueta}</span>}
        </span>
      ))}
      {nota && <span className={s.precioVariable}>⚠ {nota}</span>}
      {fuente && <span className={`micro ${s.precioFuente}`}>{fuente}</span>}
    </div>
  );
}

/** Ficha técnica (lista de datos verificables). */
export function Ficha({ datos, className = '' }: { datos: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={`${s.ficha} ${className}`}>
      {datos.map(([k, v]) => (
        <div key={k} className={s.fichaFila}>
          <dt className="micro">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Talla en etiqueta de caja. */
export function Talla({ talla, nota }: { talla: string; nota?: string }) {
  return (
    <p className={s.talla}>
      <span className={`micro ${s.tallaRubro}`}>Talla</span>
      <strong className={`${s.tallaValor} num`}>{talla}</strong>
      {nota && <span className={s.tallaNota}>{nota}</span>}
    </p>
  );
}

/**
 * Cabecera de sección: número de página gigante, nombre en español
 * y su traducción al japonés, como abren las secciones en las revistas.
 */
export function CabeceraSeccion({
  seccion,
  total,
  extra,
  className = '',
}: {
  seccion: Seccion;
  total: number;
  extra?: ReactNode;
  className?: string;
}) {
  const c = seccion.categoria;
  return (
    <header className={`${s.cabecera} ${className}`}>
      <p className={`micro ${s.cabeceraFranja}`}>
        <span>Cositas No.{lista.numero}</span>
        <span>
          Sección {numero2(seccion.numero)}/{numero2(total)}
        </span>
      </p>
      <div className={s.cabeceraCuerpo}>
        <span className={`${s.cabeceraNum} num`} aria-hidden="true">
          {numero2(seccion.numero)}
        </span>
        <h2 className={s.cabeceraTitulo} id={`seccion-${c.id}-titulo`}>
          {c.nombre}
          {c.japones && (
            <span className={s.cabeceraJp} lang="ja">
              {c.japones}
            </span>
          )}
        </h2>
      </div>
      {c.bajada && <p className={s.cabeceraBajada}>{c.bajada}</p>}
      {extra}
    </header>
  );
}

/**
 * Marcas de pluma dentro de un texto:
 *   **palabra** → encerrada en un círculo · __palabra__ → subrayada
 */
export function conMarcas(texto: string, semilla = 1): ReactNode[] {
  return texto.split(/(\*\*[^*]+\*\*|__[^_]+__)/g).map((p, i) => {
    if (p.startsWith('**'))
      return (
        <Rodear key={i} semilla={semilla + i} holgura={0.16}>
          {p.slice(2, -2)}
        </Rodear>
      );
    if (p.startsWith('__'))
      return (
        <Subrayar key={i} semilla={semilla + i}>
          {p.slice(2, -2)}
        </Subrayar>
      );
    return p;
  });
}

export const sinMarcas = (t: string) => t.replace(/\*\*|__/g, '');
