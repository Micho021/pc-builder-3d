//@@pieza base/escena-pc — base común de las escenas de las opciones 1–7: renderizador, cámara, luces, texturas y materiales genéricos,
//   grupos y funciones para modelar (B, Cyl, Inst, Fan, glow, rgbFan, keycaps, mouseMesh). Antes de insertarla, la escena define HOME, CAM_MAX, LUZ_IN y ROOTZ.
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
view.appendChild(renderer.domElement);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(34,1,5,10000);
camera.position.copy(HOME.pos);
const controls=new THREE.OrbitControls(camera,renderer.domElement);
controls.target.copy(HOME.tgt);controls.enableDamping=true;controls.minDistance=100;controls.maxDistance=CAM_MAX;controls.maxPolarAngle=Math.PI*0.6;

(function(){const pm=new THREE.PMREMGenerator(renderer);const es=new THREE.Scene();
  es.add(new THREE.Mesh(new THREE.BoxGeometry(10,10,10),new THREE.MeshBasicMaterial({color:0x50555e,side:THREE.BackSide})));
  const lp=(c,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);es.add(m)};
  lp(0xffffff,0,4.9,0,6,.1,3);lp(0xdfe6ff,4.9,1,1,.1,3,4);lp(0xfff1e0,-4.9,0,-1,.1,2,3);lp(0x2a2d33,0,-4.9,0,10,.1,10);
  scene.environment=pm.fromScene(es,0.035).texture;})();

scene.add(new THREE.HemisphereLight(0xffffff,0x3a4250,0.45));
const key=new THREE.DirectionalLight(0xffffff,1.05);key.position.set(-450,900,-700);key.castShadow=true;
key.shadow.mapSize.set(4096,4096);Object.assign(key.shadow.camera,{left:-1400,right:1400,top:1400,bottom:-1400,near:100,far:3000});key.shadow.bias=-0.0004;key.shadow.normalBias=0.6;scene.add(key);
const fill=new THREE.DirectionalLight(0xcfd8ff,0.35);fill.position.set(700,250,300);scene.add(fill);
const inner=new THREE.PointLight(0xffffff,0.5,500);inner.position.set(...LUZ_IN);scene.add(inner);

// ── Texturas procedurales
function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function canvasTex(w,h,draw,rep,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=renderer.capabilities.getMaxAnisotropy();if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
// ── Fondo de pantalla de los monitores (5/12/2026, pedido por la persona: «usa el fondo de pantalla de Windows 11»): dibujo propio al estilo
//    del fondo de Windows 11 (flor azul de pétalos curvos sobre azul oscuro, barra de tareas centrada). No es la imagen de Microsoft, que tiene
//    derechos de autor. etiqueta: texto pequeño arriba de la barra (ej. «180 Hz»).
function fondoPantalla(g,w,h,etiqueta){const cx=w*.5,cy=h*.6,S=h*.42;
  let gr=g.createRadialGradient(cx,cy-S*.4,0,cx,cy-S*.4,Math.hypot(w,h)*.62);gr.addColorStop(0,'#9cc6f5');gr.addColorStop(.3,'#3f7fd9');gr.addColorStop(.7,'#123a8f');gr.addColorStop(1,'#06143d');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const petalo=(a,esc,alfa)=>{g.save();g.translate(cx,cy);g.rotate(a);g.scale(esc,esc);const pg=g.createLinearGradient(0,0,S*.2,-S*1.2);
    pg.addColorStop(0,'rgba(8,30,120,'+alfa+')');pg.addColorStop(.55,'rgba(50,120,235,'+alfa+')');pg.addColorStop(1,'rgba(200,228,255,'+alfa+')');g.fillStyle=pg;
    g.beginPath();g.moveTo(0,0);g.bezierCurveTo(S*.62,-S*.3,S*.5,-S*1.05,S*.04,-S*1.22);g.bezierCurveTo(-S*.22,-S*.92,-S*.28,-S*.32,0,0);g.fill();
    g.strokeStyle='rgba(225,242,255,'+(alfa*.6)+')';g.lineWidth=2.5/esc;g.beginPath();g.moveTo(S*.04,-S*1.22);g.bezierCurveTo(-S*.22,-S*.92,-S*.28,-S*.32,0,0);g.stroke();g.restore()};
  for(let i=0;i<9;i++)petalo((i-4)*.36,.82,.55);for(let i=0;i<7;i++)petalo((i-3)*.42+.12,1,.92);
  const tb=Math.round(h*.065);g.fillStyle='rgba(22,30,52,.78)';g.fillRect(0,h-tb,w,tb);
  const n=7,t=tb*.62,x0=cx-n*(t+tb*.25)/2;for(let i=0;i<n;i++){g.fillStyle=i===0?'#4aa3ff':['#e8eef7','#f2c14e','#5bc0eb','#9ad15a','#ef6f6c','#c7a3ff'][(i-1)%6];
    const x=x0+i*(t+tb*.25),y=h-tb+(tb-t)/2,r=t*.22;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+t,y,x+t,y+t,r);g.arcTo(x+t,y+t,x,y+t,r);g.arcTo(x,y+t,x,y,r);g.arcTo(x,y,x+t,y,r);g.fill()}
  if(etiqueta){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(24,h-tb-58,150,40);g.fillStyle='#fff';g.font='600 26px Inter,Arial';g.fillText(etiqueta,44,h-tb-30)}}
function speckle(g,w,h,n,a,seed){const r=rng(seed);for(let i=0;i<n;i++){const v=r()*255|0;g.fillStyle=`rgba(${v},${v},${v},${a})`;g.fillRect(r()*w,r()*h,1+r()*1.5,1+r()*1.5)}}
function hexes(g,w,h,base,hole,R,step){g.fillStyle=base;g.fillRect(0,0,w,h);g.fillStyle=hole;for(let y=0;y<h+step;y+=step*.875)for(let x=((Math.round(y/(step*.875)))%2)*step/2;x<w+step;x+=step){g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;g.lineTo(x+R*Math.cos(t),y+R*Math.sin(t))}g.fill()}}
const powderBump=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);speckle(g,w,h,9000,.55,3)},[8,8],false);
const brushed=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#9a9ea4';g.fillRect(0,0,w,h);const r=rng(11);for(let i=0;i<2200;i++){const v=120+r()*110|0;g.strokeStyle=`rgba(${v},${v},${v+4},.35)`;g.lineWidth=r()*1.4;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y+(r()-.5)*2);g.stroke()}});
const brushedBump=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);const r=rng(12);for(let i=0;i<1600;i++){const v=r()*255|0;g.strokeStyle=`rgba(${v},${v},${v},.4)`;g.lineWidth=1;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}},null,false);
const groove=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#6a7078';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle='#2b2f35';g.fillRect(x,0,5,h);g.fillStyle='#8a9098';g.fillRect(x+5,0,2,h)}speckle(g,w,h,2500,.25,5)},[3,1]);
const honey=canvasTex(256,256,(g,w,h)=>hexes(g,w,h,'#1b1c1f','#030304',6.2,16),[6,4]);
const grilleTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#17181b';g.fillRect(0,0,w,h);g.fillStyle='#030304';for(let y=10;y<h;y+=12)for(let x=10;x<w;x+=12){if(Math.hypot(x-w/2,y-h/2)<w*.46){g.beginPath();g.arc(x,y,4.2,0,7);g.fill()}}
  g.fillStyle='#4a4e55';[[18,18],[w-18,18],[18,h-18],[w-18,h-18]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,7,0,7);g.fill()})});
const ioTex=canvasTex(512,160,(g,w,h)=>{g.fillStyle='#a9adb3';g.fillRect(0,0,w,h);g.fillStyle='#55595f';for(let x=12;x<w-12;x+=10)for(let y=10;y<h-10;y+=10)if((x*7+y*3)%9<1)g.fillRect(x,y,4,4);speckle(g,w,h,3000,.2,21)});
const shroudTex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#1d1e22';g.fillRect(0,0,w,h);g.fillStyle='#3a3d43';g.fillRect(0,h*.78,w,h*.06);g.strokeStyle='#33363c';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(w*.42+i*16,h);g.lineTo(w*.5+i*16,0);g.stroke()}speckle(g,w,h,3000,.12,31)});
const shellTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#131417';g.fillRect(0,0,w,h);const r=rng(61);
  for(let i=0;i<110;i++){const x=r()*w,y=r()*h,rad=18+r()*70,l=r()<.5;const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,l?'rgba(44,46,52,.32)':'rgba(4,4,5,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
  speckle(g,w,h,22000,.16,62)},[3,3]);
const shellRough=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b0b0b0';g.fillRect(0,0,w,h);speckle(g,w,h,26000,.45,63)},[3,3],false);
const innerTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#1a1b1e';g.fillRect(0,0,w,h);speckle(g,w,h,9000,.14,81)},[6,6]);
const gpuPcb=canvasTex(1024,512,(g,w,h)=>{g.fillStyle='#16191d';g.fillRect(0,0,w,h);const r=rng(55);speckle(g,w,h,6000,.06,8);
  for(let i=0;i<500;i++){g.fillStyle=r()<.5?'#5a5f66':'#2f3338';g.fillRect(r()*w,r()*h,4+r()*8,3+r()*5)}
  for(let i=0;i<60;i++){g.strokeStyle='rgba(75,85,100,.5)';g.lineWidth=2;g.beginPath();let x=r()*w,y=r()*h;g.moveTo(x,y);g.lineTo(x+(r()-.5)*300,y);g.lineTo(x+(r()-.5)*300,y+(r()-.5)*200);g.stroke()}
  g.strokeStyle='rgba(232,234,238,.7)';g.lineWidth=2;g.strokeRect(w*.35,h*.25,180,180);});
const glowTex=canvasTex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});

const std=(c,r=.6,m=.2,o={})=>new THREE.MeshStandardMaterial((typeof superficie==='function'?superficie:p=>p)(Object.assign({color:c,roughness:r,metalness:m,envMapIntensity:.9},o)));   // superficie(): grano y brillo irregular (modulos/superficies.js)
const M={
 shell:std(0xffffff,.72,.18,{map:shellTex,roughnessMap:shellRough,bumpMap:powderBump,bumpScale:.4,envMapIntensity:.55}),
 shellIn:std(0xffffff,.8,.15,{map:innerTex,bumpMap:powderBump,bumpScale:.3,envMapIntensity:.45}),
 grille:std(0xffffff,.6,.4,{map:grilleTex}),
 metal:std(0xd0d3d8,.32,.95,{map:brushed,bumpMap:brushedBump,bumpScale:.15}), screw:std(0xc8ccd2,.25,1),
 heat:std(0xffffff,.42,.85,{map:groove}), heatDark:std(0x3a3e44,.4,.85,{map:brushed,bumpMap:brushedBump,bumpScale:.1}),
 alu:std(0xc5c9cf,.33,.95,{map:brushed}), gpuPcb:std(0xffffff,.6,.1,{map:gpuPcb}),
 plastic:std(0x111215,.5,.05), plasticSoft:std(0x1b1c20,.7,.02), slotGrey:std(0x8d9299,.45,.05), ivory:std(0xdcd7c8,.55,.02),
 gold:std(0xd4ad56,.28,1), copper:std(0xc07a4c,.3,1), choke:std(0x4c5057,.45,.6), cap:std(0x2d3138,.35,.7), capTop:std(0xb9bdc3,.3,.9),
 chip:std(0x0d0e10,.4,.2), blade:std(0x0f1012,.55,.05),
 cable:std(0x0c0c0e,.8,.05), sleeve:std(0x16171a,.9,.05), honey:std(0xffffff,.55,.6,{map:honey}),
 shroud:std(0xffffff,.48,.25,{map:shroudTex}), shroudGrey:std(0x5d6168,.4,.6,{map:brushed}), io:std(0xffffff,.35,.85,{map:ioTex}),
 usb:std(0x1c4fb8,.5,.05), usbW:std(0x101114,.5,.05), rubber:std(0x0b0b0c,.95,0), battery:std(0xdadde2,.22,1)
};
M.ringMat=Object.assign(M.plastic.clone(),{side:THREE.DoubleSide});

// todo el armado se refleja en z: la board queda en la pared derecha y el vidrio a la izquierda, como el gabinete real
const root=new THREE.Group();root.scale.z=-1;root.position.z=ROOTZ;scene.add(root);
const mz=v=>new THREE.Vector3(v.x,v.y,-v.z);
const inside=new THREE.Group();root.add(inside);   // el gabinete la ubica con su OFF (dónde queda la board)
const groups={},fans=[];
['case','panel','dims'].forEach(k=>{const g=new THREE.Group();g.userData.part=k;groups[k]=g;root.add(g)});
['mb','cpu','ram','gpu','ssd','psu','cables'].forEach(k=>{const g=new THREE.Group();g.userData.part=k;groups[k]=g;inside.add(g)});
function grupo(k,padre=inside){if(!groups[k]){const g=new THREE.Group();g.userData.part=k;groups[k]=g;padre.add(g)}return groups[k]}   // grupo propio de una pieza (disipador, AIO…)
['kb','mouse','headset','pad','monitor'].forEach(k=>{const g=new THREE.Group();g.userData.part=k;groups[k]=g;scene.add(g)});   // periféricos: fuera del reflejo
// cajas con bordes redondeados (solo piezas de 8 mm o más; las cajas iguales comparten geometría para no gastar memoria)
const _rbCache=new Map();
function boxGeo(w,h,d){const mn=Math.min(w,h,d);if(mn<8||!THREE.RoundedBoxGeometry)return new THREE.BoxGeometry(w,h,d);
  const k=w.toFixed(1)+'|'+h.toFixed(1)+'|'+d.toFixed(1);let g=_rbCache.get(k);if(!g){g=new THREE.RoundedBoxGeometry(w,h,d,1,Math.min(mn*.14,5));_rbCache.set(k,g)}return g}
function B(x0,x1,y0,y1,z0,z1,mat,part){const m=new THREE.Mesh(boxGeo(x1-x0,y1-y0,z1-z0),mat);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.castShadow=m.receiveShadow=true;groups[part].add(m);return m}
function Cyl(r,h,mat,part,pos,axis,seg=40,open=false){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg,1,open),mat);m.position.copy(pos);if(axis==='z')m.rotation.x=Math.PI/2;if(axis==='x')m.rotation.z=Math.PI/2;m.castShadow=m.receiveShadow=true;groups[part].add(m);return m}
// teclas 3D con bordes redondeados. Ancho en el eje "wa" (x o z) de a0 a a1, fondo de b0 a b1; la fila de la barra espaciadora va del lado "front"
const _keyGeo=THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(1,1,1,1,.24):new THREE.BoxGeometry(1,1,1);
function keycaps(o){const W=o.a1-o.a0-12,D=o.b1-o.b0-12,cols=Math.max(10,Math.round(W/19)),rows=D>=140?6:5,u=W/cols,v=D/rows,list=[];
  for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){let span=1;if(r===0){if(c===3){span=Math.min(6,cols-5)}else if(c>3&&c<3+Math.min(6,cols-5))continue}
    list.push([o.a0+6+(c+span/2)*u,(r+.5)*v,span])}}
  const im=new THREE.InstancedMesh(_keyGeo,o.mat,list.length),q=new THREE.Object3D();
  list.forEach(([a,rv,span],i)=>{const b=o.front==='min'?o.b0+6+rv:o.b1-6-rv;
    if(o.wa==='z')q.position.set(b,o.y+3,a);else q.position.set(a,o.y+3,b);
    if(o.wa==='z')q.scale.set(v*.8,6,u*span-u*.2);else q.scale.set(u*span-u*.2,6,v*.8);q.updateMatrix();im.setMatrixAt(i,q.matrix)});
  im.castShadow=im.receiveShadow=true;o.group.add(im);return im}
// mouse con forma: base plana, lomo más alto atrás, punta más angosta, rueda y división de los botones. El frente apunta a +x local
function mouseMesh(L,W,H,mat){const g=new THREE.SphereGeometry(1,48,28),p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const t=(x+1)/2;
    if(y<0)y*=.1;y*=.5+.5*Math.exp(-Math.pow((t-.38)/.36,2));
    z*=(.86+.14*(1-t))*(1-.07*Math.exp(-Math.pow((t-.55)/.16,2)));p.setXYZ(i,x*L/2,y*H,z*W/2)}
  g.computeVertexNormals();const grp=new THREE.Group(),body=new THREE.Mesh(g,mat);body.castShadow=body.receiveShadow=true;grp.add(body);
  const dark=new THREE.MeshStandardMaterial({color:0x08090a,roughness:.6});
  const wh=new THREE.Mesh(new THREE.CylinderGeometry(6.5,6.5,6,24),dark);wh.rotation.x=Math.PI/2;wh.position.set(L*.27,H*.62,0);grp.add(wh);
  const sp=new THREE.Mesh(new THREE.BoxGeometry(L*.42,1.2,1.4),dark);sp.position.set(L*.29,H*.6,0);grp.add(sp);
  return grp}
const _o=new THREE.Object3D();
function Inst(geo,mat,part,items){const im=new THREE.InstancedMesh(geo,mat,items.length);items.forEach((it,i)=>{_o.position.set(it[0],it[1],it[2]);_o.rotation.set(it[3]||0,it[4]||0,it[5]||0);_o.scale.set(it[6]||1,it[7]||1,it[8]||1);_o.updateMatrix();im.setMatrixAt(i,_o.matrix)});im.castShadow=im.receiveShadow=true;groups[part].add(im);return im}
function Fan(r,part,pos,axis,speed=9,led=false){const g=new THREE.Group();(window.__FANS=window.__FANS||[]).push({g,part,axis:String(axis),r});
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(r+2.5,r+2.5,10,56,1,true),M.ringMat));
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(r*.3,r*.3,9,40),M.plastic));
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(r*.24,r*.24,9.4,40),M.plasticSoft));
  if(led){const mat=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});
    const ring=new THREE.Mesh(new THREE.TorusGeometry(r+1.2,.9,8,72),mat);ring.rotation.x=Math.PI/2;ring.position.y=-5;g.add(ring);
    const hubRing=new THREE.Mesh(new THREE.TorusGeometry(r*.3,1.1,8,40),mat);hubRing.rotation.x=Math.PI/2;hubRing.position.y=-4.9;g.add(hubRing);
    g.userData.ledMat=mat}
  const n=r>50?7:9,rot=new THREE.Group();
  for(let i=0;i<n;i++){const piv=new THREE.Group();piv.rotation.y=i*Math.PI*2/n;const s=new THREE.Shape();s.moveTo(0,-r*.18);s.quadraticCurveTo(r*.45,-r*.3,r*.68,-r*.12);s.quadraticCurveTo(r*.72,r*.12,r*.55,r*.24);s.quadraticCurveTo(r*.3,r*.2,0,r*.16);
    const b=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}),M.blade);b.rotation.x=-Math.PI/2+.5;b.position.x=r*.28;piv.add(b);rot.add(piv)}
  g.add(rot);
  for(let i=0;i<4;i++){const arm=new THREE.Mesh(new THREE.BoxGeometry(r*.75,1.6,2.4),M.plastic);arm.position.set(Math.cos(i*Math.PI/2+.4)*r*.66,4.5,Math.sin(i*Math.PI/2+.4)*r*.66);arm.rotation.y=-(i*Math.PI/2+.4);g.add(arm)}
  g.position.copy(pos);if(axis==='z')g.rotation.x=Math.PI/2;if(axis==='-y')g.rotation.x=Math.PI;if(axis==='x')g.rotation.z=-Math.PI/2;
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});groups[part].add(g);fans.push({rot,speed});return g}
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const LEDS=[];
function glow(part,pos,scale,opacity=.55){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffffff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity}));s.material.opacity*=.4;s.position.copy(pos);s.scale.set(scale*.55,scale*.55,1);groups[part].add(s);return s}
function rgbFan(pos,axis,lightOff,phase){const f=Fan(57,'case',pos,axis,8,true);
  const light=new THREE.PointLight(0xffffff,1,230,2);light.position.copy(pos).add(lightOff);groups.case.add(light);
  LEDS.push({mats:[f.userData.ledMat],sprites:[glow('case',pos.clone(),150)],light,phase})}
// cables: n tubos paralelos que siguen los puntos pts
function bundle(pts,n,sp,r,off){const o=V(...off).normalize();for(let i=0;i<n;i++){const k=(i-(n-1)/2)*sp;const c=new THREE.CatmullRomCurve3(pts.map(p=>V(p[0]+o.x*k,p[1]+o.y*k,p[2]+o.z*k)));const mm=new THREE.Mesh(new THREE.TubeGeometry(c,90,r,8,false),M.cable);mm.castShadow=true;groups.cables.add(mm)}}
// rejilla perforada: agujeros redondos de verdad (se ve el ventilador detrás)
const grilleHoles=new THREE.MeshStandardMaterial({color:0x1a1b1e,roughness:.5,metalness:.55,side:THREE.DoubleSide,alphaTest:.5,
  alphaMap:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#000';for(let y=0,r=0;y<h+16;y+=14,r++)for(let x=(r%2)*8;x<w+16;x+=16){g.beginPath();g.arc(x,y,5.6,0,7);g.fill()}},[6,6])});
grilleHoles.alphaMap.encoding=THREE.LinearEncoding;
// pared trasera con aberturas: se arma con rectángulos alrededor de cada hueco
function rearWall(x0,x1,Y0,Y1,Z0,Z1,holes){const ys=new Set([Y0,Y1]),zs=new Set([Z0,Z1]);
  holes.forEach(h=>{[h[0],h[1]].forEach(v=>ys.add(Math.min(Y1,Math.max(Y0,v))));[h[2],h[3]].forEach(v=>zs.add(Math.min(Z1,Math.max(Z0,v))))});
  const Y=[...ys].sort((a,b)=>a-b),Z=[...zs].sort((a,b)=>a-b);
  for(let i=0;i<Y.length-1;i++){let run=null;
    for(let j=0;j<Z.length-1;j++){const yc=(Y[i]+Y[i+1])/2,zc=(Z[j]+Z[j+1])/2,open=holes.some(h=>yc>h[0]&&yc<h[1]&&zc>h[2]&&zc<h[3]);
      if(!open){if(run)run[1]=Z[j+1];else run=[Z[j],Z[j+1]]}
      if((open||j===Z.length-2)&&run){if(Y[i+1]-Y[i]>.1&&run[1]-run[0]>.1)B(x0,x1,Y[i],Y[i+1],run[0],run[1],M.shell,'case');run=null}}}
  // borde doblado alrededor de cada abertura, como la lámina real
  holes.forEach(([a,b,c,d])=>{if(b-a<4||d-c<4)return;const e=1.6;B(x0-6,x0,a-e,a,c,d,M.shellIn,'case');B(x0-6,x0,b,b+e,c,d,M.shellIn,'case');B(x0-6,x0,a,b,c-e,c,M.shellIn,'case');B(x0-6,x0,a,b,d,d+e,M.shellIn,'case')})}
