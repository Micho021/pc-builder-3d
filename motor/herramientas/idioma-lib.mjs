// Textos de la interfaz para traducir la página (opciones 1–7 y modo tienda).
// extraer(): lista de textos en español de plantilla/pc.html y modulos/*.js (botones, pestañas, paneles, visor, ensamblado, chat, PDF).
//   No toma las piezas 3D (componentes/, escenas/): sus letreros son parte de cómo se ve cada producto y no se traducen.
// aplicar(s, dic): reemplaza en la página cada texto por su traducción, solo donde aparece como texto (entre comillas o entre etiquetas).
import fs from 'fs';

const FUENTES = () => ['plantilla/pc.html', 'plantilla/varias.html', ...fs.readdirSync('modulos').filter(f => f.endsWith('.js')).map(f => 'modulos/' + f), 'herramientas/datos-lib.mjs'];   // datos-lib escribe el panel de PassMark
// palabras que son código aunque parezcan texto (teclas, fuentes, eventos)
const CODIGO = new Set(['Escape', 'Enter', 'Tab', 'Home', 'End', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Shift', 'Control', 'Alt', 'Meta',
  'Inter', 'Arial', 'Helvetica', 'Calibri', 'DOMContentLoaded', 'Backspace', 'Delete', 'Space', 'Infinity', 'NaN']);
// letreros de los modelos 3D (teclas, etiquetas de producto) y clases CSS que parecen texto
const NO_TRADUCIR = new Set(['Esc', 'Ctrl', 'Fn', 'Num', 'Caps', 'Alt', 'AltGr', 'Win', 'intel ARC', 'AC INPUT 100-240V~ 10-5A 50-60Hz', 'label dim', 'Hz', 'Geometry', 'sí', 'país', 'pais', 'página', 'pagina', '¿el precio', 'el precio', 'después de', 'Micro-ATX', 'PassMark PerformanceTest']);
const TIPOGRAFIAS = new Set(['Chakra Petch', 'Exo 2', 'IBM Plex Mono', 'IBM Plex Sans', 'Manrope', 'Space Grotesk', 'JetBrains Mono']);
// palabras sueltas en minúscula que sí son interfaz (meses y similares)
const MESES = ['media', 'alta', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre', 'ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function esTexto(t) {
  const s = t.trim();
  const sinExpr = s.replace(/\$\{[^}]*\}/g, '').replace(/\{\w+\}/g, '');   // ${…} de JS y {n} de las frases con números
  if (/[{}=]|;(?!\s)|&&|\|\||=>|\.\w+\(|<<|\/[A-Z][a-z]|^--|\bconst\b|\blet\b|\bfunction\b|\breturn\b/.test(sinExpr)) return false;   // código, CSS o PDF
  if (/'\+|\+'|\)\+|\?'|^['`]|\\n|%PDF|\b0 obj\b|^xref|translate\(|\bage-/.test(s)) return false;                              // restos de código
  if (TIPOGRAFIAS.has(s) || NO_TRADUCIR.has(s) || /^<!--/.test(s) || /^px [A-Z]/.test(s) || /^en datos\//.test(s)) return false;
  if (/^[A-Z][a-z]+(?:[A-Z][a-z]*)+$/.test(s)) return false;                   // NombresDeClase (BufferGeometry, IntersectionObserver)
  if (/[\]\[]/.test(sinExpr) && /\./.test(sinExpr) && !/\s[a-záéíóúñ]{3,}/.test(sinExpr)) return false;   // selectores
  if (/^[\w\s.,:+*\/()\[\]-]*$/.test(sinExpr) && !/[a-záéíóúñ]{3,}\s+[a-záéíóúñ]{2,}|\b[a-záéíóúñ]{2}\s+[a-záéíóúñ]{4,}/i.test(sinExpr) &&!/^[A-ZÁÉÍÓÚÑ¿¡][a-záéíóúñü]/.test(s) && !MESES.includes(s)) return false;   // sin palabras: «o o o», fórmulas
  if (s.length < 2 || !/[A-Za-zÁÉÍÓÚÑáéíóúñü]/.test(s)) return false;
  if (CODIGO.has(s)) return false;
  if (/^(https?:|data:|mailto:|#\w|\.\w|\[|\/|\\)/.test(s) || /^[\w.-]+\.(js|mjs|html|css|png|jpe?g|webp|svg|json|pdf)$/i.test(s)) return false;
  if (/[{}]|;(?!\s)/.test(sinExpr) && /:/.test(sinExpr)) return false;     // CSS
  if (/^\d+(px|pt|em|%)?( \d+(px|pt|em|%)?)*$/.test(s) || /\b\d+px\b/.test(s) && /[A-Z][a-z]+,/.test(s)) return false;   // medidas y fuentes
  if (/^(rgba?|hsla?|#)[(\da-f]/i.test(s) || /^#[0-9a-f]{3,8}$/i.test(s)) return false;
  if (!/[a-záéíóúñü]/.test(s)) return false;                                   // TODO EN MAYÚSCULAS: letreros y siglas
  if (/^[a-z][\w-]*$/i.test(s) && !/^[A-ZÁÉÍÓÚÑ]/.test(s) && !MESES.includes(s)) return false;   // identificadores (clases, ids, claves)
  if (/^[a-z]+[A-Z]\w*$/.test(s)) return false;                               // camelCase
  if (/^(on|is|has|get|set)[A-Z]/.test(s) || /^[a-z]+(-[a-z]+)+$/.test(s)) return false;
  return true;
}
const html = t => /<\/?[a-z][^>]*>/i.test(t);
// textos entre etiquetas y en atributos legibles, dentro de un trozo de HTML
function deHtml(t, out) {
  // entre etiquetas; si hay datos en medio (${…}), cada pedazo de texto por separado
  for (const m of t.matchAll(/>([^<>]+)</g)) for (const p of m[1].split(EXPR)) if (esTexto(p)) out.add(p.trim());
  for (const m of t.matchAll(/\b(aria-label|title|placeholder|alt|aria-description|data-tip)="([^"]+)"/g)) for (const p of m[2].split(EXPR)) if (esTexto(p)) out.add(p.trim());
}
const EXPR = /\$\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/;   // una ${…} (con llaves anidadas)
// literales de texto de un código JS: recorre carácter por carácter (comentarios, expresiones regulares, ${…} anidadas)
export function literales(src) {
  const out = []; let i = 0, prev = '';
  const regexPuede = () => !prev || /[(,=:[!&|?{};+\-*%<>~^]$/.test(prev) || /\b(return|typeof|case|in|of|delete|void|throw|new)$/.test(prev);
  function cadena(q) {   // i apunta a la comilla de apertura
    const ini = i; i++; let txt = '';
    while (i < src.length) { const c = src[i];
      if (c === '\\') { txt += c + src[i + 1]; i += 2; continue; }
      if (c === q) { i++; break; }
      if (q === '`' && c === '$' && src[i + 1] === '{') { const a = i; i += 2; codigo('}'); txt += src.slice(a, i); continue; }
      if (q !== '`' && c === '\n') break;
      txt += c; i++; }
    out.push({ q, txt, antes: src.slice(Math.max(0, ini - 14), ini), ctx: src.slice(Math.max(0, ini - 90), Math.min(src.length, i + 90)).replace(/\s+/g, ' ') });
  }
  function codigo(cierre) {   // hasta la llave de cierre (si hay) al mismo nivel
    let nivel = 0;
    while (i < src.length) { const c = src[i], d = src[i + 1];
      if (c === '/' && d === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (c === '/' && d === '*') { const j = src.indexOf('*/', i + 2); i = j < 0 ? src.length : j + 2; continue; }
      if (c === "'" || c === '"' || c === '`') { cadena(c); prev = 'x'; continue; }
      if (c === '/' && regexPuede()) { i++; let clase = false; while (i < src.length) { const e = src[i]; if (e === '\\') { i += 2; continue; } if (e === '[') clase = true; else if (e === ']') clase = false; else if (e === '/' && !clase) break; else if (e === '\n') break; i++; } i++; while (/[a-z]/.test(src[i] || '')) i++; prev = 'x'; continue; }
      if (cierre && c === '{') nivel++;
      if (cierre && c === '}') { if (!nivel) { i++; return; } nivel--; }
      if (!/\s/.test(c)) prev = (/\w/.test(c) ? (prev.match(/\w*$/) && /\w$/.test(prev) ? prev + c : c) : c).slice(-10);
      i++; }
  }
  codigo('');
  return out;
}
export function extraer(contexto) {
  const out = new Set();
  const conCtx = (src, ctx) => { const antes = new Set(out); return () => { if (contexto) for (const t of out) if (!antes.has(t) && !contexto[t]) contexto[t] = ctx; }; };
  for (const f of FUENTES()) {
    let s = fs.readFileSync(f, 'utf8');
    if (f.endsWith('.html')) { // partes de HTML (fuera de <script> y <style>)
      const sinCodigo = s.replace(/<script[\s\S]*?(<\/script>|$)/g, '').replace(/<style[\s\S]*?<\/style>/g, ''); deHtml(sinCodigo, out);
      s = [...s.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)(?:<\/script>|$)/g)].map(m => m[1]).join('\n');   // el último <script> de la plantilla no se cierra
    }
    // literales de JS: '…', "…", `…`
    for (const { q, txt: lit, antes, ctx } of literales(s)) {
      if (/Error\(\s*$|throw\s*$|fillText\($|font=$|\.font\s*=\s*$|querySelector(All)?\($|getElementById\($|classList\.\w+\($|setAttribute\($|addEventListener\($|toLocaleString\($|use\($|createElement\($/.test(antes)) continue;
      const fin = conCtx(s, ctx);
      if (html(lit)) deHtml('>' + lit + '<', out);
      else if (q === '`' && /\$\{/.test(lit)) { if (esTexto(lit)) out.add(lit); }   // plantilla con ${…}: se traduce entera
      else if (esTexto(lit)) out.add(lit);
      fin();
    }
  }
  return [...out].sort((a, b) => a.localeCompare(b, 'es'));
}
// las ${…} de una traducción deben ser las mismas que las del original
export const expresiones = t => (t.match(/\$\{[^}]*\}|\{\w+\}/g) || []).sort().join('|');
export function aplicar(s, dic) {
  // apóstrofo y comillas tipográficos: no rompen los textos que van entre comillas en el código (y son lo correcto al escribir)
  const tipo = b => b.replace(/(\w)'(\w)/g, '$1’$2').replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”').replace(/"/g, '”');
  const pares = Object.entries(dic).map(([a, b]) => [a, b && b.includes('${') ? b : tipo(b || '')]).filter(([a, b]) => b && a !== b).sort((x, y) => y[0].length - x[0].length);
  const escRe = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const [a, b] of pares) {
    const jsA = a.replace(/\\/g, '\\\\'), q = (t, c) => t.replace(new RegExp(c, 'g'), '\\' + c);
    s = s.split(`'${a}'`).join(`'${q(b, "'")}'`).split(`"${a}"`).join(`"${q(b, '"')}"`).split('`' + a + '`').join('`' + b + '`');
    s = s.replace(new RegExp('>(\\s*)' + escRe(a) + '(\\s*)<', 'g'), (_, x, y) => '>' + x + b.replace(/</g, '&lt;') + y + '<');
    // pedazos de texto entre una etiqueta o un dato (${…}) y otra etiqueta o dato, dentro de plantillas de JS
    if (!a.includes('${')) s = s.replace(new RegExp('(>|\\})(\\s*)' + escRe(a.trim()) + '(\\s*)(?=<|\\$\\{|[\'"`])', 'g'), (_, x, y, z) => x + y + b.trim().replace(/</g, '&lt;') + z);
    // texto al principio de una cadena de JS que sigue con HTML (p. ej. 'Explorar <span…>▾</span>')
    if (!a.includes('${') && !/['"`<>]/.test(a)) s = s.replace(new RegExp('([\'"`])' + escRe(a.trim()) + '(\\s+)(?=<[a-z])', 'g'), (_, q, z) => q + b.trim().replace(/</g, '&lt;') + z);
    s = s.replace(new RegExp('\\b(aria-label|title|placeholder|alt|aria-description|data-tip)="' + escRe(a) + '"', 'g'), (_, k) => `${k}="${b.replace(/"/g, '&quot;')}"`);
  }
  return s;
}
