/**
 * La capa de pluma: todo lo "escrito a mano" encima de la revista.
 * Es lo único que se anima — se escribe cuando aparece en pantalla.
 */
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';
import { useVisto as useVistoBase } from '../../lib/movimiento';
import { firma, flecha, ovalo, palomita, subrayado } from '../../lib/garabatos';
import s from './pluma.module.css';

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Css = CSSProperties & Record<`--${string}`, string | number>;

function useVisto<T extends Element>(ref: RefObject<T | null>, amount = 0.6) {
  return useVistoBase(ref, amount);
}

function useTamano<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [t, setT] = useState<{ w: number; h: number } | null>(null);
  useLayout(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const r = el.getBoundingClientRect();
      setT((prev) =>
        prev && Math.abs(prev.w - r.width) < 1 && Math.abs(prev.h - r.height) < 1
          ? prev
          : { w: r.width, h: r.height },
      );
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return t;
}

/* ── texto escrito a mano ─────────────────────────────────── */

type NotaProps = {
  children: ReactNode;
  giro?: number;
  retraso?: number;
  className?: string;
  como?: 'span' | 'p';
  tamano?: string;
};

export function Nota({ children, giro = -2, retraso = 0, className = '', como = 'span', tamano }: NotaProps) {
  const ref = useRef<HTMLElement>(null);
  // se observa el contenedor (sin clip-path) para que el navegador lo detecte visible
  const visto = useVisto(ref, 0.5);
  const Tag = como;
  const texto = typeof children === 'string' ? children : '';
  const dur = Math.min(1.4, 0.35 + texto.length * 0.028);
  const estilo: Css = {
    '--giro': `${giro}deg`,
    '--dur': `${dur}s`,
    '--retraso': `${retraso}s`,
    ...(tamano ? { fontSize: tamano } : {}),
  };
  return (
    <Tag
      ref={ref as never}
      className={`${s.nota} ${className}`}
      data-pluma=""
      data-visto={String(visto)}
      style={estilo}
    >
      <span className={s.notaTinta}>{children}</span>
    </Tag>
  );
}

/* ── trazo SVG que se dibuja ──────────────────────────────── */

type TrazoProps = {
  d: string;
  grosor?: number;
  retraso?: number;
  dur?: number;
};

function Trazo({ d, grosor = 2.2, retraso = 0, dur = 0.7 }: TrazoProps) {
  const estilo: Css = { '--retraso': `${retraso}s`, '--dur': `${dur}s` };
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke="currentColor"
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={estilo}
    />
  );
}

/* ── encerrar en un círculo ───────────────────────────────── */

type RodearProps = {
  children: ReactNode;
  semilla?: number;
  holgura?: number;
  grosor?: number;
  retraso?: number;
  className?: string;
};

export function Rodear({ children, semilla = 3, holgura = 0.3, grosor = 2.2, retraso = 0.1, className = '' }: RodearProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const t = useTamano(ref);
  const visto = useVisto(ref, 0.9);
  const w = t ? t.w * (1 + holgura) + 10 : 0;
  const h = t ? t.h * (1 + holgura * 1.2) + 6 : 0;
  return (
    <span ref={ref} className={`${s.rodear} ${className}`} data-pluma="" data-visto={String(visto)}>
      {children}
      {t && (
        <svg
          className={s.trazo}
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          style={{ left: (t.w - w) / 2, top: (t.h - h) / 2 }}
          aria-hidden="true"
        >
          <Trazo d={ovalo(w, h, semilla)} grosor={grosor} retraso={retraso} dur={0.65} />
        </svg>
      )}
    </span>
  );
}

/* ── subrayar ─────────────────────────────────────────────── */

export function Subrayar({
  children,
  semilla = 5,
  doble = false,
  retraso = 0.15,
  className = '',
}: {
  children: ReactNode;
  semilla?: number;
  doble?: boolean;
  retraso?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const t = useTamano(ref);
  const visto = useVisto(ref, 0.9);
  const h = 14;
  return (
    <span ref={ref} className={`${s.subrayar} ${className}`} data-pluma="" data-visto={String(visto)}>
      {children}
      {t && (
        <svg className={s.trazoBajo} width={t.w + 6} height={h} viewBox={`0 0 ${t.w + 6} ${h}`} aria-hidden="true">
          <Trazo d={subrayado(t.w + 6, h, semilla, doble)} grosor={2.4} retraso={retraso} dur={0.5} />
        </svg>
      )}
    </span>
  );
}

/* ── flecha suelta ────────────────────────────────────────── */

type FlechaProps = {
  w: number;
  h: number;
  de: [number, number];
  a: [number, number];
  comba?: number;
  semilla?: number;
  retraso?: number;
  grosor?: number;
  className?: string;
  style?: CSSProperties;
};

export function Flecha({ w, h, de, a, comba = 0.25, semilla = 2, retraso = 0, grosor = 2.2, className = '', style }: FlechaProps) {
  const ref = useRef<SVGSVGElement>(null);
  const visto = useVisto(ref, 0.5);
  const { cuerpo, punta } = flecha(de, a, comba, semilla);
  return (
    <svg
      ref={ref}
      className={`${s.libre} ${className}`}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      style={style}
      data-pluma=""
      data-visto={String(visto)}
      aria-hidden="true"
      overflow="visible"
    >
      <Trazo d={cuerpo} grosor={grosor} retraso={retraso} dur={0.55} />
      <Trazo d={punta} grosor={grosor} retraso={retraso + 0.5} dur={0.2} />
    </svg>
  );
}

/* ── firma ────────────────────────────────────────────────── */

export function Firma({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const visto = useVisto(ref, 0.8);
  return (
    <svg
      ref={ref}
      className={`${s.libre} ${s.firma} ${className}`}
      viewBox="0 0 180 56"
      data-pluma=""
      data-visto={String(visto)}
      role="img"
      aria-label="(firma)"
    >
      <Trazo d={firma(180, 56)} grosor={2} dur={1.3} retraso={0.2} />
    </svg>
  );
}

/* ── palomita ─────────────────────────────────────────────── */

export function Palomita({ semilla = 1, retraso = 0, className = '' }: { semilla?: number; retraso?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const visto = useVisto(ref, 0.8);
  return (
    <svg
      ref={ref}
      className={`${s.libre} ${className}`}
      viewBox="0 0 24 24"
      data-pluma=""
      data-visto={String(visto)}
      aria-hidden="true"
      overflow="visible"
    >
      <Trazo d={palomita(24, semilla)} grosor={2.4} retraso={retraso} dur={0.35} />
    </svg>
  );
}

/* ── sello de goma ────────────────────────────────────────── */

export function Sello({ children, giro = -7, className = '' }: { children: ReactNode; giro?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useVisto(ref, 0.6);
  return (
    <span
      ref={ref}
      className={`${s.sello} ${className}`}
      data-pluma=""
      data-visto={String(visto)}
      style={{ '--giro': `${giro}deg` } as Css}
    >
      <span className={s.selloGolpe}>
        <span className={s.selloTexto}>{children}</span>
      </span>
    </span>
  );
}
