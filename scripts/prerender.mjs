// Inserta el HTML pre-renderizado de la página en dist/index.html.
// Se ejecuta después de `vite build` y `vite build --ssr`.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const raiz = path.resolve(import.meta.dirname, '..');
const dist = path.join(raiz, 'dist');
const ssrDir = path.join(raiz, 'dist-ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const archivo = path.join(dist, 'index.html');
const html = fs.readFileSync(archivo, 'utf8');
const marca = '<div id="raiz"></div>';
if (!html.includes(marca)) throw new Error('No encontré <div id="raiz"></div> en dist/index.html');

fs.writeFileSync(archivo, html.replace(marca, `<div id="raiz">${render()}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('✓ index.html pre-renderizado');
