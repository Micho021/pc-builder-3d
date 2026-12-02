//@@pieza ram/corsair-vengeance-rgb-ddr5-6000-2x32 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ram","nombre":"Corsair Vengeance RGB DDR5 64 GB (2 × 32 GB) 6000 MHz","memoria":"DDR5","modulos":2,"medidasMm":{"largo":133.35,"alto":44,"fuente":"largo DIMM estándar; alto aproximado"},"fuentes":["https://speedlogic.com.co/tienda/memorias-ram/kit-ddr5-64g-6000-corsair-vengeance-rgb-32x2/"],"fotos":["refs/productos/opcion-7-ram.jpg"],"detalle":{"h":44,"color":1447706,"accent":3816514,"rgb":true,"brand":"CORSAIR VENGEANCE","ddr5":true}}
// ══ RAM 2 × Corsair Vengeance RGB DDR5 32 GB (altura y diseño aproximados), barra RGB
//    Va en las ranuras RAM_X de la board.
{// disipador de RAM gris acero (genérico)
const ramTex=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#4a4d53';g.fillRect(0,0,w,h);const r=rng(41);for(let i=0;i<1400;i++){const v=70+r()*50|0;g.strokeStyle=`rgba(${v},${v},${v+4},.35)`;g.lineWidth=1;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  g.fillStyle='#2b2d31';g.beginPath();g.moveTo(0,h*.62);g.lineTo(w*.36,h*.62);g.lineTo(w*.42,h*.4);g.lineTo(w,h*.4);g.lineTo(w,h*.5);g.lineTo(w*.45,h*.5);g.lineTo(w*.39,h*.72);g.lineTo(0,h*.72);g.fill();
  g.fillStyle='#e3e5e9';g.font='600 34px Inter,Arial';g.fillText('VENGEANCE',w*.56,h*.85)});
ramTex.wrapS=THREE.RepeatWrapping;ramTex.repeat.x=-1;ramTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.dimm=std(0xffffff,.36,.75,{map:ramTex});M.dimmTop=std(0x3a3d43,.35,.8);}
RAM_X.forEach(x=>{B(x-.8,x+.8,56.3,189.6,zb+8,zb+38,M.pcb,'ram');
  B(x-3.4,x-.8,57,189,zb+11,zb+40,M.dimm,'ram');B(x+.8,x+3.4,57,189,zb+11,zb+40,M.dimm,'ram');
  B(x-3.4,x+3.4,57,189,zb+40,zb+41.5,M.dimmTop,'ram');
  const seg=10,L=126/seg,im=new THREE.InstancedMesh(new THREE.BoxGeometry(5.2,L-.8,3.2),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),seg);
  for(let i=0;i<seg;i++){_o.position.set(x,60+L*(i+.5),zb+43.2);_o.rotation.set(0,0,0);_o.scale.set(1,1,1);_o.updateMatrix();im.setMatrixAt(i,_o.matrix);im.setColorAt(i,new THREE.Color(1,1,1))}
  groups.ram.add(im);
  B(x-2.9,x+2.9,59,187,zb+44.6,zb+45.6,new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.35,roughness:.9,depthWrite:false}),'ram');
  LEDS.push({ram:im,seg,sprites:[0,1,2].map(k=>glow('ram',V(x,80+k*42,zb+48),38,.4)),phase:0});});
{const light=new THREE.PointLight(0xffffff,1,170,2);light.position.set((RAM_X[0]+RAM_X[RAM_X.length-1])/2,123,zb+62);groups.ram.add(light);LEDS.push({light,phase:.2,ramLight:true})}
