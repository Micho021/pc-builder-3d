//@@pieza board/gigabyte-b550m-ds3h-ac-r2 — la usa la opción 1 (desde el 30/11/2026, en vez de la B550M DS3H)
//@@datos {"tipo":"board","nombre":"Gigabyte B550M DS3H AC R2","formato":"Micro-ATX","zocalo":"AM4","memoria":"DDR4","ranurasRam":4,"medidasMm":{"ancho":244,"alto":244,"fuente":"ficha de PC Masters"},"fuentes":["https://speedlogic.com.co/tienda/placas-madre/amd-placas-madre/board-gigabyte-b550m-ds3h-ac-r2-wifi-2gpu-4-ddr4-ryz/"],"fotos":["refs/productos/board-gigabyte-b550m-ds3h-ac-r2/1.jpg","refs/productos/board-gigabyte-b550m-ds3h-ac-r2/2.jpg","refs/productos/board-gigabyte-b550m-ds3h-ac-r2/3.jpg","refs/productos/board-gigabyte-b550m-ds3h-ac-r2/4.jpg","refs/productos/board-gigabyte-b550m-ds3h-ac-r2/5.jpg"],"anclas":{"cx":48,"cy":112,"RAM_X":[-22,-6],"M2":[40,72]},"detalle":{"W":244,"H":244,"am5":false,"dimm":4,"name":"B550M DS3H AC","hs":1513499,"sx":133,"vrm":"lado","sinCubiertaIO":true,"sinDisipadorM2":true,"ranurasIguales":true,"slot":1710878,"acc":15254044},"wifi":"WiFi 5 y Bluetooth (descripción de Speed Logic)","m2":2,"salidasVideo":"contradicción entre fuentes: la descripción de Speed Logic dice DisplayPort 1.4 y HDMI 2.1; la foto del panel trasero de la misma página muestra DVI-D y HDMI"}
// ══ Gigabyte B550M DS3H AC R2: revisión de la B550M DS3H con WiFi 5 y Bluetooth, 2 M.2 y audio ALC1220 (descripción de Speed Logic).
//    Sus 5 fotos de Speed Logic (refs/productos/board-gigabyte-b550m-ds3h-ac-r2/) muestran la misma disposición que la DS3H: disipador de los VRM
//    con «ULTRA DURABLE» en amarillo, 4 ranuras de RAM, ranuras PCIe y panel trasero con PS/2, DVI-D, HDMI, USB, LAN y audio. Por eso usa el
//    mismo modelo 3D (abajo, sin cambios). Las fotos no muestran conectores de antena WiFi en el panel trasero: no se dibujan (por confirmar).
// ══ BOARD Gigabyte B550M DS3H: Micro-ATX 244 × 244 mm (coordenadas internas; X=186.5 es la pared trasera)
//    Forma y colores según la foto del producto publicada por PC Masters Bogotá (refs/board/gigabyte-b550m-ds3h-pcmasters.png,
//    consultada el 27/11/2026): PCB negra con trazos grises en ángulo, un solo disipador negro en los VRM (al costado del zócalo,
//    con la etiqueta amarilla «ULTRA DURABLE»), bobinas al aire arriba del zócalo, 4 ranuras de RAM negras, M.2 al aire sobre la
//    PCIe x16, ranura x1 y segunda x16 abajo, disipador negro del chipset con «GIGABYTE» en amarillo y puertos sin cubierta.
//    La foto es en perspectiva: la ubicación de cada parte es aproximada.
const X=186.5,zb=-96;
// contorno 244 × 244 mm
const BX0=-65.5,BX1=178.5,BY0=-51,BY1=193,PX=2048/244;const bpx=x=>(x-BX0)*PX,bpy=y=>(BY1-y)*PX;
const HOLES=[[-58,186],[100,186],[171,186],[-58,30],[171,30],[-58,-44],[100,-44],[171,-44]];
const pcbTex=canvasTex(2048,2048,(g,w,h)=>{
  g.fillStyle='#181b20';g.fillRect(0,0,w,h);speckle(g,w,h,24000,.06,2);
  g.fillStyle='#1d2127';const r=rng(7);for(let i=0;i<14;i++)g.fillRect(r()*w,r()*h,200+r()*400,150+r()*300);
  for(let b=0;b<120;b++){let x=r()*w,y=r()*h;const n=4+(r()*8|0),sp=7;const segs=[];for(let k=0;k<4;k++){const d=r()*4|0,L=60+r()*260;segs.push([d,L])}
    g.strokeStyle=`rgba(${70+r()*20|0},${82+r()*20|0},${98+r()*20|0},.55)`;g.lineWidth=2.2;
    for(let i=0;i<n;i++){let cx=x+(i*sp),cy=y+(i*sp);g.beginPath();g.moveTo(cx,cy);for(const[d,L]of segs){if(d===0)cx+=L;else if(d===1)cy+=L;else if(d===2){cx+=L*.7;cy+=L*.7}else{cx+=L*.7;cy-=L*.7}g.lineTo(cx,cy)}g.stroke()}}
  for(let i=0;i<1800;i++){const x=r()*w,y=r()*h;g.fillStyle='#4b5058';g.beginPath();g.arc(x,y,3.2,0,7);g.fill();g.fillStyle='#14161a';g.beginPath();g.arc(x,y,1.3,0,7);g.fill()}
  for(let i=0;i<900;i++){const x=r()*w,y=r()*h;g.fillStyle='#7c8087';g.fillRect(x,y,6,4);g.fillRect(x+12,y,6,4)}
  g.strokeStyle='rgba(232,234,238,.85)';g.fillStyle='rgba(232,234,238,.9)';g.lineWidth=3;
  const sq=(x0,x1,y0,y1)=>g.strokeRect(bpx(x0),bpy(y1),(x1-x0)*PX,(y1-y0)*PX);
  // el modelo se refleja para quedar como el real, así que el texto se dibuja en espejo para leerse bien
  const mt=(t,x,y)=>{g.save();g.translate(x,y);g.scale(-1,1);g.fillText(t,-g.measureText(t).width,0);g.restore()};
  const tx=(t,x,y,s=26)=>{g.font=`600 ${s}px JetBrains Mono,monospace`;mt(t,bpx(x),bpy(y))};
  sq(50,100,98,148);tx('CPU',57,96);
  [2,10,18,26].forEach((x,i)=>{sq(x-4,x+4,54,192);g.save();g.translate(bpx(x+5),bpy(60));g.scale(-1,1);g.rotate(-Math.PI/2);g.font='600 22px JetBrains Mono,monospace';g.fillText(['DDR4_A1','DDR4_A2','DDR4_B1','DDR4_B2'][i],0,0);g.restore()});
  sq(37,130,35,45);tx('PCIEX16',42,49);sq(101,130,15,25);tx('PCIEX1',104,29);sq(37,130,-26,-16);tx('PCIEX4',42,-12);
  sq(38,122,59,85);tx('M2A',100,89);
  sq(-65,-53,83,142);g.save();g.translate(bpx(-50),bpy(88));g.scale(-1,1);g.rotate(-Math.PI/2);g.font='600 22px JetBrains Mono,monospace';g.fillText('ATX',0,0);g.restore();
  tx('ATX_12V',140,179,22);tx('CPU_FAN',105,160,20);tx('SYS_FAN',-40,60,20);tx('BAT',-30,10,22);tx('F_PANEL',-25,-47,20);tx('SATA',-50,-8,20);tx('F_AUDIO',150,-46,20);
  for(let i=0;i<90;i++){const x=r()*w,y=r()*h;g.font='500 14px JetBrains Mono,monospace';mt(['R','C','Q','L','U','D'][r()*6|0]+(r()*400|0),x,y)}
  HOLES.forEach(([x,y])=>{g.fillStyle='#b7a066';g.beginPath();g.arc(bpx(x),bpy(y),26,0,7);g.fill();g.fillStyle='#0c0d0f';g.beginPath();g.arc(bpx(x),bpy(y),14,0,7);g.fill()});
});
M.pcb=std(0xffffff,.62,.12,{map:pcbTex});
B(-65.5,178.5,-51,193,zb-1.6,zb,M.pcb,'mb');
// cara de la PCB: negra, trazos grises en ángulo y serigrafía (el modelo se ve reflejado: se dibuja en espejo)
{const W=1024,H=1024,x0=-65.5,x1=178.5,y0=-51,y1=193,px=x=>(x-x0)/(x1-x0)*W,py=y=>(y1-y)/(y1-y0)*H;
 const t=canvasTex(W,H,g=>{g.fillStyle='#121417';g.fillRect(0,0,W,H);const r=rng(4);
   g.strokeStyle='rgba(60,66,74,.4)';g.lineWidth=1.2;for(let i=0;i<140;i++){let x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){if(r()<.5)x+=(r()-.5)*240;else y+=(r()-.5)*240;g.lineTo(x,y)}g.stroke()}
   g.strokeStyle='rgba(120,126,134,.75)';g.lineWidth=9;
   [[[70,60],[100,30],[150,30]],[[30,150],[10,130],[10,60]],[[-40,0],[-10,-30],[30,-30]],[[150,-10],[130,-40]],[[-20,190],[-50,160]]].forEach(L=>{g.beginPath();L.forEach(([x,y],i)=>i?g.lineTo(px(x),py(y)):g.moveTo(px(x),py(y)));g.stroke()});
   const mt=(s,x,y,f)=>{g.save();g.translate(px(x),py(y));g.scale(-1,1);g.font=f;g.fillStyle='rgba(232,234,238,.92)';g.fillText(s,0,0);g.restore()};
   mt('GIGABYTE',125,50,'800 30px Inter,Arial');mt('B550M DS3H',60,-30,'700 26px Inter,Arial')});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(244,244),std(0xffffff,.6,.12,{map:t}));p.position.set(56.5,71,zb+.03);p.receiveShadow=true;groups.mb.add(p)}
HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
/*zócalo: se dibuja junto al procesador*/
// disipador negro de los VRM al costado del zócalo, con la etiqueta amarilla
{const hs=std(new THREE.Color('#17181b').convertSRGBToLinear(),.45,.5);B(101,127,100,186,zb,zb+30,hs,'mb');
 const lb=canvasTex(128,512,g=>{g.fillStyle='#e8c21c';g.fillRect(0,0,128,512);g.save();g.translate(64,256);g.rotate(Math.PI/2);g.scale(-1,1);g.fillStyle='#141414';g.font='900 44px Inter,Arial';g.textAlign='center';g.fillText('ULTRA DURABLE',0,16);g.restore()});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(14,66),std(0xffffff,.5,.1,{map:lb}));p.position.set(114,150,zb+30.05);groups.mb.add(p)}
// bobinas al aire: columna entre el disipador y el zócalo, y fila arriba del zócalo
Inst(new THREE.BoxGeometry(8,8,6),M.choke,'mb',[125,137,149,161,173].map(y=>[90,y,zb+3]).concat([30,41,52,63,74].map(x=>[x,180,zb+3])));
const capPos=[[80,128],[80,140],[80,152],[80,164],[-34,150],[-34,158],[-40,90],[-40,98]];
Inst(new THREE.CylinderGeometry(3.2,3.2,9,20),M.cap,'mb',capPos.map(([x,y])=>[x,y,zb+4.5,Math.PI/2]));
Inst(new THREE.CylinderGeometry(3.25,3.25,.4,20),M.capTop,'mb',capPos.map(([x,y])=>[x,y,zb+9.1,Math.PI/2]));
Inst(new THREE.CylinderGeometry(4,4,10,20),std(0x6b5a2e,.35,.6),'mb',[[150,-30],[160,-30],[150,-18],[160,-18],[170,-24]].map(([x,y])=>[x,y,zb+5,Math.PI/2]));
B(140,148,-10,-2,zb,zb+1.2,M.chip,'mb');
// puertos traseros sobre la board, sin cubierta (de arriba abajo, según la foto): PS/2 + USB, DVI, HDMI, USB, red + USB, audio
[[176,192,18,M.metal],[136,170,12,M.metal],[118,130,8,M.metal],[96,112,16,M.metal],[60,84,30,M.metal],[34,54,24,M.plastic]].forEach(([y0,y1,h,m])=>B(164,178.5,y0,y1,zb,zb+h,m,'mb'));
// 4 ranuras de RAM negras
[-22,-14,-6,2].forEach(x=>{B(x-3,x+3,58,188,zb,zb+8,M.plastic,'mb');B(x-3.2,x+3.2,188,193,zb,zb+11,M.plastic,'mb');B(x-3.2,x+3.2,53,58,zb,zb+11,M.plastic,'mb')});
[[39,128,40],[103,128,19.7],[39,128,-21]].forEach(([x0,x1,y])=>{B(x0,x1,y-3.5,y+3.5,zb,zb+11,M.plastic,'mb');B(x0-6,x0,y-3.8,y+3.8,zb,zb+12,M.slotGrey,'mb')});
// disipador negro del chipset con «GIGABYTE» en amarillo
{B(-31,-2,-17,20,zb,zb+10,std(new THREE.Color('#17181b').convertSRGBToLinear(),.45,.5),'mb');
 const lb=canvasTex(256,512,g=>{g.clearRect(0,0,256,512);g.save();g.translate(128,256);g.rotate(Math.PI/2);g.scale(-1,1);g.fillStyle='#e8c21c';g.font='900 60px Inter,Arial';g.textAlign='center';g.fillText('GIGABYTE',0,20);g.restore()});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(22,34),new THREE.MeshStandardMaterial({map:lb,transparent:true,depthWrite:false,roughness:.5}));p.position.set(-16.5,1.5,zb+10.05);groups.mb.add(p)}
B(-20,-14,30,36,zb,zb+1,M.chip,'mb');
Cyl(10,3.2,M.battery,'mb',V(-46,72,zb+1.6),'z',40);
B(-64,-55,85,140,zb,zb+16,M.plasticSoft,'mb');
Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-61.5:-57.5),87.5+(i>>1)*4.2,zb+16.2]));
B(150,168,182,191,zb,zb+14,M.plasticSoft,'mb');
B(-64,-56,-45,-12,zb,zb+9,M.plastic,'mb');
for(let i=0;i<4;i++)B(-64,-57,-43+i*8,-38+i*8,zb+9,zb+9.3,std(0x3a3d44,.5,.2),'mb');
const pins=[];[[-28,-47,9,2],[0,-47,5,2],[30,-47,5,2],[150,-46,5,2],[105,161,4,1],[-40,64,4,1]].forEach(([x,y,n,rows])=>{for(let c=0;c<n;c++)for(let rr=0;rr<rows;rr++)pins.push([x+c*2.54,y+rr*2.54,zb+4,Math.PI/2])});
Inst(new THREE.BoxGeometry(.64,8,.64),M.gold,'mb',pins);
{const r=rng(99),items=[];for(let i=0;i<180;i++){const x=-60+r()*230,y=-48+r()*235;if((x>0&&x<170&&y>55&&y<192)||(x>35&&x<132&&y>-28&&y<48)||(x<-25&&y>50))continue;items.push([x,y,zb+.4,0,0,0,1+r()*2,.8+r()*1.2,1])}
 Inst(new THREE.BoxGeometry(1.6,1,.8),M.chip,'mb',items);}
B(X+.1,X+1.1,52,189,-96,-52,M.io,'mb');
const port=(y0,y1,z0,z1,mat=M.plastic,d=3)=>B(X+1.1,X+1.1+d,y0,y1,z0,z1,mat,'mb');
port(160,174,-90,-84,M.metal);port(160,174,-80,-74,M.metal);
port(140,153,-90,-85,M.usb);port(140,153,-80,-75,M.usb);
port(122,136,-90,-80,M.metal);port(122,136,-74,-66,M.metal);
port(100,116,-90,-82,M.metal);port(100,112,-75,-70,M.metal);
port(74,92,-90,-84,M.usbW);port(74,92,-80,-74,M.usbW);
[-88,-80,-72].forEach(z=>[56,66].forEach(y=>Cyl(2.7,1.2,[M.usb,std(0x2fa84f,.5,.1),std(0xd23b6a,.5,.1)][(z+88)/8],'mb',V(X+1.7,y+4,z+4),'x',16)));
// anclas de esta board (las usan procesador, disipador, RAM y SSD): centro del zócalo, ranuras donde van 2 módulos, M.2 (inicio en x y centro en y)
const cx=48,cy=112,RAM_X=[-22,-6],M2=[40,72];
// zócalo AM4 (PGA 1331): base blanca con agujeros para los pines y palanca metálica (forma aproximada)
{const holes=std(0xffffff,.6,0,{map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#e9e4d6';g.fillRect(0,0,w,h);g.fillStyle='#57534a';for(let y=4;y<h;y+=6.9)for(let x=4;x<w;x+=6.9){if(Math.abs(x-128)<26&&Math.abs(y-128)<26)continue;g.beginPath();g.arc(x,y,1.4,0,7);g.fill()}})});
 B(cx-22,cx+22,cy-24,cy+24,zb,zb+4,M.ivory,'mb');
 {const p=new THREE.Mesh(new THREE.PlaneGeometry(40,40),holes);p.position.set(cx,cy,zb+4.05);groups.mb.add(p)}
 const lv=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,50,10),M.metal);lv.position.set(cx+24,cy,zb+2.5);groups.mb.add(lv);B(cx+23,cx+25.5,cy+24,cy+34,zb+1.5,zb+3.5,M.metal,'mb')}
