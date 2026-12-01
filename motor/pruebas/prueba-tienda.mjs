// Prueba del modo tienda: abre una página generada con --tienda en Chrome sin ventana, saca la cotización en PDF que arma la página
// y una captura. Uso: node pruebas/prueba-tienda.mjs <pagina.html> <salida.pdf> [captura.png]
import fs from 'fs';
import { execFileSync } from 'child_process';
const [, , pag, outPdf, png] = process.argv;
const cwd = process.cwd().split('\\').join('/'), tmp = cwd + '/.piezas-tmp', CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const shim = `window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),33);window.__e=[];addEventListener('error',e=>__e.push(e.message));
const _gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){if(t==='webgl'||t==='webgl2')o=Object.assign({},o,{preserveDrawingBuffer:true});return _gc.call(this,t,o)};`;
const html = fs.readFileSync(pag, 'utf8');
fs.writeFileSync(`${tmp}/tienda-pdf.html`, `<script>${shim}
addEventListener('load',()=>setTimeout(async()=>{let r='';try{const b=await window.__cotizacionPDF();const u=new Uint8Array(await b.arrayBuffer());let s='';for(const x of u)s+=String.fromCharCode(x);r=btoa(s)}catch(e){r='ERROR '+e.message}
 const d=document.createElement('pre');d.id='RES';d.textContent=JSON.stringify({pdf:r,errores:__e});document.body.appendChild(d)},3500));</script>` + html);
const out = execFileSync(CH, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1300,820', '--virtual-time-budget=10000', '--dump-dom', `file:///${tmp}/tienda-pdf.html`], { encoding: 'utf8', maxBuffer: 256 << 20, timeout: 180000 });
const m = out.match(/<pre id="RES">([^<]*)/); if (!m) { console.log('sin resultado'); process.exit(1); }
const R = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
if (R.pdf.startsWith('ERROR')) { console.log(R.pdf, R.errores); process.exit(1); }
fs.writeFileSync(outPdf, Buffer.from(R.pdf, 'base64')); console.log(outPdf, fs.statSync(outPdf).size, 'bytes · errores de la página:', JSON.stringify(R.errores));
if (png) {
  fs.writeFileSync(`${tmp}/tienda-png.html`, `<script>${shim}addEventListener('load',()=>setTimeout(()=>{const cv=document.querySelector('#view canvas');if(!cv)return;const im=document.createElement('img');im.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none';cv.parentNode.insertBefore(im,cv.nextSibling);im.src=cv.toDataURL()},3000));</script>` + html);
  try { execFileSync(CH, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--window-size=1300,820', '--virtual-time-budget=9000', '--screenshot=' + (/^([a-z]:|\/)/i.test(png) ? png : cwd + '/' + png), `file:///${tmp}/tienda-png.html`], { stdio: 'ignore', timeout: 180000 }); } catch (e) { }
  console.log(png, fs.existsSync(png));
}
