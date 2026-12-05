// Arma pc-opcion-N.html.
//   Opciones 1–8 (y las de prueba): plantilla/pc.html (lo común) + escenas/opcion-N.js (la escena 3D) + builds/opcion-N.json (los datos).
//   Opciones 9 y 10: ambientes/opcion-N.html (su página, con su escena) + builds/opcion-N.json.
//   En todas, «/*@@modulo nombre@@*/» se reemplaza por modulos/nombre.js (código idéntico en las 10 opciones).
// Uso: node herramientas/generar.mjs 6 [--salida archivo.html] [--tienda <carpeta de tiendas/> [--cotizacion número] [--ocultar passmark,consumo,…]] [--idioma <código>]
import fs from 'fs';
import { aplicar, leerBuild, tiendaDe } from './datos-lib.mjs';
import { aplicar as traducir } from './idioma-lib.mjs';
const N = +process.argv[2]; if (!N) throw new Error('Falta el número de opción');
const k = process.argv.indexOf('--salida'), salida = k > 0 ? process.argv[k + 1] : `pc-opcion-${N}.html`;
const D = leerBuild(N);
// modo tienda: --tienda <carpeta en tiendas/> [--cotizacion número] le pone la marca y el contacto de esa tienda a la página
{ const t = process.argv.indexOf('--tienda'), c = process.argv.indexOf('--cotizacion'), o = process.argv.indexOf('--ocultar'); if (t > 0) D.tienda = tiendaDe(process.argv[t + 1], c > 0 ? process.argv[c + 1] : '', o > 0 ? process.argv[o + 1] : ''); }
// --ocultar: funciones de la página que la tienda no quiere mostrar (se suman a «Funciones ocultas» de su perfil.json; lista en datos-lib.mjs FUNCIONES_TIENDA)
const ambiente = `ambientes/opcion-${N}.html`, esAmbiente = fs.existsSync(ambiente);
let s = fs.readFileSync(esAmbiente ? ambiente : 'plantilla/pc.html', 'utf8');

// módulos compartidos (cada marca ocupa una línea entera)
s = s.replace(/^\/\*@@modulo ([\w-]+)@@\*\/$/gm, (_, n) => { const f = `modulos/${n}.js`; if (!fs.existsSync(f)) throw new Error('Falta el módulo ' + f); return fs.readFileSync(f, 'utf8').replace(/\n$/, ''); });

if (!esAmbiente) {
  // partes de la escena
  const frag = {}; let cur = null;
  // cada parte termina con un salto de línea antes de la marca siguiente (o del final del archivo)
  for (const l of fs.readFileSync(`escenas/opcion-${N}.js`, 'utf8').replace(/\n$/, '').split('\n')) {
    const m = l.match(/^\/\/@@ (\w+)$/); if (m) { cur = m[1]; frag[cur] = []; continue; }
    if (cur) frag[cur].push(l);
  }
  // «//@@usa nombre» dentro de una parte: se reemplaza por la pieza componentes/nombre.js (código compartido entre opciones)
  const usa = l => { const m = l.match(/^\/\/@@usa ([\w\/-]+)$/); if (!m) return [l];
    const f = `componentes/${m[1]}.js`; if (!fs.existsSync(f)) throw new Error(`Falta la pieza ${f}`);
    return fs.readFileSync(f, 'utf8').replace(/\n$/, '').split('\n').filter(x => !x.startsWith('//@@pieza') && !x.startsWith('//@@datos')).flatMap(usa); };
  for (const k of Object.keys(frag)) frag[k] = frag[k].flatMap(usa);
  for (const [nombre, L] of Object.entries(frag)) {
    const marca = `/*@@${nombre}@@*/`; if (!s.includes(marca)) throw new Error(`La plantilla no tiene lugar para «${nombre}»`);
    s = s.replace(marca, () => L.join('\n'));
  }
  const falta = s.match(/\/\*@@(\w+)@@\*\//); if (falta) throw new Error(`escenas/opcion-${N}.js no tiene la parte «${falta[1]}»`);
  // bloques condicionales: «si pago» solo va si el JSON tiene forma de pago
  const tiene = { pago: !!D.pago };
  s = s.replace(/^(?:\/\*@@si (\w+)\*\/|<!--@@si (\w+)-->)\n([\s\S]*?)^(?:\/\*@@fin\*\/|<!--@@fin-->)\n/gm, (_, a, b, cuerpo) => {
    const c = a || b; if (!(c in tiene)) throw new Error('Condición desconocida: ' + c); return tiene[c] ? cuerpo : ''; });
}

const codIdioma = (() => { const i = process.argv.indexOf('--idioma'); return i > 0 ? process.argv[i + 1] : ''; })();
const dicIdioma = codIdioma && codIdioma !== 'es' && fs.existsSync(`idiomas/${codIdioma}.json`) ? JSON.parse(fs.readFileSync(`idiomas/${codIdioma}.json`, 'utf8')).textos : null;
s = aplicar(s, D, N, t => (dicIdioma && dicIdioma[t]) || t);
// idioma de la interfaz: --idioma <código> usa idiomas/<código>.json (la traducción la hace Claude con idioma.mjs)
{ const i = process.argv.indexOf('--idioma'), cod = i > 0 ? process.argv[i + 1] : ''; if (cod && cod !== 'es') {
  const f = `idiomas/${cod}.json`; if (!fs.existsSync(f)) throw new Error(`No hay traducción para «${cod}»: node idioma.mjs pendientes ${cod}`);
  const T = JSON.parse(fs.readFileSync(f, 'utf8')), base = fs.existsSync('idiomas/cadenas-es.json') ? JSON.parse(fs.readFileSync('idiomas/cadenas-es.json', 'utf8')) : [];
  const faltan = base.filter(t => !(t in T.textos)); if (faltan.length) console.log(`Aviso: ${faltan.length} textos de la interfaz sin traducir a «${cod}» (node idioma.mjs pendientes ${cod})`);
  s = traducir(s, T.textos).replace("const IDIOMA='es';", `const IDIOMA='${cod}';`); } }
fs.writeFileSync(salida, s);
console.log(salida, s.length, 'bytes');
