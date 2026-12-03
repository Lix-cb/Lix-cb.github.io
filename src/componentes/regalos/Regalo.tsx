import type { Regalo as TRegalo } from '../../datos/tipos';
import { Basico } from './Basico';
import { Clasificado } from './Clasificado';
import { Coleccion } from './Coleccion';
import { Efectivo } from './Efectivo';
import { Opciones } from './Opciones';
import { Perfume } from './Perfume';

/** Elige el diseño de cada regalo según su campo `diseno`. */
export function Regalo({ r, n, total }: { r: TRegalo; n: number; total: number }) {
  switch (r.diseno) {
    case 'opciones':
      return <Opciones r={r} n={n} total={total} />;
    case 'perfume':
      return <Perfume r={r} n={n} total={total} />;
    case 'coleccion':
      return <Coleccion r={r} n={n} total={total} />;
    case 'efectivo':
      return <Efectivo r={r} n={n} total={total} />;
    case 'clasificado':
      return <Clasificado r={r} n={n} total={total} />;
    default:
      return <Basico r={r} n={n} total={total} />;
  }
}
