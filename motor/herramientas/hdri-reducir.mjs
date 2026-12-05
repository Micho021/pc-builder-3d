// Lee un .hdr (Radiance RGBE), lo reduce a W×H promediando y lo guarda como módulo JS con los bytes RGBE comprimidos (deflate) en base64.
// Uso: node herramientas/hdri-reducir.mjs <entrada.hdr> <salida.js> <W> <H> <texto de fuente>
import fs from 'fs'; import zlib from 'zlib';
const [, , inp, out, Ws, Hs, fuente] = process.argv; const W = +Ws, H = +Hs;
const b = fs.readFileSync(inp); let p = 0;
const linea = () => { let s = ''; while (b[p] !== 10) s += String.fromCharCode(b[p++]); p++; return s; };
let l; do { l = linea(); } while (l !== '');
const dim = linea().match(/-Y (\d+) \+X (\d+)/); const h0 = +dim[1], w0 = +dim[2];
const px = new Float32Array(w0 * h0 * 3), fila = new Uint8Array(w0 * 4);
for (let y = 0; y < h0; y++) {
  if (b[p] === 2 && b[p + 1] === 2) { p += 4;
    for (let c = 0; c < 4; c++) { let x = 0; while (x < w0) { let n = b[p++]; if (n > 128) { n -= 128; const v = b[p++]; while (n--) fila[(x++) * 4 + c] = v; } else while (n--) fila[(x++) * 4 + c] = b[p++]; } }
  } else { for (let x = 0; x < w0 * 4; x++) fila[x] = b[p++]; }
  for (let x = 0; x < w0; x++) { const e = fila[x * 4 + 3], f = e ? Math.pow(2, e - 136) : 0; for (let c = 0; c < 3; c++) px[(y * w0 + x) * 3 + c] = fila[x * 4 + c] * f; }
}
// brillo medio (ponderado por el área de cada fila en la esfera) → se lleva al del entorno de antes (≈ 0,36)
let suma = 0, peso = 0; for (let y = 0; y < h0; y++) { const c = Math.cos(((y + .5) / h0 - .5) * Math.PI); for (let x = 0; x < w0; x++) { const i = (y * w0 + x) * 3; suma += c * (px[i] * .2126 + px[i + 1] * .7152 + px[i + 2] * .0722); peso += c; } }
const k = (+process.argv[7] || .36) / (suma / peso); console.log('media', (suma / peso).toFixed(3), 'factor', k.toFixed(3));
const sx = w0 / W, sy = h0 / H, o = new Uint8Array(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const s = [0, 0, 0]; let n = 0;
  for (let yy = Math.floor(y * sy); yy < Math.floor((y + 1) * sy); yy++) for (let xx = Math.floor(x * sx); xx < Math.floor((x + 1) * sx); xx++) { for (let c = 0; c < 3; c++) s[c] += px[(yy * w0 + xx) * 3 + c]; n++; }
  const r = k * s[0] / n, g = k * s[1] / n, bl = k * s[2] / n, m = Math.max(r, g, bl), i = ((H - 1 - y) * W + x) * 4;   // filas de abajo hacia arriba (como espera una DataTexture)
  if (m < 1e-32) { o[i] = o[i + 1] = o[i + 2] = o[i + 3] = 0; continue; }
  const e = Math.ceil(Math.log2(m) + 1e-9), f = 256 / Math.pow(2, e);
  o[i] = Math.min(255, r * f); o[i + 1] = Math.min(255, g * f); o[i + 2] = Math.min(255, bl * f); o[i + 3] = e + 128;
}
const z = zlib.deflateSync(Buffer.from(o), { level: 9 }).toString('base64');
fs.writeFileSync(out, `// ${fuente}\n// ${W} × ${H} px, bytes RGBE comprimidos con deflate (base64). Los arma escena-pc.js / realismo.js.\nconst HDRI_ESTUDIO={w:${W},h:${H},d:'${z}'};\n`);
console.log(`${w0}×${h0} → ${W}×${H}: ${z.length} caracteres`);
