//@@pieza gpu/gigabyte-rtx-5060-ti-windforce-8 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"gpu","nombre":"Gigabyte RTX 5060 Ti WINDFORCE 8 GB","medidasMm":{"largo":208,"alto":120,"grosor":40,"fuente":"Newegg Business: 208 × 120 × 40 mm (las versiones OC y MAX tienen las mismas medidas en la ficha de Gigabyte)"},"ventiladores":2,"conector":"8 pines (aproximado: no se confirmó en la ficha)","fuentes":["https://speedlogic.com.co/tienda/tarjetas-graficas/nvidia/tarjeta-de-video-gigabyte-geforce-rtx-5060ti-windforce-8-gigas/","https://www.neweggbusiness.com/gigabyte-windforce-gv-n506twf2-8gd-geforce-rtx-5060-ti-8gb-graphics-card-double-fans/p/9B-14-932-797","https://www.gigabyte.com/Graphics-Card/GV-N506TWF2OC-8GD/sp"],"fotos":["refs/productos/gpu-gigabyte-rtx-5060-ti-windforce-8/2.png","refs/productos/gpu-gigabyte-rtx-5060-ti-windforce-8/3.png","refs/productos/gpu-gigabyte-rtx-5060-ti-windforce-8/5.png","refs/productos/gpu-gigabyte-rtx-5060-ti-windforce-8/6.png"],"detalle":{"L":208,"H":120,"T":40,"fans":2,"conn":8,"brand":"GIGABYTE","edge":"GeForce RTX 5060 Ti","hub":"GIGABYTE","accent":4869459,"style":"windforce"}}
// ══ GPU Gigabyte RTX 5060 Ti WINDFORCE 8 GB: 208 × 120 × 40 mm (Newegg Business), 2 ventiladores. Según las fotos de Speed Logic
//    (refs/productos/gpu-gigabyte-rtx-5060-ti-windforce-8/, consultada el 4/12/2026): carcasa toda negra (sin la franja gris de la RTX 5060),
//    una «X» de franjas en relieve entre los ventiladores, rejillas en las esquinas, placa trasera negra con «GIGABYTE» y «GEFORCE RTX» (foto 5)
//    y 3 DisplayPort + 1 HDMI (foto 6). Misma familia que gpu/gigabyte-rtx-5060-windforce-8: el resto del modelo sale de esa pieza.
const shroudTexW=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#17181b';g.fillRect(0,0,w,h);g.strokeStyle='#30333a';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(w*.45+i*20,h);g.lineTo(w*.6+i*20,0);g.stroke()}g.strokeStyle='#3a3e45';g.lineWidth=2;g.beginPath();g.moveTo(0,h*.85);g.lineTo(w,h*.85);g.stroke();speckle(g,w,h,3000,.12,31)});
const shroudW=std(0xffffff,.48,.25,{map:shroudTexW});
const gx1=178,gx0=gx1-208,gz0=zb,gz1=zb+120,gyB=4.5,gyT=41.6,fz=zb+62,fxs=[gx0+55,gx1-51];   // centros de los ventiladores medidos en la foto 2
B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,shroudW,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,shroudW,'gpu');
B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,shroudW,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,shroudW,'gpu');
{const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
 fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,45,0,Math.PI*2,true);s.holes.push(h)});
 const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
 const plate=new THREE.Mesh(geo,shroudW);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate);}
{const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+101,25,z]);Inst(new THREE.BoxGeometry(194,20,.45),M.alu,'gpu',items)}
B(gx0+6,gx1-10,36,39,gz0+6,gz1-6,M.copper,'gpu');
fxs.forEach((fx,i)=>Fan(42,'gpu',V(fx,10,fz),'-y',i?-12:12));
B(X+.1,X+1,9,49,-100,22,M.metal,'gpu');
[[-86,-72],[-66,-52],[-46,-32],[-26,-12]].forEach(([z0,z1],i)=>B(X+1,X+3.5,i?20:21,i?26:27,z0,z1,M.plastic,'gpu'));
for(let k=0;k<7;k++)B(X+1,X+1.2,8,16,-90+k*14,-80+k*14,M.plastic,'gpu');
Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);
B(-5,13,28,38,gz1,gz1+7,M.plasticSoft,'gpu');

// detalle de la gráfica visible por el vidrio: placa trasera con ranuras, aletas del disipador, tubos de cobre,
// carcasa en dos niveles y placa metálica con el logo (forma aproximada; las medidas siguen siendo las de la ficha)
{const bp=std(0x24272c,.32,.85),sh=std(0x15171b,.45,.4),acc=std(0x9aa0a8,.28,.95),hole=std(0x050506,.9,0);
 const gH=gyT-gyB,zf=gz1;
 // placa trasera (arriba de la PCB) con ranuras de ventilación al final
 B(gx0+2,gx1-4,gyT,gyT+2.2,gz0+4,gz1-2,bp,'gpu');
 for(let k=0;k<8;k++){const x=gx1-24-k*6.5;B(x-2,x+2,gyT+2.2,gyT+2.5,gz0+20,gz1-20,hole,'gpu')}
 // carcasa en dos niveles: riel superior e inferior que sobresalen del costado
 B(gx0+1,gx1-2,gyT-Math.min(10,gH*.18),gyT-1.5,zf-.5,zf+2.2,sh,'gpu');
 B(gx0+1,gx1-2,gyB+2,gyB+2+Math.min(9,gH*.16),zf-.5,zf+2.2,sh,'gpu');
 // aletas del disipador entre los rieles (se ven de canto)
 {const y0=gyB+2+Math.min(9,gH*.16)+1.5,y1=gyT-Math.min(10,gH*.18)-1.5,x0=gx0+12,x1=gx1-(gx1-gx0)*.28,items=[];
  for(let x=x0;x<x1;x+=2.3)items.push([x,(y0+y1)/2,zf+.6]);
  Inst(new THREE.BoxGeometry(.45,y1-y0,2),M.alu,'gpu',items);
  // tubos de cobre que asoman por el costado
  const n=gH>60?4:3;for(let k=0;k<n;k++){const y=y0+(y1-y0)*(k+.5)/n;
    const t=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,(x1-x0)*.9,16),M.copper);t.rotation.z=Math.PI/2;t.position.set(x0+(x1-x0)*.5,y,zf+2.8);t.castShadow=true;groups.gpu.add(t);
    const bend=new THREE.Mesh(new THREE.TorusGeometry(4,2.6,10,20,Math.PI),M.copper);bend.rotation.y=Math.PI/2;bend.position.set(x0+(x1-x0)*.05,y,zf-1.2);groups.gpu.add(bend)}}
 // placa metálica con el logo en el extremo
 {const lx1=gx1-10,lx0=lx1-(gx1-gx0)*.22,ly0=gyB+gH*.3,ly1=gyB+gH*.7;B(lx0,lx1,ly0,ly1,zf-.5,zf+3,sh,'gpu');B(lx0+4,lx1-4,ly0+4,ly1-4,zf+3,zf+3.6,acc,'gpu')}}

// «X» de franjas grises en relieve entre los dos ventiladores y rejillas en las esquinas (foto 2 de Speed Logic)
{const rid=std(new THREE.Color('#4a4d53').convertSRGBToLinear(),.4,.6),mesh=std(new THREE.Color('#202226').convertSRGBToLinear(),.8,.2),mx=(fxs[0]+fxs[1])/2;
 [-1,1].forEach(s=>[-3,0,3].forEach(o=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1.2,1,60),rid);m.position.set(mx+o,gyB-1,fz);m.rotation.y=s*.5;groups.gpu.add(m)}));
 [[gx0+4,gx0+18,gz1-22,gz1-4],[gx1-20,gx1-6,gz0+6,gz0+24],[gx0+4,gx0+18,gz0+6,gz0+24],[gx1-20,gx1-6,gz1-22,gz1-4]].forEach(([x0,x1,z0,z1])=>B(x0,x1,gyB-1.2,gyB-.6,z0,z1,mesh,'gpu'))}
