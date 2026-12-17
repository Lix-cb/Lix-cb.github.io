# Proceso de diseño — Cositas Nº 22

Notas de cómo se llegó a la página: qué se investigó, qué se descartó y por qué.
La **segunda iteración** (la actual) va primero; la primera queda abajo como historial.

---

# Iteración 2 — 特別号 (diciembre 2026)

## Qué cambió

- **Identidad nueva:** de "revista hecha en casa en papel crema" a número especial de revista japonesa de fin de
  los 90 / Y2K: negro profundo, morados eléctricos, lima como complemento, cromo y holograma solo en momentos puntuales.
- **Regalos nuevos:** Jordan 1 "UNC Reimagined" y "Green Glow" (además de Blazer/Converse, no en su lugar),
  audífonos Skullcandy Crusher Evo y teclado Redragon Galatin Pro K719.
- **Steel Ball Run:** ya llegaron el 6 y el 11. Faltan 1, 4, 5, 7, 9, 10 y 13; los prioritarios (7, 9, 10, 13) van
  destacados porque son los que siguen en la historia.
- **Originales:** aviso grande en Perfumería ("Porfa, cómprenlos originales") y un recado general en la carta.
- **Pensado para crecer:** secciones y orden calculados desde los datos; diseño genérico para categorías nuevas.
- **Después de revisarla:** se quitó el botón "Avísale al grupo" (no hacía falta), y se agregaron ropa YoungLA
  (sección nueva) y unas almohadillas para Skullcandy Crusher ANC 2.

## 1. Referencias (visitadas con Playwright, 390 px y 1440 px)

| Referencia | Qué se tomó |
| --- | --- |
| **Portadas de *Boon*** — [sneakerhistory.com](https://sneakerhistory.com/boon-magazine-the-best-covers-of-all-time/) | La mancheta en itálica estirada que se *encima* con el objeto de portada; katakana gigante; el bloque con número y precio. → *La mancheta COSITAS cromada y sesgada, con los tenis y los 22 por delante.* |
| ***FRUiTS*, 1998** — [Yokogao](https://www.yokogaomag.com/editorial/japanese-90s-streetwear-fashion-magazines) | Mancheta cromada, texto vertical a un lado, precio y fecha como datos de imprenta. → *コシタス en vertical, la franja con "Vol.22 · 2026.12.25", el código de barras.* |
| **Groovisions** — [It's Nice That](https://www.itsnicethat.com/articles/groovisions) | Mascota simple como logotipo (Chappie); pósters de retícula limpia con un solo personaje repetido. → *"Los 22": dos personajes hechos con el número 2, usados como logo, velitas, favicon y firma.* |
| **CARI — Y2K** — [cari.institute](https://cari.institute/aesthetics/y2k-aesthetic) | El catálogo de la estética Y2K: morado brillante, plástico, cromo, mascotas con contorno grueso. Sirvió más para *editar* (qué no usar) que para copiar. → *Contorno grueso y brillo de plástico en la mascota; cromo solo en la mancheta y en "GRACIAS".* |
| ***Wipeout* (1995) / The Designers Republic** — [People's Graphic Design Archive](https://peoplesgdarchive.org/item/17488/wipeout-1995) | Bandas de micro-información, katakana como banda tipográfica, texto circular de CD, cajas de "ATTENTION". → *Franjas de datos en cada sección, el CD con texto circular en Audífonos, el aviso con cinta de precaución en Perfumería.* |

No cargaron (o bloquearon el navegador automatizado): *Relax* nº 62 y Kotaku. No se usan como referencia.

**Antirreferencias** (lo que el brief pidió evitar): dashboard gamer, plantilla SaaS / Framer, el "degradado morado
de IA" genérico, y lo "japonés" como decoración arbitraria (neones, sakura, caracteres al azar). Regla que se siguió:
**todo texto en japonés traduce algo real** (el nombre de cada sección, ありがとう al cierre, 特別号 = número especial,
目次 = índice) y la estética viene de revistas y catálogos concretos, no de un "mood".

## 2. Sistema visual

- **Color.** Negro `#0b0910` (con grano), morado eléctrico `#7b3cff` y su versión honda `#4a17c2`, lila `#cbb8ff`,
  lima ácida `#d8ff3f` como complemento (tinta "mal registrada" detrás de la mancheta), un rosa puntual.
  Cromo (`--cromo`) y holograma (`--holo`) solo en: la mancheta, "GRACIAS", el sello de "original" y la tira del billete.
  Las secciones alternan negro / papel lila / morado para marcar ritmo, como pliegos de distinto papel.
- **Tipografía.** Se compararon ~20 fuentes en un specimen con los textos reales del sitio.

  | Rol | Fuente | Por qué |
  | --- | --- | --- |
  | Logotipo, números | Dela Gothic One | Gótica japonesa gordísima, con kana propios: la misma voz en COSITAS y en コシタス |
  | Titulares | Archivo (variable, ancho 62–125 %) | Condensada para los nombres de sección, extendida para precios y números |
  | Texto | BIZ UDPGothic | Hecha para leerse (UD = diseño universal), con kana y latín parejos |
  | Datos técnicos | Michroma | Las etiquetas de catálogo de electrónica |
  | Pantallita | DotGothic16 | El LCD del precio del teclado |
  | Pluma | Hachi Maru Pop | La letra "redondita" japonesa de cuaderno, en vez de una manuscrita genérica |
  | Mincho | Shippori Mincho B1 | Solo para el anuncio de perfume (lujo) |
  | Oeste | Rye | Solo el cartel de "se buscan" |

  Fraunces y Shantell Sans (iteración 1) se quitaron. Todas recortadas a los caracteres del sitio: ~240 KB en total.
- **Texturas.** Grano, trama de semitonos (círculos de puntos detrás de los productos), fotocopia en la carta,
  mal registro de tinta. Todo en CSS/SVG, sin imágenes de textura.
- **Mascota: "Los 22".** Dos personajes hechos con el "2" de Dela Gothic One: el morado por el cumpleaños y el lima
  por la Navidad (caen el mismo día). Son las velitas de la portada (se apagan al tocarlas), la firma de la carta,
  el retrato del billete, el favicon y la vista previa de WhatsApp.

## 3. Dirección por sección

| Sección | Dirección | Detalles |
| --- | --- | --- |
| Calzado | Anuncio de tenis de revista de streetwear | Pares con sombra, sticker de precio, "o" gigante entre Blazer y Converse, brinquito al tocarlos |
| Audífonos | Portada de disco / anuncio de música experimental | CD holográfico con texto circular, ecualizador, "BASS!!" que vibra (y hace vibrar el cel) al tocarlos. Lo demás de la sección (las almohadillas) es un "bonus track": CD sencillo japonés de 8 cm en formato tanzaku, con su obi |
| Perfumería | Fotografía publicitaria de lujo | Aviso de originales con cinta de precaución, cifra gigante detrás (200 / X), rociada al tocar el frasco |
| Tecnología | Catálogo de electrónica japonés de los 2000 | Teclas que se hunden, llamadas numeradas sobre la foto, precio en pantallita LCD |
| Ropa | Lookbook de streetwear con fondo de estudio de color (fotos de calle tipo *FRUiTS*) | Morado eléctrico para que la playera negra resalte, "XXL" gigante detrás, etiqueta colgante de cartón con el precio, tallas como etiquetas de cuello tejidas, aviso en un parche cosido |
| Lecturas | Western + manga + cartel de "se buscan" | Prioritarios grandes con líneas de velocidad; repisa de 16 tomos con los que faltan marcados |
| Finanzas | Banco de Cositas | Billete ilustrado con Los 22, tira holográfica; se voltea de 500 a 1000 |
| Clasificados | Catálogo industrial / plano técnico | Mochila dibujada como plano con cotas y cajetín; los requisitos son las anotaciones |

## 4. Decisiones sobre el contenido

- **Talla.** 28.5 cm = US 10.5 de hombre (tabla de Nike; la caja de Nike trae las dos medidas). El link de Green Glow
  ya traía `?size=10.5`; al de UNC Reimagined se le agregó para que abra en la talla correcta.
- **Precios.** Rangos con "≈" y la fuente/mes. Los Jordan se cotizaron en tiendas de reventa de México
  porque StockX cambia según talla y día (se aclara junto al precio). No se convirtió de dólares: no había un tipo de
  cambio confiable para diciembre 2026 y no se quiso inventar un número. Fuentes en el README.
- **Fotos.** Del modelo y color exactos (GOAT, Sole Retriever, Skullcandy, Redragon), recortadas y en WebP de varios anchos.
  Ningún producto lleva foto genérica o de relleno.
- **Originales.** Dos niveles: el recado general en la carta (texto del brief, tono natural) y el aviso fuerte en
  Perfumería, donde más importa. Los links salen como boletos grandes con el nombre de la tienda y un sello de "original";
  las referencias a tiendas físicas (Nike, Medrano, San Juan de Dios…) se conservan.
- **Steel Ball Run.** Los conteos ("7 tomos", "faltan 7") se calculan de `faltan`; no hay números escritos a mano.
  Todos los faltantes siguen siendo regalos válidos ("también me faltan"), pero los prioritarios van primero y grandes.
- **Links viejos.** Todos los `id` anteriores se conservaron (`#tenis`, `#one-million`, `#steel-ball-run`…).
- **YoungLA.** El link es la playera 4297 (Demon Slayer, color *Thunderclap and Flash*) y ya trae seleccionada la XXL.
  Precio de su tienda para México ($1,050 MXN). El "por fuera está mid" va tal cual, en pluma; el aviso de pedirla
  desde la página va arriba de la sección, como el de originales en Perfumería. Tallas: camisa XXL, pantalón XL.
- **Almohadillas.** El link es para el **Crusher ANC 2**, otro modelo distinto del Crusher Evo de la lista. Soulwit
  aclara que sus almohadillas para ANC 2 no le quedan al Crusher ANC, que usa la misma medida que el Evo; por eso
  el recado "que digan Crusher ANC 2". Mercado Libre no deja leer la publicación de forma automática (no se intentó
  saltar ese bloqueo) y la tienda de Soulwit estaba limitando las visitas: sin foto ni precio confirmados, va un
  esquema propio marcado "no es foto" y el índice muestra "–" en vez de inventar un precio.
- **Negritas falsas.** Dela Gothic y las demás fuentes de un solo grosor recibían una negrita sintética cuando el
  texto heredaba un peso mayor; los kanji (服, 香水) se empastaban. Se desactivó (`font-synthesis-weight: none`).

## 5. Pensado para crecer

- Agregar un regalo = un bloque en `regalos.ts`. El índice, el orden de secciones, la numeración, los conteos y la
  portada se recalculan.
- Un regalo de una categoría que no existe sale en una sección genérica ("catálogo"); se probó con una lámpara de prueba.
- Los diseños especiales aceptan más de un regalo (se probó un mouse dentro de Tecnología: las teclas dicen MOUSE).
- `opciones` admite 2, 3 o más alternativas (la "o" va entre cada par).

## 6. Revisión

- Playwright en Chromium a 375, 390, 768, 1024 y 1440 px, y WebKit (motor de Safari) a 390 px: sin scroll horizontal,
  sin elementos fuera de pantalla, sin errores en consola.
- Interacciones: velitas, rociada, bajos, billete; anclas internas sin rotas; todos los links externos con `noopener`.
- Extensibilidad: se probó una categoría inexistente (sale en el diseño genérico) y un segundo producto en
  Tecnología y en Audífonos.
- Sin JavaScript: el pre-render muestra todas las secciones, imágenes y textos.
- Con "reducir movimiento": ninguna animación infinita corre; lo escrito a mano aparece ya escrito.

---

# Iteración 1 (historial)

Notas de cómo se llegó a la página: qué se investigó, qué se descartó y por qué.

## 1. Referencias (visitadas y capturadas con Playwright, diciembre 2026)

Se abrieron en un navegador real, en tamaño celular (390 px) y escritorio (1440 px).

| Referencia | Qué se tomó |
| --- | --- |
| **The Pudding** — pudding.cool | Cada historia tiene su propia dirección de arte, pero dentro de un mismo marco (número `#229`, fecha, campo de color). Botones como calcomanías dibujadas a mano. Titulares en serif gruesa y suave + metadatos en mono/condensada. → *Cada regalo tiene su propio diseño, todos con el mismo folio.* |
| **Lynn Fisher, v.XIX** — lynnandtonic.com | Portada tipo libro: índice con puntitos guía y números romanos, papel con grano, la versión del sitio como identidad ("v.XIX"). → *El índice con puntitos; "Nº 22" como número de edición = edad.* |
| **Tiny Awards** — tinyawards.net | Una sola tinta sobre papel con grano, un óvalo dibujado a pluma alrededor del título, asteriscos como separadores. → *La capa de pluma azul: círculos, flechas y notas en una sola tinta.* |
| **The Gentlewoman** — thegentlewoman.co.uk | La portada de la revista como objeto principal, mucho aire, filetes finos y etiquetas pequeñas sobre cada sección. → *Portada que se lee como portada; filetes de 1–1.5 px; etiquetas condensadas.* |
| **Wada Sanzo, Dictionary of Color Combinations** — sanzo-wada.dmbk.io | Colección numerada; el color como estructura, no como decoración. → *Cada sección tiene su campo de color: papel, oro, noche, libro contable, periódico.* |

**Antirreferencias** (también visitadas): *Apartamento*, *Hobonichi* y *Le Labo* tapan el contenido con modales
(newsletter, país, cookies) antes de dejar ver nada. → *Cero modales, cero pantallas de carga; el contenido se ve
antes de que llegue el JavaScript (pre-render).*

*Hermès* (rediseño con ilustraciones a mano, enero 2026) bloqueó el navegador automatizado; solo se consultó la
cobertura de prensa (Fast Company, Domus), no se usa como referencia visitada.

## 2. Direcciones exploradas

1. **Revista de un solo número — "Cositas Nº 22"** *(elegida)*. Una revista hecha en casa: lo impreso (datos, precios,
   ficha de cada producto) + lo escrito a mano encima (los comentarios del PDF: "uwu", "no hay fijón",
   "pídanle ayuda a René"). Se adapta al celular porque una revista ya es vertical.
2. **Catálogo de exposición** — cada regalo como pieza de museo con su cédula ("Técnica: lona y hule").
   Muy elegante, pero frío para la familia y las bromas se perdían.
3. **Scrapbook / carta ilustrada** — cinta, polaroids, recortes. Cálido, pero fácilmente cursi y difícil de leer
   rápido en un celular (precios y tomos quedaban escondidos).
4. *(Descartada pronto)* **Ticket de tiendita** — el formato largo y angosto es perfecto para celular,
   pero convierte la lista en una compra, justo lo que no se quería.

## 3. Sistema visual

- **Dos capas.** Lo impreso no se mueve. Lo escrito a mano (pluma azul) es lo único que se anima: se "escribe"
  cuando aparece en pantalla. Con "reducir movimiento" todo aparece ya escrito.
- **Tipografía.** Fraunces (serif suave, eje SOFT al 100) para la voz de la revista; Archivo condensada para
  etiquetas; Shantell Sans para la pluma; Rye solo para el cartel del oeste.
- **Color.** Papel `#f3ede1`, tinta casi negra, una tinta directa roja (`#d43d25`) y la pluma azul.
  Cada regalo cambia de campo de color para marcar el ritmo: papel → oro → noche → papel → libro contable →
  periódico → papel. Sin rojo-y-verde navideño: la Navidad está en la fecha, el cumpleaños en las velitas.
- **Fotografía.** Fotos oficiales recortadas (sin fondo) para tratarlas como objetos sobre el papel, con sombra de
  contacto. Cada regalo con su composición: los tenis frente a frente con una "o" gigante; el One Million sobre su
  "200"; el Halloween Man X sobre su "X" (la de su caja); los mangas en una repisa real donde los que faltan
  están de frente.
- **Detalles.** Velitas que se apagan al tocarlas ("sóplenle"); cuenta regresiva en un estallido de portada;
  rociada de perfume al tocar el frasco; el billete del "Banco de Cositas" que se voltea de 500 a 1000;
  ゴゴゴ junto al cartel de JoJo's; "To Be Continued" al final (capítulo XXII → XXIII).

## 4. Decisiones sobre el contenido

El PDF es la fuente de verdad. Lo que se agregó o interpretó:

- **16 tomos** de Steel Ball Run: dato de la Tienda Panini México (la edición termina en el Nº 16). Los que no están
  en la lista de faltantes se muestran como "ya lo tengo".
- **Talla 28.5 cm** para los dos tenis (confirmada después; el "CM 29" de la captura del PDF era el filtro de la tienda).
- **Precios aproximados de los perfumes**: el PDF no los traía; se buscaron en diciembre de 2026 (fuentes en el README)
  y se muestran como rango con la nota "cambia según el vendedor". El "Está barato" del PDF se conserva en la cita.
- **Portada del tomo 2**: la Tienda Panini ya no la tiene; se tomó de Whakoom (misma edición de Panini México).
- "Eau de Toilette (el tradicional)" y la marca Rabanne salen del propio link de Mercado Libre del PDF.
- "Ojo: que diga MAN X" junto a la foto de la caja: para no confundirlo con otros Halloween Man.
- El billete es una ilustración propia (no reproduce un billete real ni a ninguna persona); "un quiñón" es un guiño
  al meme del PDF.
- La mochila no tiene modelo, precio ni tienda en el PDF: se muestra como anuncio clasificado, con un dibujo
  genérico, sin foto de un producto específico.
- Coordinación: botón "Avísale al grupo" que abre WhatsApp con un mensaje listo. No hay sistema de reservas.
