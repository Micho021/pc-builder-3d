//@@pieza board/asrock-h610m-hdv-m2-r2 — en la biblioteca desde el 4/12/2026 (la usa la opción 17)
//@@datos {"tipo":"board","nombre":"ASRock H610M-HDV/M.2 R2.0","formato":"Micro-ATX","zocalo":"LGA1700","memoria":"DDR4","ranurasRam":2,"medidasMm":{"ancho":193,"alto":220,"fuente":"ASRock: Micro ATX, 22,0 cm × 19,3 cm (8,66 × 7,6 pulgadas)"},"fuentes":["https://www.asrock.com/mb/Intel/H610M-HDVM.2%20R2.0/index.asp#Specification","https://www.mercadolibre.com.co/tarjeta-madre-asrock-h610m-hdvm2-r20-intel-lga1700-ddr4-atx/p/MCO29221780"],"fotos":["refs/productos/board-asrock-h610m-hdv-m2-r2/2.jpg","refs/productos/board-asrock-h610m-hdv-m2-r2/1.jpg"],"fotosNota":"fotos de la publicación de Mercado Libre (la página de ASRock bloquea la descarga automática). No confundir con la H610M-HDV sin «/M.2», que según ASRock no tiene ranura M.2 (solo 4 SATA). La x16 real está ≈ 0,4 mm de donde se dibuja (y = 40); las ranuras de RAM se dibujan ≈ 6 mm más arriba que en la foto para que encajen los módulos de la biblioteca","anclas":{"cx":74,"cy":116,"RAM_X":[12.8,20.9],"M2":[54,64]},"detalle":{"W":193,"H":220,"intel":true,"dimm":2,"name":"H610M-HDV/M.2","sx":105,"rayasAsrock":true,"sinDisipadorVRM":true,"sinCubiertaIO":true,"sinDisipadorM2":true,"slot":1447452,"hs":12896711,"acc":12896711}}
// ══ BOARD ASRock H610M-HDV/M.2 R2.0: Micro-ATX 193 × 220 mm (ASRock), zócalo LGA1700, 2 ranuras DDR4, 1 M.2 PCIe Gen3 ×4, PCIe 4.0 ×16 + 1 ×1,
//    4 SATA, salidas HDMI / DisplayPort / VGA (coordenadas internas; X = 186,5 es la pared trasera).
//    Forma, colores y ubicación de cada parte medidos en la foto cenital de Mercado Libre (refs/productos/board-asrock-h610m-hdv-m2-r2/2.jpg,
//    board en px 88…1048 × 55…1165, ≈ 5 px por mm, consultada el 4/12/2026): PCB negra con franjas diagonales grises «\» y rayas finas,
//    7 bobinas grises al aire sobre el zócalo con condensadores plateados, zócalo con marco plateado y palanca del lado de la RAM,
//    2 ranuras de RAM negras, 24 pines al borde, M.2 con el conector junto a los puertos (el disco va hacia la RAM; agujeros 2242/2260/2280),
//    x16 y x1 negras, pila grande junto a la x1, disipador plateado de aletas en el chipset, SATA en ángulo al borde y 2 SATA abajo,
//    puertos sin cubierta (de arriba abajo: DisplayPort, VGA, HDMI, 2 USB 2.0, 2 USB 3.2 azules, red + 2 USB, audio).
//    Aproximado: alturas de los componentes, dibujo exacto de las franjas, ranuras de RAM (≈ 6 mm) para encajar los módulos.
const X=186.5,zb=-96;
const BX0=-14.5,BX1=178.5,BY0=-21,BY1=199;
// foto → board: x = 178,5 − (px − 88)/4,974 ; y = 199 − (py − 55)/5,045
const HOLES=[[171,192],[100,192],[-8,192],[171,40],[-8,40],[171,-14],[100,-14],[-8,-14]];
{const W=1024,H=1167,t=canvasTex(W,H,g=>{g.fillStyle='#141517';g.fillRect(0,0,W,H);
   g.setTransform(-W/960,0,0,H/1110,W*1048/960,-H*55/1110);
   // franjas diagonales «\» (bajan de arriba a la izquierda hacia abajo a la derecha en la foto): banda gris clara y rayas finas grises
   for(let s=-1100;s<1100;s+=150){g.fillStyle='rgba(128,131,136,.62)';g.beginPath();g.moveTo(s,55);g.lineTo(s+48,55);g.lineTo(s+48+1110,1165);g.lineTo(s+1110,1165);g.fill();
     g.strokeStyle='rgba(110,114,120,.5)';g.lineWidth=2;for(let q=70;q<140;q+=14){g.beginPath();g.moveTo(s+q,55);g.lineTo(s+q+1110,1165);g.stroke()}}
   // pistas y componentes pequeños
   const r=rng(7);g.strokeStyle='rgba(40,42,46,.8)';g.lineWidth=1.4;for(let i=0;i<120;i++){let x=90+r()*955,y=60+r()*1100;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){if(r()<.5)x+=(r()-.5)*100;else y+=(r()-.5)*100;g.lineTo(x,y)}g.stroke()}
   // serigrafía (foto 2): «H610M-HDV/M.2» y «ASRock» en vertical a la derecha del zócalo; textos de la ranura M.2
   g.fillStyle='rgba(232,234,236,.95)';g.save();g.translate(835,600);g.rotate(-Math.PI/2);g.font='700 30px Inter,Arial';g.fillText('H610M-HDV/M.2',0,0);g.restore();
   g.save();g.translate(830,830);g.rotate(-Math.PI/2);g.font='italic 900 38px Inter,Arial';g.fillText('ASRock',0,0);g.restore();
   g.save();g.translate(322,820);g.rotate(-Math.PI/2);g.font='700 20px Inter,Arial';g.fillText('Ultra M.2',0,0);g.restore();
   g.font='600 13px JetBrains Mono,monospace';g.fillText('CPU_FAN1',795,70);g.fillText('CHA_FAN1/W',940,70);g.fillText('PCIE1',300,870);g.fillText('SATA3_0',985,1000);g.fillText('HD_AUDIO1',180,1185);g.fillText('PANEL1',840,1150)});
 M.pcb=std(0xffffff,.62,.12,{map:t});
 B(BX0,BX1,BY0,BY1,zb-1.6,zb,std(0x141517,.62,.12),'mb');
 const p=new THREE.Mesh(new THREE.PlaneGeometry(BX1-BX0,BY1-BY0),M.pcb);p.position.set((BX0+BX1)/2,(BY0+BY1)/2,zb+.03);p.receiveShadow=true;groups.mb.add(p)}
HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
// 7 bobinas grises sobre el zócalo (foto: px 330…710, py 205) y fila de 8 condensadores plateados debajo (py 250); 3 condensadores grandes arriba
{const chokeG=std(new THREE.Color('#3a3c40').convertSRGBToLinear(),.55,.3);
 Inst(new THREE.BoxGeometry(11,11,6.5),chokeG,'mb',[129.9,116.8,103.7,91.6,78.6,65.5,53.5].map(x=>[x,169.3,zb+3.3]));
 const cp=[103.7,96.7,89.6,82.6,75.5,67.5,59.5,52.5].map(x=>[x,160.3]).concat([[110.7,193],[82.6,193],[53.5,193],[118.8,143.5],[118.8,135.6],[140.9,124.7],[118.8,115.7],[118.8,108.8],[156,117.7],[148,85],[3.2,173.2],[3.2,145.5],[3.2,138.6],[3.2,131.6],[3.2,83],[136,10],[128,10],[120,10]]);
 Inst(new THREE.CylinderGeometry(2.8,2.8,8,18),M.cap,'mb',cp.map(([x,y])=>[x,y,zb+4,Math.PI/2]));
 Inst(new THREE.CylinderGeometry(2.85,2.85,.4,18),M.capTop,'mb',cp.map(([x,y])=>[x,y,zb+8.1,Math.PI/2]));
 B(119,129,107,117,zb,zb+1.4,M.chip,'mb');B(131,140,144,153,zb,zb+1.2,M.chip,'mb')}
// 8 pines del procesador (arriba, junto a los puertos: px 205…290 × 115…170) y 24 pines al borde (px 990…1040 × 305…545)
B(138,155,176,187,zb,zb+14,M.plasticSoft,'mb');
B(-12.9,-2.8,102,149,zb,zb+16,M.plasticSoft,'mb');
Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-10.5:-5.5),104+(i>>1)*3.9,zb+16.2]));
// 2 ranuras de RAM negras (x de la foto; en y se dibujan 53…193 para que encajen los módulos de la biblioteca)
[12.8,20.9].forEach(x=>{B(x-3,x+3,58,188,zb,zb+8,M.plastic,'mb');B(x-3.2,x+3.2,188,193,zb,zb+11,M.plastic,'mb');B(x-3.2,x+3.2,53,58,zb,zb+11,M.plastic,'mb')});
// x16 (px 295…800, y real 40,4 → y = 40 del contrato) y x1 (px 295…420, py 940)
[[35.3,136.9,40],[111.7,136.9,23.6]].forEach(([x0,x1,y])=>{B(x0,x1,y-3.5,y+3.5,zb,zb+11,M.plastic,'mb');B(x0-6,x0,y-3.8,y+3.8,zb,zb+12,M.plastic,'mb')});
// M.2: conector junto a los puertos (px ≈ 312) y agujeros 2242/2260/2280 hacia la RAM (px 520, 610, 710, py 735)
B(133.5,138.5,53,75,zb,zb+4.5,M.plastic,'mb');[[91.6,64],[73.6,64],[53.4,64]].forEach(([x,y])=>Cyl(2.2,1,M.gold,'mb',V(x,y,zb+.5),'z',12));
// disipador plateado de aletas en el chipset (px 635…800 × 890…1060) y la pila (px 240, py 1005)
{B(35.3,68.5,0,33.5,zb,zb+3,M.heat,'mb');const it=[];for(let x=37;x<67;x+=3.4)for(let y=2;y<32;y+=3.4)it.push([x,y,zb+5.5]);Inst(new THREE.BoxGeometry(1.8,1.8,5),M.heat,'mb',it)}
Cyl(9.5,3.2,M.battery,'mb',V(148,10.7,zb+1.6),'z',40);
// SATA: dos en ángulo al borde (px 975…1045 × 840…920) y dos abajo (px 945…1000 × 1005…1135)
B(-14.4,-.7,27.5,43.4,zb,zb+10,M.plastic,'mb');B(-5,6,-15,-3,zb,zb+9,M.plastic,'mb');B(-5,6,-1,10.7,zb,zb+9,M.plastic,'mb');
// cabezales: ventiladores arriba, USB y panel al borde y abajo
const pins=[];[[25,191,4,1],[-9,191,4,1],[-12,72,5,2],[-10,46,5,2],[150,-19,5,2],[10,-19,5,2],[90,-19,5,2]].forEach(([x,y,n,rows])=>{for(let c=0;c<n;c++)for(let rr=0;rr<rows;rr++)pins.push([x+c*2.54,y+rr*2.54,zb+4,Math.PI/2])});
Inst(new THREE.BoxGeometry(.64,8,.64),M.gold,'mb',pins);
B(-13,-4,70,86,zb,zb+9,M.plastic,'mb');
{const r=rng(43),items=[];for(let i=0;i<180;i++){const x=-10+r()*186,y=-18+r()*214;if((x>40&&x<110&&y>80&&y<152)||(x>30&&x<140&&y>-2&&y<76)||(x>8&&x<26))continue;items.push([x,y,zb+.4,0,0,0,1+r()*2,.8+r()*1.2,1])}
 Inst(new THREE.BoxGeometry(1.6,1,.8),M.chip,'mb',items)}
// puertos traseros sobre la board, sin cubierta (de arriba abajo según la foto): DP, VGA, HDMI, 2 USB 2.0, 2 USB 3.2, red + USB, audio
[[180,196,9,M.metal],[143.5,172,13,M.plastic],[122.7,135.6,8,M.metal],[102,117.7,16,M.metal],[87,97,16,M.metal],[63,82,30,M.metal],[51.3,60.3,22,M.plastic]].forEach(([y0,y1,h,m])=>B(164,178.5,y0,y1,zb,zb+h,m,'mb'));
B(X+.1,X+1.1,40.5,199,-96,-52,M.io,'mb');
const port=(y0,y1,z0,z1,mat=M.plastic,d=3)=>B(X+1.1,X+1.1+d,y0,y1,z0,z1,mat,'mb');
port(181,195,-92,-87,M.plastic);
port(145,170,-92,-84,std(0x1c2a4a,.5,.2));Cyl(1.6,2,M.screw,'mb',V(X+2.4,147,-88),'x',10);Cyl(1.6,2,M.screw,'mb',V(X+2.4,168,-88),'x',10);
port(123.5,135,-92,-87,M.plastic);
port(103,117,-92,-87,M.usb);port(103,117,-82,-77,M.usb);
port(88,96,-92,-87,std(0x2a5bd6,.5,.2));port(88,96,-82,-77,std(0x2a5bd6,.5,.2));
port(65,80,-80,-68,M.metal);port(66,79,-92,-87,M.usb);
[-90,-82,-74].forEach((z,i)=>Cyl(2.5,1.2,[std(0x3fb6c8,.5,.1),std(0x2fa84f,.5,.1),std(0xd23b6a,.5,.1)][i],'mb',V(X+1.7,56,z+4),'x',16));
// anclas: centro del zócalo, las 2 ranuras de RAM, M.2 (inicio en x y centro en y; el conector queda en M2[0] + 80)
const cx=74,cy=116,RAM_X=[12.8,20.9],M2=[54,64];
// zócalo LGA1700: base negra, contactos dorados, marco plateado con 4 tornillos y palanca del lado de la RAM (foto 2)
{B(cx-23,cx+23,cy-27,cy+27,zb,zb+3.6,M.plastic,'mb');
 const pf=canvasTex(256,300,(g,w,h)=>{g.fillStyle='#2a2418';g.fillRect(0,0,w,h);g.fillStyle='#c9a24e';for(let y=3;y<h;y+=5.6)for(let x=3;x<w;x+=5.6){if(Math.abs(x-w/2)<36&&Math.abs(y-h/2)<46)continue;g.fillRect(x,y,2.2,2.2)}});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(36,43),std(0xffffff,.4,.6,{map:pf}));p.position.set(cx,cy,zb+3.65);groups.mb.add(p);
 const il=std(new THREE.Color('#c3c6cb').convertSRGBToLinear(),.35,.85);[[-27,-21,-31,31],[21,27,-31,31],[-21,21,25,31],[-21,21,-31,-25]].forEach(([x0,x1,y0,y1])=>B(cx+x0,cx+x1,cy+y0,cy+y1,zb+3.6,zb+5,il,'mb'));
 [[-24,28],[24,28],[-24,-28],[24,-28]].forEach(([dx,dy])=>Cyl(2.2,2.2,M.screw,'mb',V(cx+dx,cy+dy,zb+5.6),'z',14));
 const lv=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,58,10),il);lv.position.set(cx-30,cy-2,zb+2.5);groups.mb.add(lv);B(cx-36,cx-29,cy-33,cy-31,zb+1.5,zb+3.5,il,'mb')}
