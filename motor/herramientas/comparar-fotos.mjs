// Hoja de comparación: cada pieza sola en la escena 3D al lado de su foto de refs/productos/.
// Uso: node herramientas/comparar-fotos.mjs salida.png 1:gpu 2:gpu 7:case ...   (opción:id de la pieza)
import fs from 'fs';
import { execFileSync } from 'child_process';
const [out, ...items] = process.argv.slice(2);
const cwd = process.cwd().split('\\').join('/'), tmp = cwd + '/.cmp-tmp'; fs.mkdirSync(tmp, { recursive: true });
const I = JSON.parse(fs.readFileSync('refs/productos/indice.json', 'utf8'));
const DENTRO = ['mb', 'cpu', 'cooler', 'aio', 'ram', 'ssd', 'gpu', 'psu', 'cables', 'wifi'];
const filas = [];
for (const it of items) {
  const [nid, fotoArg] = it.split('@'), [n, id] = nid.split(':');   // N:id@ruta/foto.png compara con esa foto
  // dentro del gabinete se mira desde el lado del vidrio; el gabinete y los periféricos, desde la vista inicial
  const dir = id === 'gpu' ? 'new THREE.Vector3(-.15,-1,-.25)' : DENTRO.includes(id) ? 'new THREE.Vector3(-.35,.3,-1)' : 'HOME.pos.clone().sub(HOME.tgt)';
  const act = `labelsOn=false;for(const k in groups){const g=groups[k];if(g&&g.isObject3D)g.visible=(k==='${id}'||('${id}'==='case'&&k==='panel'))}panelOn=${id === 'case'};
    scene.updateMatrixWorld(true);const b=new THREE.Box3();groups['${id}'].traverse(o=>{if(!o.isMesh||!o.geometry||o.geometry.type==='TubeGeometry')return;b.expandByObject(o)});   // sin cables
    const c=b.getCenter(new THREE.Vector3()),r=b.getSize(new THREE.Vector3()).length();
    focus=null;controls.maxPolarAngle=Math.PI;controls.minPolarAngle=0;controls.target.copy(c);camera.position.copy(c.clone().add(${dir}.normalize().multiplyScalar(r*${id === 'gpu' ? 1.6 : 1.3})));camera.lookAt(c);controls.update()`;
  const png = `${tmp}/${n}-${id}.png`;
  const s = fs.readFileSync(`pc-opcion-${n}.html`, 'utf8');
  const inj = `<script>window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),33);const _gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){if(t==='webgl'||t==='webgl2')o=Object.assign({},o,{preserveDrawingBuffer:true});return _gc.call(this,t,o)};
addEventListener('load',()=>setTimeout(()=>{try{${act}}catch(e){document.body.innerHTML='<pre style=color:red;font-size:30px>'+e.message+'</pre>';return}setTimeout(()=>{const cv=document.querySelector('#view canvas');if(!cv)return;document.body.innerHTML='<img src="'+cv.toDataURL()+'" style="width:100%">'},1800)},1800));</script>`;
  fs.writeFileSync(`${tmp}/p.html`, inj + s);
  try { execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--window-size=900,640', '--virtual-time-budget=9000', '--screenshot=' + png, `file:///${tmp}/p.html`], { stdio: 'ignore', timeout: 180000 }); } catch (e) {}
  const ref = fotoArg ? { archivo: '../../' + fotoArg, pieza: fotoArg } : I[`opcion-${n}-${id}`];
  filas.push(`<div style="display:grid;grid-template-columns:1fr 1fr;border:1px solid #999"><img src="file:///${cwd}/refs/productos/${ref && ref.archivo}" style="width:100%;height:300px;object-fit:contain;background:#fff"><img src="file:///${png}" style="width:100%;height:300px;object-fit:contain;background:#111"><div style="grid-column:1/-1;font:13px Arial;padding:2px 6px;background:#eee">op${n} · ${id} · ${ref ? ref.pieza : ''}</div></div>`);
  console.log('listo', it);
}
fs.writeFileSync(`${tmp}/hoja.html`, `<body style="margin:0;display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#fff">${filas.join('')}</body>`);
const h = Math.ceil(items.length / 2) * 330 + 10;
try { execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=1300,${h}`, '--screenshot=' + out, `file:///${tmp}/hoja.html`], { stdio: 'ignore', timeout: 60000 }); } catch (e) {}
console.log(out);
