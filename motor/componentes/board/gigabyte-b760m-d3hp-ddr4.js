//@@pieza board/gigabyte-b760m-d3hp-ddr4 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"board","nombre":"Gigabyte B760M D3HP DDR4","formato":"Micro-ATX","zocalo":"LGA1700","memoria":"DDR4","ranurasRam":4,"medidasMm":{"ancho":244,"alto":244,"fuente":"Gigabyte: Micro ATX, 24,4 × 24,4 cm"},"fuentes":["https://speedlogic.com.co/tienda/placas-madre/intel-placas-madre/board-gigabyte-b760m-d3hp-ddr4-pciexp-4ddr4-xii-xiii-xiv/","https://www.gigabyte.com/Motherboard/B760M-D3HP-DDR4/sp"],"fotos":["refs/productos/board-gigabyte-b760m-d3hp-ddr4/2.png","refs/productos/board-gigabyte-b760m-d3hp-ddr4/3.png","refs/productos/board-gigabyte-b760m-d3hp-ddr4/4.png"],"fotosNota":"la foto 1 es la caja; la 2 es la board de frente, la 3 en perspectiva y la 4 los puertos traseros. La ranura x16 real está ≈ 10 mm más abajo: se dibuja en y = 40 para que encajen las gráficas","anclas":{"cx":50,"cy":110,"RAM_X":[-32,-16],"M2":[36,56]},"detalle":{"W":244,"H":244,"intel":true,"dimm":4,"name":"B760M D3HP DDR4","sx":133,"hs":12830411,"vrm":"lado","slot":1710878,"sinCubiertaIO":true,"sinDisipadorM2":true,"ranurasIguales":true}}
// ══ BOARD Gigabyte B760M D3HP DDR4: Micro-ATX 244 × 244 mm (Gigabyte), zócalo LGA1700, 4 ranuras DDR4, 2 M.2 (coordenadas internas; X=186.5 es la pared trasera).
//    Forma, colores y ubicación de cada parte medidos en la foto de frente de Speed Logic (refs/productos/board-gigabyte-b760m-d3hp-ddr4/2.png,
//    ≈ 3,05 px por mm, consultada el 4/12/2026): PCB negra con franjas grises en diagonal, disipador plateado de aletas en los VRM junto a los
//    puertos (con «GIGABYTE» en vertical), bobinas negras al aire arriba del zócalo, zócalo LGA1700 con marco metálico y palanca a la derecha,
//    4 ranuras de RAM negras, M.2 «M2A_CPU» al aire entre el zócalo y la x16, x16 con refuerzo metálico, 2 ranuras x1, disipador plateado del
//    chipset con franjas y «GIGABYTE», segundo M.2 al aire junto a él y puertos sin cubierta (foto 4). Aproximado: alturas de las piezas,
//    ranura x16 (≈ 10 mm más abajo en la foto) y las ranuras de RAM (se dejan en el largo estándar del contrato de la RAM).
const X=186.5,zb=-96;
const BX0=-65.5,BX1=178.5,BY0=-51,BY1=193;
const HOLES=[[-58,186],[100,186],[171,186],[-58,30],[171,30],[-58,-44],[100,-44],[171,-44]];
// cara de la PCB: negra con franjas grises en diagonal (foto 2) y serigrafía en espejo (el modelo se ve reflejado)
{const W=1024,H=1024,px=x=>(BX1-x)/(BX1-BX0)*W,py=y=>(BY1-y)/(BY1-BY0)*H,r=rng(17);
 const t=canvasTex(W,H,g=>{g.fillStyle='#131518';g.fillRect(0,0,W,H);speckle(g,W,H,9000,.05,1.5);
   g.strokeStyle='rgba(60,66,74,.38)';g.lineWidth=1.2;for(let i=0;i<160;i++){let x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){if(r()<.5)x+=(r()-.5)*220;else y+=(r()-.5)*220;g.lineTo(x,y)}g.stroke()}
   // franjas grises anchas en diagonal (entre el zócalo, la x16 y el chipset, foto 2)
   g.fillStyle='rgba(120,124,130,.55)';
   [[[80,72],[60,52],[0,52],[-8,60],[-8,44],[66,44],[90,68]],[[132,48],[110,26],[60,26],[40,6],[40,-14],[60,6],[104,6],[140,40]],[[30,-10],[10,10],[-40,10],[-60,-10],[-60,-24],[-30,0],[16,0],[30,-24]]].forEach(P=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(px(x),py(y)):g.moveTo(px(x),py(y)));g.closePath();g.fill()});
   g.strokeStyle='rgba(150,154,160,.6)';g.lineWidth=7;[[[150,40],[176,14]],[[140,-40],[168,-12]],[[-62,150],[-40,128]]].forEach(L=>{g.beginPath();L.forEach(([x,y],i)=>i?g.lineTo(px(x),py(y)):g.moveTo(px(x),py(y)));g.stroke()});
   for(let i=0;i<900;i++){const x=r()*W,y=r()*H;g.fillStyle='#6c7078';g.fillRect(x,y,3,2);g.fillRect(x+6,y,3,2)}
   const mt=(s,x,y,f,rot=0)=>{g.save();g.translate(px(x),py(y));g.scale(-1,1);g.rotate(rot);g.font=f;g.fillStyle='rgba(232,234,238,.92)';g.fillText(s,0,0);g.restore()};
   mt('GIGABYTE',22,30,'800 22px Inter,Arial');mt('B760M D3HP DDR4',140,-44,'700 14px Inter,Arial');
   mt('Supports Intel® Core™ 14th gen processors | Socket 1700',14,80,'600 11px Inter,Arial',-Math.PI/2);
   ['DDR4_A1','DDR4_A2','DDR4_B1','DDR4_B2'].forEach((s,i)=>mt(s,-3-i*8,186,'600 9px JetBrains Mono,monospace',-Math.PI/2));
   mt('M2A_CPU',122,42,'600 10px JetBrains Mono,monospace');mt('PCIEX16',128,46,'600 10px JetBrains Mono,monospace');
   mt('ATX_12V_2X4',138,191,'600 9px JetBrains Mono,monospace');mt('CPU_FAN',8,188,'600 9px JetBrains Mono,monospace');mt('F_PANEL',-36,-47,'600 9px JetBrains Mono,monospace');
   HOLES.forEach(([x,y])=>{g.fillStyle='#b7a066';g.beginPath();g.arc(px(x),py(y),13,0,7);g.fill();g.fillStyle='#0c0d0f';g.beginPath();g.arc(px(x),py(y),7,0,7);g.fill()})});
 M.pcb=std(0xffffff,.62,.12,{map:t});
 B(BX0,BX1,BY0,BY1,zb-1.6,zb,std(0x121417,.62,.12),'mb');
 const p=new THREE.Mesh(new THREE.PlaneGeometry(244,244),M.pcb);p.position.set(56.5,71,zb+.03);p.receiveShadow=true;groups.mb.add(p)}
HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
const silver=std(new THREE.Color('#c3c6cb').convertSRGBToLinear(),.35,.85);
// disipador plateado de aletas de los VRM junto a los puertos (foto 2: x 105–144, y 78–170), con «GIGABYTE» en vertical
{B(106,143,78,170,zb,zb+6,silver,'mb');
 Inst(new THREE.BoxGeometry(1.6,92,22),silver,'mb',Array.from({length:12},(_,i)=>[107.5+i*3.1,124,zb+17]));
 B(106,143,78,86,zb+6,zb+28,silver,'mb');
 const lb=canvasTex(128,512,g=>{g.clearRect(0,0,128,512);g.save();g.translate(64,256);g.rotate(Math.PI/2);g.scale(-1,1);g.fillStyle='#6d7178';g.font='900 54px Inter,Arial';g.textAlign='center';g.fillText('GIGABYTE',0,18);g.restore()});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(14,62),new THREE.MeshStandardMaterial({map:lb,transparent:true,depthWrite:false,roughness:.5}));p.position.set(117,130,zb+28.1);groups.mb.add(p)}
// bobinas negras al aire: dos bloques arriba del zócalo y columna entre el disipador y el zócalo; condensadores sólidos de tapa dorada
Inst(new THREE.BoxGeometry(12,12,6),M.choke,'mb',[[65,172],[30,172]].map(([x,y])=>[x,y,zb+3]));
Inst(new THREE.BoxGeometry(7,7,5),M.choke,'mb',[[100,96],[100,108],[100,120],[100,132],[100,144]].map(([x,y])=>[x,y,zb+2.5]));
{const cp=[[72,152],[66,152],[60,152],[54,152],[48,152],[42,152],[133,172],[-43,150],[-43,140],[-43,130],[-43,92],[-43,82],[150,-24],[158,-24]];
 Inst(new THREE.CylinderGeometry(2.6,2.6,7,18),M.cap,'mb',cp.map(([x,y])=>[x,y,zb+3.5,Math.PI/2]));
 Inst(new THREE.CylinderGeometry(2.65,2.65,.4,18),std(0xd4ad56,.3,.8),'mb',cp.map(([x,y])=>[x,y,zb+7.1,Math.PI/2]))}
// conector de 8 pines del procesador (arriba, junto a los puertos) y de 24 pines (borde del frente)
B(122,138,176,186,zb,zb+14,M.plasticSoft,'mb');
B(-64,-55,108,163,zb,zb+16,M.plasticSoft,'mb');
Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-61.5:-57.5),110.5+(i>>1)*4.4,zb+16.2]));
// SATA: dos pares en el borde del frente (foto 2)
[[88,106],[6,24]].forEach(([y0,y1])=>{B(-64,-54,y0,y1,zb,zb+9,M.plastic,'mb');B(-64,-55,y0+2,y0+7,zb+9,zb+9.3,std(0x3a3d44,.5,.2),'mb');B(-64,-55,y1-7,y1-2,zb+9,zb+9.3,std(0x3a3d44,.5,.2),'mb')});
// 4 ranuras de RAM negras (A1 la más cercana al zócalo)
[-32,-24,-16,-8].forEach(x=>{B(x-3,x+3,58,188,zb,zb+8,M.plastic,'mb');B(x-3.2,x+3.2,188,193,zb,zb+11,M.plastic,'mb');B(x-3.2,x+3.2,53,58,zb,zb+11,M.plastic,'mb')});
// ranura x16 con refuerzo metálico (y = 40 por el contrato de la gráfica) y dos x1 negras (foto 2)
B(45,136,36.5,43.5,zb,zb+11,M.plastic,'mb');B(43,138,35.8,44.2,zb+1,zb+11.4,silver,'mb');B(45,136,37.5,42.5,zb+11.4,zb+11.6,M.plastic,'mb');
[-11,-32].forEach(y=>{B(110,136,y-3.5,y+3.5,zb,zb+11,M.plastic,'mb');B(104,110,y-3.8,y+3.8,zb,zb+12,M.slotGrey,'mb')});
// M.2 «M2A_CPU» al aire entre el zócalo y la x16 (conector en x≈118, tornillo a 80 mm) y segundo M.2 junto al chipset (solo el conector)
B(116,121,45,67,zb,zb+4.5,M.plastic,'mb');Cyl(1.8,3,M.screw,'mb',V(36,56,zb+1.5),'z',12);
B(17,31,-14,-9,zb,zb+4.5,M.plastic,'mb');
// disipador plateado del chipset con franjas en diagonal y «GIGABYTE» (foto 2: x −33…4, y −19…17)
{B(-33,4,-19,17,zb,zb+9,silver,'mb');
 const lb=canvasTex(256,256,g=>{g.fillStyle='#c3c6cb';g.fillRect(0,0,256,256);g.strokeStyle='rgba(120,124,130,.35)';for(let y=0;y<256;y+=3){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke()}
   g.fillStyle='#f4f5f7';g.save();g.translate(128,128);g.scale(-1,1);g.rotate(-Math.PI/4);g.fillRect(-140,-30,280,16);g.fillRect(-140,4,280,9);g.restore();
   g.save();g.translate(128,200);g.scale(-1,1);g.rotate(-Math.PI/4);g.fillStyle='#5b5f66';g.font='800 26px Inter,Arial';g.textAlign='center';g.fillText('GIGABYTE',40,-40);g.restore()});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(37,36),std(0xffffff,.35,.7,{map:lb}));p.position.set(-14.5,-1,zb+9.05);groups.mb.add(p)}
Cyl(10,3.2,M.battery,'mb',V(103,21,zb+1.6),'z',40);
B(60,72,10,22,zb,zb+1.2,M.chip,'mb');B(150,160,-14,-4,zb,zb+1.2,M.chip,'mb');
// cabeceras de pines del borde de abajo (F_AUDIO, COM, LPT, QFLASH, USB, F_PANEL) y del ventilador del procesador
const pins=[];[[150,-47,5,2],[124,-47,5,2],[96,-47,13,2],[50,-47,5,2],[30,-47,5,2],[10,-47,5,2],[-40,-47,5,2],[14,186,4,1],[145,188,4,1]].forEach(([x,y,n,rows])=>{for(let c=0;c<n;c++)for(let rr=0;rr<rows;rr++)pins.push([x+c*2.54,y+rr*2.54,zb+4,Math.PI/2])});
Inst(new THREE.BoxGeometry(.64,8,.64),M.gold,'mb',pins);
{const r=rng(31),items=[];for(let i=0;i<200;i++){const x=-60+r()*230,y=-48+r()*235;if((x>-36&&x<145&&y>50&&y<192)||(x>40&&x<140&&y>-36&&y<70)||(x<-36&&y>80))continue;items.push([x,y,zb+.4,0,0,0,1+r()*2,.8+r()*1.2,1])}
 Inst(new THREE.BoxGeometry(1.6,1,.8),M.chip,'mb',items)}
// puertos traseros sobre la board, sin cubierta (de arriba abajo, foto 2 y 4): USB, VGA, HDMI y DisplayPort, USB, red + USB, audio
[[173,190,16,M.metal],[124,154,12,M.metal],[101,118,14,M.metal],[80,95,16,M.metal],[52,72,30,M.metal],[36,49,22,M.plastic]].forEach(([y0,y1,h,m])=>B(164,178.5,y0,y1,zb,zb+h,m,'mb'));
B(X+.1,X+1.1,52,189,-96,-52,M.io,'mb');
const port=(y0,y1,z0,z1,mat=M.plastic,d=3)=>B(X+1.1,X+1.1+d,y0,y1,z0,z1,mat,'mb');
port(174,188,-90,-84,M.usb);port(174,188,-80,-74,M.usb);
port(126,152,-90,-80,std(0x2a4f8a,.5,.2));
port(104,116,-90,-85,M.metal);port(104,116,-78,-72,M.metal);
port(82,94,-90,-85,M.usbW);port(82,94,-80,-75,M.usbW);
port(56,70,-90,-78,M.metal);port(58,68,-72,-67,M.usb);
[-88,-80].forEach(z=>[40,46].forEach(y=>Cyl(2.5,1.2,z===-88?M.usb:std(0x2fa84f,.5,.1),'mb',V(X+1.7,y,z+4),'x',16)));
// anclas de esta board (las usan procesador, disipador, RAM y SSD): centro del zócalo, ranuras A2 y B2, M.2 (inicio en x y centro en y)
const cx=50,cy=110,RAM_X=[-32,-16],M2=[36,56];
// zócalo LGA1700: base negra, campo de contactos dorados, marco de retención metálico con 4 tornillos y palanca al lado del 24 pines (foto 2)
{B(cx-23,cx+23,cy-27,cy+27,zb,zb+3.6,M.plastic,'mb');
 const pf=canvasTex(256,300,(g,w,h)=>{g.fillStyle='#2a2418';g.fillRect(0,0,w,h);g.fillStyle='#c9a24e';for(let y=3;y<h;y+=5.6)for(let x=3;x<w;x+=5.6){if(Math.abs(x-w/2)<36&&Math.abs(y-h/2)<46)continue;g.fillRect(x,y,2.2,2.2)}});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(36,43),std(0xffffff,.4,.6,{map:pf}));p.position.set(cx,cy,zb+3.65);groups.mb.add(p);
 const il=silver;[[-27,-21,-31,31],[21,27,-31,31],[-21,21,25,31],[-21,21,-31,-25]].forEach(([x0,x1,y0,y1])=>B(cx+x0,cx+x1,cy+y0,cy+y1,zb+3.6,zb+5,il,'mb'));
 [[-24,28],[24,28],[-24,-28],[24,-28]].forEach(([dx,dy])=>Cyl(2.2,2.2,M.screw,'mb',V(cx+dx,cy+dy,zb+5.6),'z',14));
 const lv=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,58,10),il);lv.position.set(cx-30,cy-2,zb+2.5);groups.mb.add(lv);B(cx-36,cx-29,cy-33,cy-31,zb+1.5,zb+3.5,il,'mb')}
