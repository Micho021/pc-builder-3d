// Compara las piezas de las opciones con el catálogo importado de una tienda (tiendas/<tienda>/catalogo.json):
// busca el mismo producto (marca + números de modelo) y muestra precio y existencias de las dos tiendas. No cambia nada.
// Uso: node herramientas/comparar-tienda.mjs <carpeta de tiendas/> [opciones=1,2,3,4,5,6,7,10]
import fs from 'fs';
const [, , tienda, opsTxt = '1,2,3,4,5,6,7,10'] = process.argv;
const C = JSON.parse(fs.readFileSync(`tiendas/${tienda}/catalogo.json`, 'utf8'));
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const GEN = new Set(['de', 'con', 'el', 'la', 'y', 'gb', 'tb', 'oc', 'mm', 'para', 'tarjeta', 'video', 'memoria', 'ram', 'disco', 'ssd', 'procesador', 'board', 'gabinete', 'caja', 'fuente', 'poder', 'monitor', 'teclado', 'mouse', 'diadema', 'audifonos', 'adaptador', 'usb', 'pc', 'gamer', 'rgb', 'argb', 'nvme', 'ddr4', 'ddr5', '80', 'plus', 'x', '2x8', '2', 'geforce', 'radeon', 'amd', 'nvidia', 'intel']);
const pal = t => norm(t).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(w => w && !GEN.has(w));
const TIPO = { cpu: 'cpu', mb: 'board', ram: 'ram', ssd: 'ssd', gpu: 'gpu', psu: 'fuente', case: 'gabinete', monitor: 'monitor', kb: 'teclado', mouse: 'mouse', headset: 'audifonos', pad: 'pad', wifi: 'wifi', aio: 'disipador' };
const out = [];
for (const n of opsTxt.split(',')) {
  const f = `builds/opcion-${n}.json`; if (!fs.existsSync(f)) continue;
  for (const p of JSON.parse(fs.readFileSync(f, 'utf8')).piezas) {
    if (!p.name || !p.price) continue;
    const q = pal(p.name), nums = q.filter(w => /\d/.test(w) && w.length >= 3), marca = q[0];
    if (!nums.length) continue;
    const cand = C.productos.filter(x => (!x.tipoPieza || x.tipoPieza === TIPO[p.id]) && !/^pc gamer|^computador|^combo pc/i.test(x.nombre || '')).filter(x => { const s = new Set(pal([x.marca, x.modelo, x.nombre].join(' '))); return s.has(marca) && nums.every(w => s.has(w)); });
    for (const x of cand) out.push({ n, pieza: p.name, tiendaActual: p.store, precioActual: p.price, nombre: x.nombre, precio: x.precio, existencias: x.existencias, enlace: x.enlace, dif: x.precio - p.price });
  }
}
const fmt = v => '$' + Math.round(v).toLocaleString('es-CO');
if (!out.length) console.log(`Ninguna pieza de las opciones ${opsTxt} aparece en el catálogo de ${C.tienda} (${C.productos.length} productos, actualizado el ${C.actualizado}).`);
for (const r of out.sort((a, b) => a.dif - b.dif))
  console.log(`op${r.n} · ${r.pieza} (${r.tiendaActual} ${fmt(r.precioActual)}) → ${C.tienda}: ${r.nombre} ${fmt(r.precio)} (${r.dif <= 0 ? 'ahorra ' + fmt(-r.dif) : 'cuesta ' + fmt(r.dif) + ' más'}) · ${r.existencias || 'sin dato de existencias'} · ${r.enlace}`);
