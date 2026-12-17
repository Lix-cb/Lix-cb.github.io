# Cositas Nº 22

Mi lista de deseos para Navidad y mi cumpleaños (los dos son el 25 de diciembre),
hecha como el número especial de una revista japonesa de fin de los 90: **https://lix-cb.github.io/**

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

Todo el contenido vive en dos archivos. No hace falta tocar componentes.

| Archivo | Qué tiene |
| --- | --- |
| [`src/datos/regalos.ts`](src/datos/regalos.ts) | Los regalos, la carta, el aviso de "originales, porfa" y el cierre |
| [`src/datos/categorias.ts`](src/datos/categorias.ts) | Las secciones de la revista (Calzado, Audífonos, Perfumería…) |

Lo que se acomoda solo:

- **El índice** se ordena de mayor a menor precio (usa el precio más alto de cada regalo).
- **Las secciones** también: primero la que tiene el regalo más caro. La numeración ("Sección 03/07") se recalcula.
- **Los conteos**: cuántos tomos faltan, cuántos regalos hay. En los textos de portada se escriben como
  `{faltan}` y `{regalos}` en vez del número (y `{tomos}`, que se vuelve "tomo" o "tomos" según cuántos falten).
- **Los links directos** a cada regalo (`lix-cb.github.io/#id`).

> **No cambies el `id` de un regalo que ya existe**: es su link directo y quizá ya lo compartiste.

### Tipos de regalo

Cada regalo tiene un `tipo` (qué datos lleva) y una `categoria` (en qué sección sale y con qué diseño).

| `tipo` | Para qué | Ejemplo actual |
| --- | --- | --- |
| `producto` | un producto concreto (lo más común) | Jordan 1, Crusher Evo, K719, YoungLA, almohadillas, perfumes |
| `opciones` | "esto **o** esto" (sirve para 2, 3…) | Tenis Blazer o Converse |
| `coleccion` | serie con tomos que faltan y prioridad | Steel Ball Run |
| `efectivo` | dinero | 500 o 1000 varos |
| `clasificado` | algo sin modelo específico | Mochila |

Campos opcionales de `producto` que activan detalles: `talla`, `tallas` (una por prenda, p. ej. camisa XXL y
pantalón XL), `presentacion` (`ideal` / `siNo`),
`aviso` (sticker), `cita`, `fondo` (texto gigante detrás de la foto, como el "200" del One Million),
`fotoExtra` (p. ej. la caja) y, en `producto`, `specs` (ficha) y `puntos` (llamadas numeradas sobre la foto,
en % de la foto). Todos los campos están explicados en [`src/datos/tipos.ts`](src/datos/tipos.ts).

En las notas, `**palabra**` la encierra en un círculo de pluma y `__palabra__` la subraya.

### Agregar un regalo

Copia uno parecido en `regalos.ts`, cámbiale el `id` y los datos. Por ejemplo:

```ts
{
  id: 'lampara',                       // link directo: lix-cb.github.io/#lampara
  categoria: 'tecnologia',             // una de categorias.ts (o una nueva)
  tipo: 'producto',
  titulo: 'Lámpara de escritorio LED',
  producto: {
    marca: 'Marca',
    modelo: 'Modelo',
    variante: 'negra',
    precios: [{ min: 650, max: 800, aprox: true, fuente: 'Mercado Libre, dic 2026' }],
    specs: ['Luz cálida', 'USB-C'],
    foto: { src: 'regalos/hogar/lampara', anchos: [600, 1000], w: 1000, h: 1000, alt: 'Lámpara negra', recorte: true },
  },
  notas: ['La **negra**, porfa'],
  enlaces: [{ tienda: 'Mercado Libre', url: 'https://…' }],
},
```

- **Precios**: `aprox: true` muestra "≈"; `variable` explica si cambia mucho (como en StockX).
  Si no sabes el precio, no pongas `precios` (no se inventa).
- **Links**: cada enlace sale como un boleto grande con el sello de "original" y el nombre de la tienda.
  `nota` agrega una aclaración (p. ej. "ya trae seleccionada la talla 28.5").
- **Colección**: si ya tienes un tomo, quítalo de `faltan` (y de `prioridad`). La repisa y todos los conteos se actualizan.
- **Quitar un regalo** = borrar su bloque `{ … }`. Si era uno de los que salen en la portada, la portada simplemente
  ya no lo muestra.

### Agregar una sección

Agrega una entrada en `categorias.ts` con `diseno: 'catalogo'` (el diseño genérico, funciona con cualquier tipo
de regalo). Si un regalo usa una `categoria` que no existe, igual se muestra: sale en una sección "catálogo"
con el nombre de la categoría.

| `diseno` | Dirección de arte |
| --- | --- |
| `calzado` | anuncio de tenis de revista japonesa de streetwear |
| `audio` | anuncio de música experimental: el regalo más caro es el CD (con bajos que vibran al tocarlo); lo demás sale como "bonus track", un CD sencillo japonés de 8 cm con su obi |
| `perfumes` | anuncio de lujo, con el aviso de originales en cinta de precaución |
| `tecnologia` | catálogo de electrónica japonés de los 2000: teclas, llamadas, precio en LCD |
| `ropa` | lookbook de streetwear: la prenda grande, etiqueta colgante con el precio, tallas como etiquetas de cuello y el aviso en un parche cosido |
| `lecturas` | cartel de "se buscan" del oeste + manga |
| `finanzas` | el billete del Banco de Cositas (se voltea) |
| `clasificados` | anuncio clasificado + plano técnico |
| `catalogo` | genérico, para lo que venga |

Los diseños especiales sirven para cualquier regalo de su sección: si agregas un segundo teclado o un mouse
a `tecnologia`, sale con el mismo diseño (las teclas toman la primera palabra del título).
Si un producto no tiene foto, el índice le pone un dibujito según el caso y en Audífonos sale un esquema
marcado como "no es foto".

### Fotos

Van en [`public/regalos/`](public/regalos), de preferencia en WebP y sin fondo.
Con `anchos: [600, 1000]` el sitio espera `nombre-600.webp` y `nombre-1000.webp` (cada celular descarga
solo la que necesita); sin `anchos`, pon la ruta completa (`'regalos/algo.jpg'`). `w` y `h` son el tamaño
real en pixeles (reservan el espacio para que nada brinque). Si una foto no carga, sale una nota a mano
en vez de un ícono roto.

### Tipografías

Están recortadas a los caracteres que usa el sitio (las japonesas pesan varios MB completas; recortadas,
todas juntas pesan ~240 KB). **Si agregas texto con kanji, kana o símbolos nuevos**, vuelve a generarlas:

```bash
pip install fonttools brotli
python scripts/fuentes.py
```

## Publicar

1. **Una sola vez:** en GitHub → *Settings* → *Pages* → *Build and deployment* → *Source*: **GitHub Actions**.
2. Haz push a `main`. El workflow [`.github/workflows/publicar.yml`](.github/workflows/publicar.yml) compila y publica.

La vista previa de WhatsApp es [`public/og.jpg`](public/og.jpg) (1200 × 630). WhatsApp la guarda en caché:
si la cambias, sube el número en `og.jpg?v=2` dentro de [`index.html`](index.html).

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
  datos/regalos.ts         ← los regalos (editar aquí)
  datos/categorias.ts      ← las secciones (editar aquí)
  datos/tipos.ts           ← qué campos acepta cada tipo
  lib/util.ts              ← orden, conteos, precios
  componentes/             ← portada, carta, índice, cierre, mascota, piezas comunes
  componentes/secciones/   ← un diseño por sección + Tarjeta (genérica)
  componentes/pluma/       ← la capa "escrita a mano" (notas, círculos, flechas, sellos)
  estilos/                 ← paleta, tipografías, texturas
public/
  regalos/                 ← fotos optimizadas (WebP)
  fuentes/                 ← tipografías recortadas
  og.jpg                   ← vista previa al compartir por WhatsApp
archive/                   ← trabajos académicos (sin cambios)
scripts/
  prerender.mjs            ← genera el HTML inicial (se ve aunque el JS tarde)
  fuentes.py               ← recorta las tipografías
```

## Créditos

**Fotografías de producto** (usadas solo para identificar cada producto en una lista personal, sin fines comerciales;
los derechos son de sus dueños):

| Producto | Fuente |
| --- | --- |
| Air Jordan 1 Retro High OG "UNC Reimagined" (DZ5485-402) | GOAT, fondo recortado |
| Air Jordan 1 Retro High OG "Green Glow" (DZ5485-130) | Sole Retriever (ya sin fondo) |
| Nike Blazer Mid ’77 Vintage, blanco/negro (BQ6806-100) | CDN oficial de Nike (`static.nike.com`), fondo recortado |
| Converse Chuck Taylor All Star Hi, negro (M9160C) | [Converse México](https://converse.com.mx/tenis-converse-chuck-taylor-all-star-negros-en-bota-de-lona-unisex-m9160c), fondo recortado |
| Skullcandy Crusher Evo, True Black | skullcandy.com |
| Redragon Galatin Pro K719, negro (teclado y acercamiento a la pantalla) | redragonshop.com |
| YoungLA 4297 Demon Slayer Anime Tee, "Thunderclap and Flash" | [YoungLA](https://www.youngla.com/es-mx/products/4297) (foto de la variante, fondo recortado) |
| Rabanne 1 Million Eau de Toilette 200 mL | [Lookfantastic](https://www.lookfantastic.com/p/paco-rabanne-1million-for-him-edt-200ml/10952568/), fondo recortado |
| Halloween Man X Eau de Toilette | [Perfumes Club](https://www.perfumesclub.co.uk/en/jesus-del-pozo/halloween-man-x-eau-de-toilette-spray/p_06031/) (botella, recortada) y [Druni](https://www.druni.es/halloween-man-x-eau-toilette-hombre) (caja) |
| Steel Ball Run, Panini México, tomos 1 y 3–16 | [Tienda Panini México](https://tiendapanini.com.mx/catalogsearch/result/?q=steel+ball+run) |
| Steel Ball Run, Panini México, tomo 2 | [Whakoom](https://www.whakoom.com/ediciones/644101) (la tienda de Panini ya no lo tiene; misma edición y diseño) |

**Precios aproximados** (consultados en diciembre de 2026; cambian, por eso dicen "aprox."):

- **Jordan 1 Green Glow**: $2,400–4,000 — tiendas de reventa en México (The Room ~$2,400, Urban Utility ~$2,900,
  Show Off ~$3,800, Sneaker Society ~$4,050).
- **Jordan 1 UNC Reimagined**: $3,900–5,500 — tiendas de reventa en México ($3,899 en adelante; Bredkicks $5,499
  sobre pedido). En StockX el precio depende de la talla y del día, por eso se aclara en la página.
- **Skullcandy Crusher Evo**: $2,050–3,300 — vendedores en Mercado Libre.
- **Redragon K719**: $1,350–1,500 — la publicación de Mercado Libre del link ($1,349, antes $1,499).
- **YoungLA 4297**: $1,050 — su página para México (cobra en pesos; todas las tallas y colores al mismo precio).
- **Almohadillas Soulwit para Crusher ANC 2**: sin precio ni foto todavía. Mercado Libre no deja leer la publicación
  de forma automática y la tienda de Soulwit estaba limitando las visitas. Para agregarlos: `precios` y `foto` en su bloque.
- **One Million**: 200 mL en [Mercado Libre](https://www.mercadolibre.com.mx/paco-rabanne-1-million-eau-de-toilette-200ml-para-hombre/p/MLM6072140)
  ($1,900–2,200) y 100 mL en [Walmart](https://www.walmart.com.mx/ip/00070101969357) /
  [Bodega Aurrerá](https://www.bodegaaurrera.com.mx/ip/one-million-100-ml-edt-spray-paco-rabanne-one-million-model/00070101969357) (~$1,260–1,275).
- **Halloween Man X** 125 mL: [Mercado Libre](https://www.mercadolibre.com.mx/halloween-man-x-eau-de-toilette-125ml-para-hombre/p/MLM17341468/s) (~$740–900).

**Talla**: 28.5 cm = US 10.5 de hombre según la tabla de Nike (la caja de Nike trae ambas medidas);
por eso los links de StockX llevan `?size=10.5`.

**Ilustraciones propias:** "Los 22" (las dos velitas en forma de 2), el billete del Banco de Cositas, el plano de la
mochila, el esquema de las almohadillas, el cartel de "se buscan", la portada, el favicon, la vista previa y todos los trazos de pluma.

**Tipografías** (todas SIL Open Font License, servidas desde el sitio): Dela Gothic One, Archivo, BIZ UDPGothic,
Michroma, DotGothic16, Hachi Maru Pop, Shippori Mincho B1 y Rye.
