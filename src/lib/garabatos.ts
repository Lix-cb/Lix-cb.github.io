/**
 * Trazos "a mano" para la capa de pluma. Son deterministas:
 * la misma semilla siempre dibuja el mismo garabato (no cambia entre visitas).
 */
type P = [number, number];

/** Generador pseudoaleatorio con semilla (mulberry32). */
export function azar(semilla: number) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Curva suave que pasa por todos los puntos (Catmull-Rom → Bézier). */
export function curva(pts: P[]): string {
  if (pts.length < 2) return '';
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
}

/** Óvalo hecho a mano: no cierra perfecto, se pasa un poquito. */
export function ovalo(w: number, h: number, semilla = 1, { vueltas = 1.14, temblor = 0.035 } = {}) {
  const r = azar(semilla);
  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - 3;
  const ry = h / 2 - 3;
  const inicio = -Math.PI * (0.62 + r() * 0.18);
  const n = 20;
  const pts: P[] = [];
  for (let i = 0; i <= n; i++) {
    const t = inicio + (Math.PI * 2 * vueltas * i) / n;
    const k = 1 + (r() - 0.5) * temblor * 2 - (i / n) * 0.05;
    pts.push([cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k * (1 + (r() - 0.5) * 0.04)]);
  }
  return curva(pts);
}

/** Subrayado con una ligera onda; `ida` agrega un regreso más corto. */
export function subrayado(w: number, h: number, semilla = 1, ida = false) {
  const r = azar(semilla);
  const y = h * 0.55;
  const pts: P[] = [];
  const n = 6;
  for (let i = 0; i <= n; i++) {
    const x = 2 + ((w - 4) * i) / n;
    pts.push([x, y + (r() - 0.5) * h * 0.35 - (i / n) * h * 0.15]);
  }
  let d = curva(pts);
  if (ida) {
    const back: P[] = [];
    for (let i = 0; i <= 4; i++) {
      const x = w - 6 - ((w * 0.8) * i) / 4;
      back.push([x, y + h * 0.28 + (r() - 0.5) * h * 0.3]);
    }
    d += ' ' + curva(back);
  }
  return d;
}

/** Flecha curva de `a` a `b`. `comba` > 0 curva hacia un lado, < 0 hacia el otro. */
export function flecha(a: P, b: P, comba = 0.25, semilla = 1) {
  const r = azar(semilla);
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const c: P = [mx + nx * len * comba, my + ny * len * comba];
  const cuerpo = `M${r1(a[0])} ${r1(a[1])} Q${r1(c[0])} ${r1(c[1])} ${r1(b[0])} ${r1(b[1])}`;
  // dirección de llegada (tangente al final de la cuadrática)
  const tx = b[0] - c[0];
  const ty = b[1] - c[1];
  const tl = Math.hypot(tx, ty);
  const ux = tx / tl;
  const uy = ty / tl;
  const largo = Math.min(14, len * 0.22) * (0.9 + r() * 0.2);
  const abre = 0.5 + r() * 0.12;
  const izq: P = [b[0] - largo * (ux * Math.cos(abre) - uy * Math.sin(abre)), b[1] - largo * (uy * Math.cos(abre) + ux * Math.sin(abre))];
  const der: P = [b[0] - largo * (ux * Math.cos(-abre) - uy * Math.sin(-abre)), b[1] - largo * (uy * Math.cos(-abre) + ux * Math.sin(-abre))];
  const punta = `M${r1(izq[0])} ${r1(izq[1])} L${r1(b[0])} ${r1(b[1])} L${r1(der[0])} ${r1(der[1])}`;
  return { cuerpo, punta };
}

/** Palomita (✓) a mano. */
export function palomita(s: number, semilla = 1) {
  const r = azar(semilla);
  return curva([
    [s * 0.12, s * (0.5 + r() * 0.06)],
    [s * 0.38, s * 0.78],
    [s * 0.9, s * (0.14 + r() * 0.08)],
  ]);
}

/** Firma ilegible (como las de verdad). */
export function firma(w: number, h: number, semilla = 7) {
  const r = azar(semilla);
  const pts: P[] = [[w * 0.02, h * 0.7]];
  let x = w * 0.04;
  const pasos = 11;
  for (let i = 0; i < pasos; i++) {
    x += (w * 0.78) / pasos;
    const alto = i % 3 === 0 ? 0.08 : 0.25 + r() * 0.25;
    pts.push([x - w * 0.03, h * alto]);
    pts.push([x, h * (0.72 + r() * 0.12)]);
  }
  pts.push([w * 0.9, h * 0.5]);
  pts.push([w * 0.35, h * 0.62]);
  pts.push([w * 0.98, h * 0.58]);
  return curva(pts);
}
