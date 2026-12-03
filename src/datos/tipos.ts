/**
 * Tipos de la lista. Normalmente no necesitas tocar este archivo:
 * edita `regalos.ts`. Aquí solo se describe qué campos acepta cada diseño.
 */

export type Foto = {
  /**
   * Ruta dentro de /public. Si usas `anchos`, va SIN extensión
   * (p. ej. 'regalos/tenis/blazer' → busca regalos/tenis/blazer-600.webp, -1000.webp…).
   * Si no usas `anchos`, pon la ruta completa (p. ej. 'regalos/mochila.jpg').
   */
  src: string;
  anchos?: number[];
  /** Tamaño original en pixeles (sirve para reservar el espacio y que nada brinque). */
  w: number;
  h: number;
  /** Descripción para lectores de pantalla y por si la foto no carga. */
  alt: string;
  /** true si la imagen no tiene fondo (PNG/WebP recortado). */
  recorte?: boolean;
};

export type Enlace = {
  texto: string;
  url: string;
};

type Comun = {
  /** Identificador para el link directo: lix-cb.github.io/#id */
  id: string;
  /** Sección de la "revista" (Calzado, Perfumería…). */
  seccion: string;
  titulo: string;
  /** Texto corto para la columna de precio del índice. Si no lo pones, se calcula solo. */
  precioIndice?: string;
  dondeConseguir?: string;
  enlaces?: Enlace[];
};

/** Un regalo con alternativas ("esto o esto"). */
export type RegaloOpciones = Comun & {
  diseno: 'opciones';
  opciones: {
    marca: string;
    modelo: string;
    detalle: string;
    precio?: number;
    talla?: string;
    foto?: Foto;
  }[];
  /** Talla que aplica a todas las opciones (se muestra una vez, bien visible). */
  talla?: string;
  /** Notas a mano (se ven escritas con pluma). */
  notas?: string[];
  tiendas?: string[];
};

/** Precio aproximado (cuando no hay uno fijo): un valor o un rango. */
export type PrecioAprox = {
  /** p. ej. '200 mL' */
  presentacion?: string;
  min: number;
  max?: number;
};

/** Un perfume (o cualquier objeto que merezca su propia "sesión de fotos"). */
export type RegaloPerfume = Comun & {
  diseno: 'perfume';
  /** Ambiente de color de la sección. */
  tema: 'oro' | 'noche';
  marca: string;
  producto: string;
  concentracion: string;
  presentacion?: { ideal: string; siNo?: string };
  precio?: number;
  /** Precios aproximados (el primero es el que sale en el índice). */
  precioAprox?: PrecioAprox[];
  /** De dónde salió el precio aproximado y cuándo. */
  precioNota?: string;
  /** Texto gigante decorativo detrás de la foto (p. ej. '200 mL' o 'X'). */
  fondo?: string;
  /** Acepta **círculo** y __subrayado__ de pluma. */
  nota?: string;
  /** Un recado importante, escrito grandote. */
  aviso?: string;
  foto?: Foto;
  /** Foto secundaria (p. ej. la caja) para reconocerlo en la tienda. */
  fotoCaja?: Foto & { pie: string };
};

/** Una colección con tomos/volúmenes que faltan. */
export type RegaloColeccion = Comun & {
  diseno: 'coleccion';
  serie: string;
  subtitulo: string;
  editorial: string;
  /** Cuántos tomos tiene la serie completa. */
  tomos: number;
  /** Los que me faltan. Los demás se muestran como "ya lo tengo". */
  faltan: number[];
  precios: { donde: string; precio: number }[];
  nota?: string;
  /** Devuelve la portada de un tomo (o null si no hay foto). */
  portada?: (tomo: number) => Foto | null;
};

/** Dinero en efectivo. */
export type RegaloEfectivo = Comun & {
  diseno: 'efectivo';
  montos: number[];
  remate?: string;
};

/** Algo sin modelo específico: se muestra como anuncio clasificado. */
export type RegaloClasificado = Comun & {
  diseno: 'clasificado';
  encabezado: string;
  texto: string;
  informes: string;
};

/** Diseño genérico: úsalo para regalos nuevos si no sabes cuál elegir. */
export type RegaloBasico = Comun & {
  diseno: 'basico';
  precio?: number;
  nota?: string;
  foto?: Foto;
};

export type Regalo =
  | RegaloOpciones
  | RegaloPerfume
  | RegaloColeccion
  | RegaloEfectivo
  | RegaloClasificado
  | RegaloBasico;
