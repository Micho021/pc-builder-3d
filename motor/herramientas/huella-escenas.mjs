// Huella de las escenas 3D: para cada opción, cada grupo de piezas (groups.* y periféricos) con cantidad de mallas,
// triángulos, caja que ocupa (0,1 mm) y colores de sus materiales. Sirve para reorganizar código sin cambiar lo que se ve.
// Uso: node herramientas/huella-escenas.mjs guardar <archivo.json> [opciones=1,2,3,4,5,6,7,8]
//      node herramientas/huella-escenas.mjs comparar <archivo.json> [opciones]
import fs from 'fs';
import { execFileSync } from 'child_process';
const [, , modo = 'comparar', archivo = '.piezas-tmp/huella.json', opsTxt = '1,2,3,4,5,6,7,8'] = process.argv;
const ops = opsTxt.split(',').map(Number), cwd = process.cwd().split('\\').join('/'), tmp = cwd + '/.piezas-tmp';
fs.mkdirSync(tmp, { recursive: true });
const inj = `<script>performance.now=()=>1000;Date.now=()=>1e12;window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),33);window.__e=[];addEventListener('error',e=>__e.push(e.message));
addEventListener('load',()=>setTimeout(()=>{const R={};
 const fp=o=>{let n=0,t=0,P=0;const c=new Set(),_m=new THREE.Matrix4();o.updateMatrixWorld(true);o.traverse(m=>{if(!m.isMesh&&!m.isLine&&!m.isSprite&&!m.isPoints)return;n++;const g=m.geometry;
   let tri=g&&g.index?g.index.count/3:(g&&g.attributes.position?g.attributes.position.count/3:0);if(m.isInstancedMesh)tri*=m.count;t+=tri;const e=m.matrixWorld.elements;P+=e[12]*1.1+e[13]*1.3+e[14]*1.7+e[0]+e[5]*2+e[10]*3;if(m.isInstancedMesh)for(let i=0;i<m.count;i++){m.getMatrixAt(i,_m);const f=_m.elements;P+=f[12]*.7+f[13]*.9+f[14]*1.1}
   [].concat(m.material||[]).forEach(mt=>{if(mt&&mt.color)c.add(mt.color.getHexString()+(mt.map?'+t':'')+(mt.opacity<1?'@'+mt.opacity.toFixed(2):''))})});
  const b=new THREE.Box3().setFromObject(o),r=v=>Math.round(v*10)/10;
  return {mallas:n,triangulos:Math.round(t),caja:b.isEmpty()?null:[r(b.min.x),r(b.min.y),r(b.min.z),r(b.max.x),r(b.max.y),r(b.max.z)],colores:[...c].sort().join(' '),posiciones:Math.round(P*10)/10}};
 try{for(const k of Object.keys(groups).sort())R['g.'+k]=fp(groups[k])}catch(e){__e.push('groups '+e.message)}
 try{if(typeof extraOf!=='undefined')for(const k of Object.keys(extraOf).sort())R['x.'+k]=fp(extraOf[k])}catch(e){}
 R.escena=fp(scene);R.errores=__e;
 const d=document.createElement('pre');d.id='RES';d.textContent=JSON.stringify(R);document.body.appendChild(d)},3000));</script>`;
const res = {};
for (const n of ops) {
  fs.writeFileSync(`${tmp}/h.html`, inj + fs.readFileSync(`pc-opcion-${n}.html`, 'utf8'));
  let out = ''; try { out = execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--virtual-time-budget=8000', '--dump-dom', `file:///${tmp}/h.html`], { encoding: 'utf8', timeout: 180000, maxBuffer: 64 << 20 }); } catch (e) { out = e.stdout || ''; }
  const m = out.match(/<pre id="RES">([^<]*)/);
  res[n] = m ? JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')) : { errores: ['sin resultado'] };
}
if (modo === 'guardar') { fs.writeFileSync(archivo, JSON.stringify(res, null, 1)); for (const n of ops) console.log(`opción ${n}: ${Object.keys(res[n]).length - 2} grupos, ${res[n].escena ? res[n].escena.triangulos : '?'} triángulos, errores ${JSON.stringify(res[n].errores)}`); }
else {
  const ant = JSON.parse(fs.readFileSync(archivo, 'utf8')); let dif = 0;
  for (const n of ops) {
    const a = ant[n] || {}, b = res[n], ks = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => k !== 'errores'), d = [];
    for (const k of ks) { const x = JSON.stringify(a[k]), y = JSON.stringify(b[k]); if (x !== y) d.push(`  ${k}\n    antes:   ${x}\n    después: ${y}`); }
    if (b.errores && b.errores.length) d.push('  errores: ' + JSON.stringify(b.errores));
    console.log(d.length ? `opción ${n}: DIFERENTE\n${d.join('\n')}` : `opción ${n}: igual`); dif += d.length;
  }
  console.log(dif ? `${dif} diferencias` : 'Todo igual');
}
