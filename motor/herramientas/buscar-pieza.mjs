// Busca en la biblioteca 3D (componentes/) si una pieza ya está modelada, antes de modelarla.
// Uso: node herramientas/buscar-pieza.mjs "<nombre como sale en la tienda>" [--tipo gpu]
// Responde por cada pieza parecida:
//   MISMA     → mismo modelo, versión y capacidad. Se usa esa pieza (igual se mira que las fotos de la tienda se parezcan al modelo).
//   PROBABLE  → coincide todo lo que dice la tienda, pero la pieza dice algo que la tienda no menciona (ej.: «OC SFF», «RGB», un color).
//               Se decide con las fotos de la tienda: si se ven iguales, es la MISMA; si no, es otra variante.
//   VARIANTE  → misma familia pero algo choca (otra versión, capacidad, color, memoria…): NO es la misma.
//   PARECIDA  → solo comparte marca o palabras: sirve como modelo aproximado en modo rápido, nunca como la misma.
// También muestra la nota de fotos de cada pieza (ej.: la tienda pone fotos de otra versión).
import fs from 'fs';

const args = process.argv.slice(2), ti = args.indexOf('--tipo'), tipo = ti >= 0 ? args[ti + 1] : null;
const consulta = args.filter((a, i) => !a.startsWith('--') && (ti < 0 || i !== ti + 1)).join(' ');
if (!consulta) { console.log('Uso: node buscar-pieza.mjs "<nombre de la tienda>" [--tipo gpu]'); process.exit(1); }

// palabras que no distinguen una pieza de otra
const VACIAS = new Set(('de del la el los las y con para en por sin tarjeta video grafica graficas procesador memoria ram disco solido ssd fuente poder '
  + 'board placa madre motherboard gabinete caja chasis torre monitor teclado mouse raton diadema audifonos headset gaming gamer pc nvidia geforce amd radeon '
  + 'intel core ryzen rtx gtx rx arc gddr6 gddr7 gddr5 pcie nvme m 2 m2 2280 80 plus bronze gold white edition card graphics desktop unidad estado lightsync').split(' '));
// palabras de versión, por grupos: dentro de un grupo, dos valores distintos chocan (negro ≠ blanco, ddr4 ≠ ddr5)
const GRUPO = {};
for (const [g, ws] of Object.entries({
  color: 'negro negra blanco blanca azul rosa rojo roja gris plata', memoria: 'ddr4 ddr5 d4 d5', formato: '60 65 75 tkl full sesenta',
  conexion: 'inalambrico inalambrica alambrico', version: 'oc sff ti xt xtx gre super pro max plus lite mini lp v2 v3 v4 evo elite mesh rgb argb wifi ac ax x3d k kf f',
})) ws.split(' ').forEach(w => GRUPO[w] = g === 'version' ? 'v:' + w : g);   // cada palabra de versión es su propio grupo: si la tienda no la nombra, falta confirmarla (no choca)
const COLOR = { black: 'negro', white: 'blanco', blue: 'azul', pink: 'rosa', red: 'rojo', grey: 'gris', gray: 'gris', silver: 'plata', wireless: 'inalambrico' };

function fichas() {
  const out = [];
  for (const t of fs.readdirSync('componentes')) {
    if (t === 'base' || (tipo && t !== tipo) || !fs.statSync(`componentes/${t}`).isDirectory()) continue;
    for (const f of fs.readdirSync(`componentes/${t}`).filter(f => f.endsWith('.js'))) {
      const txt = fs.readFileSync(`componentes/${t}/${f}`, 'utf8'), m = txt.match(/^\/\/@@datos (.*)$/m);
      let d = {}; try { d = m ? JSON.parse(m[1]) : {}; } catch { }
      const uso = (txt.match(/^\/\/@@pieza [^\n]*?—\s*(.*)$/m) || [])[1] || '';
      out.push({ id: `${t}/${f.replace(/\.js$/, '')}`, tipo: t, nombre: d.nombre || f, nota: d.fotosNota || '', uso });
    }
  }
  return out;
}

// texto → palabras normalizadas (sin tildes, capacidades juntas, 2×8 → 2x8, «5060ti» → 5060 ti, 16G → 16gb, 6000MHz → 6000)
function palabras(s) {
  s = s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[™®()\[\],/|+«»"%]/g, ' ').replace(/(\d)\s*[x×]\s*(\d)/g, '$1x$2')
    .replace(/\b([a-z]+\d+)\.0\b/g, '$1').replace(/\b([a-z])\.(\d)/g, '$1$2')   // «R2.0» = r2 y «M.2» = m2, como en los nombres de archivo
    .replace(/(\d+)\s*gigas?\b/g, '$1gb').replace(/(\d+)\s*mhz\b/g, '$1').replace(/\b(\d+)\s*g\b/g, '$1gb')
    .replace(/(\d+(?:[.,]\d+)?)\s*(tb|gb|mb|hz|w|mm)\b/g, '$1$2')
    .replace(/\b(\d{4})(ti|xt|xtx|gre|super)\b/g, '$1 $2').replace(/-/g, ' ');
  return s.split(/\s+/).filter(Boolean).map(w => COLOR[w] || w).filter(w => !VACIAS.has(w))
    .filter(w => !/[ªº]/.test(w) && !/^\d+[.,]\d+$/.test(w) && !(/^\d{1,3}$/.test(w) && !GRUPO[w]));   // fuera: «12.ª», «4.0» y números sueltos
}
const capacidad = w => /^\d+(tb|gb)$/.test(w) || /^\d+x\d+(gb)?$/.test(w);
const conNumero = w => /\d/.test(w) && !capacidad(w) && !/^\d+(mb|hz|w|mm)$/.test(w) && !GRUPO[w];   // número de modelo (5070, 12400f, b760m, nv3, 6000)
const grupoDe = w => GRUPO[w] || (capacidad(w) ? 'capacidad' : conNumero(w) ? 'modelo' : null);

const Q = new Set(palabras(consulta));
const MARCAS = new Set(fs.readdirSync('componentes').filter(t => t !== 'base' && fs.statSync(`componentes/${t}`).isDirectory())
  .flatMap(t => fs.readdirSync(`componentes/${t}`).filter(f => f.endsWith('.js')).map(f => f.split('-')[0])).filter(m => !VACIAS.has(m)));   // primera palabra del archivo = marca
const res = [];
for (const p of fichas()) {
  const P = new Set([...palabras(p.nombre.replace(/\([^)]*\)/g, ' ')), ...palabras(p.id.split('/')[1])]);   // lo que va entre paréntesis son aclaraciones
  const comun = [...Q].filter(w => P.has(w));
  if (!comun.length) continue;
  const modeloQ = [...Q].filter(conNumero), modeloP = [...P].filter(conNumero);
  const mismoModelo = modeloQ.length > 0 && modeloQ.some(w => P.has(w));
  const choques = [], faltan = [];
  const gruposQ = new Set([...Q].map(grupoDe).filter(Boolean));
  for (const w of Q) if (grupoDe(w) && !P.has(w)) choques.push(`la tienda dice «${w}» y la pieza no`);
  for (const w of P) { const g = grupoDe(w); if (!g || Q.has(w)) continue;
    // si la tienda dice algo del mismo grupo (otra capacidad, otro color, otro modelo) es un choque; si no lo menciona, falta confirmarlo
    if (gruposQ.has(g)) choques.push(`la pieza dice «${w}» y la tienda no`); else faltan.push(w); }
  const marcaP = p.id.split('/')[1].split('-')[0], otraMarca = MARCAS.has(marcaP) && [...Q].some(w => MARCAS.has(w)) && !Q.has(marcaP);   // la tienda nombra otra marca
  if (otraMarca) choques.unshift(`otra marca (${marcaP})`);
  const familia = !otraMarca && (mismoModelo || (!modeloQ.length && !modeloP.length && comun.length >= 2));
  const clase = !familia ? 'PARECIDA' : choques.length ? 'VARIANTE' : faltan.length ? 'PROBABLE' : 'MISMA';
  res.push({ p, clase, choques, faltan, puntos: comun.length * 2 + (mismoModelo ? 5 : 0) - choques.length });
}
const orden = { MISMA: 0, PROBABLE: 1, VARIANTE: 2, PARECIDA: 3 };
res.sort((a, b) => orden[a.clase] - orden[b.clase] || b.puntos - a.puntos);
console.log(`Buscando «${consulta}»${tipo ? ` (tipo ${tipo})` : ''} — palabras que cuentan: ${[...Q].join(', ') || '(ninguna)'}\n`);
if (!res.length) console.log('NO ESTÁ: ninguna pieza de la biblioteca comparte palabras con ese nombre.');
for (const { p, clase, choques, faltan } of res.filter(r => r.clase !== 'PARECIDA').concat(res.filter(r => r.clase === 'PARECIDA').slice(0, 3))) {
  console.log(`${clase.padEnd(9)} ${p.id}\n          ${p.nombre}`);
  if (choques.length) console.log(`          cambia: ${choques.join('; ')}`);
  if (faltan.length) console.log(`          la tienda no menciona: ${faltan.join(', ')} → confirmar con sus fotos`);
  if (p.nota) console.log(`          nota de fotos: ${p.nota}`);
  if (p.uso) console.log(`          uso: ${p.uso}`);
}
const hay = c => res.some(r => r.clase === c);
console.log('\n' + (hay('MISMA') ? 'Hay una MISMA: se usa esa pieza, después de mirar que las fotos de la tienda coincidan (versión, color, número de módulos).'
  : hay('PROBABLE') ? 'Hay una PROBABLE: comparar las fotos de la tienda con las de la pieza (refs/productos/…). Si se ven iguales, se usa; si no, es otra variante.'
  : res.length ? 'Ninguna es la misma pieza. Una variante NO se usa como si fuera la misma: modelos exactos → modelarla; modelos rápidos → usar la más parecida y marcarla «modelo 3D aproximado».'
  : 'No está: modelos exactos → modelarla (GUIA-modelar-pieza.md); modelos rápidos → usar la más parecida del mismo tipo y marcarla «modelo 3D aproximado».'));
