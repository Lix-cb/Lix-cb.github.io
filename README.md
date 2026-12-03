# Cositas Nº 22

Mi lista de deseos para Navidad y mi cumpleaños (los dos son el 25 de diciembre),
hecha como una revista de un solo número: **https://lix-cb.github.io/**

React + Vite + TypeScript, CSS a mano, sin backend. Se publica como sitio estático en GitHub Pages.
El proceso de diseño (referencias, direcciones exploradas, decisiones) está en [docs/proceso.md](docs/proceso.md).

---

## Correrlo en tu compu

```bash
npm install
npm run dev        # desarrollo con recarga: http://localhost:5173
npm run build      # compila a /dist (incluye /archive y el pre-render)
npm run preview    # sirve /dist en http://localhost:4173
```

Para verlo en tu celular (misma red Wi-Fi): `npm run preview -- --host` y abre la IP que aparece.

## Editar la lista

**Todo el contenido vive en [`src/datos/regalos.ts`](src/datos/regalos.ts).** No hace falta tocar componentes.

- El orden del arreglo `regalos` es el orden en la página (de mayor a menor precio).
- Quitar un regalo = borrar su bloque `{ … }`.
- El índice, la cornisa ("02/06 · Perfumería"), los mensajes de WhatsApp y la numeración se actualizan solos.

Cada regalo elige un `diseno`:

| `diseno`      | Para qué                                  | Ejemplo actual              |
| ------------- | ----------------------------------------- | --------------------------- |
| `opciones`    | "esto **o** esto"                         | Tenis Blazer o Converse     |
| `perfume`     | un objeto con su propia sesión de fotos   | One Million (`tema: 'oro'`), Halloween (`tema: 'noche'`) |
| `coleccion`   | serie con tomos que faltan                | Steel Ball Run              |
| `efectivo`    | dinero                                    | 500 o 1000 varos            |
| `clasificado` | algo sin modelo específico                | Mochila                     |
| `basico`      | **cualquier cosa nueva** (el más sencillo)| —                           |

### Agregar un regalo nuevo

```ts
{
  id: 'audifonos',                 // link directo: lix-cb.github.io/#audifonos
  diseno: 'basico',
  seccion: 'Música',
  titulo: 'Audífonos inalámbricos',
  precio: 899,                     // opcional
  nota: 'los **negros**, porfa',   // se ve escrita a mano
  dondeConseguir: 'Liverpool o Amazon',
  enlaces: [{ texto: 'Ver en Amazon', url: 'https://…' }],
  foto: { src: 'regalos/audifonos.jpg', w: 1200, h: 900, alt: 'Audífonos negros' },
},
```

- En las notas, `**palabra**` la encierra en un círculo de pluma y `__palabra__` la subraya.
- Si un tomo de la colección ya lo tienes, quítalo de `faltan` y en la repisa aparece como lomo con ✓.

### Fotos

Van en [`public/regalos/`](public/regalos). Lo más fácil: un `.jpg` o `.webp` de ~1200 px
y en `foto` pones su ruta, ancho (`w`) y alto (`h`) en pixeles.
Si la foto no tiene fondo (PNG/WebP transparente), agrega `recorte: true`.
Si no carga, la página muestra una nota a mano en vez de un ícono roto.

Las fotos actuales tienen varios tamaños (`-600.webp`, `-1000.webp`…) y se declaran con `anchos: [600, 1000]`
para que cada celular descargue solo la que necesita.

## Publicar

1. **Una sola vez:** en GitHub → *Settings* → *Pages* → *Build and deployment* → *Source*: **GitHub Actions**.
2. Haz push a `main`. El workflow [`.github/workflows/publicar.yml`](.github/workflows/publicar.yml) compila y publica.

## Trabajos del semestre pasado

Están intactos en [`archive/`](archive) (incluido el `index.html` anterior) y se publican en
`lix-cb.github.io/archive/…`. Al compilar:

- cada HTML publicado recibe `<meta name="robots" content="noindex, nofollow">` (los archivos del repo no se modifican);
- las URLs viejas (p. ej. `/act1/capturas.html`) redirigen a su nueva ruta, para no romper links que ya había compartido;
- la página nueva no enlaza a ninguno.

Siguen siendo accesibles con su URL directa (no hay autenticación, a propósito).

## Estructura

```
src/
  datos/regalos.ts      ← el contenido (editar aquí)
  datos/tipos.ts        ← qué campos acepta cada diseño
  componentes/          ← portada, carta, índice, cierre
  componentes/regalos/  ← un componente por diseño
  componentes/pluma/    ← la capa "escrita a mano" (notas, círculos, flechas, sellos)
  estilos/              ← paleta, tipografía, base
public/
  regalos/              ← fotos optimizadas (WebP)
  fuentes/              ← tipografías recortadas (ver scripts/fuentes.py)
  og.jpg                ← vista previa al compartir por WhatsApp
archive/                ← trabajos académicos (sin cambios)
scripts/
  prerender.mjs         ← genera el HTML inicial (se ve aunque el JS tarde)
  fuentes.py            ← recorta las tipografías variables
```

## Créditos

**Fotografías de producto** (usadas solo para identificar cada producto en una lista personal, sin fines comerciales; los derechos son de sus dueños):

| Producto | Fuente |
| --- | --- |
| Nike Blazer Mid ’77 Vintage, blanco/negro (BQ6806-100) | CDN oficial de Nike (`static.nike.com`), fondo recortado |
| Converse Chuck Taylor All Star Hi, negro (M9160C) | [Converse México](https://converse.com.mx/tenis-converse-chuck-taylor-all-star-negros-en-bota-de-lona-unisex-m9160c), fondo recortado |
| Rabanne 1 Million Eau de Toilette 200 mL | [Lookfantastic](https://www.lookfantastic.com/p/paco-rabanne-1million-for-him-edt-200ml/10952568/), fondo recortado |
| Halloween Man X Eau de Toilette | [Perfumes Club](https://www.perfumesclub.co.uk/en/jesus-del-pozo/halloween-man-x-eau-de-toilette-spray/p_06031/) (botella, recortada) y [Druni](https://www.druni.es/halloween-man-x-eau-toilette-hombre) (caja) |
| Steel Ball Run, Panini México, tomos 1 y 3–16 | [Tienda Panini México](https://tiendapanini.com.mx/catalogsearch/result/?q=steel+ball+run) |
| Steel Ball Run, Panini México, tomo 2 | [Whakoom](https://www.whakoom.com/ediciones/644101) (la tienda de Panini ya no lo tiene; misma edición y diseño) |

**Precios aproximados de los perfumes** (diciembre 2026): One Million 200 mL en [Mercado Libre](https://www.mercadolibre.com.mx/paco-rabanne-1-million-eau-de-toilette-200ml-para-hombre/p/MLM6072140) ($2,160, con descuento $2,008; otros vendedores $1,900–2,200) y 100 mL en [Walmart](https://www.walmart.com.mx/ip/00070101969357) / [Bodega Aurrerá](https://www.bodegaaurrera.com.mx/ip/one-million-100-ml-edt-spray-paco-rabanne-one-million-model/00070101969357) (~$1,260–1,275); Halloween Man X 125 mL en [Mercado Libre](https://www.mercadolibre.com.mx/halloween-man-x-eau-de-toilette-125ml-para-hombre/p/MLM17341468/s) (~$740–900; lista en [Liverpool](https://www.liverpool.com.mx/tienda/pdp/eau-de-toilette-halloween-man-x/1080072526) $1,650). Están en `precioAprox` dentro de `regalos.ts`.

**Ilustraciones propias:** el billete del "Banco de Cositas", la mochila, las velitas, el cartel, todos los trazos de pluma y el favicon.

**Tipografías** (todas SIL Open Font License, servidas desde el sitio): Fraunces, Archivo, Shantell Sans y Rye.
