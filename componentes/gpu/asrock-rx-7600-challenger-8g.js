//@@pieza gpu/asrock-rx-7600-challenger-8g — la usa la opción 6 (desde el 30/11/2026)
//@@datos {"tipo":"gpu","nombre":"ASRock Radeon RX 7600 Challenger 8GB OC","medidasMm":{"largo":269.2,"alto":131.8,"grosor":40.3,"fuente":"ficha oficial de ASRock"},"ventiladores":2,"conector":"1 × 8 pines (ficha de ASRock)","consumoW":165,"consumoFuente":"Max TDP de PassMark","fuenteRecomendadaW":550,"salidas":"3 DisplayPort 1.4a y 1 HDMI 2.1 (ficha de ASRock)","fuentes":["https://www.asrock.com/Graphics-Card/AMD/Radeon%20RX%207600%20Challenger%208GB%20OC/index.asp#Specification","https://gtech.systems/producto/tarjetas-de-video/tarjeta-grafica-asrock-radeon-rx-7600-challenger-8gb-oc/","https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+7600&id=4832"],"fotos":["refs/productos/gpu-asrock-rx-7600-challenger-8g/1.png","refs/productos/gpu-asrock-rx-7600-challenger-8g/2.png","refs/productos/gpu-asrock-rx-7600-challenger-8g/3.png"],"detalle":{"L":269,"H":132,"T":40,"fans":2,"conn":8,"brand":"ASRock","edge":"RADEON RX 7600 CHALLENGER","hub":"ASRock","accent":8028296,"style":"challenger","chip":"AMD RADEON"}}
// ══ GPU ASRock Radeon RX 7600 Challenger 8GB OC: 269,2 × 131,8 × 40,3 mm, 2 ventiladores, 1 conector de 8 pines (ficha de ASRock).
//    Diseño «Challenger» igual al de la Arc B570 de la biblioteca según las fotos de GTech (refs/productos/gpu-asrock-rx-7600-challenger-8g/): carcasa negra con detalles grises, placa trasera metálica.
const gx1=178,gx0=gx1-269.2,gz0=zb,gz1=zb+131.8,gyT=41.6,gyB=gyT-40.3,fz=zb+66,fxs=[gx0+69,gx0+200];   // ventiladores en la misma proporción que en la foto
B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,M.shroud,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,M.shroud,'gpu');
B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,M.shroud,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,M.shroud,'gpu');
{const s=new THREE.Shape();{const a=gx0+1,b=gx1-2,lo=gz0+3,hi=gz1-.5,c=14,len=b-a,m0=a+len*.4,m1=a+len*.6,d=(hi-lo)*.09;   // contorno de la foto: esquinas en diagonal y muescas entre los ventiladores
 [[a+c,hi],[m0,hi],[m0+8,hi-d],[m1-8,hi-d],[m1,hi],[b-c,hi],[b,hi-c],[b,lo+c],[b-c,lo],[m1,lo],[m1-8,lo+d],[m0+8,lo+d],[m0,lo],[a+c,lo],[a,lo+c],[a,hi-c],[a+c,hi]].forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z))}
 fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,49,0,Math.PI*2,true);s.holes.push(h)});
 const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
 const plate=new THREE.Mesh(geo,M.shroud);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate);}
{const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+134,24,z]);Inst(new THREE.BoxGeometry(257,20,.45),M.alu,'gpu',items)}
B(gx0+6,gx1-10,36,39,gz0+6,gz1-6,M.copper,'gpu');
fxs.forEach((fx,i)=>Fan(46,'gpu',V(fx,9,fz),'-y',i?-12:12));
// centros de los ventiladores: negros con «ASRock» (lado del soporte) y «CHALLENGER» en blanco (foto de frente)
fxs.forEach((fx,i)=>{const t=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.fillStyle='#0e0f11';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.strokeStyle='#3a3d42';g.lineWidth=8;g.beginPath();g.arc(128,128,112,0,7);g.stroke();
  g.save();g.translate(128,128);g.scale(-1,1);g.fillStyle='#f2f3f5';g.font=(i?'800 30px':'800 44px')+' Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(fx>gx0+(gx1-gx0)/2?'ASRock':'CHALLENGER',0,4);g.restore()});
  const h=new THREE.Mesh(new THREE.CircleGeometry(15,40),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.4,metalness:.2}));h.rotation.x=Math.PI/2;h.position.set(fx,gyB+3,fz);groups.gpu.add(h)});
B(X+.1,X+1,9,49,-100,22,M.metal,'gpu');
[[-86,-72],[-66,-52],[-46,-32],[-26,-12]].forEach(([z0,z1],i)=>B(X+1,X+3.5,i?20:21,i?26:27,z0,z1,M.plastic,'gpu'));
for(let k=0;k<7;k++)B(X+1,X+1.2,8,16,-90+k*14,-80+k*14,M.plastic,'gpu');
Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);
B(gx1-60,gx1-40,28,38,gz1,gz1+7,M.plasticSoft,'gpu');   // conector de 8 pines (posición aproximada)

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
