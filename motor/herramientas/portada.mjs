// Pone en ../index.html las etiquetas que leen Discord, WhatsApp, X, etc. para la vista previa del enlace
// (título, descripción e imagen docs/vista-previa.png). Lo corre build.sh después de copiar la página.
// Uso (desde motor/): node herramientas/portada.mjs [opción=1] [archivo=../index.html]
//   con otro archivo (6/12/2026: ../store-demo.html, la demostración del modo tienda) el enlace y el título son los de esa página
import fs from 'fs';
const N = process.argv[2] || '1', URL_SITIO = 'https://micho021.github.io/pc-builder-3d/', ARCH = process.argv[3] || '../index.html', DEMO = ARCH !== '../index.html';
const D = JSON.parse(fs.readFileSync(`builds/opcion-${N}.json`, 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const titulo = DEMO ? 'PC Builder 3D · Store mode demo' : (D.titulo || 'PC Builder 3D');
const desc = DEMO ? `What a computer store's customer receives: ${D.h1}, in 3D, with the store's logo, contact, WhatsApp button and PDF quote. Example with a fictitious store.` : `${D.h1}. Real store prices, a 3D model of every part, compatibility, power use and PassMark scores. No made-up data: every number has a source.`;
const meta = [
  ['name', 'description', desc], ['property', 'og:type', 'website'], ['property', 'og:site_name', 'PC Builder 3D'],
  ['property', 'og:title', titulo], ['property', 'og:description', desc], ['property', 'og:url', URL_SITIO + (DEMO ? ARCH.replace(/^\.\.\//, '') : '')],
  ['property', 'og:image', URL_SITIO + 'docs/vista-previa.png'], ['property', 'og:image:width', '1280'], ['property', 'og:image:height', '640'],
  ['property', 'og:image:alt', 'PC Builder 3D: a gaming PC with monitor and peripherals in 3D'],
  ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', titulo], ['name', 'twitter:description', desc],
  ['name', 'twitter:image', URL_SITIO + 'docs/vista-previa.png'],
].map(([a, k, v]) => `<meta ${a}="${k}" content="${esc(v)}">`).join('\n');
const f = ARCH; let s = fs.readFileSync(f, 'utf8');
if (!s.includes('</title>')) throw new Error(f + ' no tiene <title>');
s = s.replace(/<meta (name="description"|property="og:[^"]*"|name="twitter:[^"]*")[^>]*>\n?/g, '');   // si ya estaban, se reemplazan
s = s.replace('</title>', '</title>\n' + meta);
// La página sale de generar.mjs sin esqueleto (en los artefactos de Claude el visor lo pone). Fuera de ahí hace falta:
// doctype (modo estándar), charset (tildes y «·» bien al abrir el archivo) y viewport (sin él, el celular la dibuja a ~980 px
// de ancho y no se activa el diseño para celular).
if (!/^<!doctype/i.test(s)) s = '<!doctype html>\n<html lang="en">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' + s;
fs.writeFileSync(f, s);
console.log('Vista previa del enlace lista en ' + f);
