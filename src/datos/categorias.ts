/**
 * Las secciones de la revista. Cada regalo de `regalos.ts` pertenece a una.
 *
 * - Las secciones se ordenan solas: primero la que tiene el regalo más caro.
 * - `diseno` decide la dirección de arte. Para una categoría nueva usa 'catalogo'
 *   (un diseño genérico que funciona con cualquier producto).
 * - `japones` es la traducción del nombre, como en las revistas japonesas.
 */
import type { Categoria } from './tipos';

export const categorias: Categoria[] = [
  {
    id: 'calzado',
    nombre: 'Calzado',
    japones: 'スニーカー',
    diseno: 'calzado',
    bajada: 'Todos en talla 28.5 cm.',
    portada: { etiqueta: 'Calzado', texto: 'Blazer, Converse o unos Jordan 1' },
  },
  {
    id: 'audio',
    nombre: 'Audífonos',
    japones: 'ヘッドホン',
    diseno: 'audio',
    bajada: 'Inalámbricos, de diadema, en negro.',
    portada: { etiqueta: 'Nuevo', texto: 'Audífonos con bajos que vibran' },
  },
  {
    id: 'perfumes',
    nombre: 'Perfumería',
    japones: '香水',
    diseno: 'perfumes',
    aviso: {
      titulo: 'Porfa, cómprenlos originales',
      texto: 'Los piratas luego ni duran y hasta pueden irritar la piel 😭',
      detalle:
        'Mejor en Mercado Libre con vendedores confiables (de preferencia tiendas oficiales) o en una tienda departamental reconocida.',
    },
    portada: { etiqueta: 'Aviso', texto: 'Perfumes: ¡originales, porfa!' },
  },
  {
    id: 'tecnologia',
    nombre: 'Tecnología',
    japones: 'テクノロジー',
    diseno: 'tecnologia',
    bajada: 'Teclado inalámbrico, en negro.',
    portada: { etiqueta: 'Nuevo', texto: 'Un teclado con pantallita' },
  },
  {
    id: 'ropa',
    nombre: 'Ropa',
    japones: '服',
    diseno: 'ropa',
    bajada: 'Camisas en XXL, pantalones en XL.',
    aviso: {
      titulo: 'Desde la página, porfa',
      texto: 'Si escogen esto, es más seguro pedirlo desde la página. Por fuera está mid.',
      detalle: 'La tienda de YoungLA para México ya cobra en pesos.',
    },
    portada: { etiqueta: 'Nuevo', texto: 'Ropa YoungLA, desde su página' },
  },
  {
    id: 'lecturas',
    nombre: 'Lecturas',
    japones: 'マンガ',
    diseno: 'lecturas',
    portada: { etiqueta: 'Se buscan', texto: '{faltan} {tomos} de Steel Ball Run' },
  },
  {
    id: 'finanzas',
    nombre: 'Finanzas',
    japones: 'コシタス銀行',
    diseno: 'finanzas',
    portada: { etiqueta: 'Finanzas', texto: '500 o 1000 varos xD' },
  },
  {
    id: 'clasificados',
    nombre: 'Clasificados',
    japones: '求む',
    diseno: 'clasificados',
    portada: { etiqueta: 'Se solicita', texto: 'Mochila para la laptop' },
  },
];
