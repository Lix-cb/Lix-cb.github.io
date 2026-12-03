import { lista } from '../datos/regalos';
import { Firma, Nota, Sello } from './pluma/Pluma';
import s from './carta.module.css';

export function Carta() {
  const c = lista.carta;
  return (
    <section className={`pliego ${s.carta}`} aria-labelledby="carta-titulo">
      <p className={`etiqueta ${s.rubro}`}>Carta de la edición</p>
      <h2 id="carta-titulo" className={s.saludo}>
        {c.saludo}
      </h2>
      <div className={s.cuerpo}>
        <p className={s.primero}>{c.cuerpo}</p>

        <div className={s.acuerdo}>
          <Sello giro={-6}>{c.acuerdo}</Sello>
          <Nota className={s.remate} giro={-10} retraso={0.5}>
            {c.acuerdoRemate}
          </Nota>
        </div>

        <p className={s.orden}>{c.orden}</p>
        <Firma className={s.firma} />
      </div>
    </section>
  );
}
