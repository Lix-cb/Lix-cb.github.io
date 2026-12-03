import { useEffect, useState, type RefObject } from 'react';

/**
 * true cuando el elemento aparece en pantalla (una sola vez).
 * Sustituye a una librería de animación: aquí solo hace falta esto.
 */
export function useVisto<T extends Element>(ref: RefObject<T | null>, amount = 0.5) {
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visto) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisto(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true);
          io.disconnect();
        }
      },
      { threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, visto]);
  return visto;
}

/** Respeta "reducir movimiento" del sistema. */
export function movimientoReducido() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}
