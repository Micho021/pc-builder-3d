// Revisión básica de accesibilidad en Chrome: controles sin nombre, imágenes sin texto alternativo y estilo de foco visible.
// Uso: node pruebas/prueba-accesible.mjs pc-opcion-1.html
import fs from 'fs';
import { execFileSync } from 'child_process';
const f = process.argv[2], cwd = process.cwd().split('\\').join('/');
const inj = `<script>window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),33);addEventListener('load',()=>setTimeout(()=>{
 const nombre=e=>{if(e.getAttribute('aria-label'))return e.getAttribute('aria-label');if(e.getAttribute('aria-labelledby'))return (document.getElementById(e.getAttribute('aria-labelledby'))||{}).textContent;
   if(e.id&&document.querySelector('label[for="'+e.id+'"]'))return document.querySelector('label[for="'+e.id+'"]').textContent;const l=e.closest('label');if(l)return l.textContent;return (e.textContent||e.value||e.title||'').trim()};
 const r=[];document.querySelectorAll('button,select,input,textarea,a[href],[role=button],[role=switch],[role=tab]').forEach(e=>{if(e.type==='hidden')return;if(!String(nombre(e)||'').trim())r.push('sin nombre: <'+e.tagName.toLowerCase()+(e.id?' id='+e.id:'')+(e.className?' class='+e.className:'')+'>')});
 document.querySelectorAll('img').forEach(e=>{if(!e.hasAttribute('alt'))r.push('img sin alt')});
 const css=[...document.styleSheets].map(s=>{try{return [...s.cssRules].map(x=>x.cssText).join(' ')}catch(e){return ''}}).join(' ');
 r.push('reglas :focus-visible='+(css.match(/:focus-visible/g)||[]).length);
 r.push('clicables no enfocables='+[...document.querySelectorAll('div,span,li')].filter(e=>e.onclick&&e.tabIndex<0).length);
 const d=document.createElement('pre');d.id='RES';d.textContent=r.join(' | ');document.body.appendChild(d)},2500));</script>`;
fs.writeFileSync('.acc.html', inj + fs.readFileSync(f, 'utf8'));
let out = ''; try { out = execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1300,800', '--virtual-time-budget=6000', '--dump-dom', `file:///${cwd}/.acc.html`], { encoding: 'utf8', timeout: 180000, maxBuffer: 64 << 20 }); } catch (e) { out = e.stdout || ''; }
fs.unlinkSync('.acc.html');
console.log(f + ': ' + (out.match(/<pre id="RES">([^<]*)/) || [, 'sin resultado'])[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
