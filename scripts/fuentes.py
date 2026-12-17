"""
Genera las tipografías de /public/fuentes, recortadas a los caracteres
que de verdad usa el sitio (las japonesas pesan varios MB completas).

    pip install fonttools brotli
    python scripts/fuentes.py

Vuelve a correrlo si agregas texto con caracteres nuevos (kanji, kana,
símbolos): el script lee todo src/ e index.html y los incluye solo.
Las fuentes originales se descargan una vez a scripts/.cache-fuentes/.
Todas son SIL Open Font License.
"""
import re
import string
import urllib.request
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

RAIZ = Path(__file__).resolve().parent.parent
CACHE = Path(__file__).resolve().parent / ".cache-fuentes"
SALIDA = RAIZ / "public" / "fuentes"
CACHE.mkdir(exist_ok=True)
SALIDA.mkdir(parents=True, exist_ok=True)

GF = "https://github.com/google/fonts/raw/main/ofl/"

# (archivo de salida, origen en Google Fonts o ruta local, ejes a fijar/limitar)
FUENTES = [
    ("dela.woff2", GF + "delagothicone/DelaGothicOne-Regular.ttf", None),
    ("biz.woff2", GF + "bizudpgothic/BIZUDPGothic-Regular.ttf", None),
    ("biz-negrita.woff2", GF + "bizudpgothic/BIZUDPGothic-Bold.ttf", None),
    ("michroma.woff2", GF + "michroma/Michroma-Regular.ttf", None),
    ("dotgothic.woff2", GF + "dotgothic16/DotGothic16-Regular.ttf", None),
    ("hachimaru.woff2", GF + "hachimarupop/HachiMaruPop-Regular.ttf", None),
    ("shippori.woff2", GF + "shipporiminchob1/ShipporiMinchoB1-ExtraBold.ttf", None),
    (
        "archivo.woff2",
        RAIZ / "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
        {"wdth": (62, 125), "wght": (200, 900)},
    ),
    ("rye.woff2", RAIZ / "node_modules/@fontsource/rye/files/rye-latin-400-normal.woff2", None),
]


def caracteres_del_sitio() -> str:
    """Todo carácter que aparezca en el código y textos del sitio."""
    texto = ""
    for p in list((RAIZ / "src").rglob("*")) + [RAIZ / "index.html"]:
        if p.suffix in {".ts", ".tsx", ".css", ".html"} and p.is_file():
            texto += p.read_text(encoding="utf-8")
    base = string.printable + "".join(chr(c) for c in range(0xA0, 0x100))
    base += "–—‘’“”•…·×÷€¥←→↑↓↗✓✦★☆♪♥"
    # sin emojis (los dibuja el sistema)
    propios = re.sub(r"[\U0001F000-\U0001FAFF☀-➿️]", "", texto)
    return "".join(sorted(set(base + propios)))


def origen(fuente) -> Path:
    if isinstance(fuente, Path):
        return fuente
    destino = CACHE / fuente.rsplit("/", 1)[-1]
    if not destino.exists():
        print("descargando", destino.name)
        urllib.request.urlretrieve(fuente, destino)
    return destino


texto = caracteres_del_sitio()
print(f"{len(texto)} caracteres distintos en el sitio")

for nombre, fuente, ejes in FUENTES:
    ruta = origen(fuente)
    f = TTFont(ruta, lazy=False)
    opciones = subset.Options()
    opciones.flavor = "woff2"
    opciones.layout_features = ["kern", "liga", "palt", "vert", "vrt2", "locl"]
    opciones.hinting = False
    opciones.desubroutinize = True
    opciones.name_IDs = ["*"]
    sub = subset.Subsetter(opciones)
    sub.populate(text=texto)
    # primero se recorta y después se limitan los ejes (al revés falla con fuentes variables)
    sub.subset(f)
    if ejes:
        instantiateVariableFont(f, ejes, inplace=True, updateFontNames=False)
    f.flavor = "woff2"
    f.save(SALIDA / nombre)
    print(f"{nombre:20} {ruta.stat().st_size / 1024:8.0f} KB -> {(SALIDA / nombre).stat().st_size / 1024:6.1f} KB")
