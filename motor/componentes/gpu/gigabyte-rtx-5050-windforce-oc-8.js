//@@pieza gpu/gigabyte-rtx-5050-windforce-oc-8 — en la biblioteca desde el 4/12/2026 (la usa la opción 17)
//@@datos {"tipo":"gpu","nombre":"Gigabyte GeForce RTX 5050 WINDFORCE OC 8G (GV-N5050WF2OC-8GD)","medidasMm":{"largo":199,"alto":116,"grosor":40,"fuente":"ficha de Gigabyte: Card size L=199 W=116 H=40 mm"},"ventiladores":2,"conector":"8 pines × 1 (ficha de Gigabyte; junto al soporte según la foto 3)","consumoW":130,"fuenteRecomendadaW":550,"fuentes":["https://www.gigabyte.com/Graphics-Card/GV-N5050WF2OC-8GD/sp","https://pcmastersbogota.com.co/producto/gigabyte-windforce-rtx-5050-de-8gb-oc/"],"fotos":["refs/productos/gpu-gigabyte-rtx-5050-windforce-oc-8/2.png","refs/productos/gpu-gigabyte-rtx-5050-windforce-oc-8/3.png","refs/productos/gpu-gigabyte-rtx-5050-windforce-oc-8/1.png"],"fotosNota":"fotos de la galería de PC Masters (las mismas del fabricante). La carcasa es la misma de la RTX 5060 WINDFORCE OC 8G de la biblioteca (mismas medidas en las dos fichas de Gigabyte); cambian las salidas (2 HDMI + 2 DisplayPort), el conector de 8 pines junto al soporte y un solo tubo de cobre a la vista en el canto","detalle":{"L":199,"H":116,"T":40,"fans":2,"conn":8,"connX":0.15,"puertos":["hdmi","dp","hdmi","dp"],"tubos":1,"brand":"GIGABYTE","edge":"GeForce RTX 5050","hub":"GIGABYTE","accent":9278363,"style":"windforce"}}
// ══ GPU Gigabyte RTX 5050 WINDFORCE OC 8G: 199 × 116 × 40 mm (ficha de Gigabyte), 2 ventiladores, 1 conector de 8 pines, fuente recomendada 550 W.
//    Forma y colores según las fotos de PC Masters (refs/productos/gpu-gigabyte-rtx-5050-windforce-oc-8/, consultadas el 4/12/2026):
//    carcasa gris oscura con una franja plateada en diagonal entre los ventiladores (foto 2), igual a la de la RTX 5060 WINDFORCE;
//    canto superior (foto 3): conector de 8 pines a 19–42 mm del soporte, un tubo de cobre en U a la vista (58–150 mm del soporte),
//    placa plateada «GIGABYTE» (25–98 mm) y «GEFORCE RTX» en gris (100–173 mm); salidas del soporte: HDMI, DP, HDMI, DP (foto 2 y ficha: 2 DP + 2 HDMI).
//    Aproximado: alturas internas de las aletas, forma de las aspas (genérica de Fan()).
const shroudTexW=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#17181b';g.fillRect(0,0,w,h);g.strokeStyle='#30333a';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(w*.45+i*20,h);g.lineTo(w*.6+i*20,0);g.stroke()}g.strokeStyle='#8a8f97';g.lineWidth=4;g.beginPath();g.moveTo(w*.47,h*.95);g.lineTo(w*.56,h*.05);g.stroke();g.strokeStyle='#3a3e45';g.lineWidth=2;g.beginPath();g.moveTo(0,h*.85);g.lineTo(w,h*.85);g.stroke();speckle(g,w,h,3000,.12,31)});
const shroudW=std(0xffffff,.48,.25,{map:shroudTexW});
const gx1=178,gx0=gx1-199,gz0=zb,gz1=zb+116,gyB=4.5,gyT=41.6,fz=zb+60,fxs=[gx0+52,gx0+149];
B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,shroudW,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,shroudW,'gpu');
B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,shroudW,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,shroudW,'gpu');
{const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
 fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,45,0,Math.PI*2,true);s.holes.push(h)});
 const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
 const plate=new THREE.Mesh(geo,shroudW);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate);}
{const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+97,25,z]);Inst(new THREE.BoxGeometry(186,20,.45),M.alu,'gpu',items)}
B(gx0+6,gx1-10,36,39,gz0+6,gz1-6,M.copper,'gpu');
fxs.forEach((fx,i)=>Fan(42,'gpu',V(fx,10,fz),'-y',i?-12:12));
// soporte de 2 ranuras con 4 salidas (de la PCB hacia afuera: HDMI, DP, HDMI, DP) y rejilla
B(X+.1,X+1,9,49,-100,22,M.metal,'gpu');
[[-86,-72,'h'],[-66,-52,'d'],[-46,-32,'h'],[-26,-12,'d']].forEach(([z0,z1,t])=>B(X+1,X+3.5,t==='h'?20.5:20,t==='h'?25.5:26,z0,z1,M.plastic,'gpu'));
for(let k=0;k<7;k++)B(X+1,X+1.2,8,16,-90+k*14,-80+k*14,M.plastic,'gpu');
Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);
// conector de 8 pines en el canto, junto al soporte (foto 3: 19–42 mm del soporte)
B(gx1-42,gx1-19,30,39,gz1,gz1+7,M.plasticSoft,'gpu');

// canto superior visible por el vidrio (foto 3): placa trasera, rieles de la carcasa, aletas, un tubo de cobre en U,
// placa plateada con «GIGABYTE» y el texto «GEFORCE RTX»
{const bp=std(0x24272c,.32,.85),sh=std(0x15171b,.45,.4),acc=std(0xb9bec6,.25,.95),hole=std(0x050506,.9,0);
 const gH=gyT-gyB,zf=gz1;
 B(gx0+2,gx1-4,gyT,gyT+2.2,gz0+4,gz1-2,bp,'gpu');
 for(let k=0;k<8;k++){const x=gx0+24+k*6.5;B(x-2,x+2,gyT+2.2,gyT+2.5,gz0+20,gz1-20,hole,'gpu')}
 B(gx0+1,gx1-2,gyT-9,gyT-1.5,zf-.5,zf+2.2,sh,'gpu');
 B(gx0+1,gx1-2,gyB+2,gyB+12,zf-.5,zf+2.2,sh,'gpu');
 {const y0=gyB+13.5,y1=gyT-10.5,items=[];for(let x=gx0+8;x<gx1-24;x+=2.3)items.push([x,(y0+y1)/2,zf+.6]);
  Inst(new THREE.BoxGeometry(.45,y1-y0,2),M.alu,'gpu',items);
  const y=(y0+y1)/2,xa=gx1-150,xb=gx1-58;
  const t=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,xb-xa,16),M.copper);t.rotation.z=Math.PI/2;t.position.set((xa+xb)/2,y,zf+2.8);t.castShadow=true;groups.gpu.add(t);
  [xa,xb].forEach(x=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,6,16),M.copper);b.position.set(x,y,zf);b.rotation.x=Math.PI/2;groups.gpu.add(b)})}
 // placa plateada «GIGABYTE» (25–98 mm del soporte) sobre el riel del lado de los ventiladores
 const lx0=gx1-98,lx1=gx1-25;B(lx0,lx1,gyB+2.5,gyB+11.5,zf+2.2,zf+2.8,acc,'gpu');
 const tx=(txt,x,wd,col)=>{const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.translate(512,0);g.scale(-1,1);g.fillStyle=col;g.font='800 64px Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,52);g.restore()});
   const p=new THREE.Mesh(new THREE.PlaneGeometry(wd,wd*.19),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(x,gyB+7,zf+3);groups.gpu.add(p)};
 tx('GIGABYTE',(lx0+lx1)/2,56,'#202227');tx('GEFORCE RTX',gx1-137,62,'#c9ccd1')}
