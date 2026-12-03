/**
 * ✏️  AQUÍ VIVE TODA LA LISTA.
 *
 * Para agregar, quitar o cambiar un regalo, edita el arreglo `regalos`.
 * - El orden del arreglo es el orden en la página (de mayor a menor precio).
 * - Cada regalo elige un `diseno`: 'opciones' | 'perfume' | 'coleccion' |
 *   'efectivo' | 'clasificado' | 'basico'. Si no sabes cuál usar, usa 'basico'.
 * - Las fotos van en /public/regalos. Ver README.md → "Cómo agregar un regalo".
 *
 * Fuente del contenido: "Wishlist Regalos.pdf" (diciembre 2026).
 */
import type { Foto, Regalo } from './tipos';

export const lista = {
  nombre: 'Cositas',
  numero: 22,
  /** Navidad y cumpleaños, el mismo día. */
  fecha: { anio: 2026, mes: 12, dia: 25 },
  url: 'https://lix-cb.github.io/',

  carta: {
    saludo: 'Holaaaa,',
    cuerpo:
      'como se viene Navidad y está difícil saber qué regalarme por Navidad o mi cumpleaños, hice esta lista de deseos.',
    acuerdo: 'Pónganse de acuerdo para no repetir regalo',
    acuerdoRemate: '😛',
    orden:
      'Los regalos están ordenados de mayor a menor precio, fíjense bien en la descripción porque hay unas cosas específicas.',
  },

  cierre: {
    titulo: 'Gracias',
    texto: 'por darse una vuelta por aquí. Nos vemos el 25.',
    posdata: '(y feliz Navidad, de paso)',
  },
};

// Portadas: Tienda Panini México (tomos 1 y 3–16) y Whakoom (tomo 2, misma edición).
const portadaSBR = (tomo: number): Foto | null => {
  if (tomo < 1 || tomo > 16) return null;
  const n = String(tomo).padStart(2, '0');
  return {
    src: `regalos/manga/sbr-${n}`,
    anchos: [180, 360],
    w: 360,
    h: 560,
    alt: `Portada del tomo ${tomo} de Steel Ball Run, edición Panini México`,
  };
};

export const regalos: Regalo[] = [
  {
    id: 'tenis',
    diseno: 'opciones',
    seccion: 'Calzado',
    titulo: 'Tenis Nike Blazer o Converse de bota',
    opciones: [
      {
        marca: 'Nike',
        modelo: 'Blazer Mid ’77 Vintage',
        detalle: 'en blanco y negro',
        precio: 2300,
        foto: {
          src: 'regalos/tenis/blazer',
          anchos: [600, 1000, 1400],
          w: 1524,
          h: 878,
          alt: 'Tenis Nike Blazer Mid ’77 Vintage blancos con la palomita negra',
          recorte: true,
        },
      },
      {
        marca: 'Converse',
        modelo: 'Chuck Taylor All Star Hi',
        detalle: 'negros, de bota',
        precio: 1940,
        foto: {
          src: 'regalos/tenis/converse',
          anchos: [600, 1000],
          w: 1081,
          h: 629,
          alt: 'Tenis Converse Chuck Taylor All Star de bota, negros con suela blanca',
          recorte: true,
        },
      },
    ],
    talla: '28.5 cm',
    notas: ['No hay fijón.', 'Los quiero para el diario.'],
    dondeConseguir: 'En cualquier tienda de su preferencia, ya sea',
    tiendas: ['Nike', 'Converse', 'Medrano', 'San Juan de Dios', 'etc.'],
  },

  {
    id: 'one-million',
    diseno: 'perfume',
    tema: 'oro',
    seccion: 'Perfumería',
    titulo: 'Perfume One Million',
    marca: 'Rabanne',
    producto: '1 Million',
    concentracion: 'Eau de Toilette',
    presentacion: { ideal: '200 mL', siNo: '100 mL' },
    fondo: '200',
    nota: 'si se puede de 200 mL, si no de 100 uwu',
    // Mercado Libre (el link de abajo: $2,160, con descuento $2,008) y otros vendedores;
    // 100 mL en Walmart / Bodega Aurrerá. Consultado en diciembre de 2026.
    precioAprox: [
      { presentacion: '200 mL', min: 1900, max: 2200 },
      { presentacion: '100 mL', min: 1300 },
    ],
    precioNota: 'en línea, diciembre 2026 · cambia según el vendedor',
    dondeConseguir:
      'En cualquier tienda departamental saldrá muy caro, mejor pídanlo en Mercado Libre con un vendedor verificado (Amora Beauty, The Fragance, etc).',
    aviso: 'Pídanle ayuda a René',
    enlaces: [
      {
        texto: 'Ver en Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/rabanne-one-million-tradicional-eau-de-toilette-200ml-para-hombre/p/MLM6072140?product_trigger_id=MLM20693097&pdp_filters=item_id%3AMLM3606893796&applied_product_filters=MLM20693097&picker=true&quantity=1',
      },
    ],
    foto: {
      src: 'regalos/perfumes/one-million',
      anchos: [300, 557],
      w: 557,
      h: 1432,
      alt: 'Botella dorada de Rabanne 1 Million Eau de Toilette, presentación de 200 mL',
      recorte: true,
    },
  },

  {
    id: 'halloween-man-x',
    diseno: 'perfume',
    tema: 'noche',
    seccion: 'Perfumería',
    titulo: 'Perfume Halloween Man X',
    marca: 'Halloween',
    producto: 'Man X',
    concentracion: 'Eau de Toilette',
    fondo: 'X',
    nota: 'Está **barato**, es el que uso del diario',
    // el link del PDF es la presentación de 125 mL; en Mercado Libre va de ~$740 a ~$900
    // (en Liverpool / Sears, precio de lista $1,650). Consultado en diciembre de 2026.
    presentacion: { ideal: '125 mL (la del link)' },
    precioAprox: [{ presentacion: '125 mL', min: 750, max: 900 }],
    precioNota: 'en Mercado Libre, diciembre 2026',
    dondeConseguir: 'Mercado Libre',
    enlaces: [
      {
        texto: 'Ver en Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/p/MLM17341468?pdp_filters=item_id:MLM5655761218#origin=share&sid=share&wid=MLM5655761218&action=copy',
      },
    ],
    foto: {
      src: 'regalos/perfumes/halloween-man-x',
      anchos: [240, 443],
      w: 443,
      h: 813,
      alt: 'Botella de Halloween Man X: tapa negra y vidrio azul oscuro que se aclara hacia abajo',
      recorte: true,
    },
    fotoCaja: {
      src: 'regalos/perfumes/halloween-man-x-caja',
      anchos: [400],
      w: 400,
      h: 400,
      alt: 'Caja negra de Halloween Man X con una X azul grande, junto a la botella',
      pie: 'Ojo: que diga MAN X',
    },
  },

  {
    id: 'steel-ball-run',
    diseno: 'coleccion',
    seccion: 'Lecturas',
    titulo: 'Manga Steel Ball Run',
    serie: 'Steel Ball Run',
    subtitulo: 'JoJo’s Bizarre Adventure · Parte 7',
    editorial: 'Panini',
    tomos: 16,
    faltan: [1, 4, 5, 6, 7, 9, 10, 11, 13],
    precios: [
      { donde: 'en tiendas Panini Comic', precio: 219 },
      { donde: 'en Mercado Libre', precio: 299 },
    ],
    precioIndice: '$219 c/u',
    nota: 'pueden buscar cualquiera que me falte',
    dondeConseguir: 'Mercado Libre (este link es del Vol. 5; pueden buscar cualquiera que me falte).',
    enlaces: [
      {
        texto: 'Ver el Vol. 5 en Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/p/MLM27293383?pdp_filters=item_id:MLM2001994133#origin=share&sid=share&wid=MLM2001994133&action=copy',
      },
    ],
    portada: portadaSBR,
  },

  {
    id: 'efectivo',
    diseno: 'efectivo',
    seccion: 'Finanzas',
    titulo: '500 o 1000 varos',
    remate: 'xD',
    montos: [500, 1000],
  },

  {
    id: 'mochila',
    diseno: 'clasificado',
    seccion: 'Clasificados',
    titulo: 'Mochila ergonómica para llevar mi laptop',
    encabezado: 'Se solicita',
    texto: 'Mochila ergonómica para llevar mi laptop.',
    informes: 'Informes: conmigo.',
    precioIndice: '—',
  },
];
