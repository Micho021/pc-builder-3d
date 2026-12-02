#!/usr/bin/env bash
# Arma la página: plantilla/pc.html (lo común) + escenas/opcion-1.js (escena 3D) + builds/opcion-1.json (datos),
# con la interfaz en inglés (idiomas/en.json), y la copia como index.html en la raíz del repositorio.
# Cada /*@@modulo nombre@@*/ se reemplaza por modulos/nombre.js.
set -e
cd "$(dirname "$0")"
node herramientas/generar.mjs 1 --idioma en > /dev/null
node -e "const s=require('fs').readFileSync('pc-opcion-1.html','utf8');const m=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];require('fs').writeFileSync('.chk.js',m[m.length-1][1])"
node --check .chk.js || { echo "Error de sintaxis en pc-opcion-1.html"; exit 1; }
rm -f .chk.js
cp pc-opcion-1.html ../index.html
node herramientas/portada.mjs 1 > /dev/null   # vista previa del enlace (Discord, WhatsApp…): docs/vista-previa.png
node herramientas/panel-tienda.mjs > /dev/null   # panel de la tienda (modo tienda): tiendas/panel-tienda.html
echo "Listo: index.html"
