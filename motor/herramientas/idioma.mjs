// Traducción de la interfaz de la página (la hace Claude en la sesión; aquí se guarda y se revisa).
//   node herramientas/idioma.mjs extraer                     → idiomas/cadenas-es.json: todos los textos de la interfaz (plantilla y módulos)
//   node herramientas/idioma.mjs pendientes <código>         → idiomas/<código>-pendientes.json: textos sin traducir, para llenar
//   node herramientas/idioma.mjs unir <código> [archivo]     → agrega las traducciones (por defecto <código>-pendientes.json) a idiomas/<código>.json
// Después: node herramientas/generar.mjs N --idioma <código>. Los textos de cada build (título, notas, descripciones) van en su JSON, ya traducidos.
import fs from 'fs';
import { extraer, expresiones } from './idioma-lib.mjs';
const [, , cmd, cod, archivo] = process.argv;
fs.mkdirSync('idiomas', { recursive: true });
const leer = f => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
const guardar = (f, o) => fs.writeFileSync(f, JSON.stringify(o, null, 1) + '\n');
if (cmd === 'extraer') {
  const ctx = {}, l = extraer(ctx); guardar('idiomas/cadenas-es.json', l); guardar('idiomas/contexto-es.json', Object.fromEntries(l.map(t => [t, ctx[t] || '']))); console.log(`idiomas/cadenas-es.json: ${l.length} textos (y contexto-es.json: dónde aparece cada uno, para traducir los pedazos de frases)`);
} else if (cmd === 'pendientes' && cod) {
  const l = leer('idiomas/cadenas-es.json') || extraer(), D = (leer(`idiomas/${cod}.json`) || { textos: {} }).textos;
  const p = Object.fromEntries(l.filter(t => !(t in D)).map(t => [t, '']));
  guardar(`idiomas/${cod}-pendientes.json`, p);
  console.log(`idiomas/${cod}-pendientes.json: ${Object.keys(p).length} textos por traducir (de ${l.length}).`);
  console.log('Reglas: conservar los espacios del principio y del final, las ${…} tal cual, «» y nombres de productos, marcas, tiendas y programas; no traducir siglas (BIOS, USB, RGB, PassMark).');
} else if (cmd === 'unir' && cod) {
  const f = archivo || `idiomas/${cod}-pendientes.json`, N = leer(f); if (!N) throw new Error('No encontré ' + f);
  const dest = leer(`idiomas/${cod}.json`) || { idioma: cod, textos: {} }, malos = [];
  for (const [a, b] of Object.entries(N)) {
    if (!b) continue;
    let t = b; const ini = a.match(/^\s*/)[0], fin = a.match(/\s*$/)[0]; t = ini + t.trim() + fin;   // mismos espacios que el original
    if (expresiones(a) !== expresiones(t)) { malos.push(a); continue; }
    dest.textos[a] = t;
  }
  dest.actualizado = new Date().toISOString().slice(0, 10); guardar(`idiomas/${cod}.json`, dest);
  const l = leer('idiomas/cadenas-es.json') || [], faltan = l.filter(t => !(t in dest.textos));
  console.log(`idiomas/${cod}.json: ${Object.keys(dest.textos).length} textos traducidos · faltan ${faltan.length}` + (malos.length ? ` · ${malos.length} rechazados (cambiaron las \${…}): ${malos.join(' | ')}` : ''));
  if (!faltan.length && f.endsWith('-pendientes.json')) fs.unlinkSync(f);
} else console.log('Uso: node idioma.mjs extraer | pendientes <código> | unir <código> [archivo]');
