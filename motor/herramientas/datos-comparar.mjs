// Compara dos versiones de una opción: las piezas y las etiquetas cortas deben valer lo mismo (aunque cambien las comillas)
// y el resto del archivo ser idéntico. Uso: node herramientas/datos-comparar.mjs antes.html despues.html [--espacios]
//   --espacios: ignora los espacios al principio y al final de cada línea (sangrías distintas)
import fs from 'fs';
const args = process.argv.slice(2), espacios = args.includes('--espacios');
const [A, B] = args.filter(a => !a.startsWith('--')).map(f => fs.readFileSync(f, 'utf8'));
function split(s) {
  const vals = {};
  const a = s.indexOf('const PARTS=['), b = s.indexOf('\n];', a);
  vals.piezas = eval(s.slice(a + 12, b + 2)); s = s.slice(0, a) + '«PARTS»' + s.slice(b);
  s = s.replace(/const short=(\{.*\});/, (_, o) => { vals.etiquetas = eval('(' + o + ')'); return 'const short=«»;'; });
  if (espacios) s = s.split('\n').map(x => x.trim()).join('\n');
  return { vals, rest: s };
}
const x = split(A), y = split(B);
let ok = true;
for (const k of ['piezas', 'etiquetas']) {
  const same = JSON.stringify(x.vals[k]) === JSON.stringify(y.vals[k]); ok = ok && same;
  console.log(k[0].toUpperCase() + k.slice(1) + ':', same ? 'mismos valores' : 'DIFERENTES');
  if (!same && Array.isArray(x.vals[k])) x.vals[k].forEach((p, i) => { if (JSON.stringify(p) !== JSON.stringify(y.vals[k][i])) console.log('  antes:', JSON.stringify(p), '\n  ahora:', JSON.stringify(y.vals[k][i])); });
}
const igual = x.rest === y.rest; ok = ok && igual;
console.log('Resto del archivo:', igual ? 'idéntico' + (espacios ? ' (sin contar sangrías)' : '') : 'DIFERENTE');
if (!igual) { const L1 = x.rest.split('\n'), L2 = y.rest.split('\n'); let i = 0; while (L1[i] === L2[i]) i++;
  console.log(`  primera línea distinta (${i + 1}):\n  antes: ${(L1[i] || '').slice(0, 200)}\n  ahora: ${(L2[i] || '').slice(0, 200)}`); }
if (!ok) process.exitCode = 1;
