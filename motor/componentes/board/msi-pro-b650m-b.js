//@@pieza board/msi-pro-b650m-b — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"board","nombre":"MSI PRO B650M-B","formato":"Micro-ATX","zocalo":"AM5","memoria":"DDR5","ranurasRam":2,"m2":1,"medidasMm":{"ancho":215,"alto":243.84,"fuente":"ficha técnica de MSI: mATX 215 × 243,84 mm; 2 ranuras DDR5, 1 M.2 PCIe 4.0 x4, 4 SATA"},"fuentes":["https://speedlogic.com.co/tienda/placas-madre/amd-placas-madre/board-msi-pro-b650m-b-pciex-usb-32-hdmi-m-2-2-ddr5-ryz/","https://www.msi.com/Motherboard/PRO-B650M-B/Specification","https://storage-asset.msi.com/datasheet/mb/us/PRO-B650M-B.pdf"],"fotos":["refs/productos/board-msi-pro-b650m-b/1.png","refs/productos/board-msi-pro-b650m-b/2.png","refs/productos/board-msi-pro-b650m-b/3.png","refs/productos/board-msi-pro-b650m-b/5.png"],"fotosNota":"la foto 4 de Speed Logic es la tapa de puertos de otra board (trae antenas de WiFi): no se usa","anclas":{"cx":63,"cy":110,"RAM_X":[7.5,-2],"M2":[44,72]},"detalle":{"W":215,"H":244,"am5":true,"dimm":2,"name":"PRO B650M-B","sx":116,"sinDisipadorVRM":true,"sinCubiertaIO":true,"sinDisipadorM2":true,"hs":1513499,"acc":9343130}}
// ══ BOARD MSI PRO B650M-B: Micro-ATX 215 × 243,84 mm, AM5, 2 ranuras DDR5, 1 M.2 (ficha técnica de MSI).
//    Forma y ubicación de cada parte medidas sobre la foto de frente de Speed Logic (refs/productos/board-msi-pro-b650m-b/5.png, 2,72 px por mm):
//    PCB negra con franjas grises en diagonal, sin disipadores en los VRM (8 bobinas al aire al costado del zócalo y 4 arriba), 2 ranuras de RAM
//    negras, 24 pines en el borde, disipador negro con aletas del chipset abajo, SATA en el borde de abajo y puertos traseros sin cubierta.
//    Diferencia a propósito: en la foto la ranura x16 está una posición más abajo (≈ 29 mm) y el M.2 ocupa su lugar; aquí la x16 va en la
//    posición estándar (y = 40) y el M.2 encima, para que las gráficas y los discos de la biblioteca encajen igual que en las demás boards.
//    Coordenadas internas: x = 178,5 es el borde de los puertos (atrás), x = −36,5 el borde delantero; y = 193 arriba, y = −51 abajo.
const X=186.5,zb=-96;
const BX0=-36.5,BX1=178.5,BY0=-51,BY1=193,PX=2048/(BX1-BX0),PY=2048/(BY1-BY0);const bpx=x=>(x-BX0)*PX,bpy=y=>(BY1-y)*PY;
const HOLES=[[-30,186],[100,186],[171,186],[-30,30],[171,30],[-30,-44],[100,-44],[171,-44]];
const pcbTex=canvasTex(2048,2048,(g,w,h)=>{
  g.fillStyle='#16181c';g.fillRect(0,0,w,h);speckle(g,w,h,24000,.06,2);
  const r=rng(11);
  // franjas grises en diagonal (foto 5: de los puertos hacia el centro y abajo a la derecha)
  g.strokeStyle='rgba(96,100,108,.55)';g.lineWidth=5;
  for(let k=0;k<7;k++){const o=k*26;g.beginPath();g.moveTo(bpx(150)-o,bpy(60));g.lineTo(bpx(70)-o,bpy(-20));g.stroke()}
  for(let k=0;k<5;k++){const o=k*24;g.beginPath();g.moveTo(bpx(20)-o,bpy(-25));g.lineTo(bpx(-30)-o,bpy(-50));g.stroke()}
  for(let i=0;i<1500;i++){const x=r()*w,y=r()*h;g.fillStyle='#474b53';g.beginPath();g.arc(x,y,3,0,7);g.fill();g.fillStyle='#121417';g.beginPath();g.arc(x,y,1.2,0,7);g.fill()}
  for(let i=0;i<800;i++){const x=r()*w,y=r()*h;g.fillStyle='#7c8087';g.fillRect(x,y,6,4);g.fillRect(x+12,y,6,4)}
  g.strokeStyle='rgba(232,234,238,.85)';g.fillStyle='rgba(232,234,238,.9)';g.lineWidth=3;
  // el modelo se refleja para quedar como el real: el texto se dibuja en espejo para leerse bien
  const mt=(t,x,y)=>{g.save();g.translate(x,y);g.scale(-1,1);g.fillText(t,-g.measureText(t).width,0);g.restore()};
  const sq=(x0,x1,y0,y1)=>g.strokeRect(bpx(x1),bpy(y1),(x1-x0)*PX,(y1-y0)*PY);
  const tx=(t,x,y,s=26)=>{g.font=`600 ${s}px JetBrains Mono,monospace`;mt(t,bpx(x),bpy(y))};
  const vt=(t,x,y,s=22)=>{g.save();g.translate(bpx(x),bpy(y));g.scale(-1,1);g.rotate(-Math.PI/2);g.font=`600 ${s}px JetBrains Mono,monospace`;g.fillText(t,0,0);g.restore()};
  tx('CPU_PWR1',140,176,20);tx('CPU_FAN1',30,190,20);tx('M.2_1',100,88);tx('PCI_E1',120,49);tx('PCI_E2',120,-22);tx('JBAT1',140,6,20);tx('SATA',-20,8,20);tx('JFP1',0,-45,20);tx('JUSB',40,-45,20);
  vt('DIMMA2',16,60);vt('DIMMB2',6,60);vt('ATX_PWR1',-20,70);vt('EZ Debug LED',-12,150,18);
  g.font='800 30px Inter,Arial';vt('PRO B650M-B',36,72,30);vt('CORE BOOST',30,165,20);vt('MEMORY BOOST',24,165,20);
  g.font='800 44px Inter,Arial';mt('msi',bpx(28),bpy(42));g.font='800 34px Inter,Arial';mt('HDMI',bpx(130),bpy(55));
  for(let i=0;i<80;i++){const x=r()*w,y=r()*h;g.font='500 14px JetBrains Mono,monospace';mt(['R','C','Q','L','U','D'][r()*6|0]+(r()*400|0),x,y)}
  HOLES.forEach(([x,y])=>{g.fillStyle='#b7a066';g.beginPath();g.arc(bpx(x),bpy(y),26,0,7);g.fill();g.fillStyle='#0c0d0f';g.beginPath();g.arc(bpx(x),bpy(y),14,0,7);g.fill()});
});
M.pcb=std(0xffffff,.62,.12,{map:pcbTex});
{const p=new THREE.Mesh(new THREE.PlaneGeometry(BX1-BX0,BY1-BY0),M.pcb);p.position.set((BX0+BX1)/2,(BY0+BY1)/2,zb+.02);p.receiveShadow=true;groups.mb.add(p)}
B(BX0,BX1,BY0,BY1,zb-1.6,zb,std(0x16181c,.6,.1),'mb');
HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
// VRM sin disipador: 8 bobinas en columna al costado del zócalo (lado de los puertos) y 4 en fila arriba, con sus transistores (foto 5)
Inst(new THREE.BoxGeometry(8,8,6),M.choke,'mb',[155,146,137,128,119,110,101,92].map(y=>[127,y,zb+3]).concat([84,75,66,57].map(x=>[x,183,zb+3])));
Inst(new THREE.BoxGeometry(5,5,1.2),M.chip,'mb',[155,146,137,128,119,110,101,92].map(y=>[139,y,zb+.6]).concat([84,75,66,57].map(x=>[x,173,zb+.6])));
const capPos=[[117,152],[117,140],[117,128],[117,116],[117,104],[117,92],[96,183],[45,183]];
Inst(new THREE.CylinderGeometry(3,3,8,20),M.cap,'mb',capPos.map(([x,y])=>[x,y,zb+4,Math.PI/2]));
Inst(new THREE.CylinderGeometry(3.05,3.05,.4,20),M.capTop,'mb',capPos.map(([x,y])=>[x,y,zb+8.1,Math.PI/2]));
// conector de 8 pines del procesador arriba, cerca de los puertos
B(121,139,179,190,zb,zb+13,M.plasticSoft,'mb');
// puertos traseros sobre la board, sin cubierta (de arriba abajo según la foto: video, video, USB, USB azules, red, audio)
[[170,189,12,M.metal],[134,167,14,M.metal],[115,133,15,M.metal],[79,113,16,M.metal],[56,76,28,M.metal],[35,52,22,M.plastic]].forEach(([y0,y1,h,m])=>B(165,178.5,y0,y1,zb,zb+h,m,'mb'));
// 2 ranuras de RAM negras con seguros
[7.5,-2].forEach(x=>{B(x-3,x+3,45,183,zb,zb+8,M.plastic,'mb');B(x-3.2,x+3.2,183,190,zb,zb+11,M.plastic,'mb');B(x-3.2,x+3.2,38,45,zb,zb+11,M.plastic,'mb')});
// ranura x16 (posición estándar, ver arriba) y ranura x1 abajo
B(39,128,36.5,43.5,zb,zb+11,M.plastic,'mb');B(33,39,36.2,43.8,zb,zb+12,M.slotGrey,'mb');
B(110,136,-34,-27,zb,zb+11,M.plastic,'mb');
// M.2 al aire (sin disipador) y su tornillo
B(38,46,64,80,zb,zb+4,M.plastic,'mb');Cyl(2.2,4,M.screw,'mb',V(124,72,zb+2),'z',14);
// disipador negro con aletas del chipset, abajo a la derecha (foto 5)
{const hs=std(new THREE.Color('#141518').convertSRGBToLinear(),.45,.5);B(7,50,-35,0,zb,zb+3,hs,'mb');
 const a=[];for(let i=0;i<13;i++)a.push([28.5,-33+i*2.7,zb+6.5]);Inst(new THREE.BoxGeometry(41,1.1,7),hs,'mb',a)}
// pila, chip de audio y chip de red
Cyl(10,3.2,M.battery,'mb',V(133,-7,zb+1.6),'z',40);B(118,128,-14,-4,zb,zb+1.2,M.chip,'mb');B(150,158,62,70,zb,zb+1,M.chip,'mb');
// 24 pines en el borde delantero y SATA abajo
B(-36,-26,64,116,zb,zb+16,M.plasticSoft,'mb');
Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-33:-29),66+(i>>1)*4.2,zb+16.2]));
B(-36,-26,-35,0,zb,zb+9,M.plastic,'mb');for(let i=0;i<4;i++)B(-36,-29,-33+i*8.5,-28+i*8.5,zb+9,zb+9.3,std(0x3a3d44,.5,.2),'mb');
// conectores del borde de abajo (panel frontal, USB, ventiladores)
const pins=[];[[-10,-47,9,2],[15,-47,5,2],[40,-47,5,2],[70,-47,5,2],[25,186,4,1],[150,-46,5,2]].forEach(([x,y,n,rows])=>{for(let c=0;c<n;c++)for(let rr=0;rr<rows;rr++)pins.push([x+c*2.54,y+rr*2.54,zb+4,Math.PI/2])});
Inst(new THREE.BoxGeometry(.64,8,.64),M.gold,'mb',pins);
{const r=rng(77),items=[];for(let i=0;i<160;i++){const x=-32+r()*205,y=-48+r()*235;if((x>-5&&x<145&&y>45&&y<192)||(x>0&&x<55&&y>-38&&y<3)||(x<-24))continue;items.push([x,y,zb+.4,0,0,0,1+r()*2,.8+r()*1.2,1])}
 Inst(new THREE.BoxGeometry(1.6,1,.8),M.chip,'mb',items);}
// tapa de puertos (atrás, en la pared del gabinete) con los puertos
B(X+.1,X+1.1,34,190,-96,-52,M.io,'mb');
const port=(y0,y1,z0,z1,mat=M.plastic,d=3)=>B(X+1.1,X+1.1+d,y0,y1,z0,z1,mat,'mb');
port(172,186,-90,-83,M.metal);port(138,164,-90,-80,M.metal);
port(118,131,-90,-85,M.usb);port(118,131,-80,-75,M.usb);
port(100,112,-90,-85,M.usb);port(100,112,-80,-75,M.usb);port(82,94,-90,-85,M.usb);port(82,94,-80,-75,M.usb);
port(58,74,-90,-77,M.metal);
[-88,-80,-72].forEach(z=>Cyl(2.7,1.2,[M.usb,std(0x2fa84f,.5,.1),std(0xd23b6a,.5,.1)][(z+88)/8],'mb',V(X+1.7,44,z+4),'x',16));
// anclas de esta board (las usan procesador, disipador, RAM y SSD): centro del zócalo, ranuras de los 2 módulos, M.2 (inicio en x y centro en y)
const cx=63,cy=110,RAM_X=[7.5,-2],M2=[44,72];
// zócalo AM5 (LGA 1718): base negra con campo de contactos y marco metálico de retención con palanca (foto 5; forma aproximada)
{const blk=std(0x15161a,.6,.1),ilm=std(0xaeb3ba,.35,.85),pins=std(0xffffff,.4,.8,{map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a2418';g.fillRect(0,0,w,h);g.fillStyle='#c9a24e';for(let y=3;y<h;y+=6.6)for(let x=3;x<w;x+=6.6)g.fillRect(x,y,2.6,2.6)})});
 B(cx-23,cx+23,cy-23,cy+23,zb,zb+3,blk,'mb');
 {const p=new THREE.Mesh(new THREE.PlaneGeometry(38,38),pins);p.position.set(cx,cy,zb+3.05);groups.mb.add(p)}
 B(cx-26,cx+26,cy-26,cy-22,zb+3,zb+4.2,ilm,'mb');B(cx-26,cx+26,cy+22,cy+26,zb+3,zb+4.2,ilm,'mb');B(cx-26,cx-22,cy-22,cy+22,zb+3,zb+4.2,ilm,'mb');B(cx+22,cx+26,cy-22,cy+22,zb+3,zb+4.2,ilm,'mb');
 const lv=new THREE.Mesh(new THREE.CylinderGeometry(1,1,54,10),ilm);lv.position.set(cx-29,cy,zb+3);groups.mb.add(lv);B(cx-30,cx-28,cy+25,cy+33,zb+2,zb+4,ilm,'mb')}
