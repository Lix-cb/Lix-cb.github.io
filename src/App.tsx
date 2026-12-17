import { Carta } from './componentes/Carta';
import { Cierre } from './componentes/Cierre';
import { Encabezado } from './componentes/Encabezado';
import { Indice } from './componentes/Indice';
import { Portada } from './componentes/Portada';
import { Secciones } from './componentes/secciones/Secciones';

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
        <Secciones />
      </main>
      <Cierre />
    </>
  );
}
