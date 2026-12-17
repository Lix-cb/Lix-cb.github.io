import { categorias } from '../datos/categorias';
import { regalos } from '../datos/regalos';
import type { Categoria, Foto, Precio, Regalo } from '../datos/tipos';

const pesos = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });

/** 2300 → "$2,300" */
export const dinero = (n: number) => `$${pesos.format(n)}`;

/** { min: 1900, max: 2200 } → "$1,900–2,200" */
export const rango = (p: Pick<Precio, 'min' | 'max'>) =>
  p.max != null && p.max !== p.min ? `${dinero(p.min)}–${pesos.format(p.max)}` : dinero(p.min);

/** Ruta pública respetando `base` de Vite. */
export const ruta = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

/** src + srcset de una Foto. */
export function fuentes(foto: Foto) {
  if (!foto.anchos?.length) return { src: ruta(foto.src), srcSet: undefined };
  const ordenados = [...foto.anchos].sort((a, b) => a - b);
  return {
    src: ruta(`${foto.src}-${ordenados[ordenados.length - 1]}.webp`),
    srcSet: ordenados.map((a) => `${ruta(`${foto.src}-${a}.webp`)} ${a}w`).join(', '),
  };
}

export const numero2 = (n: number) => String(n).padStart(2, '0');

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

/* ── precios ──────────────────────────────────────────────── */

const maxDe = (p?: Precio[]) => (p?.length ? Math.max(...p.map((x) => x.max ?? x.min)) : 0);

/** El número que se usa para ordenar (de mayor a menor). */
export function precioOrden(r: Regalo): number {
  if (r.ordenPrecio != null) return r.ordenPrecio;
  switch (r.tipo) {
    case 'producto':
      return maxDe(r.producto.precios);
    case 'opciones':
      return Math.max(0, ...r.opciones.map((o) => maxDe(o.precios)));
    case 'coleccion':
      return Math.max(...r.precios.map((p) => p.precio));
    case 'efectivo':
      return Math.max(...r.montos);
    default:
      return 0;
  }
}

/** Precio corto para el índice. */
export function precioCorto(r: Regalo): string {
  switch (r.tipo) {
    case 'producto': {
      const p = r.producto.precios?.[0];
      return p ? `${p.aprox ? '≈ ' : ''}${rango(p)}` : '—';
    }
    case 'opciones': {
      const ps = r.opciones.flatMap((o) => o.precios ?? []);
      if (!ps.length) return '—';
      const min = Math.min(...ps.map((p) => p.min));
      const max = Math.max(...ps.map((p) => p.max ?? p.min));
      return `${ps.some((p) => p.aprox) ? '≈ ' : ''}${rango({ min, max })}`;
    }
    case 'coleccion':
      return `${dinero(Math.min(...r.precios.map((p) => p.precio)))} c/u`;
    case 'efectivo':
      return r.montos.map(dinero).join(' o ');
    default:
      return '—';
  }
}

/* ── orden y secciones ────────────────────────────────────── */

/** Todos los regalos, del más caro al más barato (los sin precio al final). */
export const regalosOrdenados: Regalo[] = [...regalos]
  .map((r, i) => ({ r, i }))
  .sort((a, b) => precioOrden(b.r) - precioOrden(a.r) || a.i - b.i)
  .map(({ r }) => r);

export type Seccion = { categoria: Categoria; regalos: Regalo[]; numero: number };

/** Secciones con regalos, ordenadas por su regalo más caro. */
export const secciones: Seccion[] = (() => {
  const conocidas = new Map(categorias.map((c) => [c.id, c]));
  const grupos = new Map<string, Regalo[]>();
  for (const r of regalosOrdenados) {
    if (!grupos.has(r.categoria)) grupos.set(r.categoria, []);
    grupos.get(r.categoria)!.push(r);
  }
  return [...grupos.entries()]
    .map(([id, rs]) => ({
      // una categoría que no existe en categorias.ts sale con el diseño genérico
      categoria: conocidas.get(id) ?? { id, nombre: id[0].toUpperCase() + id.slice(1), diseno: 'catalogo' as const },
      regalos: rs,
    }))
    .sort((a, b) => precioOrden(b.regalos[0]) - precioOrden(a.regalos[0]))
    .map((s, i) => ({ ...s, numero: i + 1 }));
})();

export const seccionDe = (r: Regalo) => secciones.find((s) => s.categoria.id === r.categoria)!;

/** Reemplaza {faltan}, {tomos} (tomo/tomos) y {regalos} con datos reales de la categoría. */
export function conMarcadores(texto: string, rs: Regalo[]) {
  const faltan = rs.reduce((n, r) => n + (r.tipo === 'coleccion' ? r.faltan.length : 0), 0);
  return texto
    .replaceAll('{faltan}', String(faltan))
    .replaceAll('{tomos}', faltan === 1 ? 'tomo' : 'tomos')
    .replaceAll('{regalos}', String(rs.length));
}

/** Foto representativa de un regalo (índice, portada). */
export function fotoDe(r: Regalo): Foto | null {
  switch (r.tipo) {
    case 'producto':
      return r.producto.foto ?? null;
    case 'opciones':
      return r.opciones.find((o) => o.foto)?.foto ?? null;
    case 'coleccion':
      return r.portada?.(r.prioridad?.[0] ?? r.faltan[0]) ?? null;
    default:
      return null;
  }
}

export const buscar = (id: string) => regalos.find((r) => r.id === id);
