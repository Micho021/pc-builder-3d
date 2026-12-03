// Vuelve a leer la página de cada producto (la que está citada en builds/opcion-N.json) y compara precio y existencias con lo guardado.
// NO cambia ningún dato: escribe un informe en refs/precios-revision-AAAA-MM-DD.json y lo resume en pantalla.
// Precio: el de los datos estructurados de la página (schema.org «offers.price»); existencias: el texto «stock» de WooCommerce.
// Uso: node herramientas/precios-revisar.mjs [opciones=1,…,9]   (ej.: node herramientas/precios-revisar.mjs 10,11; el informe se guarda con el sufijo de las opciones si no son las 9)
import fs from 'fs';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const hoy = new Date().toISOString().slice(0, 10);
const dec = t => t.replace(/&#36;/g, '$').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
function leer(html) {
  const r = { precio: null, existencias: null, disponible: null };
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    let j; try { j = JSON.parse(m[1]); } catch { continue; }
    const todos = []; const rec = o => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(rec); todos.push(o); Object.values(o).forEach(rec); }; rec(j);
    const prod = todos.find(o => o['@type'] === 'Product' && o.offers); if (!prod) continue;
    const of = [].concat(prod.offers)[0];
    const p = of.price ?? of.lowPrice ?? (of.priceSpecification && [].concat(of.priceSpecification)[0].price);
    if (p != null) r.precio = Math.round(+String(p).replace(/[^\d.]/g, ''));
    if (of.availability) r.disponible = /InStock|PreOrder|BackOrder/i.test(of.availability) ? (/PreOrder|BackOrder/i.test(of.availability) ? 'reserva' : 'sí') : 'no';
    break;
  }
  const st = html.match(/class="stock[^"]*">([^<]+)</); if (st) r.existencias = dec(st[1]);
  // Precio que la página muestra (WooCommerce: <p class="price">, el de <ins> si está en oferta). Si no coincide con el de los datos
  // estructurados, gana el que se ve y se marca «dudoso» para revisarlo a mano (GTech, 2/12/2026: datos 1.229.900, página y carrito 1.669.900).
  const pv = html.match(/<p class="price[^"]*">([\s\S]*?)<\/p>/);
  if (pv) {
    const zona = (pv[1].match(/<ins[\s\S]*?<\/ins>/) || [pv[1]])[0];
    const nums = [...zona.matchAll(/<bdi>[\s\S]*?<\/span>\s*([\d.,]+)/g)].map(x => +x[1].replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.'));
    const v = nums.length === 1 ? Math.round(nums[0]) : null;   // si es un rango (variaciones), no se usa
    if (v && r.precio != null && v !== r.precio) { r.precioDatos = r.precio; r.precio = v; r.dudoso = `la página muestra ${v} y sus datos estructurados dicen ${r.precioDatos}`; }
    else if (v && r.precio == null) r.precio = v;
  }
  return r;
}
const vistos = new Map(), filas = [];
const OPS = (process.argv[2] || fs.readdirSync('builds').map(f => (f.match(/^opcion-(\d+)\.json$/) || [])[1]).filter(Boolean).join(',')).split(',').map(Number);   // opciones a revisar (por defecto todas las de builds/)
for (const n of OPS) {
  const D = JSON.parse(fs.readFileSync(`builds/opcion-${n}.json`, 'utf8'));
  for (const p of D.piezas) {
    if (!p.url || !p.price) continue;
    let r = vistos.get(p.url);
    if (!r) {
      try { const res = await fetch(p.url, { headers: { 'User-Agent': UA, 'Accept-Language': 'es-CO,es' }, signal: AbortSignal.timeout(30000) });
        r = res.ok ? leer(await res.text()) : { error: 'la página respondió ' + res.status };
        if (!r.error && r.precio == null && r.existencias == null) r.error = 'la página no trae precio legible (posible bloqueo)'; }
      catch (e) { r = { error: e.message }; }
      vistos.set(p.url, r);
    }
    // «2 × …»: la tienda muestra el precio de una unidad
    const q = +((p.name.match(/^(\d+) ×/) || [, 1])[1]), hoyTotal = r.precio != null ? r.precio * q : null;
    const cambio = !r.error && hoyTotal != null && hoyTotal !== p.price;
    filas.push({ opcion: n, id: p.id, pieza: p.name, tienda: p.store, pagina: p.url, guardado: { precio: p.price, existencias: p.st }, hoy: { ...r, ...(q > 1 ? { cantidad: q, precioTotal: hoyTotal } : {}) }, cambioDePrecio: cambio || undefined });
  }
}
fs.writeFileSync(`refs/precios-revision-${hoy}${process.argv[2] ? '-op' + process.argv[2].replace(/,/g, '-') : ''}.json`, JSON.stringify({ consultado: hoy, nota: 'Informe automático: no se cambió ningún dato. Precio = offers.price de la página (en TigerTech es el de transferencia o efectivo).', filas }, null, 1) + '\n');
const f = n => '$' + n.toLocaleString('es-CO');
const unicos = new Map(); filas.forEach(x => { if (!unicos.has(x.pagina)) unicos.set(x.pagina, x); });
const U = [...unicos.values()];
console.log(`Revisadas ${U.length} páginas (${filas.length} piezas en las opciones revisadas) el ${hoy}`);
console.log('\nCAMBIOS DE PRECIO:'); U.filter(x => x.cambioDePrecio).forEach(x => console.log(`  op${x.opcion} ${x.pieza.slice(0, 45)} (${x.tienda}): ${f(x.guardado.precio)} → ${f(x.hoy.precioTotal || x.hoy.precio)}${x.hoy.cantidad ? ` (${x.hoy.cantidad} × ${f(x.hoy.precio)})` : ""}`));
console.log('\nSIN EXISTENCIAS HOY:'); U.filter(x => !x.hoy.error && (x.hoy.disponible === 'no' || /agotado|sin existencias/i.test(x.hoy.existencias || ''))).forEach(x => console.log(`  op${x.opcion} ${x.pieza.slice(0, 45)} (${x.tienda}): ${x.hoy.existencias || 'agotado'}`));
console.log('\nDOS PRECIOS EN LA MISMA PÁGINA (revisar a mano; precios-aplicar no los toca):'); U.filter(x => x.hoy.dudoso).forEach(x => console.log(`  op${x.opcion} ${x.pieza.slice(0, 45)} (${x.tienda}): ${x.hoy.dudoso}`));
console.log('\nNO SE PUDO LEER:'); U.filter(x => x.hoy.error).forEach(x => console.log(`  op${x.opcion} ${x.pieza.slice(0, 45)} (${x.tienda}): ${x.hoy.error}`));
