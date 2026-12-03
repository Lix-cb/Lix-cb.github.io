import type { Foto, PrecioAprox, Regalo } from '../datos/tipos';

const pesos = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });

/** 2300 → "$2,300" */
export const dinero = (n: number) => `$${pesos.format(n)}`;

/** { min: 1900, max: 2200 } → "$1,900 – 2,200" */
export const rango = (p: PrecioAprox) =>
  p.max != null && p.max !== p.min ? `${dinero(p.min)} – ${pesos.format(p.max)}` : dinero(p.min);

/** Ruta pública respetando `base` de Vite. */
export const ruta = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

/** srcset para una Foto. */
export function fuentes(foto: Foto) {
  if (!foto.anchos?.length) return { src: ruta(foto.src), srcSet: undefined };
  const ordenados = [...foto.anchos].sort((a, b) => a - b);
  return {
    src: ruta(`${foto.src}-${ordenados[ordenados.length - 1]}.webp`),
    srcSet: ordenados.map((a) => `${ruta(`${foto.src}-${a}.webp`)} ${a}w`).join(', '),
  };
}

/** Texto de la columna "precio" del índice. */
export function precioIndice(r: Regalo): string {
  if (r.precioIndice) return r.precioIndice;
  switch (r.diseno) {
    case 'opciones': {
      const ps = r.opciones.map((o) => o.precio).filter((p): p is number => p != null);
      if (!ps.length) return '—';
      const [min, max] = [Math.min(...ps), Math.max(...ps)];
      return min === max ? dinero(min) : `${dinero(min)} – ${dinero(max).slice(1)}`;
    }
    case 'efectivo':
      return r.montos.map(dinero).join(' o ');
    case 'coleccion':
      return `${dinero(Math.min(...r.precios.map((p) => p.precio)))} c/u`;
    case 'perfume':
      if (r.precio != null) return dinero(r.precio);
      return r.precioAprox?.length ? `≈ ${rango(r.precioAprox[0])}` : '—';
    case 'basico':
      return r.precio != null ? dinero(r.precio) : '—';
    default:
      return '—';
  }
}

/** "1, 4, 5 y 13" */
export function enumerar(xs: (string | number)[]) {
  if (xs.length < 2) return xs.join('');
  return `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`;
}

/** Días que faltan para una fecha (en la zona horaria de quien visita). */
export function diasPara({ anio, mes, dia }: { anio: number; mes: number; dia: number }, hoy = new Date()) {
  const meta = new Date(anio, mes - 1, dia);
  const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return Math.round((meta.getTime() - inicio.getTime()) / 86_400_000);
}

export const numero2 = (n: number) => String(n).padStart(2, '0');
