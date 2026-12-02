//@@pieza gpu/gigabyte-rtx-5060-windforce-8 — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"gpu","nombre":"Gigabyte RTX 5060 WindForce OC 8 GB","medidasMm":{"largo":199,"alto":116,"grosor":40},"ventiladores":2,"conector":"8 pines","fuentes":["https://pcmastersbogota.com.co/producto/gigabyte-windforce-rtx-5060-8gb-oc-reserva/"],"fotos":["refs/productos/opcion-1-gpu.png"],"detalle":{"L":199,"H":116,"T":40,"fans":2,"conn":8,"brand":"GIGABYTE","edge":"GeForce RTX 5060","hub":"GIGABYTE","accent":9278363,"style":"windforce"}}
// ══ GPU Gigabyte RTX 5060 WindForce OC: 199 × 116 × 40 mm, 2 ventiladores
// carcasa negra con líneas grises (textura propia de esta gráfica)
const shroudTexW=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#17181b';g.fillRect(0,0,w,h);g.strokeStyle='#30333a';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(w*.45+i*20,h);g.lineTo(w*.6+i*20,0);g.stroke()}g.strokeStyle='#3a3e45';g.lineWidth=2;g.beginPath();g.moveTo(0,h*.85);g.lineTo(w,h*.85);g.stroke();speckle(g,w,h,3000,.12,31)});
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
