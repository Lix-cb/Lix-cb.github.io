/**
 * Tipos de la lista. Normalmente no necesitas tocar este archivo:
 * el contenido se edita en `regalos.ts` y `categorias.ts`.
 */

export type Foto = {
  /**
   * Ruta dentro de /public. Con `anchos`, va SIN extensión
   * (p. ej. 'regalos/tenis/blazer' → regalos/tenis/blazer-600.webp, -1000.webp…).
   * Sin `anchos`, la ruta completa (p. ej. 'regalos/algo.jpg').
   */
  src: string;
  anchos?: number[];
  /** Tamaño original en pixeles (reserva el espacio para que nada brinque). */
  w: number;
  h: number;
  alt: string;
  /** true si la imagen no tiene fondo (PNG/WebP recortado). */
  recorte?: boolean;
};

/** Un link de compra. Se muestra grande, con el sello de "original". */
export type Enlace = {
  url: string;
  /** Nombre de la tienda: 'Mercado Libre', 'StockX'… */
  tienda: string;
  /** Texto del botón. Por defecto: "Ver en {tienda}". */
  texto?: string;
  /** Aclaración corta bajo el botón (p. ej. "ya trae la talla 28.5"). */
  nota?: string;
};

/** Un precio de referencia en pesos. */
export type Precio = {
  min: number;
  max?: number;
  /** Se muestra con "≈" y la palabra "aprox." */
  aprox?: boolean;
  /** p. ej. '200 mL' o 'c/u' */
  etiqueta?: string;
  /** Si el precio cambia mucho (StockX), explica por qué. */
  variable?: string;
  /** De dónde salió y cuándo. */
  fuente?: string;
};

export type Producto = {
  marca: string;
  modelo: string;
  /** Color, versión, presentación… */
  variante?: string;
  /** Código de estilo / modelo (aparece como dato técnico). */
  codigo?: string;
  foto?: Foto;
  precios?: Precio[];
  /** Datos verificables del producto (se muestran como ficha). */
  specs?: string[];
  /** Llamadas numeradas sobre la foto: x, y en % de la foto. */
  puntos?: { x: number; y: number; texto: string }[];
};

type Comun = {
  /** Identificador para el link directo: lix-cb.github.io/#id (¡no cambiar los que ya existen!) */
  id: string;
  /** id de una categoría de `categorias.ts` */
  categoria: string;
  titulo: string;
  /** Notas a mano (con **círculo** y __subrayado__ de pluma). */
  notas?: string[];
  dondeConseguir?: string;
  tiendas?: string[];
  enlaces?: Enlace[];
  /** Fuerza el precio usado para ordenar (si no, se calcula). */
  ordenPrecio?: number;
};

/** Un producto (lo más común). */
export type RegaloProducto = Comun & {
  tipo: 'producto';
  producto: Producto;
  talla?: string;
  /** Tallas por prenda (ropa): [{ prenda: 'Camisa', talla: 'XXL' }, …] */
  tallas?: { prenda: string; talla: string }[];
  presentacion?: { ideal: string; siNo?: string };
  /** Texto gigante decorativo (p. ej. '200' o 'X'). */
  fondo?: string;
  /** Un recado importante, en sticker. */
  aviso?: string;
  /** Una cita textual (sale grande). */
  cita?: string;
  /** Foto secundaria para reconocerlo en la tienda (p. ej. la caja). */
  fotoExtra?: Foto & { pie: string };
};

/** "Esto o esto" (cualquiera de los dos sirve). */
export type RegaloOpciones = Comun & {
  tipo: 'opciones';
  opciones: Producto[];
  talla?: string;
};

/** Una colección con tomos que faltan. */
export type RegaloColeccion = Comun & {
  tipo: 'coleccion';
  serie: string;
  serieJapones?: string;
  subtitulo: string;
  editorial: string;
  tomos: number;
  faltan: number[];
  /** De los que faltan, los que más urgen. */
  prioridad?: number[];
  motivoPrioridad?: string;
  precios: { donde: string; precio: number }[];
  portada?: (tomo: number) => Foto | null;
};

/** Dinero. */
export type RegaloEfectivo = Comun & {
  tipo: 'efectivo';
  montos: number[];
  remate?: string;
};

/** Algo sin modelo específico (sale como anuncio / plano técnico). */
export type RegaloClasificado = Comun & {
  tipo: 'clasificado';
  encabezado: string;
  texto: string;
  informes: string;
  /** Lo que sí o sí debe tener (sale como anotaciones del plano). */
  requisitos?: string[];
};

export type Regalo = RegaloProducto | RegaloOpciones | RegaloColeccion | RegaloEfectivo | RegaloClasificado;

/** Cómo se diseña cada sección. 'catalogo' es el genérico para categorías nuevas. */
export type DisenoSeccion =
  | 'calzado'
  | 'audio'
  | 'perfumes'
  | 'tecnologia'
  | 'ropa'
  | 'lecturas'
  | 'finanzas'
  | 'clasificados'
  | 'catalogo';

export type Categoria = {
  /** Ancla de la sección: lix-cb.github.io/#seccion-{id} */
  id: string;
  nombre: string;
  /** Nombre en japonés (como las revistas que traen el título traducido). */
  japones?: string;
  diseno: DisenoSeccion;
  /** Frase corta bajo el título de la sección. */
  bajada?: string;
  /** Aviso grande al inicio de la sección. */
  aviso?: { titulo: string; texto: string; detalle?: string };
  /**
   * Línea de portada. Acepta marcadores que se calculan solos:
   * {faltan} tomos que faltan · {tomos} "tomo"/"tomos" · {regalos} cuántos regalos hay en la categoría
   */
  portada?: { etiqueta: string; texto: string };
};
