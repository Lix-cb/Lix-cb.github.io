/**
 * ✏️  AQUÍ VIVE TODA LA LISTA.
 *
 * Para agregar un regalo: copia uno parecido, cámbiale el `id` y los datos,
 * y elige su `categoria` (ver categorias.ts). No hay que tocar componentes:
 * - el índice se ordena solo, de mayor a menor precio;
 * - las secciones también (primero la del regalo más caro);
 * - los conteos ("7 tomos", "N regalos") se calculan solos.
 *
 * Fotos en /public/regalos (ver README → "Cómo agregar un regalo").
 * Precios consultados en diciembre de 2026 (fuentes en el README).
 */
import type { Foto, Regalo } from './tipos';

export const lista = {
  nombre: 'Cositas',
  nombreJapones: 'コシタス',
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

  /** Recomendación general para toda la lista. */
  originales: {
    titulo: 'Originales, porfa',
    texto:
      'Les dejé los links precisamente para que puedan encontrar los productos originales. Si los compran en otro lugar, nomás asegúrense de que sean originales, porfa :)',
  },

  cierre: {
    titulo: 'Gracias',
    japones: 'ありがとう',
    texto: 'por darse una vuelta por aquí. Nos vemos el 25.',
    posdata: '(y feliz Navidad, de paso)',
  },
};

const TALLA = '28.5 cm';
const NOTA_STOCKX = 'Ya trae seleccionada la talla 28.5 (US 10.5)';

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
  /* ── CALZADO ─────────────────────────────────────────────── */
  {
    id: 'jordan-1-unc-reimagined',
    categoria: 'calzado',
    tipo: 'producto',
    titulo: 'Air Jordan 1 Retro High OG UNC Reimagined',
    talla: TALLA,
    producto: {
      marca: 'Jordan',
      modelo: 'Air Jordan 1 Retro High OG',
      variante: 'UNC Reimagined',
      codigo: 'DZ5485-402',
      specs: ['Azul University Blue con blanco hueso (Sail)', 'Estilo DZ5485-402 (sirve para checar que sean originales)'],
      precios: [
        {
          min: 3900,
          max: 5500,
          aprox: true,
          variable: 'En StockX cambia según la talla y el día',
          fuente: 'tiendas de sneakers en México, dic 2026',
        },
      ],
      foto: {
        src: 'regalos/tenis/jordan-unc-reimagined',
        anchos: [600, 1000, 1260],
        w: 1261,
        h: 772,
        alt: 'Tenis Air Jordan 1 High OG UNC Reimagined: azul cielo con blanco hueso y suela color crema',
        recorte: true,
      },
    },
    enlaces: [
      {
        tienda: 'StockX',
        url: 'https://stockx.com/es-mx/air-jordan-1-retro-high-og-unc-reimagined?size=10.5',
        nota: NOTA_STOCKX,
      },
    ],
  },
  {
    id: 'jordan-1-green-glow',
    categoria: 'calzado',
    tipo: 'producto',
    titulo: 'Air Jordan 1 Retro High OG Green Glow',
    talla: TALLA,
    producto: {
      marca: 'Jordan',
      modelo: 'Air Jordan 1 Retro High OG',
      variante: 'Green Glow',
      codigo: 'DZ5485-130',
      specs: ['Blanco, negro y verde menta (Green Glow)', 'Estilo DZ5485-130 (sirve para checar que sean originales)'],
      precios: [
        {
          min: 2400,
          max: 4000,
          aprox: true,
          variable: 'En StockX cambia según la talla y el día',
          fuente: 'tiendas de sneakers en México, dic 2026',
        },
      ],
      foto: {
        src: 'regalos/tenis/jordan-green-glow',
        anchos: [600, 1000, 1400],
        w: 1481,
        h: 799,
        alt: 'Tenis Air Jordan 1 High OG Green Glow: blancos con negro y verde menta',
        recorte: true,
      },
    },
    enlaces: [
      {
        tienda: 'StockX',
        url: 'https://stockx.com/es-mx/air-jordan-1-retro-high-og-green-glow?size=10.5',
        nota: NOTA_STOCKX,
      },
    ],
  },
  {
    id: 'tenis',
    categoria: 'calzado',
    tipo: 'opciones',
    titulo: 'Tenis Nike Blazer o Converse de bota',
    talla: TALLA,
    opciones: [
      {
        marca: 'Nike',
        modelo: 'Blazer Mid ’77 Vintage',
        variante: 'en blanco y negro',
        codigo: 'BQ6806-100',
        precios: [{ min: 2300 }],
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
        variante: 'negros, de bota',
        codigo: 'M9160C',
        precios: [{ min: 1940 }],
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
    notas: ['No hay fijón.', 'Los quiero para el diario.'],
    dondeConseguir: 'En cualquier tienda de su preferencia, ya sea',
    tiendas: ['Nike', 'Converse', 'Medrano', 'San Juan de Dios', 'etc.'],
  },

  /* ── AUDIO ───────────────────────────────────────────────── */
  {
    id: 'skullcandy-crusher-evo',
    categoria: 'audio',
    tipo: 'producto',
    titulo: 'Audífonos Skullcandy Crusher Evo',
    producto: {
      marca: 'Skullcandy',
      modelo: 'Crusher Evo',
      variante: 'negro (True Black)',
      specs: [
        'Inalámbricos (Bluetooth), de diadema (over-ear)',
        'Bajos “Sensory Bass” que vibran, y se ajustan',
        'Hasta 40 horas de batería',
      ],
      precios: [{ min: 2050, max: 3300, aprox: true, fuente: 'Mercado Libre, dic 2026' }],
      foto: {
        src: 'regalos/audio/crusher-evo',
        anchos: [600, 1000, 1400],
        w: 1512,
        h: 1756,
        alt: 'Audífonos Skullcandy Crusher Evo negros, de diadema',
        recorte: true,
      },
    },
    enlaces: [
      {
        tienda: 'Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/audifonos-inalambricos-skullcandy-over-ear-crusher-evo-negro/p/MLM24006333?pdp_filters=item_id%3AMLM3092116023',
      },
    ],
  },
  {
    id: 'almohadillas-crusher-anc2',
    categoria: 'audio',
    tipo: 'producto',
    titulo: 'Almohadillas para audífonos Skullcandy Crusher ANC 2',
    producto: {
      marca: 'Soulwit',
      modelo: 'Almohadillas para Crusher ANC 2',
    },
    aviso: 'Ojo: que digan Crusher ANC 2',
    notas: ['Las de otros Crusher no le quedan.'],
    enlaces: [
      {
        tienda: 'Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/soulwit-almohadillas-para-audifonos-skullcandy-crusher-anc2/up/MLMU3703536512?pdp_filters=item_id%3AMLM2651455507',
      },
    ],
  },

  /* ── PERFUMERÍA ──────────────────────────────────────────── */
  {
    id: 'one-million',
    categoria: 'perfumes',
    tipo: 'producto',
    titulo: 'Perfume One Million',
    presentacion: { ideal: '200 mL', siNo: '100 mL' },
    fondo: '200',
    notas: ['si se puede de 200 mL, si no de 100 uwu'],
    producto: {
      marca: 'Rabanne',
      modelo: '1 Million',
      variante: 'Eau de Toilette (el tradicional)',
      precios: [
        // Mercado Libre (el link de abajo: $2,160, con descuento $2,008) y otros vendedores;
        // 100 mL en Walmart / Bodega Aurrerá.
        { min: 1900, max: 2200, aprox: true, etiqueta: '200 mL', fuente: 'en línea, dic 2026' },
        { min: 1300, aprox: true, etiqueta: '100 mL', fuente: 'en línea, dic 2026' },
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
    dondeConseguir:
      'En cualquier tienda departamental saldrá muy caro, mejor pídanlo en Mercado Libre con un vendedor verificado (Amora Beauty, The Fragance, etc).',
    aviso: 'Pídanle ayuda a René',
    enlaces: [
      {
        tienda: 'Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/rabanne-one-million-tradicional-eau-de-toilette-200ml-para-hombre/p/MLM6072140?product_trigger_id=MLM20693097&pdp_filters=item_id%3AMLM3606893796&applied_product_filters=MLM20693097&picker=true&quantity=1',
      },
    ],
  },
  {
    id: 'halloween-man-x',
    categoria: 'perfumes',
    tipo: 'producto',
    titulo: 'Perfume Halloween Man X',
    presentacion: { ideal: '125 mL (la del link)' },
    fondo: 'X',
    cita: 'Está **barato**, es el que uso del diario',
    producto: {
      marca: 'Halloween',
      modelo: 'Man X',
      variante: 'Eau de Toilette',
      precios: [{ min: 750, max: 900, aprox: true, etiqueta: '125 mL', fuente: 'Mercado Libre, dic 2026' }],
      foto: {
        src: 'regalos/perfumes/halloween-man-x',
        anchos: [240, 443],
        w: 443,
        h: 813,
        alt: 'Botella de Halloween Man X: tapa negra y vidrio azul oscuro que se aclara hacia abajo',
        recorte: true,
      },
    },
    dondeConseguir: 'Mercado Libre',
    fotoExtra: {
      src: 'regalos/perfumes/halloween-man-x-caja',
      anchos: [400],
      w: 400,
      h: 400,
      alt: 'Caja negra de Halloween Man X con una X azul grande, junto a la botella',
      pie: 'Ojo: que diga MAN X',
    },
    enlaces: [
      {
        tienda: 'Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/p/MLM17341468?pdp_filters=item_id:MLM5655761218#origin=share&sid=share&wid=MLM5655761218&action=copy',
      },
    ],
  },

  /* ── TECNOLOGÍA ──────────────────────────────────────────── */
  {
    id: 'redragon-k719',
    categoria: 'tecnologia',
    tipo: 'producto',
    titulo: 'Teclado Redragon Galatin Pro K719',
    producto: {
      marca: 'Redragon',
      modelo: 'Galatin Pro K719',
      variante: 'negro',
      codigo: 'K719',
      specs: [
        'Inalámbrico: 2.4 GHz, Bluetooth y también con cable USB-C',
        '95 teclas',
        'Switches lineales Mint Mambo (hot-swap)',
      ],
      puntos: [
        { x: 83, y: 13, texto: 'Pantallita TFT de 1.14″' },
        { x: 94, y: 14, texto: 'Perilla: controla la luz del teclado y lo multimedia' },
      ],
      precios: [{ min: 1350, max: 1500, aprox: true, fuente: 'Mercado Libre (el link), dic 2026' }],
      foto: {
        src: 'regalos/tecnologia/redragon-k719',
        anchos: [700, 1200, 1600],
        w: 1497,
        h: 548,
        alt: 'Teclado Redragon Galatin Pro K719 negro, con luces de colores y pantallita',
        recorte: true,
      },
    },
    fotoExtra: {
      src: 'regalos/tecnologia/redragon-k719-pantalla',
      anchos: [500, 900],
      w: 900,
      h: 900,
      alt: 'Acercamiento a la pantallita y la perilla del teclado K719',
      pie: 'la pantallita + la perilla',
    },
    enlaces: [
      {
        tienda: 'Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/redragon-galatin-pro-k719-teclado-gamer-inalambrico-color-negro/p/MLM74606483?pdp_filters=item_id%3AMLM5880285790',
      },
    ],
  },

  /* ── ROPA ────────────────────────────────────────────────── */
  {
    id: 'youngla',
    categoria: 'ropa',
    tipo: 'producto',
    titulo: 'Ropa YoungLA',
    fondo: 'XXL',
    tallas: [
      { prenda: 'Camisa', talla: 'XXL' },
      { prenda: 'Pantalón', talla: 'XL' },
    ],
    producto: {
      marca: 'YoungLA',
      modelo: 'Demon Slayer: Kimetsu no Yaiba – Anime Tee',
      variante: 'Thunderclap and Flash (Zenitsu)',
      codigo: '4297',
      specs: ['100 % algodón, 290 g/m² (gruesa)', 'Corte oversized', 'Estampado sobre tela deslavada (look vintage)'],
      precios: [{ min: 1050, fuente: 'página de YoungLA México, dic 2026' }],
      foto: {
        src: 'regalos/ropa/youngla-zenitsu',
        anchos: [600, 1000, 1400],
        w: 1400,
        h: 1929,
        alt: 'Playera negra YoungLA × Demon Slayer: atrás, Zenitsu entre relámpagos y su nombre en kanji; adelante, el logo de YoungLA',
        recorte: true,
      },
    },
    notas: ['Por fuera está **mid**.'],
    enlaces: [
      {
        tienda: 'YoungLA',
        texto: 'Ver en la página de YoungLA',
        url: 'https://www.youngla.com/es-mx/products/4297?hcUrl=%2Fes-ES&variant=45511433388220',
        nota: 'Ya trae seleccionada la talla XXL',
      },
    ],
  },

  /* ── LECTURAS ────────────────────────────────────────────── */
  {
    id: 'steel-ball-run',
    categoria: 'lecturas',
    tipo: 'coleccion',
    titulo: 'Manga Steel Ball Run',
    serie: 'Steel Ball Run',
    serieJapones: 'スティール・ボール・ラン',
    subtitulo: 'JoJo’s Bizarre Adventure · Parte 7',
    editorial: 'Panini México',
    tomos: 16,
    faltan: [1, 4, 5, 7, 9, 10, 13],
    prioridad: [7, 9, 10, 13],
    motivoPrioridad: 'Me interesan especialmente del 7 en adelante, porque quiero seguir leyendo la historia.',
    precios: [
      { donde: 'en tiendas Panini Comic', precio: 219 },
      { donde: 'en Mercado Libre', precio: 299 },
    ],
    notas: ['pueden buscar cualquiera que me falte'],
    dondeConseguir: 'Mercado Libre (este link es del Vol. 5; pueden buscar cualquiera que me falte).',
    enlaces: [
      {
        tienda: 'Mercado Libre',
        texto: 'Ver el Vol. 5 en Mercado Libre',
        url: 'https://www.mercadolibre.com.mx/p/MLM27293383?pdp_filters=item_id:MLM2001994133#origin=share&sid=share&wid=MLM2001994133&action=copy',
      },
    ],
    portada: portadaSBR,
  },

  /* ── FINANZAS ────────────────────────────────────────────── */
  {
    id: 'efectivo',
    categoria: 'finanzas',
    tipo: 'efectivo',
    titulo: '500 o 1000 varos',
    remate: 'xD',
    montos: [500, 1000],
  },

  /* ── CLASIFICADOS ────────────────────────────────────────── */
  {
    id: 'mochila',
    categoria: 'clasificados',
    tipo: 'clasificado',
    titulo: 'Mochila ergonómica para llevar mi laptop',
    encabezado: 'Se solicita',
    texto: 'Mochila ergonómica para llevar mi laptop.',
    informes: 'Informes: conmigo.',
    requisitos: ['Ergonómica', 'Para llevar la laptop'],
  },
];
