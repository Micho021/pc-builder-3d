//@@pieza gpu/gigabyte-rtx-3050-windforce-oc-v2-6 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gpu","nombre":"Gigabyte GeForce RTX 3050 WINDFORCE OC V2 6G","medidasMm":{"largo":191,"alto":111,"grosor":36,"fuente":"ficha de Gigabyte (GV-N3050WF2OCV2-6GD): Card size L=191 W=111 H=36 mm"},"ventiladores":2,"conector":"ninguno (se alimenta por la ranura PCIe)","consumoW":70,"fuenteRecomendadaW":300,"fuentes":["https://www.gigabyte.com/Graphics-Card/GV-N3050WF2OCV2-6GD/sp","https://www.cyberpuerta.mx/Computo-Hardware/Componentes/Tarjetas-de-Video/Tarjeta-de-Video-Gigabyte-NVIDIA-GeForce-RTX-3050-WINDFORCE-OC-V2-6GB-96-bit-GDDR6-PCI-Express-4-0-Min-550W.html"],"fotos":["refs/productos/gpu-gigabyte-rtx-3050-windforce-oc-v2-6/2.jpg","refs/productos/gpu-gigabyte-rtx-3050-windforce-oc-v2-6/3.jpg","refs/productos/gpu-gigabyte-rtx-3050-windforce-oc-v2-6/5.jpg","refs/productos/gpu-gigabyte-rtx-3050-windforce-oc-v2-6/6.jpg","refs/productos/gpu-gigabyte-rtx-3050-windforce-oc-v2-6/7.jpg"],"detalle":{"L":191,"H":111,"T":36,"fans":2,"conn":0,"brand":"GIGABYTE","edge":"GEFORCE RTX","hub":"GIGABYTE","accent":5000531,"style":"windforce","hubTexto":true}}
// ══ GPU Gigabyte RTX 3050 WINDFORCE OC V2 6G: 191 × 111 × 36 mm (ficha de Gigabyte), 2 ventiladores, sin conector de energía
//    (la ficha dice «Power Connectors: N/A»; 70 W máx. según PassMark). Salidas: 2 × DP 1.4a y 2 × HDMI 2.1 (ficha de Gigabyte).
//    Forma y colores según las fotos de Cyberpuerta (refs/productos/gpu-gigabyte-rtx-3050-windforce-oc-v2-6/):
//    carcasa negra en facetas, un triángulo gris oscuro arriba y otro abajo entre los ventiladores (5.jpg), centros negros con
//    «GIGABYTE» en blanco, aletas de aluminio a la vista detrás de las aspas, canto superior con «GEFORCE RTX / GIGABYTE» (6.jpg)
//    y soporte plateado con rejilla hexagonal (7.jpg). Las fotos no muestran la parte de atrás: se dibuja sin placa trasera (aproximado).
const shroudT=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#141518';g.fillRect(0,0,w,h);
  g.fillStyle='#4c4f56';[[.5,0],[.5,1]].forEach(([x,y])=>{g.beginPath();g.moveTo(w*(x-.09),y*h);g.lineTo(w*(x+.09),y*h);g.lineTo(w*x,y?h*.8:h*.2);g.fill()});   // triángulos grises (foto 5.jpg)
  g.strokeStyle='#26282d';g.lineWidth=3;[[.02,.3,.2,.02],[.98,.3,.8,.02],[.02,.7,.2,.98],[.98,.7,.8,.98]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(w*a,h*b);g.lineTo(w*c,h*d);g.stroke()});   // facetas
  speckle(g,w,h,2500,.1,37)});
const shroud3050=std(0xffffff,.5,.2,{map:shroudT});
const gx1=178,gx0=gx1-191,gz0=zb,gz1=zb+111,gyB=41.6-36,gyT=41.6,fz=zb+57,fxs=[gx0+48,gx0+143];
B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');   // contactos PCIe
B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,shroud3050,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,shroud3050,'gpu');
B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,shroud3050,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,shroud3050,'gpu');
{const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
 fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,43,0,Math.PI*2,true);s.holes.push(h)});
 const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
 geo.computeBoundingBox();const bb=geo.boundingBox,uv=geo.attributes.uv,p=geo.attributes.position;   // la textura cubre la carcasa entera
 for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getX(i)-bb.min.x)/(bb.max.x-bb.min.x),(p.getZ(i)-bb.min.z)/(bb.max.z-bb.min.z));
 const plate=new THREE.Mesh(geo,shroud3050);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate);}
{const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+93,22,z]);Inst(new THREE.BoxGeometry(178,18,.45),M.alu,'gpu',items)}   // aletas
fxs.forEach((fx,i)=>Fan(40,'gpu',V(fx,10,fz),'-y',i?-12:12));
// centros con «GIGABYTE» en blanco (foto 5.jpg); el armado está reflejado: el texto va en espejo
{const hub=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#0d0e10';g.beginPath();g.arc(w/2,h/2,w/2,0,7);g.fill();g.save();g.translate(w,0);g.scale(-1,1);g.fillStyle='#f2f3f5';g.font='800 34px Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('GIGABYTE',w/2,h/2);g.restore()});
 const hm=new THREE.MeshStandardMaterial({map:hub,transparent:true,roughness:.5});
 fxs.forEach(fx=>{const c=new THREE.Mesh(new THREE.CircleGeometry(12,40),hm);c.rotation.x=Math.PI/2;c.position.set(fx,5,fz);groups.gpu.add(c)})}
// soporte plateado: 2 HDMI y 2 DisplayPort (ficha y foto 7.jpg)
B(X+.1,X+1,9,49,-100,22,M.metal,'gpu');
[[-86,-72],[-66,-52],[-46,-32],[-26,-12]].forEach(([z0,z1],i)=>B(X+1,X+3.5,i<2?21:20,i<2?27:26,z0,z1,M.plastic,'gpu'));
for(let k=0;k<7;k++)B(X+1,X+1.2,30,38,-90+k*14,-80+k*14,M.plastic,'gpu');   // rejilla de ventilación del soporte
Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);
// canto superior (lo que se ve por el vidrio): «GEFORCE RTX» y «GIGABYTE» en una placa negra (foto 6.jpg)
{const e=canvasTex(512,128,(g,w,h)=>{g.fillStyle='#16171a';g.fillRect(0,0,w,h);g.save();g.translate(w,0);g.scale(-1,1);g.fillStyle='#d9dbe0';g.textAlign='center';g.font='700 40px Inter,Arial';g.fillText('GEFORCE RTX',w/2,56);g.font='700 30px Inter,Arial';g.fillText('GIGABYTE',w/2,100);g.restore()});
 B(gx0+30,gx0+110,gyB+8,gyT-6,gz1-.5,gz1+1.5,std(0x16171a,.5,.2),'gpu');
 const p=new THREE.Mesh(new THREE.PlaneGeometry(80,gyT-gyB-14),new THREE.MeshStandardMaterial({map:e,roughness:.5}));p.position.set(gx0+70,(gyB+gyT)/2+1,gz1+1.6);groups.gpu.add(p)}
