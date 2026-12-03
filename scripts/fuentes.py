"""
Genera las tipografías optimizadas de /public/fuentes a partir de los
paquetes de Fontsource (node_modules). Solo hace falta volver a correrlo
si cambias los ejes/pesos que usa el sitio.

    pip install fonttools brotli
    python scripts/fuentes.py

Fija los ejes variables que el diseño usa con un solo valor (p. ej. SOFT=100)
y deja libres solo los que sí cambian (peso, tamaño óptico, ancho).
"""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

RAIZ = Path(__file__).resolve().parent.parent
NM = RAIZ / "node_modules"
SALIDA = RAIZ / "public" / "fuentes"
SALIDA.mkdir(parents=True, exist_ok=True)

TRABAJOS = [
    # (origen, destino, ejes)
    (
        "@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2",
        "fraunces.woff2",
        {"SOFT": 100, "WONK": 0, "opsz": (9, 144), "wght": (300, 900)},
    ),
    (
        "@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2",
        "fraunces-italica.woff2",
        {"SOFT": 100, "WONK": 1, "opsz": (9, 144), "wght": (300, 900)},
    ),
    (
        "@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
        "archivo.woff2",
        {"wdth": (62, 100), "wght": (200, 900)},
    ),
    (
        "@fontsource-variable/shantell-sans/files/shantell-sans-latin-full-normal.woff2",
        "shantell.woff2",
        {"INFM": 100, "BNCE": 35, "SPAC": 0, "wght": 500},
    ),
]

for origen, destino, ejes in TRABAJOS:
    f = TTFont(NM / origen)
    antes = (NM / origen).stat().st_size
    instantiateVariableFont(f, ejes, inplace=True, updateFontNames=False)
    f.flavor = "woff2"
    f.save(SALIDA / destino)
    print(f"{destino:24} {antes / 1024:6.1f} KB -> {(SALIDA / destino).stat().st_size / 1024:6.1f} KB")

# Rye (estática): solo se usa en el cartel de "Se buscan" → solo letras
from fontTools import subset

rye = NM / "@fontsource/rye/files/rye-latin-400-normal.woff2"
opciones = subset.Options()
opciones.flavor = "woff2"
opciones.layout_features = ["kern", "liga"]
f = TTFont(rye)
sub = subset.Subsetter(opciones)
letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÉÍÓÚÜÑáéíóúüñ ¡!¿?.,'"
sub.populate(text=letras)
sub.subset(f)
f.flavor = "woff2"
f.save(SALIDA / "rye.woff2")
print(f"{'rye.woff2':24} {rye.stat().st_size / 1024:6.1f} KB -> {(SALIDA / 'rye.woff2').stat().st_size / 1024:6.1f} KB")
