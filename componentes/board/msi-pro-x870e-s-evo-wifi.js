//@@pieza board/msi-pro-x870e-s-evo-wifi — la usa la opción 7 (desde el 30/11/2026, en vez de la Gigabyte X870E Aero X Wood)
//@@datos {"tipo":"board","nombre":"MSI PRO X870E-S EVO WIFI (+ Bluetooth)","formato":"ATX","zocalo":"AM5","memoria":"DDR5","ranurasRam":4,"m2":3,"wifi":"WiFi 7 y Bluetooth 5.4","salidasVideo":"HDMI (única salida de video, según la ficha técnica de MSI)","medidasMm":{"ancho":305,"alto":244,"fuente":"formato ATX (ficha técnica de MSI)"},"fuentes":["https://storage-asset.msi.com/datasheet/mb/latam/PRO-X870E-S-EVO-WIFI.pdf","https://cometware.com/tienda/msi-pro-x870e-s-evo-wifi-bt/"],"fotos":["refs/productos/board-msi-pro-x870e-s-evo-wifi/1.webp","refs/productos/board-msi-pro-x870e-s-evo-wifi/2.webp","refs/productos/board-msi-pro-x870e-s-evo-wifi/3.webp","refs/productos/board-msi-pro-x870e-s-evo-wifi/4.webp"],"anclas":{"cx":75,"cy":123,"RAM_X":[10,26],"M2":[40,72]},"detalle":{"W":244,"H":305,"am5":true,"dimm":4,"name":"PRO X870E-S EVO","hs":14014426,"acc":12896203,"slot":1710878,"ranurasIguales":true}}
// ══ BOARD MSI PRO X870E-S EVO WIFI: ATX 305 × 244 mm, AM5, 4 ranuras DDR5, 3 M.2 (ficha técnica de MSI).
//    Forma y colores según las fotos de Cometware (vista frontal, perspectiva y lateral) en refs/productos/board-msi-pro-x870e-s-evo-wifi/:
//    PCB negra; cubierta grande plateada sobre los puertos traseros y los VRM del costado, con el logo MSI y líneas finas; disipador plateado
//    de los VRM de arriba; protector plateado del M.2 bajo el zócalo con franjas; disipador grande del chipset abajo con «PRO SERIES EVO»;
//    4 ranuras de RAM negras; ranura PCIe principal con refuerzo metálico y una segunda ranura larga más abajo; 24 pines negro en el borde.
//    Ubicación de cada parte: aproximada a partir de la foto (el zócalo, la RAM, el M.2 y la ranura principal quedan donde calzan las piezas que se le montan).
//    Coordenadas internas: x = 178,5 es el borde de los puertos (atrás), x = −65,5 el borde delantero; y = 193 arriba, y = −112 abajo.
const X=186.5,zb=-96;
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
  [10,26].forEach((x,i)=>{sq(x-4,x+4,54,192);vt(['DDR5_A2','DDR5_B2'][i],x+5,60)});
  sq(37,130,35,45);tx('PCIEX16',42,49);sq(101,130,15,25);tx('PCIEX1_1',104,29);
  sq(38,122,59,85);tx('M.2',100,89);
  sq(-42,-30,83,142);vt('EATXPWR',-27,88);
  tx('CPU_FAN',105,160,20);tx('CHA_FAN',-30,60,20);tx('BAT',-12,6,22);tx('PANEL',-20,-24,20);tx('SATA',-34,-6,20);tx('AAFP',150,-24,20);
  for(let i=0;i<90;i++){const x=r()*w,y=r()*h;g.font='500 14px JetBrains Mono,monospace';mt(['R','C','Q','L','U','D'][r()*6|0]+(r()*400|0),x,y)}
  HOLES.forEach(([x,y])=>{g.fillStyle='#b7a066';g.beginPath();g.arc(bpx(x),bpy(y),26,0,7);g.fill();g.fillStyle='#0c0d0f';g.beginPath();g.arc(bpx(x),bpy(y),14,0,7);g.fill()});
});
M.pcb=std(0xffffff,.62,.12,{map:pcbTex});
{const lin=h=>new THREE.Color(h).convertSRGBToLinear();
 // plateado cepillado con líneas finas horizontales (como las cubiertas de la foto)
 const silverTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d6d8db';g.fillRect(0,0,w,h);const r=rng(31);for(let i=0;i<900;i++){const v=196+r()*44|0;g.strokeStyle=`rgba(${v},${v},${v+3},.35)`;g.lineWidth=1;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y+r()*2);g.stroke()}
   g.strokeStyle='rgba(150,154,160,.45)';for(let y=0;y<h;y+=14){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}});
 const silver=std(0xffffff,.32,.8,{map:silverTex}),black=std(lin('#141517'),.6,.1),grey=std(lin('#2a2c30'),.55,.2);
 const logo=(t,ancho,alto,x,y,z,tam=58)=>{const tx=canvasTex(512,Math.round(512*alto/ancho),(g,w,h)=>{g.drawImage(silverTex.image,0,0,w,h);g.save();g.translate(w/2,h/2);g.scale(-1,1);g.fillStyle='#4e5258';g.font=`800 ${tam}px Inter,Arial`;g.textAlign='center';
   t.split('\n').forEach((l,i,a)=>g.fillText(l,0,(i-(a.length-1)/2)*tam*1.05+tam*.35));g.restore()});const p=new THREE.Mesh(new THREE.PlaneGeometry(ancho,alto),std(0xffffff,.32,.8,{map:tx}));p.position.set(x,y,z);groups.mb.add(p)};
 B(BX0,BX1,BY0,BY1,zb-1.6,zb,M.pcb,'mb');
 HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
 // cubierta de los puertos traseros + VRM del costado (en la foto ocupa casi un tercio del ancho), con el logo MSI
 B(108,178.5,52,189,zb,zb+38,silver,'mb');logo('MSI',40,16,128,80,zb+38.05,120);
 B(150,178.5,48,52,zb+30,zb+38,grey,'mb');                                   // remate inferior de la cubierta
 [[166,58],[166,66]].forEach(([x,y])=>Cyl(2.6,8,M.gold,'mb',V(x,y,zb+42),'z',12)); // conectores de antena WiFi (dorados en la foto)
 // disipador plateado de los VRM de arriba
 B(40,104,164,191,zb,zb+28,silver,'mb');
 B(150,168,186,192,zb+38,zb+44,black,'mb');B(128,146,186,192,zb+38,zb+44,black,'mb');   // 2 conectores de 8 pines del procesador (asoman arriba)
 // ranuras de RAM: 4, negras, con seguros grises
 [2,10,18,26].forEach(x=>{B(x-3,x+3,58,188,zb,zb+8,black,'mb');B(x-3.2,x+3.2,188,193,zb,zb+11,grey,'mb');B(x-3.2,x+3.2,53,58,zb,zb+11,grey,'mb')});
 B(-62,-52,95,150,zb,zb+16,black,'mb');                                      // ATX 24 pines (negro)
 Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-59.5:-55.5),97.5+(i>>1)*4.2,zb+16.2]));
 // protector plateado del M.2 bajo el zócalo, con franjas claras (cubre el M.2 donde va el SSD)
 B(30,142,56,88,zb,zb+10,silver,'mb');Inst(new THREE.BoxGeometry(1.4,32,1),std(lin('#f2f3f4'),.3,.6),'mb',Array.from({length:6},(_,i)=>[84+i*6,72,zb+10.3]));
 // ranura PCIe principal con refuerzo metálico (calza con la gráfica) y segunda ranura larga más abajo
 B(39,128,36.5,43.5,zb,zb+11,black,'mb');B(39,128,35.8,36.6,zb,zb+12,silver,'mb');B(39,128,43.4,44.2,zb,zb+12,silver,'mb');B(33,39,36.2,43.8,zb,zb+12,grey,'mb');
 B(39,128,-24.5,-17.5,zb,zb+11,black,'mb');B(33,39,-24.8,-17.2,zb,zb+12,grey,'mb');
 // 2 M.2 sin cubierta (Gen4), con la PCB a la vista como en la foto
 B(-14,-6,-6,22,zb,zb+2,grey,'mb');B(60,96,-48,-40,zb,zb+2,grey,'mb');
 // disipador grande del chipset abajo, con «PRO SERIES EVO»
 B(-56,18,-88,12,zb,zb+12,silver,'mb');logo('PRO\nSERIES\nEVO',40,46,-28,-55,zb+12.05,64);
 Cyl(10,3.2,M.battery,'mb',V(142,-70,zb+1.6),'z',40);
 // conectores del borde de abajo (ventiladores, USB, audio, panel): fila de bases negras
 Inst(new THREE.BoxGeometry(12,6,6),black,'mb',[-58,-40,-22,-4,14,32,50,68,86,104,122].map(x=>[x,-107,zb+3]));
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
