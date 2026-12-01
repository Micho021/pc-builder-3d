// Contraste (WCAG) de los colores de texto de cada estilo, en claro y oscuro. Uso: node pruebas/prueba-contraste.mjs
// Los colores con transparencia (rgba) se mezclan sobre el --bg del mismo estilo, como los ve la persona.
import fs from 'fs';
const s = fs.readFileSync('plantilla/pc.html', 'utf8');
const hex2 = n => n.toString(16).padStart(2, '0');
function tokens(bloque, bgBase) {
  const T = Object.fromEntries([...bloque.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{3,8})/g)].map(m => [m[1], m[2]]));
  const bg = (T.bg || bgBase || '#000000').replace('#', '');
  for (const m of bloque.matchAll(/--([a-z-]+):\s*rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/g)) {
    const a = +m[5]; T[m[1]] = '#' + [2, 3, 4].map((k, i) => hex2(Math.round(a * +m[k] + (1 - a) * parseInt(bg.slice(i * 2, i * 2 + 2), 16)))).join('');
  }
  return T;
}
const lum = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const c = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const blk = sel => { const i = s.indexOf(sel); return i < 0 ? null : s.slice(i, s.indexOf('}', i)); };
const base = tokens(blk(':root{'));
const estilos = { 'actual claro': base, 'actual oscuro': { ...base, ...tokens(blk(':root[data-theme="dark"]{')) } };
for (const u of ['neon', 'minimal', 'blueprint', 'glass']) { const b = blk(`:root[data-ui="${u}"]{`); if (b) estilos[u] = { ...base, ...tokens(b) }; }
const pares = [['fg', 'panel', 'texto'], ['muted', 'panel', 'texto secundario'], ['price', 'panel', 'precios'], ['warn', 'panel', 'avisos'], ['accent', 'panel', 'enlaces/acento'], ['panel', 'accent', 'texto sobre botón activo']];
let malos = 0;
for (const [n, T] of Object.entries(estilos)) {
  const r = pares.filter(([a, b]) => T[a] && T[b]).map(([a, b, d]) => { const v = ratio(T[a], T[b]); if (v < 4.5) malos++; return `${d} ${v.toFixed(1)}${v < 4.5 ? ' ✗' : ''}`; });
  console.log(n.padEnd(14), r.join(' · '));
}
console.log(malos ? `${malos} combinaciones bajo 4,5` : 'Todas las combinaciones pasan 4,5 (WCAG AA para texto normal)');
