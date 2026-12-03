import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const raiz = import.meta.dirname;

/** Lista recursiva de archivos dentro de una carpeta. */
function recorrer(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? recorrer(p) : [p];
  });
}

/**
 * Publica los trabajos del semestre pasado (carpeta /archive) tal cual,
 * sin enlazarlos desde la lista:
 *  1. Copia /archive a dist/archive (las rutas relativas siguen funcionando).
 *  2. Agrega <meta name="robots" content="noindex"> a cada HTML publicado
 *     (los archivos originales del repo no se modifican).
 *  3. Deja una redirección en cada URL vieja (p. ej. /act1/capturas.html)
 *     para que los links que ya había compartido no se rompan.
 */
function archivoAcademico(): Plugin {
  let salida = 'dist';
  return {
    name: 'archivo-academico',
    apply: 'build',
    configResolved(config) {
      salida = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const origen = path.join(raiz, 'archive');
      if (!fs.existsSync(origen)) return;
      const destino = path.join(salida, 'archive');
      fs.cpSync(origen, destino, { recursive: true });

      const meta = '<meta name="robots" content="noindex, nofollow">';
      for (const archivo of recorrer(destino)) {
        if (!archivo.endsWith('.html')) continue;
        // latin1 = lectura/escritura byte por byte: no altera la codificación original
        const html = fs.readFileSync(archivo, 'latin1');
        if (/name=["']robots["']/i.test(html)) continue;
        const conMeta = /<head(\s[^>]*)?>/i.test(html)
          ? html.replace(/<head(\s[^>]*)?>/i, (m) => `${m}\n    ${meta}`)
          : `${meta}\n${html}`;
        fs.writeFileSync(archivo, conMeta, 'latin1');
      }

      for (const archivo of recorrer(origen)) {
        if (!archivo.endsWith('.html')) continue;
        const rel = path.relative(origen, archivo).split(path.sep).join('/');
        if (rel === 'index.html') continue; // la raíz ahora es la lista
        const stub = path.join(salida, rel);
        if (fs.existsSync(stub)) continue;
        const nueva = `/archive/${rel}`;
        fs.mkdirSync(path.dirname(stub), { recursive: true });
        fs.writeFileSync(
          stub,
          `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
${meta}
<title>Esta página se mudó</title>
<link rel="canonical" href="${nueva}">
<meta http-equiv="refresh" content="0; url=${nueva}">
<script>location.replace(${JSON.stringify(nueva)} + location.search + location.hash)</script>
</head>
<body><p>Esta página se mudó a <a href="${nueva}">${nueva}</a>.</p></body>
</html>
`,
        );
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), archivoAcademico()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
  },
});
