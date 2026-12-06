// Lógica común para leer catálogos de tiendas: la usan catalogo-importar.mjs (Node) y el panel de la tienda (navegador).
// Sin dependencias ni acceso a archivos. panel-tienda.mjs la copia dentro de tiendas/panel-tienda.html.
// tipos de pieza (los mismos de la lista desplegable de la plantilla de Excel)
export const TIPOS = ['procesador', 'board', 'memoria RAM', 'disco SSD', 'tarjeta gráfica', 'fuente', 'gabinete', 'disipador', 'monitor', 'teclado', 'mouse', 'audífonos', 'mousepad', 'WiFi', 'otro'];
export const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

// ---------- columnas: nombres que usan las tiendas para cada dato
export const COL = {
  tipo: ['tipo', 'categoria', 'clase', 'linea', 'familia', 'type', 'category', 'categorie', 'categoria'],
  marca: ['marca', 'fabricante', 'brand', 'manufacturer', 'marque', 'fabricant', 'fabricante'],
  modelo: ['modelo', 'referencia', 'ref', 'sku', 'codigo', 'part number', 'numero de parte', 'model', 'modele', 'reference', 'mpn'],
  nombre: ['nombre', 'producto', 'descripcion', 'articulo', 'item', 'titulo', 'nombre del producto', 'name', 'product', 'product name', 'description', 'title', 'nom', 'produit', 'designation', 'nome', 'produto', 'descricao'],
  precio: ['precio', 'valor', 'precio venta', 'precio de venta', 'pvp', 'precio contado', 'precio efectivo', 'precio publico', 'valor unitario', 'price', 'sale price', 'unit price', 'prix', 'prix de vente', 'prix ttc', 'preco', 'preco de venda'],
  precioTarjeta: ['precio con tarjeta', 'precio tarjeta', 'precio credito', 'valor tarjeta', 'card price', 'credit card price', 'prix carte', 'preco cartao'],
  existencias: ['existencias', 'stock', 'cantidad', 'disponible', 'disponibilidad', 'inventario', 'unidades', 'quantity', 'qty', 'availability', 'available', 'inventory', 'quantite', 'disponibilite', 'estoque', 'quantidade'],
  enlace: ['enlace', 'enlace del producto', 'url', 'link', 'pagina', 'url del producto', 'product link', 'product url', 'lien', 'link do produto'],
  foto: ['foto', 'imagen', 'image', 'url imagen', 'foto (enlace o archivo)', 'photo', 'picture', 'image url', 'imagem'],
  notas: ['notas', 'observaciones', 'comentarios', 'notes', 'comments', 'remarques', 'observacoes'],
};
export const campoDe = h => { const n = norm(h); for (const [k, v] of Object.entries(COL)) if (v.includes(n)) return k; for (const [k, v] of Object.entries(COL)) if (v.some(x => x.length > 3 && n.startsWith(x))) return k; return null; };

// ---------- tipo de pieza
export const TIPO_TXT = { procesador: 'cpu', board: 'board', 'memoria ram': 'ram', 'disco ssd': 'ssd', 'tarjeta grafica': 'gpu', fuente: 'fuente', gabinete: 'gabinete', disipador: 'disipador', monitor: 'monitor', teclado: 'teclado', mouse: 'mouse', audifonos: 'audifonos', mousepad: 'pad', wifi: 'wifi', otro: 'otro' };
// los mismos tipos escritos en inglés, francés y portugués (6/12/2026: el panel de la tienda está en varios idiomas)
Object.assign(TIPO_TXT, { processor: 'cpu', cpu: 'cpu', motherboard: 'board', mainboard: 'board', memory: 'ram', ram: 'ram', 'ram memory': 'ram', ssd: 'ssd', 'graphics card': 'gpu', 'video card': 'gpu', gpu: 'gpu',
  'power supply': 'fuente', psu: 'fuente', case: 'gabinete', 'pc case': 'gabinete', cooler: 'disipador', 'cpu cooler': 'disipador', keyboard: 'teclado', headset: 'audifonos', headphones: 'audifonos', 'mouse pad': 'pad', 'wi-fi': 'wifi', other: 'otro',
  processeur: 'cpu', 'carte mere': 'board', memoire: 'ram', 'memoire ram': 'ram', 'carte graphique': 'gpu', alimentation: 'fuente', boitier: 'gabinete', ventirad: 'disipador', ecran: 'monitor', clavier: 'teclado', souris: 'mouse', casque: 'audifonos', 'tapis de souris': 'pad', autre: 'otro',
  processador: 'cpu', 'placa mae': 'board', 'placa-mae': 'board', memoria: 'ram', 'placa de video': 'gpu', fonte: 'fuente', 'fonte de alimentacao': 'fuente', fone: 'audifonos', 'fone de ouvido': 'audifonos', outro: 'otro' });
export const ADIVINA = [
  ['gpu', /tarjeta de video|tarjeta grafica|\bgeforce\b|\brtx ?\d|\bgtx\b|\bradeon\b|\brx ?\d{4}|\barc [ab]\d/],
  ['cpu', /procesador|\bryzen\b|\bcore i\d|\bcore ultra\b|\bintel core\b|\bathlon\b/],
  ['board', /\bboard\b|motherboard|placa (base|madre)|tarjeta madre|\bmother\b/],
  ['ram', /memoria ram|\bddr[345]\b|\bsodimm\b|\bdimm\b/],
  ['ssd', /\bssd\b|\bnvme\b|\bm\.2\b|disco solido|unidad de estado/],
  ['fuente', /fuente de poder|fuente\b|\bpsu\b|80 ?plus/],
  ['disipador', /disipador|refrigeracion liquida|watercooler|enfriamiento liquido|\baio\b|cooler de cpu/],
  ['gabinete', /gabinete|\bcaja\b|chasis|\bcase\b|torre/],
  ['monitor', /\bmonitor\b|pantalla/],
  ['pad', /mouse ?pad|pad (de )?mouse|alfombrilla|\bpad\b/],
  ['teclado', /teclado|keyboard/],
  ['mouse', /\bmouse\b|raton/],
  ['audifonos', /audifonos|diadema|headset|auriculares/],
  ['wifi', /wifi|wi-fi|inalambrico usb|adaptador usb inalambrico|tarjeta de red/],
  ['board', /\b[abhxz]\d{3}[a-z]?(-[a-z]+)?\b/],   // por el chipset (A520M, B550M, X870E…): al final, para no confundir otros modelos
];
export function tipoDe(p) {
  if (p.tipo) { const t = TIPO_TXT[norm(p.tipo)]; if (t) return [t, false]; for (const [k, re] of ADIVINA) if (re.test(norm(p.tipo))) return [k, false]; }
  const s = norm([p.tipo, p.nombre, p.modelo].join(' ')); for (const [k, re] of ADIVINA) if (re.test(s)) return [k, true];
  return [null, true];
}
export const precioDe = v => {   // 6/12/2026: conserva los centavos (US$ 1,392.18 → 1392.18); antes se perdían
  if (typeof v === 'number') return Math.round(v * 100) / 100; let s = String(v ?? '').replace(/[^\d.,]/g, ''); if (!s) return null;
  let dec = 0;
  const m = s.match(/[.,](\d{1,2})$/);
  if (m && !/^\d{1,3}([.,]\d{3})+$/.test(s)) { dec = +m[1] / (m[1].length === 1 ? 10 : 100); s = s.slice(0, -m[0].length); }   // 1.299.000,50 · 1,392.18 · 12,5
  s = s.replace(/[.,]/g, ''); return s ? Math.round((+s + dec) * 100) / 100 : null;
};

export function tablaAProductos(filas, origen) {   // filas de Excel o CSV: busca la fila de encabezados → productos crudos
  let h = -1, mapa = null;
  for (let i = 0; i < Math.min(filas.length, 15); i++) { const m = filas[i].map(campoDe); if (m.includes('precio') && (m.includes('nombre') || m.includes('modelo'))) { h = i; mapa = m; break; } }
  const productos = []; if (h < 0) return productos;
  for (const f of filas.slice(h + 1)) { const p = {}; mapa.forEach((k, j) => { if (k && f[j] !== '' && f[j] !== undefined) p[k] = f[j]; });
    if (!p.nombre && !p.modelo) continue; p.fuente = origen; productos.push(p); }
  return productos;
}
export function csv(texto) { const sep = (texto.split('\n')[0].match(/;/g) || []).length > (texto.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  const filas = []; let f = [], c = '', q = false;
  for (let i = 0; i < texto.length; i++) { const ch = texto[i];
    if (q) { if (ch === '"' && texto[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = false; else c += ch; }
    else if (ch === '"') q = true; else if (ch === sep) { f.push(c); c = ''; } else if (ch === '\n') { f.push(c.replace(/\r$/, '')); filas.push(f); f = []; c = ''; } else c += ch; }
  if (c || f.length) { f.push(c); filas.push(f); } return filas; }
// máximo 30 s por página: una tienda lenta no deja todo esperando

export function normalizar(p) {   // producto crudo → producto del catálogo (tipo, precio numérico, qué le falta)
  const [t, adiv] = tipoDe(p); const q = { tipoPieza: t, tipoAdivinado: adiv || undefined, tipoTienda: p.tipo, marca: p.marca, modelo: p.modelo !== undefined ? String(p.modelo) : undefined, nombre: p.nombre,
    precio: precioDe(p.precio), precioTarjeta: precioDe(p.precioTarjeta) || undefined, moneda: p.moneda, existencias: p.existencias !== undefined ? String(p.existencias) : undefined,
    enlace: p.enlace, foto: p.foto, notas: p.notas || p.nota, fuente: p.fuente };
  q.falta = ['nombre', 'precio', 'existencias', 'enlace'].filter(k => q[k] === undefined || q[k] === null || q[k] === '');
  if (!q.enlace && !(q.marca && q.modelo)) q.falta.push('marca y modelo (sin enlace hacen falta para buscar la ficha)');
  return q;
}
