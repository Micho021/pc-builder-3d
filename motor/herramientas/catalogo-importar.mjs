// Importa el catálogo de una tienda en cualquiera de estas formas y lo deja en tiendas/<tienda>/catalogo.json (+ perfil.json):
//   · la plantilla (tiendas/plantilla-catalogo.xlsx) llena · el Excel (.xlsx) o CSV propio de la tienda, con las columnas que tenga
//   · el enlace de su tienda en línea (WooCommerce o Shopify: se lee su catálogo público) · un .txt con enlaces de productos, o enlaces sueltos
// No inventa nada: lo que no viene queda vacío y aparece en el informe como «falta». El tipo de pieza, si no viene, se adivina por el
// nombre y queda marcado «tipoAdivinado» para confirmarlo. También dice qué productos ya tienen modelo 3D en componentes/.
// Uso: node herramientas/catalogo-importar.mjs --tienda "Nombre de la tienda" <archivo.xlsx|archivo.csv|enlaces.txt|https://…> [más fuentes] [--max-paginas 5]
import fs from 'fs';
import path from 'path';
import { leerXlsx } from './xlsx-lib.mjs';
import { norm, campoDe, tipoDe, precioDe, csv, tablaAProductos, normalizar } from './catalogo-comun.js';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const tienda = opt('--tienda'), maxPag = +opt('--max-paginas', 20);
if (!tienda || !args.length) { console.log('Uso: node catalogo-importar.mjs --tienda "Nombre" <archivo o enlace> […]'); process.exit(1); }
const slug = tienda.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dir = `tiendas/${slug}`; fs.mkdirSync(dir, { recursive: true });
const hoy = new Date().toISOString().slice(0, 10);

// ---------- biblioteca 3D: ¿ya hay modelo de este producto?
const GENERICAS = new Set(['de', 'con', 'el', 'la', 'y', 'del', 'en', 'para', 'the', 'gb', 'tb', 'mm', 'oc', 'plus', '80', 'monitor', 'teclado', 'mouse', 'diadema', 'mousepad', 'combo',
  'adaptador', 'usb', 'fuente', 'tarjeta', 'video', 'memoria', 'ram', 'disco', 'ssd', 'procesador', 'board', 'gabinete', 'caja', 'refrigeracion', 'liquida', 'pad', 'audifonos']);
const palabras = t => norm(t).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(w => w && !GENERICAS.has(w) && (w.length >= 2 || /\d/.test(w)));
const fichas = [];
for (const t of fs.readdirSync('componentes')) { const d = `componentes/${t}`; if (!fs.statSync(d).isDirectory() || ['base', 'otros', 'cables'].includes(t)) continue;
  for (const f of fs.readdirSync(d)) { const m = fs.readFileSync(`${d}/${f}`, 'utf8').match(/^\/\/@@datos (.*)$/m); if (!m) continue; const x = JSON.parse(m[1]), pal = palabras(x.nombre);
    fichas.push({ pieza: `${t}/${f.replace(/\.js$/, '')}`, tipo: t, pal, marca: pal[0], numeros: pal.filter(w => /\d/.test(w) && w.length >= 3) }); } }
// coincide si están la marca, todos los números de modelo y al menos el 70 % de las palabras de la ficha; gana la que más coincide
function enBiblioteca(p) {
  const s = new Set(palabras([p.marca, p.modelo, p.nombre].join(' '))); let mejor = null, max = 0;
  for (const f of fichas) { if (f.tipo !== p.tipoPieza || !s.has(f.marca) || !f.numeros.every(w => s.has(w))) continue;
    const k = f.pal.filter(w => s.has(w)).length / f.pal.length; if (k >= .7 && k > max) { max = k; mejor = f.pieza; } }
  return mejor;
}

// ---------- lectores
const productos = [], fuentes = []; let perfil = null;

// máximo 30 s por página: una tienda lenta no deja todo esperando
async function get(url, json) { const r = await fetch(url, { headers: { 'user-agent': UA, accept: json ? 'application/json' : 'text/html' }, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error(r.status + ' ' + url); return json ? r.json() : r.text(); }
const espera = ms => new Promise(r => setTimeout(r, ms));
async function deTiendaEnLinea(url) {
  const o = new URL(url).origin;
  for (const api of ['/wp-json/wc/store/v1/products', '/wp-json/wc/store/products']) {   // WooCommerce (catálogo público)
    try { let n = 0; for (let pg = 1; pg <= maxPag; pg++) { const L = await get(`${o}${api}?per_page=100&page=${pg}`, true); if (!Array.isArray(L) || !L.length) break;
        for (const x of L) { const pr = x.prices || {}, k = 10 ** (pr.currency_minor_unit || 0);
          productos.push({ nombre: x.name && x.name.replace(/<[^>]+>/g, ''), modelo: x.sku || undefined, tipo: (x.categories || []).map(c => c.name).join(' / ') || undefined,
            marca: (x.brands || [])[0] && x.brands[0].name, precio: pr.price ? Math.round(+pr.price / k) : null, moneda: pr.currency_code,
            existencias: x.is_in_stock === false ? 'agotado' : (x.stock_availability && x.stock_availability.text) || (x.is_in_stock ? 'disponible' : undefined),
            enlace: x.permalink, foto: (x.images || [])[0] && x.images[0].src, fuente: { tipo: 'tienda en línea (WooCommerce)', url: o, consultado: hoy } }); n++; }
        await espera(400); }
      if (n) return n; } catch (e) { }
  }
  try { let n = 0; for (let pg = 1; pg <= maxPag; pg++) { const j = await get(`${o}/products.json?limit=250&page=${pg}`, true); if (!j.products || !j.products.length) break;   // Shopify
      for (const x of j.products) { const v = (x.variants || [])[0] || {};
        productos.push({ nombre: x.title, marca: x.vendor || undefined, tipo: x.product_type || undefined, modelo: v.sku || undefined, precio: precioDe(v.price),
          existencias: v.available === false ? 'agotado' : v.available ? 'disponible' : undefined, enlace: `${o}/products/${x.handle}`, foto: (x.images || [])[0] && x.images[0].src,
          fuente: { tipo: 'tienda en línea (Shopify)', url: o, consultado: hoy } }); n++; }
      await espera(400); }
    if (n) return n; } catch (e) { }
  return 0;
}
async function dePaginaDeProducto(url) {   // datos estructurados schema.org de la página
  const html = await get(url); let prod = null;
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) { let j; try { j = JSON.parse(m[1]); } catch { continue; }
    const todos = []; const rec = o => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(rec); todos.push(o); Object.values(o).forEach(rec); }; rec(j);
    prod = todos.find(o => o['@type'] === 'Product'); if (prod) break; }
  if (!prod) { productos.push({ enlace: url, nombre: (html.match(/<title>([^<]*)/) || [])[1], fuente: { tipo: 'página de producto', url, consultado: hoy }, nota: 'la página no trae datos estructurados: revisar a mano' }); return 1; }
  const of = [].concat(prod.offers || {})[0] || {}, p = of.price ?? of.lowPrice ?? (of.priceSpecification && [].concat(of.priceSpecification)[0].price);
  productos.push({ nombre: prod.name, marca: prod.brand && (prod.brand.name || prod.brand), modelo: prod.sku || prod.mpn, precio: p != null ? precioDe(String(p).replace(/\.\d+$/, '')) : null,
    moneda: of.priceCurrency, existencias: of.availability ? (/InStock/i.test(of.availability) ? 'disponible' : /PreOrder|BackOrder/i.test(of.availability) ? 'por reserva' : 'agotado') : undefined,
    enlace: url, foto: [].concat(prod.image || [])[0], fuente: { tipo: 'página de producto', url, consultado: hoy } });
  return 1;
}

// ---------- leer cada fuente
for (const a of args) {
  let n = 0;
  if (/^https?:\/\//.test(a)) { const u = new URL(a); n = u.pathname.length > 1 ? await dePaginaDeProducto(a).catch(e => (console.log('  no se pudo leer ' + a + ': ' + e.message), 0)) : await deTiendaEnLinea(a);
    if (!n && u.pathname.length <= 1) console.log(`  ${a}: no es WooCommerce ni Shopify, o no publica su catálogo. Pedir el Excel o enlaces de productos.`); }
  else if (/\.json$/i.test(a)) {   // archivo del panel de la tienda (tiendas/panel-tienda.html): datos de la tienda + catálogo ya revisado por ella
    let J; try { J = JSON.parse(fs.readFileSync(a, 'utf8')); } catch (e) { throw new Error('El archivo ' + a + ' no es un JSON válido'); }
    if (J.formato !== 'panel-tienda' || !Array.isArray(J.productos)) console.log('  ' + a + ': no es un archivo del panel de la tienda (formato «panel-tienda»)');
    else { const org = { tipo: 'panel de la tienda', archivo: path.basename(a), recibido: hoy, generado: J.generado };
      const CAMPOS = ['tipo', 'marca', 'modelo', 'nombre', 'precio', 'precioTarjeta', 'existencias', 'enlace', 'foto', 'notas'];   // solo estos campos, como texto o número
      for (const p of J.productos) { const q = {}; for (const k of CAMPOS) if (typeof p[k] === 'string' || typeof p[k] === 'number') q[k] = p[k]; if (!q.nombre && !q.modelo) continue; q.fuente = org; productos.push(q); n++; }
      if (J.perfil && typeof J.perfil === 'object') { perfil = {}; for (const [k, v] of Object.entries(J.perfil)) if (typeof v === 'string' || typeof v === 'number') perfil[k] = v; } } }
  else if (/\.xlsx$/i.test(a)) { const H = leerXlsx(a), org = { tipo: 'archivo de la tienda', archivo: path.basename(a), recibido: hoy };
    for (const h of H) {
      if (norm(h.nombre) === 'tienda') { perfil = {}; for (const f of h.filas.slice(1)) if (f[0] && f[1] !== '' && f[1] !== undefined) perfil[f[0]] = f[1]; continue; }
      if (norm(h.nombre) === 'instrucciones') continue; { const L = tablaAProductos(h.filas, org); productos.push(...L); n += L.length; } } }
  else if (/\.csv$/i.test(a)) { const L = tablaAProductos(csv(fs.readFileSync(a, 'utf8').replace(/^﻿/, '')), { tipo: 'archivo de la tienda', archivo: path.basename(a), recibido: hoy }); productos.push(...L); n = L.length; }
  else if (/\.txt$/i.test(a)) { for (const u of fs.readFileSync(a, 'utf8').split(/\s+/).filter(x => /^https?:\/\//.test(x))) { n += await dePaginaDeProducto(u).catch(e => (console.log('  no se pudo leer ' + u + ': ' + e.message), 0)); await espera(400); } }
  else console.log('  no sé leer ' + a + ' (PDF o fotos: transcribirlos a la plantilla y que la tienda la confirme)');
  fuentes.push({ fuente: a, productos: n }); console.log(`${a}: ${n} productos`);
}

// ---------- normalizar, revisar y guardar
const lista = productos.map(p => {
  const q = normalizar(p);
  q.modelo3d = q.tipoPieza && q.tipoPieza !== 'otro' ? enBiblioteca(q) : null;
  return q;
});
const pc = lista.filter(p => p.tipoPieza && p.tipoPieza !== 'otro');
fs.writeFileSync(`${dir}/catalogo.json`, JSON.stringify({ tienda, actualizado: hoy, fuentes, productos: lista }, null, 1) + '\n');
if (perfil) fs.writeFileSync(`${dir}/perfil.json`, JSON.stringify({ tienda, recibido: hoy, ...perfil }, null, 1) + '\n');
const porTipo = {}; pc.forEach(p => porTipo[p.tipoPieza] = (porTipo[p.tipoPieza] || 0) + 1);
console.log(`\n${dir}/catalogo.json: ${lista.length} productos, ${pc.length} sirven para armar un PC`);
console.log('  por tipo: ' + Object.entries(porTipo).map(([k, v]) => `${k} ${v}`).join(' · '));
console.log(`  con modelo 3D en la biblioteca: ${pc.filter(p => p.modelo3d).length} · sin modelo (hay que modelarlos si se usan): ${pc.filter(p => !p.modelo3d).length}`);
const cuenta = k => pc.filter(p => p.falta.some(f => f.startsWith(k))).length;
console.log(`  faltan datos: precio ${cuenta('precio')} · existencias ${cuenta('existencias')} · enlace ${cuenta('enlace')} · marca y modelo ${cuenta('marca')}`);
console.log(`  tipo adivinado por el nombre (confirmar): ${pc.filter(p => p.tipoAdivinado).length} · sin tipo: ${lista.filter(p => !p.tipoPieza).length}`);
console.log(perfil ? `  ${dir}/perfil.json: ${Object.keys(perfil).length} datos de la tienda` : '  sin datos de la tienda (hoja «Tienda» de la plantilla): pedirlos');
