// Cuenta cuántas veces se dibuja la escena en 3 s con la página quieta, y si hay errores. Uso: node pruebas/prueba-dibujo.mjs pagina.html
import fs from 'fs';
import { execFileSync } from 'child_process';
const f = process.argv[2], cwd = process.cwd().split('\\').join('/');
const inj = `<script>window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16);window.__errs=[];addEventListener('error',e=>__errs.push(e.message));
addEventListener('load',()=>setTimeout(()=>{let n=0;const r0=QUAL.render;QUAL.render=function(m){n++;return r0.call(this,m)};
 setTimeout(()=>{const d=document.createElement('pre');d.id='RES';d.textContent='DIBUJOS_3S='+n+' ERRORES='+JSON.stringify(__errs);document.body.appendChild(d)},3000)},2500));</script>`;
fs.writeFileSync('.prueba.html', inj + fs.readFileSync(f, 'utf8'));
let out = '';
try { out = execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1300,800', '--virtual-time-budget=8000', '--dump-dom', `file:///${cwd}/.prueba.html`], { encoding: 'utf8', timeout: 180000, maxBuffer: 64 << 20 }); } catch (e) { out = e.stdout || ''; }
fs.unlinkSync('.prueba.html');
console.log(f, ((out.match(/<pre id="RES">([^<]*)/) || [, "sin resultado"])[1]));
