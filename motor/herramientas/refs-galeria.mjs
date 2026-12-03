// Baja la galería de fotos de la página de un producto (Cyberpuerta o WooCommerce) a refs/productos/<carpeta>/
// y deja fuentes.json con la página, la fecha y el origen de cada foto.
// Uso: node herramientas/refs-galeria.mjs <carpeta> <url-del-producto> [máximo]
import fs from 'fs';
import path from 'path';
const [,, carpeta, url, maxArg] = process.argv;
if (!carpeta || !url) { console.error('uso: node refs-galeria.mjs <carpeta> <url> [max]'); process.exit(1); }
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const max = +(maxArg || 8);
const html = await (await fetch(url, { headers: { 'user-agent': UA } })).text();
let fotos = [];
if (/cyberpuerta\.mx/.test(url)) {
  // galería: /img/product/L/CP-<marca>-<sku>-<hash>.jpg (la L es la grande)
  fotos = [...html.matchAll(/https:\/\/www\.cyberpuerta\.mx\/img\/product\/(?:L|XS|S|M)\/(CP-[^"' ,?]+?\.(?:jpg|jpeg|png|webp))/g)].map(m => 'https://www.cyberpuerta.mx/img/product/L/' + m[1]);
} else {
  fotos = [...html.matchAll(/data-large_image="([^"]+)"/g)].map(m => m[1]);
}
fotos = [...new Set(fotos)].slice(0, max);
if (!fotos.length) { console.error('no se encontraron fotos en', url); process.exit(2); }
const dir = path.join('refs', 'productos', carpeta.replace(/^(\.[\\/])?refs[\\/]productos[\\/]/, ''));   // acepta «carpeta» o «refs/productos/carpeta»
fs.mkdirSync(dir, { recursive: true });
const lista = [];
let i = 1;
for (const f of fotos) {
  const r = await fetch(f, { headers: { 'user-agent': UA, referer: url } });
  if (!r.ok) { console.error('falló', r.status, f); continue; }
  const ext = (f.match(/\.(jpg|jpeg|png|webp)$/i) || [, 'jpg'])[1].toLowerCase();
  const archivo = path.join(dir, `${i}.${ext}`).replace(/\\/g, '/');
  fs.writeFileSync(archivo, Buffer.from(await r.arrayBuffer()));
  lista.push({ archivo, fuente: f });
  i++;
}
const hoy = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dir, 'fuentes.json'), JSON.stringify({ pagina: url, consultado: hoy, fotos: lista }, null, 1));
console.log(carpeta + ': ' + lista.length + ' fotos');
