#!/usr/bin/env bash
# Arma pc-opcion-1.html: plantilla/pc.html (lo común) + escenas/opcion-1.js (escena 3D) + builds/opcion-1.json (datos),
# con la interfaz en inglés (idiomas/en.json). Cada /*@@modulo nombre@@*/ se reemplaza por modulos/nombre.js.
set -e
cd "$(dirname "$0")"
node generar.mjs 1 --idioma en > /dev/null
node -e "const s=require('fs').readFileSync('pc-opcion-1.html','utf8');const m=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];require('fs').writeFileSync('.chk.js',m[m.length-1][1])"
node --check .chk.js || { echo "Error de sintaxis en pc-opcion-1.html"; exit 1; }
rm -f .chk.js
node panel-tienda.mjs > /dev/null   # panel de la tienda (modo tienda)
echo "Listo: pc-opcion-1.html"
