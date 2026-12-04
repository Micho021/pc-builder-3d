//@@pieza board/asus-prime-h610m-k-d4 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"board","nombre":"ASUS Prime H610M-K D4","formato":"Micro-ATX","zocalo":"LGA1700","memoria":"DDR4","ranurasRam":2,"medidasMm":{"ancho":203,"alto":234,"fuente":"ASUS: micro-ATX, 9,2 × 8,0 pulgadas (23,4 × 20,3 cm); la versión DDR5 (PRIME H610M-K) tiene la misma medida"},"fuentes":["https://www.asus.com/uk/motherboards-components/motherboards/prime/prime-h610m-k-d4/","https://www.asus.com/latin/motherboards-components/motherboards/prime/prime-h610m-k/techspec/","https://speedlogic.com.co/tienda/placas-madre/intel-placas-madre/board-asus-prime-h610m-k-ddr5-pciexp-2ddr5-xii-xii-xiv/"],"fotos":["refs/productos/board-asus-prime-h610m-k-ddr5/2.png","refs/productos/board-asus-prime-h610m-k-ddr5/1.png","refs/productos/board-asus-prime-h610m-k-ddr5/5.png"],"fotosNota":"las fotos salen de la página de Speed Logic de la versión DDR5, pero la serigrafía de la foto 2 dice «PRIME H610M-K D4»: son de la versión DDR4, y por eso se modela esa. Speed Logic vende la DDR5 con fotos de la D4 (contradicción: confirmar con la tienda). No se encontró la D4 en los catálogos guardados. La x16 real está ≈ 7 mm más abajo: se dibuja en y = 40 para que encajen las gráficas","anclas":{"cx":66,"cy":108,"RAM_X":[9,17.5],"M2":[53,55]},"detalle":{"W":203,"H":234,"intel":true,"dimm":2,"name":"PRIME H610M-K D4","sx":112,"franjas":true,"sinDisipadorVRM":true,"sinCubiertaIO":true,"sinDisipadorM2":true,"slot":2763824,"hs":13225169,"acc":14869735}}
// ══ BOARD ASUS Prime H610M-K D4: micro-ATX 203 × 234 mm (ASUS), zócalo LGA1700, 2 ranuras DDR4, 1 M.2 (coordenadas internas; X=186.5 es la pared trasera).
//    Forma, colores y ubicación de cada parte medidos en la foto de frente de Speed Logic (refs/productos/board-asus-prime-h610m-k-ddr5/2.png,
//    serigrafía «PRIME H610M-K D4», ≈ 2,81 px por mm, consultada el 4/12/2026): PCB negra con franjas diagonales blancas (diseño Prime),
//    bobinas y condensadores al aire (sin disipador en los VRM), zócalo LGA1700 con marco y palanca, 2 ranuras de RAM, M.2 con el conector
//    junto a la x16 y agujeros para 2242/2260/2280, x16 y una x1, pila junto a los puertos, disipador plateado solo en el chipset,
//    3 SATA abajo y puertos sin cubierta (foto 5: PS/2, HDMI, VGA, USB, red y audio). Aproximado: alturas, x16 (≈ 7 mm más abajo en la foto).
const X=186.5,zb=-96;
const BX0=-24.5,BX1=178.5,BY0=-41,BY1=193;
const HOLES=[[-18,186],[100,186],[171,186],[-18,30],[171,30],[-18,-34],[100,-34],[171,-34]];
// cara de la PCB dibujada en las coordenadas de la foto (px 237…808 × 180…838) y llevada a la board; el modelo se ve reflejado
{const W=1024,H=1180,t=canvasTex(W,H,g=>{g.fillStyle='#131518';g.fillRect(0,0,W,H);
   g.setTransform(-W/571,0,0,H/658,W*808/571,-H*180/658);
   const r=rng(5);g.strokeStyle='rgba(60,66,74,.45)';g.lineWidth=1.2;for(let i=0;i<140;i++){let x=237+r()*571,y=180+r()*658;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){if(r()<.5)x+=(r()-.5)*120;else y+=(r()-.5)*120;g.lineTo(x,y)}g.stroke()}
   // franjas blancas en diagonal (foto 2: bajan de arriba a la izquierda hacia abajo a la derecha, en grupos)
   g.strokeStyle='rgba(236,238,240,.86)';g.lineWidth=2.6;
   [[-170,-130],[160,200],[340,370],[560,590]].forEach(([a,b])=>{for(let s=a;s<=b;s+=11){g.beginPath();g.moveTo(s,180);g.lineTo(s+660,840);g.stroke()}});
   g.fillStyle='rgba(236,238,240,.95)';g.font='800 20px Inter,Arial';g.fillText('ASUS',455,672);g.font='600 18px Inter,Arial';g.fillText('PRIME H610M-K D4',372,640);
   g.font='600 9px JetBrains Mono,monospace';g.fillText('LGA1700',590,312);g.fillText('ATX_12V',330,232);g.fillText('SATA6G_1  SATA6G_2  SATA6G_3',540,805);g.fillText('M.2(SOCKET3)',335,565);g.fillText('2280',360,590);g.fillText('2260',415,590);g.fillText('2242',465,590)});
 M.pcb=std(0xffffff,.62,.12,{map:t});
 B(BX0,BX1,BY0,BY1,zb-1.6,zb,std(0x131518,.62,.12),'mb');
 const p=new THREE.Mesh(new THREE.PlaneGeometry(BX1-BX0,BY1-BY0),M.pcb);p.position.set((BX0+BX1)/2,(BY0+BY1)/2,zb+.03);p.receiveShadow=true;groups.mb.add(p)}
HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
// bobinas negras al aire: fila arriba del zócalo y columna del lado de los puertos; condensadores al lado
Inst(new THREE.BoxGeometry(10,10,6),M.choke,'mb',[[104,167],[92,167],[80,167],[126,165],[126,150],[126,136],[126,122],[126,108]].map(([x,y])=>[x,y,zb+3]));
{const cp=[[104,153],[96,153],[88,153],[80,153],[113,140],[113,128],[113,116],[113,104],[120,96],[136,180],[-2,128],[-2,120]];
 Inst(new THREE.CylinderGeometry(2.8,2.8,8,18),M.cap,'mb',cp.map(([x,y])=>[x,y,zb+4,Math.PI/2]));
 Inst(new THREE.CylinderGeometry(2.85,2.85,.4,18),M.capTop,'mb',cp.map(([x,y])=>[x,y,zb+8.1,Math.PI/2]))}
// 8 pines del procesador (arriba, junto a los puertos) y 24 pines (borde del frente)
B(138,156,182,191,zb,zb+14,M.plasticSoft,'mb');
B(-23,-12,86,140,zb,zb+16,M.plasticSoft,'mb');
Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-20:-15.5),88+(i>>1)*4.3,zb+16.2]));
// 2 ranuras de RAM negras
[9,17.5].forEach(x=>{B(x-3,x+3,58,188,zb,zb+8,M.plastic,'mb');B(x-3.2,x+3.2,188,193,zb,zb+11,M.plastic,'mb');B(x-3.2,x+3.2,53,58,zb,zb+11,M.plastic,'mb')});
// x16 (y = 40 por el contrato de la gráfica) y una x1
[[35,136,40],[117,134,-4.5]].forEach(([x0,x1,y])=>{B(x0,x1,y-3.5,y+3.5,zb,zb+11,M.plastic,'mb');B(x0-6,x0,y-3.8,y+3.8,zb,zb+12,M.slotGrey,'mb')});
// conector M.2 junto a la x16 (el disco va hacia los puertos, con los soportes 2242/2260/2280)
B(48,53,44,66,zb,zb+4.5,M.plastic,'mb');[[95,55],[113,55],[133,55]].forEach(([x,y])=>Cyl(2.2,1,M.gold,'mb',V(x,y,zb+.5),'z',12));
// disipador plateado del chipset (único de la board) y la pila
B(26,62,-13,19,zb,zb+8,M.heat,'mb');
Cyl(10,3.2,M.battery,'mb',V(151,15,zb+1.6),'z',40);
B(80,92,0,12,zb,zb+1.2,M.chip,'mb');
// 3 SATA abajo
[[64,71],[52,59],[40,47]].forEach(([x0,x1])=>B(x0-2,x1+2,-39,-31,zb,zb+9,M.plastic,'mb'));
const pins=[];[[150,-37,5,2],[120,-37,5,2],[95,-37,5,2],[0,-37,5,2],[-20,-30,5,2],[105,186,4,1]].forEach(([x,y,n,rows])=>{for(let c=0;c<n;c++)for(let rr=0;rr<rows;rr++)pins.push([x+c*2.54,y+rr*2.54,zb+4,Math.PI/2])});
Inst(new THREE.BoxGeometry(.64,8,.64),M.gold,'mb',pins);
{const r=rng(41),items=[];for(let i=0;i<170;i++){const x=-20+r()*195,y=-38+r()*228;if((x>3&&x<140&&y>55&&y<192)||(x>30&&x<140&&y>-12&&y<70))continue;items.push([x,y,zb+.4,0,0,0,1+r()*2,.8+r()*1.2,1])}
 Inst(new THREE.BoxGeometry(1.6,1,.8),M.chip,'mb',items)}
// puertos traseros sobre la board, sin cubierta (de arriba abajo, foto 2 y 5): PS/2 + USB, HDMI, VGA, USB 3, red + USB, audio
[[179,192,16,M.metal],[150,161,10,M.metal],[106,136,12,M.metal],[83,97,16,M.metal],[56,75,30,M.metal],[43,54,22,M.plastic]].forEach(([y0,y1,h,m])=>B(164,178.5,y0,y1,zb,zb+h,m,'mb'));
B(X+.1,X+1.1,40,192,-96,-52,M.io,'mb');
const port=(y0,y1,z0,z1,mat=M.plastic,d=3)=>B(X+1.1,X+1.1+d,y0,y1,z0,z1,mat,'mb');
port(181,191,-90,-82,std(0x3fb6c8,.5,.1));port(181,191,-78,-73,M.usb);
port(151,160,-90,-85,M.metal);
port(108,134,-90,-80,std(0x2a4f8a,.5,.2));
port(85,96,-90,-85,std(0x2a5bd6,.5,.2));port(85,96,-80,-75,std(0x2a5bd6,.5,.2));
port(58,73,-90,-78,M.metal);port(60,71,-72,-67,M.usb);
[-88,-80,-72].forEach((z,i)=>Cyl(2.5,1.2,[std(0x3fb6c8,.5,.1),std(0x2fa84f,.5,.1),std(0xd23b6a,.5,.1)][i],'mb',V(X+1.7,48,z+4),'x',16));
// anclas: centro del zócalo, las 2 ranuras de RAM, M.2 (inicio en x y centro en y; el disco se dibuja un poco más arriba que en la foto para no chocar con la x16)
const cx=66,cy=108,RAM_X=[9,17.5],M2=[53,55];
// zócalo LGA1700: base negra, campo de contactos dorados, marco de retención con 4 tornillos y palanca del lado de la RAM (foto 2)
{B(cx-23,cx+23,cy-27,cy+27,zb,zb+3.6,M.plastic,'mb');
 const pf=canvasTex(256,300,(g,w,h)=>{g.fillStyle='#2a2418';g.fillRect(0,0,w,h);g.fillStyle='#c9a24e';for(let y=3;y<h;y+=5.6)for(let x=3;x<w;x+=5.6){if(Math.abs(x-w/2)<36&&Math.abs(y-h/2)<46)continue;g.fillRect(x,y,2.2,2.2)}});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(36,43),std(0xffffff,.4,.6,{map:pf}));p.position.set(cx,cy,zb+3.65);groups.mb.add(p);
 const il=std(new THREE.Color('#c3c6cb').convertSRGBToLinear(),.35,.85);[[-27,-21,-31,31],[21,27,-31,31],[-21,21,25,31],[-21,21,-31,-25]].forEach(([x0,x1,y0,y1])=>B(cx+x0,cx+x1,cy+y0,cy+y1,zb+3.6,zb+5,il,'mb'));
 [[-24,28],[24,28],[-24,-28],[24,-28]].forEach(([dx,dy])=>Cyl(2.2,2.2,M.screw,'mb',V(cx+dx,cy+dy,zb+5.6),'z',14));
 const lv=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,58,10),il);lv.position.set(cx-30,cy-2,zb+2.5);groups.mb.add(lv);B(cx-36,cx-29,cy-33,cy-31,zb+1.5,zb+3.5,il,'mb')}
