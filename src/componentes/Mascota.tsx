import { useId } from 'react';
import s from './mascota.module.css';

/** El "2" de Dela Gothic One (normalizado a 100 × 97.5). */
const DOS =
  'M100 69Q97.7 75.9 96.6 83.6Q95.4 91.3 95.4 97.5H0.7L0.5 94.7Q0.5 81.7 8.1 72.2Q15.8 62.6 29.4 54.6Q33.4 52.2 41.9 48.5Q52.8 43.7 58.8 40.1Q64.8 36.4 64.8 32.8Q64.8 28.3 61.1 25.7Q57.4 23 49.5 23Q40.9 23 36.5 27.4Q32.1 31.8 32.1 38.5Q32.1 40.7 32.5 42.9Q15.8 40.8 0 40Q0 28.7 5.9 19.7Q11.8 10.6 23.6 5.3Q35.5 0 52.7 0Q68.5 0 79 4.3Q89.5 8.6 94.5 15.2Q99.5 21.7 99.5 28.6Q99.5 36.6 96 42.3Q92.5 47.9 85.9 52.4Q79.3 56.8 68.3 62Q66.8 62.8 63.2 63.8Q59.6 64.8 58.7 65Q49.3 67.8 43.7 69.7Q38.1 71.5 33.2 74.3Q76.3 71.9 100 69Z';

const COLORES = {
  cumple: ['#d2bcff', '#8f55ff', '#4a17c2'],
  navidad: ['#f4ffc4', '#d8ff3f', '#86b300'],
} as const;

type Props = {
  /** 'cumple' = morado · 'navidad' = lima */
  variante: 'cumple' | 'navidad';
  /** Con mecha y llamita (velita de cumpleaños). */
  vela?: boolean;
  /** Llamita apagada: cierra los ojos. */
  soplada?: boolean;
  /** Guiño (para poses en otras secciones). */
  guino?: boolean;
  className?: string;
};

/**
 * "Los 22": dos personajes hechos con el número 2.
 * Uno por el cumpleaños y otro por la Navidad (caen el mismo día).
 */
export function Mascota({ variante, vela = false, soplada = false, guino = false, className = '' }: Props) {
  const id = useId().replace(/:/g, '');
  const [claro, medio, hondo] = COLORES[variante];
  const tinta = '#0b0910';
  return (
    <svg
      className={`${s.mascota} ${className}`}
      viewBox={vela ? '-8 -46 116 152' : '-8 -6 116 112'}
      data-soplada={soplada}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`c${id}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={claro} />
          <stop offset="0.45" stopColor={medio} />
          <stop offset="1" stopColor={hondo} />
        </linearGradient>
        <clipPath id={`r${id}`}>
          <path d={DOS} />
        </clipPath>
      </defs>

      {vela && (
        <g className={s.vela}>
          <line x1="50" y1="-1" x2="50" y2="-11" stroke="#2c2620" strokeWidth="2.6" strokeLinecap="round" />
          <g className={s.llama}>
            <path d="M50 -44C54 -34 61 -29 60 -20c-.6 7-4.8 10.5-10 10.5s-9.4-3.5-10-10.5C39.4-29 47-34 50-44Z" fill="#ffae2b" />
            <path d="M50 -31c2.4 5 4.6 8 4.1 12-.4 4-2.3 6-4.1 6s-3.7-2-4.1-6c-.3-4 2.6-7 4.1-12Z" fill="#fff0a3" />
          </g>
          <path
            className={s.humo}
            d="M50 -12c-6-7 6-11 0-18s6-10 0-17"
            fill="none"
            stroke="#bdb7c9"
            strokeWidth="2.2"
            strokeLinecap="round"
            pathLength={1}
          />
        </g>
      )}

      {/* cuerpo: el 2 con contorno grueso (estilo mascota Y2K) */}
      <path d={DOS} fill={`url(#c${id})`} stroke={tinta} strokeWidth="5.5" strokeLinejoin="round" paintOrder="stroke" />

      {/* brillo de plástico */}
      <g clipPath={`url(#r${id})`}>
        <ellipse cx="24" cy="9" rx="17" ry="5" fill="#fff" opacity="0.5" transform="rotate(-14 24 9)" />
        <circle cx="86" cy="22" r="2.2" fill="#fff" opacity="0.55" />
        <path d="M6 92 H40" stroke="#fff" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
      </g>

      {/* cachetes */}
      <ellipse cx="25" cy="17.5" rx="4" ry="2.2" fill="#ff63d8" opacity="0.75" />
      <ellipse cx="72" cy="17.5" rx="4" ry="2.2" fill="#ff63d8" opacity="0.75" />

      {/* ojos */}
      {soplada ? (
        <g fill="none" stroke={tinta} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M31 8 L36.5 11.5 L31 15" />
          <path d="M66 8 L60.5 11.5 L66 15" />
        </g>
      ) : (
        <g>
          <ellipse cx="36" cy="11" rx="5.4" ry="6.4" fill="#fff" stroke={tinta} strokeWidth="1.8" />
          {guino ? (
            <path d="M56 11.5 Q61 7.5 66 11.5" fill="none" stroke={tinta} strokeWidth="2.2" strokeLinecap="round" />
          ) : (
            <ellipse cx="61" cy="11" rx="5.4" ry="6.4" fill="#fff" stroke={tinta} strokeWidth="1.8" />
          )}
          <circle className={s.pupila} cx="37.4" cy="12.2" r="2.8" fill={tinta} />
          {!guino && <circle className={s.pupila} cx="62.4" cy="12.2" r="2.8" fill={tinta} />}
          <circle cx="38.4" cy="10.9" r="0.95" fill="#fff" />
          {!guino && <circle cx="63.4" cy="10.9" r="0.95" fill="#fff" />}
        </g>
      )}

      {/* boca */}
      {soplada ? (
        <ellipse cx="48.5" cy="19" rx="2.2" ry="2.6" fill={tinta} />
      ) : (
        <path d="M44.5 17.4 Q48.5 21.6 52.5 17.4" fill="none" stroke={tinta} strokeWidth="1.9" strokeLinecap="round" />
      )}
    </svg>
  );
}
