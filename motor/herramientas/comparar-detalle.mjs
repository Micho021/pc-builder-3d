// Hoja de comparación del visor de detalle: cada pieza en el visor al lado de su foto de refs/productos/.
// Uso: node herramientas/comparar-detalle.mjs salida.png 1:gpu 6:gpu ...
import fs from 'fs';
import { execFileSync } from 'child_process';
const [out, ...items] = process.argv.slice(2);
const cwd = process.cwd().split('\\').join('/'), tmp = cwd + '/.cmp-tmp'; fs.mkdirSync(tmp, { recursive: true });
const I = JSON.parse(fs.readFileSync('refs/productos/indice.json', 'utf8'));
const filas = [];
for (const it of items) {
  const [nid, fotoArg] = it.split('@'), [n, id] = nid.split(':'), png = `${tmp}/det-${n}-${id}.png`;
  const inj = `<script>window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),33);const _gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){if(t==='webgl'||t==='webgl2')o=Object.assign({},o,{preserveDrawingBuffer:true});return _gc.call(this,t,o)};
addEventListener('load',()=>setTimeout(()=>{try{DET.open('${id}')}catch(e){document.body.innerHTML='<pre style=color:red;font-size:30px>'+e.message+'</pre>';return}
 setTimeout(()=>{const cv=document.querySelector('#det canvas');if(!cv)return;document.body.innerHTML='<img src="'+cv.toDataURL()+'" style="width:100%">'},2500)},1500));</script>`;
  fs.writeFileSync(`${tmp}/p.html`, inj + fs.readFileSync(`pc-opcion-${n}.html`, 'utf8'));
  try { execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--window-size=1100,700', '--virtual-time-budget=9000', '--screenshot=' + png, `file:///${tmp}/p.html`], { stdio: 'ignore', timeout: 180000 }); } catch (e) {}
  const ref = fotoArg ? { archivo: '../../' + fotoArg, pieza: fotoArg } : I[`opcion-${n}-${id}`];   // N:id@ruta/foto.png compara con esa foto
  filas.push(`<div style="display:grid;grid-template-columns:1fr 1fr;border:1px solid #999"><img src="file:///${cwd}/refs/productos/${ref && ref.archivo}" style="width:100%;height:300px;object-fit:contain;background:#fff"><img src="file:///${png}" style="width:100%;height:300px;object-fit:contain;background:#111"><div style="grid-column:1/-1;font:13px Arial;padding:2px 6px;background:#eee">op${n} · ${id} · ${ref ? ref.pieza : ''} (visor de detalle)</div></div>`);
  console.log('listo', it);
}
fs.writeFileSync(`${tmp}/hoja.html`, `<body style="margin:0;display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#fff">${filas.join('')}</body>`);
try { execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=1300,${Math.ceil(items.length / 2) * 330 + 10}`, '--screenshot=' + out, `file:///${tmp}/hoja.html`], { stdio: 'ignore', timeout: 60000 }); } catch (e) {}
console.log(out);
