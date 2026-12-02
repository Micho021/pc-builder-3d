// Junta varias opciones en una sola página (un solo artefacto) con menú y «Comparar opciones» (tabla, gabinetes a escala y en 3D).
// Uso: node herramientas/juntar-opciones.mjs 15 16 17 --titulo "PCs para jugar" [--sub "texto bajo el título"] [--idioma en] [--tienda <carpeta>] --salida pc-varias.html
//   Cada opción se arma con generar.mjs (mismo idioma y tienda); el nombre corto del menú sale de "menu":{"titulo","sub"} en builds/opcion-N.json
//   (si no está, del h1). La plantilla es plantilla/varias.html; el 3D del comparador, modulos/comparador-3d.js.
import fs from 'fs';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { aplicar as traducir } from './idioma-lib.mjs';

const args = process.argv.slice(2), opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : ''; };
const nums = []; for (let i = 0; i < args.length; i++) { if (args[i].startsWith('--')) { i++; continue } if (/^\d+$/.test(args[i])) nums.push(args[i]); }
if (nums.length < 2) { console.error('Uso: node juntar-opciones.mjs N1 N2 [N3…] --titulo "…" [--sub "…"] [--idioma código] [--tienda carpeta] --salida archivo.html'); process.exit(1); }
const titulo = opt('--titulo') || 'Opciones de PC', sub = opt('--sub'), idioma = opt('--idioma'), tienda = opt('--tienda'), salida = opt('--salida') || 'pc-varias.html';
fs.mkdirSync('.cmp-tmp', { recursive: true });

const data = [], paginas = [];
for (const n of nums) {
  const J = JSON.parse(fs.readFileSync(`builds/opcion-${n}.json`, 'utf8'));
  if (J.ambiente) throw new Error(`La opción ${n} es un ambiente (como la 8 o la 9): juntar-opciones solo junta PCs hechas con la plantilla`);
  const tmp = `.cmp-tmp/junta-${n}.html`, a = [n, '--salida', tmp];
  if (idioma) a.push('--idioma', idioma); if (tienda) a.push('--tienda', tienda);
  execFileSync('node', [fileURLToPath(new URL('./generar.mjs', import.meta.url)), ...a], { stdio: ['ignore', 'ignore', 'inherit'] });
  const s = fs.readFileSync(tmp, 'utf8');
  const ia = s.indexOf('const PARTS=['), ib = s.indexOf('\n];', ia); if (ia < 0) throw new Error(`La opción ${n} no tiene PARTS`);
  const P = (0, eval)(s.slice(ia + 12, ib + 2)), pw = JSON.parse(s.match(/const POWER=(\{[^;]*\});/)[1]);
  const max = pw.cpu + pw.gpu + pw.board + pw.ram + pw.ssd + pw.fans, g = id => { const p = P.find(q => q.id === id); return p ? p.name : '' };
  const apagados = (J['periféricos'] && J['periféricos'].apagadosAlInicio) || [];
  const pa = s.indexOf('<div class="pm-sum">'), pm = pa < 0 ? '' : s.slice(pa, s.indexOf('<h3', pa)), pv = [...pm.matchAll(/<b>([^<]*)<\/b>/g)].map(x => x[1]);
  const caja = P.find(p => p.id === 'case') || {}, loc = (J.formato && J.formato.locale) || J.idioma || 'es-CO';
  data.push({ k: 'opcion-' + n, id: 'p' + n, t: (J.menu && J.menu.titulo) || J.h1, sub: (J.menu && J.menu.sub) || '', moneda: J.moneda || 'COP', loc,
    dec: P.some(p => p.price % 1) ? 2 : 0,
    pc: Math.round(P.filter(p => !p.cat).reduce((x, p) => x + p.price, 0) * 100) / 100,
    per: Math.round(P.filter(p => p.cat === 'per' && !apagados.includes(p.id)).reduce((x, p) => x + p.price, 0) * 100) / 100,
    cpu: g('cpu'), gpu: g('gpu'), ram: g('ram'), ssd: g('ssd'), psu: g('psu'), case: g('case'), cool: g('aio') || g('cooler'),
    max, psuW: pw.psu, margin: Math.round((1 - max / pw.psu) * 100), caja: caja.medidasMm || null, cajaN: caja.name || '',
    agot: P.filter(p => !p.cat && /agotad|out of stock|sold out|épuisé|rupture/i.test(p.st || '')).map(p => p.name.split(' (')[0]),
    resv: P.filter(p => !p.cat && /reserva|preventa|pre-?order|backorder|précommande/i.test(p.st || '')).length,
    stores: [...new Set(P.filter(p => p.price > 0).map(p => p.store.split(' (')[0]))].join(', '),
    pmC: pv[0] || '', pmG: g('gpu') ? (pv[1] || '') : '' });
  paginas.push(`<script type="application/json" id="p${n}">${JSON.stringify(s).replace(/<\//g, '<\\/')}</script>`);
}

let h = fs.readFileSync('plantilla/varias.html', 'utf8');
h = h.replace('/*@@modulo comparador-3d@@*/', () => fs.readFileSync('modulos/comparador-3d.js', 'utf8'));
// idioma de la cabecera y del comparador (las opciones ya vienen traducidas de generar.mjs)
if (idioma && idioma !== 'es') {
  const f = `idiomas/${idioma}.json`; if (!fs.existsSync(f)) throw new Error(`No hay traducción para «${idioma}»: node idioma.mjs pendientes ${idioma}`);
  h = traducir(h, JSON.parse(fs.readFileSync(f, 'utf8')).textos).replace('<html lang="es">', `<html lang="${idioma}">`);
}
const escH = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
h = h.split('@@TITULO@@').join(escH(titulo)).replace('@@SUB@@', escH(sub)).replace('<p>@@SUB@@</p>', '');
if (!sub) h = h.replace('<p></p>', '');
h = h.replace('/*@@DATOS@@*/[]', () => JSON.stringify(data.map(d => d)).replace(/<\//g, '<\\/'));
h = h.replace('<!--@@PAGINAS@@-->', () => paginas.join('\n'));
// revisión de sintaxis del código de la página (sin las opciones, que ya revisa generar)
const m = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)]; fs.writeFileSync('.cmp-tmp/junta-chk.js', m[m.length - 1][1]);
execFileSync('node', ['--check', '.cmp-tmp/junta-chk.js'], { stdio: 'inherit' });
fs.writeFileSync(salida, h);
console.log(`Listo: ${salida} (${nums.length} opciones, ${(h.length / 1048576).toFixed(2)} MB)`);
data.forEach(d => console.log(`  ${d.k}: ${d.t} · PC ${d.pc} + periféricos ${d.per} ${d.moneda}${d.caja ? '' : ' · sin medidasMm del gabinete (no sale en el dibujo ni en el 3D)'}`));
