import { secciones, type Seccion } from '../../lib/util';
import { Audio } from './Audio';
import { Calzado } from './Calzado';
import { Catalogo } from './Catalogo';
import { Clasificados } from './Clasificados';
import { Finanzas } from './Finanzas';
import { Lecturas } from './Lecturas';
import { Perfumes } from './Perfumes';
import { Ropa } from './Ropa';
import { Tecnologia } from './Tecnologia';

export type PropsSeccion = { sec: Seccion; total: number };

/** Cada categoría con su dirección de arte; las nuevas caen en 'catalogo'. */
function UnaSeccion(p: PropsSeccion) {
  switch (p.sec.categoria.diseno) {
    case 'calzado':
      return <Calzado {...p} />;
    case 'audio':
      return <Audio {...p} />;
    case 'perfumes':
      return <Perfumes {...p} />;
    case 'tecnologia':
      return <Tecnologia {...p} />;
    case 'ropa':
      return <Ropa {...p} />;
    case 'lecturas':
      return <Lecturas {...p} />;
    case 'finanzas':
      return <Finanzas {...p} />;
    case 'clasificados':
      return <Clasificados {...p} />;
    default:
      return <Catalogo {...p} />;
  }
}

export function Secciones() {
  return (
    <>
      {secciones.map((sec) => (
        <UnaSeccion key={sec.categoria.id} sec={sec} total={secciones.length} />
      ))}
    </>
  );
}
