# Proceso de diseño — Cositas Nº 22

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
