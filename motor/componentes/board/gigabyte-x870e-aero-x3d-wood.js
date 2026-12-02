//@@pieza board/gigabyte-x870e-aero-x3d-wood — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"board","nombre":"Gigabyte X870E AERO X3D WOOD (TigerTech: «X870E Aero X Wood»)","formato":"ATX","zocalo":"AM5","memoria":"DDR5","ranurasRam":4,"medidasMm":{"ancho":305,"alto":244,"fuente":"formato ATX"},"fuentes":["https://tigercomputadores.com/producto/mother-gigabyte-x870e-aero-x-wood-am5/"],"fotos":["refs/board/gigabyte-x870e-aero-x3d-wood-tigertech.webp","refs/productos/opcion-7-mb.webp"],"anclas":{"cx":75,"cy":123,"RAM_X":[10,26],"M2":[40,72]},"detalle":{"W":244,"H":305,"am5":true,"dimm":4,"name":"X870E AERO","hs":14277598,"acc":15658734,"slot":15658732,"pcb":"#e8e9e7","wood":true,"ranurasIguales":true,"m2cover":true}}
// ══ BOARD Gigabyte X870E AERO X3D WOOD (TigerTech la vende como «X870E Aero X Wood»): ATX 305 × 244 mm.
//    Forma y colores según la foto del producto en TigerTech (tigercomputadores.com, consultada el 27/11/2026):
//    PCB blanca, disipadores plateados con molduras imitación madera (sobre la zona de puertos y en el borde trasero de abajo),
//    disipador del M.2 bajo el zócalo, cubierta grande del M.2 entre ranuras, disipador del chipset con «GIGABYTE»,
//    4 ranuras de RAM blancas, ranura PCIe principal con refuerzo metálico, 2 ranuras PCIe más abajo y visor de 2 dígitos.
//    Ubicación de cada parte: aproximada a partir de la foto (la ranura principal y el zócalo quedan donde calzan la gráfica y el procesador).
//    Coordenadas internas: x = 178,5 es el borde de los puertos (atrás), x = −65,5 el borde delantero; y = 193 arriba, y = −112 abajo.
const X=186.5,zb=-96;
// board ATX 244 × 305 mm (Gigabyte X870E AERO X3D WOOD): coordenadas internas x -65.5..178.5, y -112..193
const BX0=-65.5,BX1=178.5,BY0=-112,BY1=193,PX=2048/(BX1-BX0),PY=2048/(BY1-BY0);const bpx=x=>(x-BX0)*PX,bpy=y=>(BY1-y)*PY;
const HOLES=[[-60,186],[100,186],[171,186],[-60,30],[171,30],[-60,-100],[100,-100],[171,-100]];
const pcbTex=canvasTex(2048,2048,(g,w,h)=>{
  g.fillStyle='#181b20';g.fillRect(0,0,w,h);speckle(g,w,h,24000,.06,2);
  g.fillStyle='#1d2127';const r=rng(7);for(let i=0;i<14;i++)g.fillRect(r()*w,r()*h,200+r()*400,150+r()*300);
  for(let b=0;b<120;b++){let x=r()*w,y=r()*h;const n=4+(r()*8|0),sp=7;const segs=[];for(let k=0;k<4;k++){const d=r()*4|0,L=60+r()*260;segs.push([d,L])}
    g.strokeStyle=`rgba(${70+r()*20|0},${82+r()*20|0},${98+r()*20|0},.55)`;g.lineWidth=2.2;
    for(let i=0;i<n;i++){let cx=x+(i*sp),cy=y+(i*sp);g.beginPath();g.moveTo(cx,cy);for(const[d,L]of segs){if(d===0)cx+=L;else if(d===1)cy+=L;else if(d===2){cx+=L*.7;cy+=L*.7}else{cx+=L*.7;cy-=L*.7}g.lineTo(cx,cy)}g.stroke()}}
  for(let i=0;i<1800;i++){const x=r()*w,y=r()*h;g.fillStyle='#4b5058';g.beginPath();g.arc(x,y,3.2,0,7);g.fill();g.fillStyle='#14161a';g.beginPath();g.arc(x,y,1.3,0,7);g.fill()}
  for(let i=0;i<900;i++){const x=r()*w,y=r()*h;g.fillStyle='#7c8087';g.fillRect(x,y,6,4);g.fillRect(x+12,y,6,4)}
  g.strokeStyle='rgba(232,234,238,.85)';g.fillStyle='rgba(232,234,238,.9)';g.lineWidth=3;
  // el modelo se refleja para quedar como el real: el texto se dibuja en espejo para leerse bien
  const mt=(t,x,y)=>{g.save();g.translate(x,y);g.scale(-1,1);g.fillText(t,-g.measureText(t).width,0);g.restore()};
  const sq=(x0,x1,y0,y1)=>g.strokeRect(bpx(x0),bpy(y1),(x1-x0)*PX,(y1-y0)*PY);
  const tx=(t,x,y,s=26)=>{g.font=`600 ${s}px JetBrains Mono,monospace`;mt(t,bpx(x),bpy(y))};
  const vt=(t,x,y)=>{g.save();g.translate(bpx(x),bpy(y));g.scale(-1,1);g.rotate(-Math.PI/2);g.font='600 22px JetBrains Mono,monospace';g.fillText(t,0,0);g.restore()};
  sq(50,100,98,148);tx('CPU',57,96);
  [10,26].forEach((x,i)=>{sq(x-4,x+4,54,192);vt(['DDR4_A1','DDR4_B1'][i],x+5,60)});
  sq(37,130,35,45);tx('PCIEX16',42,49);sq(101,130,15,25);tx('PCIEX1_1',104,29);
  sq(38,122,59,85);tx('M.2',100,89);
  sq(-42,-30,83,142);vt('EATXPWR',-27,88);
  tx('CPU_FAN',105,160,20);tx('CHA_FAN',-30,60,20);tx('BAT',-12,6,22);tx('PANEL',-20,-24,20);tx('SATA',-34,-6,20);tx('AAFP',150,-24,20);
  for(let i=0;i<90;i++){const x=r()*w,y=r()*h;g.font='500 14px JetBrains Mono,monospace';mt(['R','C','Q','L','U','D'][r()*6|0]+(r()*400|0),x,y)}
  HOLES.forEach(([x,y])=>{g.fillStyle='#b7a066';g.beginPath();g.arc(bpx(x),bpy(y),26,0,7);g.fill();g.fillStyle='#0c0d0f';g.beginPath();g.arc(bpx(x),bpy(y),14,0,7);g.fill()});
});
M.pcb=std(0xffffff,.62,.12,{map:pcbTex});
{const lin=h=>new THREE.Color(h).convertSRGBToLinear();
 // madera clara (la ficha de Tom's Hardware aclara que es imitación) con vetas a lo largo
 const woodTex=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#ddbb8c';g.fillRect(0,0,w,h);const r=rng(17);
   for(let i=0;i<90;i++){const x=r()*w,a=1+r()*3;g.strokeStyle=`rgba(${150+r()*40|0},${105+r()*30|0},${60+r()*20|0},${.18+r()*.25})`;g.lineWidth=a;g.beginPath();g.moveTo(x,0);
     for(let y=0;y<=h;y+=32)g.lineTo(x+Math.sin(y/70+i)*4,y);g.stroke()}});
 const silverTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d9dbde';g.fillRect(0,0,w,h);const r=rng(23);for(let i=0;i<900;i++){const v=200+r()*40|0;g.strokeStyle=`rgba(${v},${v},${v+3},.35)`;g.lineWidth=1;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y+r()*2);g.stroke()}});
 const wood=std(0xffffff,.55,.05,{map:woodTex}),silver=std(0xffffff,.3,.8,{map:silverTex}),white=std(lin('#eeeeec'),.5,.05),
   whiteDark=std(lin('#c9cacc'),.45,.1),black=std(lin('#141517'),.6,.1);
 // PCB blanca con pistas grises suaves y el nombre serigrafiado junto al zócalo (como en la foto)
 const pcbW=std(0xffffff,.55,.08,{map:canvasTex(1024,1280,(g,w,h)=>{g.fillStyle='#e8e9e7';g.fillRect(0,0,w,h);const r=rng(5);
   g.strokeStyle='rgba(170,174,178,.35)';g.lineWidth=2;for(let i=0;i<160;i++){let x=r()*w,y=r()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){if(r()<.5)x+=(r()-.5)*260;else y+=(r()-.5)*260;g.lineTo(x,y)}g.stroke()}
   const px=x=>(x-BX0)/(BX1-BX0)*w,py=y=>(BY1-y)/(BY1-BY0)*h;
   g.save();g.translate(px(40),py(150));g.scale(-1,1);g.rotate(-Math.PI/2);g.fillStyle='rgba(120,124,130,.85)';g.font='600 30px Inter,Arial';g.fillText('X870E AERO X3D WOOD',0,0);g.restore()})});
 B(BX0,BX1,BY0,BY1,zb-1.6,zb,pcbW,'mb');
 HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
 // cubierta de los puertos traseros + disipador de los VRM del costado: cara de madera y franja plateada con aletas
 B(150,178.5,40,189,zb,zb+40,wood,'mb');
 B(128,150,40,189,zb,zb+36,silver,'mb');Inst(new THREE.BoxGeometry(1.2,140,4),silver,'mb',Array.from({length:7},(_,i)=>[130.5+i*3,114.5,zb+37]));
 // disipador de los VRM de arriba, plateado
 B(40,128,160,190,zb,zb+30,silver,'mb');Inst(new THREE.BoxGeometry(84,1.2,3),silver,'mb',Array.from({length:8},(_,i)=>[84,162+i*3.6,zb+31]));
 B(150,168,186,192,zb+40,zb+46,black,'mb');                      // conectores EPS (asoman arriba, posición aproximada)
 // ranuras de RAM: 4, blancas, con seguros
 [2,10,18,26].forEach(x=>{B(x-3,x+3,58,188,zb,zb+8,white,'mb');B(x-3.2,x+3.2,188,193,zb,zb+11,whiteDark,'mb');B(x-3.2,x+3.2,53,58,zb,zb+11,whiteDark,'mb')});
 B(-48,-30,176,189,zb,zb+4,black,'mb');                           // visor de 2 dígitos (código de diagnóstico)
 B(-62,-52,95,150,zb,zb+16,white,'mb');                           // ATX 24 pines
 Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-59.5:-55.5),97.5+(i>>1)*4.2,zb+16.2]));
 // disipador del M.2 bajo el zócalo, con la curva de madera del lado de los puertos
 B(30,140,56,88,zb,zb+10,silver,'mb');B(140,150,56,88,zb,zb+14,wood,'mb');
 // ranura PCIe principal con refuerzo metálico (calza con la gráfica)
 B(39,128,36.5,43.5,zb,zb+11,black,'mb');B(39,128,35.8,36.6,zb,zb+12,silver,'mb');B(39,128,43.4,44.2,zb,zb+12,silver,'mb');B(33,39,36.2,43.8,zb,zb+12,whiteDark,'mb');
 // cubierta grande del M.2 entre ranuras, con aletas del lado de los puertos
 B(27,134,-62,28,zb,zb+8,silver,'mb');Inst(new THREE.BoxGeometry(1.2,86,3),silver,'mb',Array.from({length:7},(_,i)=>[114+i*3,-17,zb+9]));
 // franja de madera del borde trasero de abajo
 B(150,178.5,-110,30,zb,zb+14,wood,'mb');
 // disipador del chipset con el logo
 {const lg=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d9dbde';g.fillRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.scale(-1,1);g.fillStyle='#5a5e64';g.font='800 58px Inter,Arial';g.textAlign='center';g.fillText('GIGABYTE',0,20);g.restore()});
  B(-46,27,-75,10,zb,zb+12,silver,'mb');const p=new THREE.Mesh(new THREE.PlaneGeometry(70,82),std(0xffffff,.3,.8,{map:lg}));p.position.set(-9.5,-32.5,zb+12.05);groups.mb.add(p)}
 // 2 ranuras PCIe de abajo, blancas
 [-84,-98].forEach(y=>{B(39,128,y-3.5,y+3.5,zb,zb+11,white,'mb');B(33,39,y-3.8,y+3.8,zb,zb+12,whiteDark,'mb')});
 Cyl(10,3.2,M.battery,'mb',V(-30,-92,zb+1.6),'z',40);
 // conectores del borde de abajo (ventiladores, USB, audio, RGB): fila de bases blancas
 Inst(new THREE.BoxGeometry(12,6,6),whiteDark,'mb',[-58,-40,-22,-4,14,32,50,68,86,104,122].map(x=>[x,-107,zb+3]));
 {const r=rng(99),items=[];for(let i=0;i<70;i++){const x=-60+r()*200,y=-105+r()*290;if(x>-50&&x<180&&y>-110)continue;items.push([x,y,zb+.4])}if(items.length)Inst(new THREE.BoxGeometry(1.6,1,.8),M.chip,'mb',items)}}
// panel de puertos traseros (cara exterior; la forma de cada puerto es aproximada)
B(X+.1,X+1.1,52,189,-96,-52,M.io,'mb');
const port=(y0,y1,z0,z1,mat=M.plastic,d=3)=>B(X+1.1,X+1.1+d,y0,y1,z0,z1,mat,'mb');
port(160,174,-90,-84,M.metal);port(160,174,-80,-74,M.metal);
port(140,153,-90,-85,M.usb);port(140,153,-80,-75,M.usb);
port(122,136,-90,-80,M.metal);port(122,136,-74,-66,M.metal);
port(100,116,-90,-82,M.metal);port(100,112,-75,-70,M.metal);
[-88,-80,-72].forEach(z=>[56,66].forEach(y=>Cyl(2.7,1.2,[M.usb,std(0x2fa84f,.5,.1),std(0xd23b6a,.5,.1)][(z+88)/8],'mb',V(X+1.7,y+4,z+4),'x',16)));
// anclas de esta board (las usan procesador, disipador, RAM y SSD): centro del zócalo, ranuras donde van 2 módulos, M.2 (inicio en x y centro en y)
const cx=75,cy=123,RAM_X=[10,26],M2=[40,72];
// zócalo AM5 (LGA 1718): base negra con campo de pines y marco metálico de retención con palanca (forma aproximada)
{const blk=std(0x15161a,.6,.1),ilm=std(0xaeb3ba,.35,.85),pins=std(0xffffff,.4,.8,{map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a2418';g.fillRect(0,0,w,h);g.fillStyle='#c9a24e';for(let y=3;y<h;y+=6.6)for(let x=3;x<w;x+=6.6)g.fillRect(x,y,2.6,2.6)})});
 B(cx-23,cx+23,cy-23,cy+23,zb,zb+3,blk,'mb');
 {const p=new THREE.Mesh(new THREE.PlaneGeometry(38,38),pins);p.position.set(cx,cy,zb+3.05);groups.mb.add(p)}
 B(cx-26,cx+26,cy-26,cy-22,zb+3,zb+4.2,ilm,'mb');B(cx-26,cx+26,cy+22,cy+26,zb+3,zb+4.2,ilm,'mb');B(cx-26,cx-22,cy-22,cy+22,zb+3,zb+4.2,ilm,'mb');B(cx+22,cx+26,cy-22,cy+22,zb+3,zb+4.2,ilm,'mb');
 const lv=new THREE.Mesh(new THREE.CylinderGeometry(1,1,54,10),ilm);lv.position.set(cx+29,cy,zb+3);groups.mb.add(lv);B(cx+28,cx+30,cy+25,cy+33,zb+2,zb+4,ilm,'mb')}
