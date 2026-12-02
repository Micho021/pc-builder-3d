// Comparador en 3D (lo insertan patch-cmp.mjs en la página de las 9 opciones y juntar-opciones.mjs en las páginas con varias opciones): las torres de las opciones elegidas, lado a lado y a escala real.
// Cada torre sale de la escena de su propia opción: se arma la opción en un marco oculto, se copia su grupo «root» (gabinete y todo lo de adentro,
// sin periféricos ni líneas de medida; lo que la opción esconde, como un WiFi que no va, sigue escondido) con toJSON y se dibuja en un visor propio. Las medidas escritas son las de la ficha de cada gabinete (medidasMm).
{const go=document.getElementById('cmp3dGo'),st=document.getElementById('cmp3dSt'),vf=document.getElementById('cmp3dV'),pick=document.getElementById('cmpPick');
 const cache={};let on=false,turno=0,listo=null;
 const pagina=k=>typeof paginaDe==='function'?paginaDe(OPTS[k]):document.getElementById(OPTS[k]).innerHTML;
 const SACAR="(()=>{scene.updateMatrixWorld(true);const r=root.clone(true);r.children.slice().forEach(c=>{if(c.userData&&c.userData.part==='dims')r.remove(c)});"+
   "r.traverse(o=>{const p=o.userData&&o.userData.part;if(p==='panel'||p==='cables')o.visible=true});"+
   // la geometría se copia ya armada: con sus parámetros, toJSON la rearmaría sin los giros y ajustes hechos después (y las cajas redondeadas saldrían en punta)
   "const gm=new Map();r.traverse(o=>{if(!o.geometry)return;let g=gm.get(o.geometry);if(!g){g=new THREE.BufferGeometry().copy(o.geometry);gm.set(o.geometry,g)}o.geometry=g});return JSON.stringify(r.toJSON())})()";
 // arma la opción en un marco fuera de la vista y devuelve su torre en JSON (se guarda: la segunda vez es inmediata)
 function torre(k){if(cache[k])return cache[k];return cache[k]=new Promise((ok,no)=>{const f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.tabIndex=-1;
   f.style.cssText='position:fixed;left:-4000px;top:0;width:1000px;height:700px;border:0;pointer-events:none';
   const fin=(e,v)=>{clearTimeout(t);clearInterval(iv);f.remove();if(e){delete cache[k];no(e)}else ok(v)};
   const t=setTimeout(()=>fin(new Error('tiempo')),45000);let iv=0;
   f.onload=()=>{iv=setInterval(()=>{try{const w=f.contentWindow;if(!w.eval("typeof root!=='undefined'&&typeof groups!=='undefined'&&!!groups.case"))return;clearInterval(iv);setTimeout(()=>{try{fin(null,w.eval(SACAR))}catch(e){fin(e)}},400)}catch(e){fin(e)}},200)};
   document.body.appendChild(f);f.srcdoc=BASE+pagina(k)+'</body></html>'})}
 function visor(){if(listo)return listo;return listo=new Promise(ok=>{vf.onload=()=>ok(vf.contentWindow);vf.srcdoc=VISOR})}
 const elegidas=()=>[...pick.querySelectorAll('input:checked')].map(i=>CMP.find(d=>d.k===i.value)).filter(d=>d&&d.caja);
 async function actualizar(){const n=++turno,D=elegidas();
   if(!D.length){st.textContent='Ninguna de las opciones elegidas tiene medidas de gabinete.';return}
   try{const faltan=D.filter(d=>!cache[d.k]).length;if(faltan)st.textContent=faltan>1?`Armando en 3D ${faltan} opciones (unos segundos)…`:'Armando la torre en 3D (unos segundos)…';
     const js=await Promise.all(D.map(d=>torre(d.k))),out=D.map((d,i)=>({json:js[i],t:d.t.split(' · ')[0],n:d.cajaN.split(' (')[0],m:`${d.caja.ancho} × ${d.caja.fondo} × ${d.caja.alto} mm (ancho × fondo × alto)`}));
     const w=await visor();if(n!==turno)return;try{w.document.documentElement.style.background=getComputedStyle(document.querySelector('.cmp-card')).backgroundColor}catch(e){}if(n!==turno)return;vf.hidden=false;w.mostrar(out);
     st.textContent='Torres completas (gabinete con sus piezas), a escala real y en el mismo piso: cada cuadro mide 10 cm. Arrastra para girar; rueda o pellizco para acercar. Las medidas escritas son las de la ficha de cada gabinete.'}
   catch(e){if(n===turno)st.textContent='No se pudo armar la comparación en 3D en este navegador.'}}
 go.onclick=()=>{on=!on;go.setAttribute('aria-pressed',on);go.textContent=on?'Ocultar el 3D':'Ver los gabinetes en 3D';if(on)actualizar();else{turno++;vf.hidden=true;st.textContent=''}};
 pick.addEventListener('change',()=>{if(on)actualizar()});
 // visor: three.js r128 (como las opciones), mismo ambiente y luces que las escenas de las opciones 1–7
 const VISOR='<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden;background:transparent}canvas{display:block;width:100%;height:100%;touch-action:none}'+
  '#lb{position:absolute;inset:0;pointer-events:none}.lb{position:absolute;transform:translate(-50%,-100%);font:600 12px/1.35 system-ui,sans-serif;background:rgba(18,21,26,.82);color:#fff;padding:5px 9px;border-radius:7px;text-align:center;max-width:46vw}.lb small{display:block;font-weight:400;opacity:.88}</style>'+
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script><script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"><\/script></head><body><div id="lb"></div><script>'+
  `const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;document.body.appendChild(R.domElement);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(34,1,5,30000),O=new THREE.OrbitControls(C,R.domElement);O.enableDamping=true;O.maxPolarAngle=Math.PI*.55;
(function(){const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.BoxGeometry(10,10,10),new THREE.MeshBasicMaterial({color:0x50555e,side:THREE.BackSide})));
 const lp=(c,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);es.add(m)};
 lp(0xffffff,0,4.9,0,6,.1,3);lp(0xdfe6ff,4.9,1,1,.1,3,4);lp(0xfff1e0,-4.9,0,-1,.1,2,3);lp(0x2a2d33,0,-4.9,0,10,.1,10);S.environment=pm.fromScene(es,.035).texture})();
S.add(new THREE.HemisphereLight(0xffffff,0x3a4250,.45));const key=new THREE.DirectionalLight(0xffffff,1.05);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.normalBias=.6;S.add(key,key.target);
const fill=new THREE.DirectionalLight(0xcfd8ff,.35);fill.position.set(700,250,300);S.add(fill);
const lb=document.getElementById('lb');let objs=[],tags=[],need=true;
const piso=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShadowMaterial({opacity:.22}));piso.rotation.x=-Math.PI/2;piso.receiveShadow=true;S.add(piso);
window.mostrar=L=>{objs.forEach(o=>S.remove(o));objs=[];tags=[];lb.innerHTML='';const loader=new THREE.ObjectLoader(),gap=160;let z=0,alto=0,fondo=0;
 L.forEach(it=>{const o=loader.parse(JSON.parse(it.json),()=>need=true),g=new THREE.Group();g.add(o);g.updateMatrixWorld(true);
   const b=new THREE.Box3().setFromObject(o),s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());
   g.position.set(-c.x,-b.min.y,z-b.min.z);S.add(g);objs.push(g);
   const e=document.createElement('div');e.className='lb';const esc=t=>String(t).replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m]));
   e.innerHTML=esc(it.t)+'<small>'+esc(it.n)+'</small><small>'+esc(it.m)+'</small>';lb.appendChild(e);
   tags.push({e,p:new THREE.Vector3(0,s.y+40,z+s.z/2)});z+=s.z+gap;alto=Math.max(alto,s.y);fondo=Math.max(fondo,s.x)});
 const total=z-gap;objs.forEach(g=>g.position.z-=total/2);tags.forEach(t=>t.p.z-=total/2);
 const ext=Math.max(total,fondo)+600;piso.scale.set(ext*2,ext*2,1);
 if(S.userData.grid)S.remove(S.userData.grid);const n=Math.ceil(ext/100)*2,grid=new THREE.GridHelper(n*100,n,0x8a93a0,0x8a93a0);grid.material.transparent=true;grid.material.opacity=.28;grid.position.y=.5;S.add(grid);S.userData.grid=grid;
 key.position.set(-450,900+alto,-700);Object.assign(key.shadow.camera,{left:-ext,right:ext,top:ext,bottom:-ext,near:50,far:6000});key.shadow.camera.updateProjectionMatrix();
 const d=new THREE.Vector3(-1,.42,-.5).normalize(),dist=Math.max(total*1.15,alto*1.9,700)/(2*Math.tan(17*Math.PI/180))*.72+500;
 O.target.set(0,alto*.58,0);C.position.copy(O.target).addScaledVector(d,dist);O.minDistance=150;O.maxDistance=dist*3;O.update();need=true};
function tam(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/Math.max(1,h);C.updateProjectionMatrix();need=true}addEventListener('resize',tam);tam();
O.addEventListener('change',()=>need=true);
const v=new THREE.Vector3();(function loop(){requestAnimationFrame(loop);O.update();if(!need)return;need=false;R.render(S,C);
 const w=innerWidth,h=innerHeight;tags.forEach(t=>{v.copy(t.p).project(C);const fuera=v.z>1;t.e.style.display=fuera?'none':'';t.e.style.left=((v.x+1)/2*w)+'px';t.e.style.top=((1-v.y)/2*h)+'px'});
 const puestas=[];tags.filter(t=>t.e.style.display!=='none').sort((p,q)=>q.p.y-p.p.y).forEach(t=>{let r=t.e.getBoundingClientRect(),dy=0;for(let k=0;k<8;k++){const c=puestas.find(o=>r.left<o.right+4&&r.right>o.left-4&&r.top-dy<o.bottom+4&&r.bottom-dy>o.top-4);if(!c)break;dy+=r.bottom-dy-c.top+6}
  if(dy)t.e.style.top=(parseFloat(t.e.style.top)-dy)+'px';puestas.push(t.e.getBoundingClientRect())})})();`+
  '<\/script></body></html>';
}
