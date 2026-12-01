// Revisa una página traducida: la abre en Chrome, abre pestañas, menús, el visor y el ensamblado, y lista los textos que siguen en
// español y que no son datos del JSON (esos los escribe Claude en el idioma elegido). Uso: node herramientas/idioma-revisar.mjs <página.html> <N> [todos.txt]
// Con un tercer argumento guarda todos los textos vistos (sirve para comparar una página antes y después de un cambio).
import fs from 'fs';
import { execFileSync } from 'child_process';
const [, , pag, N] = process.argv;
const cwd = process.cwd().split('\\').join('/'), tmp = cwd + '/.piezas-tmp';
const D = JSON.parse(fs.readFileSync(`builds/opcion-${N}.json`, 'utf8')), datos = new Set();
(function rec(o) { if (typeof o === 'string') { datos.add(o.trim()); o.split(/[·\n]/).forEach(x => datos.add(x.trim())); } else if (o && typeof o === 'object') Object.values(o).forEach(rec); })(D);
let perfil = {}; try { perfil = JSON.parse(fs.readFileSync('tiendas/tienda-de-ejemplo/perfil.json', 'utf8')); } catch (e) { }
Object.values(perfil).forEach(v => datos.add(String(v).trim()));
const inj = `<script>window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),33);window.__e=[];addEventListener('error',e=>__e.push(e.message));
addEventListener('load',()=>setTimeout(async()=>{const vis=new Set();const tomar=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(t&&!/^(script|style)$/i.test(n.parentNode.nodeName))vis.add(t)}
  document.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(e=>['aria-label','title','placeholder','alt'].forEach(a=>{const v=e.getAttribute(a);if(v)vis.add(v.trim())}))};
 const espera=ms=>new Promise(r=>setTimeout(r,ms));tomar();
 for(const b of document.querySelectorAll('.tab')){b.click();await espera(200);tomar()}
 for(const b of document.querySelectorAll('button')){if(/Explor/.test(b.textContent)){b.click();await espera(200);tomar();b.click()}}
 try{document.getElementById('bConn').click();await espera(400);tomar();document.getElementById('bConn').click()}catch(e){}
 try{DET.open('cpu');await espera(1200);tomar();const a=document.getElementById('detAsm');if(a){a.click();await espera(1500);tomar()}}catch(e){__e.push('visor '+e.message)}
 const d=document.createElement('pre');d.id='RES';d.textContent=JSON.stringify({t:[...vis],e:__e});document.body.appendChild(d)},3000));</script>`;
fs.writeFileSync(`${tmp}/rev.html`, inj + fs.readFileSync(pag, 'utf8'));
const out = execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1300,820', '--virtual-time-budget=20000', '--dump-dom', `file:///${tmp}/rev.html`], { encoding: 'utf8', maxBuffer: 256 << 20, timeout: 240000 });
const m = out.match(/<pre id="RES">([^<]*)/); if (!m) { console.log('sin resultado'); process.exit(1); }
const R = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
const ES = /\b(de|del|la|las|el|los|con|para|sin|que|una?|y|por|en|al)\b|ción\b|ñ|á|í|ó|ú|pieza|gabinete|fuente|precio|tarjeta/i;
if (process.argv[4]) { fs.writeFileSync(process.argv[4], R.t.slice().sort().join('\n')); console.log('textos guardados en ' + process.argv[4]); process.exit(0); }
const quedan = R.t.filter(t => ES.test(t) && !datos.has(t) && ![...datos].some(d => d.length > 12 && t.includes(d)));
console.log(`errores: ${JSON.stringify(R.e)}\n${R.t.length} textos vistos · ${quedan.length} parecen español y no son datos del JSON:`);
quedan.forEach(t => console.log('  ' + t.slice(0, 140)));
