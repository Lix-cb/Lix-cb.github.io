import { regalos } from './datos/regalos';
import { Carta } from './componentes/Carta';
import { Cierre } from './componentes/Cierre';
import { Encabezado } from './componentes/Encabezado';
import { Indice } from './componentes/Indice';
import { Portada } from './componentes/Portada';
import { Regalo } from './componentes/regalos/Regalo';

export default function App() {
  return (
    <>
      <a href="#indice" className="saltar">
        Saltar a la lista de regalos
      </a>
      <Encabezado />
      <Portada />
      <main id="contenido">
        <Carta />
        <Indice />
        {regalos.map((r, i) => (
          <Regalo key={r.id} r={r} n={i + 1} total={regalos.length} />
        ))}
      </main>
      <Cierre />
    </>
  );
}
