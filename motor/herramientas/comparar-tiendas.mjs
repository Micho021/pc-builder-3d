// Compara cada pieza de las opciones con los catálogos importados de todas las tiendas (tiendas/*/catalogo.json) y deja un
// informe en refs/comparacion-tiendas-AAAA-MM-DD.md: precio actual, el más barato con existencias y dónde. No cambia nada.
// Marca las variantes (otro modelo parecido: «AC», «V2», «LP», «Ti»…) y lo que la tienda solo vende con el PC armado.
// Uso: node herramientas/comparar-tiendas.mjs [opciones=1,2,3,4,5,6,7,8]
import fs from 'fs';
const ops = (process.argv[2] || '1,2,3,4,5,6,7,8').split(',');
const hoy = new Date().toISOString().slice(0, 10);
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const GEN = new Set(['de', 'con', 'el', 'la', 'y', 'gb', 'tb', 'oc', 'mm', 'para', 'tarjeta', 'video', 'grafica', 'memoria', 'ram', 'disco', 'ssd', 'solido', 'estado', 'unidad', 'procesador', 'board', 'mother', 'motherboard', 'placa', 'gabinete', 'caja', 'chasis', 'fuente', 'poder', 'monitor', 'teclado', 'mouse', 'diadema', 'audifonos', 'adaptador', 'usb', 'pc', 'gamer', 'rgb', 'argb', 'nvme', 'm', '80', 'plus', 'x', '2', 'geforce', 'radeon', 'amd', 'nvidia', 'intel', 'inalambrico', 'inalambrica', 'gaming', 'combo', 'en', 'del', 'w', 'mhz', 'hz']);
// palabras del nombre; las capacidades quedan juntas («1 TB» → «1tb», «2 × 8 GB» → «2x8gb») para que 1 TB no coincida con 500 GB
const pal = t => norm(t).replace(/(\d+)\s*[x×]\s*(\d+)\s*gb/g, '$1x$2gb').replace(/(\d+(?:[.,]\d+)?)\s*(gb|tb)\b/g, (_, a, b) => a.replace(',', '.') + b)
  .replace(/[^a-z0-9. ]/g, ' ').split(' ').map(w => w.replace(/^\.+|\.+$/g, '')).filter(w => w && !GEN.has(w));
// palabras que no hace falta que estén (colores, descripciones que cada tienda escribe distinto)
const BLANDAS = new Set(['black', 'negro', 'negra', 'con', 'graficos', 'integrados', 'escritorio', 'edition', 'lightspeed', 'wireless', 'mecanico', 'tkl', 'refrigeracion', 'liquida', 'atx', 'pcie', 'gen', '5.0', '4.0', 'ddr4', 'ddr5', 'cybenetics', 'gold', 'bronze', 'modular', 'curvo', 'ips', 'va', 'qhd', 'oled', 'pulgadas', 'combo', 'teclado', 'nano']);
const PORTATIL = /portatil|laptop|notebook|sodimm|so-dimm|260 ?pin|zephyrus|\bg16\b/i;
const VARIANTE = new Set(['ii', 'rs', 'ac', 'wifi', 'ax', 'r2', 'v2', 'v3', 'ti', 'super', 'xt', 'xtx', 'lp', 'pro', 'max', 'elite', 'plus', 'gt', 'g', 'x3d', 'f', 'k', 'kf', 'mini', 'sff', 'white', 'blanco', 'blanca']);
const TIPO = { cpu: 'cpu', mb: 'board', ram: 'ram', ssd: 'ssd', gpu: 'gpu', psu: 'fuente', case: 'gabinete', monitor: 'monitor', kb: 'teclado', mouse: 'mouse', headset: 'audifonos', pad: 'pad', wifi: 'wifi', aio: 'disipador' };
const cats = fs.readdirSync('tiendas').filter(d => fs.existsSync(`tiendas/${d}/catalogo.json`) && d !== 'tienda-de-ejemplo' && !d.startsWith('zz-'))   // zz-…: tiendas de prueba
  .map(d => JSON.parse(fs.readFileSync(`tiendas/${d}/catalogo.json`, 'utf8')));
const prods = cats.flatMap(c => c.productos.filter(p => p.precio > 0).map(p => ({ ...p, tienda: c.tienda, actualizado: c.actualizado })));
const agotado = p => /agotad|sin existencias|no disponible|out of stock/i.test(p.existencias || '');
const encargo = p => /\d+\s*d[ií]as|preventa|pre-?venta|por encargo|bajo pedido|para reserva/i.test(String(p.existencias || '').replace(/<[^>]+>/g, ''));
const soloArmado = p => /solo (en )?ensamble|solo con equipos|solo armad/i.test((p.nombre || '') + ' ' + (p.notas || '') + ' ' + (p.existencias || ''));
// tiendas que no dejaron leer nada y catálogos de hace más de un mes: se avisan (no se comparan en silencio)
const vacias = cats.filter(c => !c.productos.length).map(c => c.tienda);
const viejos = cats.filter(c => c.productos.length && c.actualizado && (Date.now() - new Date(c.actualizado)) > 31 * 864e5).map(c => `${c.tienda} (${c.actualizado})`);
if (vacias.length) console.log('Sin catálogo legible (revisar sus páginas una por una): ' + vacias.join(', '));
if (viejos.length) console.log('Catálogos de hace más de un mes (volver a importarlos): ' + viejos.join(', '));
const fmt = v => '$' + Math.round(v).toLocaleString('es-CO');
const L = [`# Comparación de precios entre tiendas — ${hoy}`, '',
  `Catálogos leídos: ${cats.filter(c => c.productos.length).map(c => `${c.tienda} (${c.productos.length} productos, ${c.actualizado})`).join(' · ')}.`,
  ...(vacias.length ? [`**Sin catálogo legible** (no entran en la comparación; revisar sus páginas una por una): ${vacias.join(', ')}.`, ''] : []),
  ...(viejos.length ? [`**Catálogos de hace más de un mes** (volver a importarlos antes de confiar en el precio): ${viejos.join(', ')}.`, ''] : []),
  'No se cambió ninguna opción. «Más barato con existencias» = mismo modelo, para entrega ya. «Por encargo» = la tienda lo trae en unos días (suele pedir anticipo). «Variante» = un modelo parecido pero no igual (revisar antes de cambiar). Las tiendas que bloquean la lectura (Alkosto, Ktronix, Falabella, Homecenter, Amazon) no están.', ''];
let ahorroTotal = 0;
for (const n of ops) {
  const f = `builds/opcion-${n}.json`; if (!fs.existsSync(f)) continue;
  const D = JSON.parse(fs.readFileSync(f, 'utf8')), filas = [];
  for (const p of D.piezas) {
    if (!p.name || !p.price) continue;
    const q = pal(p.name.replace(/^\d+\s*[×x]\s*/, '')), nums = q.filter(w => /\d/.test(w) && w.length >= 3), marca = q[0];
    const requeridas = q.filter(w => !BLANDAS.has(w) && !(w.length < 2 && !/\d/.test(w)));
    if (!nums.length) { filas.push([p.name, `${p.store} ${fmt(p.price)}`, '—', 'sin número de modelo para buscar']); continue; }
    // solo tiendas de la misma moneda (6/12/2026: PCMIG, de México y en MXN, salía como «ahorro» frente a precios en COP)
    const cand = prods.filter(x => (x.moneda || 'COP') === (D.moneda || 'COP') && (!x.tipoPieza || x.tipoPieza === TIPO[p.id]) && !/^(pc gamer|computador|combo pc|equipo)/i.test(x.nombre || '') && !PORTATIL.test(x.nombre || '')).map(x => {
      const s = pal([x.marca, x.modelo, x.nombre].join(' ')); const S = new Set(s);
      if (!S.has(marca) || !requeridas.every(w => S.has(w))) return null;   // todas las palabras del modelo y la capacidad exacta
      const extra = s.filter(w => VARIANTE.has(w) && !q.includes(w)); return { ...x, variante: extra };
    }).filter(Boolean);
    const conStock = cand.filter(x => !agotado(x));
    const mismos = conStock.filter(x => !x.variante.length && !soloArmado(x) && !encargo(x)).sort((a, b) => a.precio - b.precio);
    const pedido = conStock.filter(x => !x.variante.length && !soloArmado(x) && encargo(x) && x.precio < p.price).sort((a, b) => a.precio - b.precio);
    const otros = conStock.filter(x => (x.variante.length || soloArmado(x)) && x.precio < p.price).sort((a, b) => a.precio - b.precio);
    let mejor = '—', nota = '';
    if (mismos.length) { const m = mismos[0]; const d = m.precio - p.price;
      mejor = `**${m.tienda} ${fmt(m.precio)}**` + (d < 0 ? ` (ahorra ${fmt(-d)})` : d > 0 ? ` (${fmt(d)} más)` : ' (igual)') + ` · [ver](${m.enlace})`;
      if (d < 0 && m.tienda !== p.store) ahorroTotal += 0;
      nota = mismos.slice(1, 3).map(x => `${x.tienda} ${fmt(x.precio)}`).join(' · ');
    } else nota = cand.length ? 'solo aparece agotado' : 'no aparece en otras tiendas leídas';
    if (pedido.length) nota += (nota ? ' · ' : '') + `por encargo (${String(pedido[0].existencias).replace(/<[^>]+>/g, '')}): ${pedido[0].tienda} ${fmt(pedido[0].precio)} ([ver](${pedido[0].enlace}))`;
    if (otros.length) nota += (nota ? ' · ' : '') + otros.slice(0, 2).map(x => `${x.variante.length ? 'variante «' + x.variante.join(' ') + '»' : 'solo con el PC armado'}: ${x.tienda} ${fmt(x.precio)} ([ver](${x.enlace}))`).join(' · ');
    filas.push([p.name, `${p.store} ${fmt(p.price)}`, mejor, nota]);
  }
  L.push(`## Opción ${n} — ${D.h1 || D.titulo}`, '', '| Pieza | Hoy | Más barato con existencias (mismo modelo) | Notas |', '|---|---|---|---|', ...filas.map(r => '| ' + r.map(c => String(c).replace(/\|/g, '/')).join(' | ') + ' |'), '');
}
const out = `refs/comparacion-tiendas-${hoy}.md`; fs.writeFileSync(out, L.join('\n') + '\n'); console.log(out);
