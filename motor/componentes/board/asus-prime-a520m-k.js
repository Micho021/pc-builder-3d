//@@pieza board/asus-prime-a520m-k — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"board","nombre":"ASUS Prime A520M-K","formato":"Micro-ATX","zocalo":"AM4","memoria":"DDR4","ranurasRam":2,"medidasMm":{"ancho":221,"alto":226,"fuente":"ficha de ASUS"},"fuentes":["https://speedlogic.com.co/tienda/placas-madre/amd-placas-madre/board-asus-a520m-k-micro-32-hdmia-v-r-pciexp-2ddr4-ryz/"],"fotos":["refs/board/asus-prime-a520m-k-speedlogic.png","refs/productos/opcion-2-mb.png","refs/productos/opcion-3-mb.png","refs/productos/opcion-4-mb.png","refs/productos/opcion-5-mb.png","refs/productos/opcion-6-mb.png"],"anclas":{"cx":43,"cy":103,"RAM_X":[-15,-6.5],"M2":[40,72],"nota":"M.2: ubicación sin confirmar con foto"},"detalle":{"W":221,"H":226,"am5":false,"dimm":2,"name":"A520M-K","sx":135,"franjas":true,"sinDisipadorVRM":true,"sinCubiertaIO":true,"sinDisipadorM2":true,"slot":2763824,"hs":13225169,"acc":14869735}}
// ══ BOARD ASUS A520M-K (coordenadas internas; X=186.5 es la pared trasera)
//    Medidas 221 × 226 mm (ficha de ASUS). Forma, colores y ubicación de cada parte según la foto oficial publicada por Speed Logic
//    (refs/board/asus-prime-a520m-k-speedlogic.png, consultada el 27/11/2026): PCB negra con franjas diagonales blancas (diseño Prime),
//    bobinas y condensadores al aire (sin disipador en los VRM), 2 ranuras de RAM, ranura PCIe x16, 2 ranuras PCIe x1, pila a la
//    izquierda de la x16, disipador plateado pequeño solo en el chipset y puertos traseros sin cubierta.
//    Posiciones medidas sobre la foto (aproximadas al milímetro). Pendiente de confirmar: dónde va el M.2 (el SSD sigue en su lugar anterior).
const X=186.5,zb=-96;
// board ASUS A520M-K: 221 (prof.) × 226 (alto) mm, coordenadas internas x -42.5..178.5, y -33..193
const BX0=-42.5,BX1=178.5,BY0=-33,BY1=193,PX=2048/(BX1-BX0),PY=2048/(BY1-BY0);const bpx=x=>(x-BX0)*PX,bpy=y=>(BY1-y)*PY;
const HOLES=[[-36,186],[100,186],[171,186],[-36,30],[171,30],[-36,-26],[100,-26],[171,-26]];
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
B(BX0,BX1,BY0,BY1,zb-1.6,zb,M.pcb,'mb');
// cara de la PCB: negra con las franjas diagonales y la serigrafía, dibujadas en las coordenadas de la foto (px) y llevadas a la board
{const W=1024,H=1024,t=canvasTex(W,H,(g)=>{g.fillStyle='#131518';g.fillRect(0,0,W,H);
   // foto: la board va de x 250 (puertos) a 765 (frente) y de y 240 (arriba) a 765 (abajo); el modelo se ve reflejado
   g.setTransform(-W/515,0,0,H/525,W*765/515,-H*240/525);
   const r=rng(3);g.strokeStyle='rgba(60,66,74,.45)';g.lineWidth=1.2;for(let i=0;i<120;i++){let x=250+r()*515,y=240+r()*525;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){if(r()<.5)x+=(r()-.5)*120;else y+=(r()-.5)*120;g.lineTo(x,y)}g.stroke()}
   g.strokeStyle='rgba(236,238,240,.86)';g.lineWidth=3.4;
   [[560,800],[880,1110],[1180,1400]].forEach(([a,b])=>{for(let s=a;s<=b;s+=9){g.beginPath();g.moveTo(s-200,200);g.lineTo(s-820,820);g.stroke()}});
   g.fillStyle='rgba(236,238,240,.95)';g.font='800 22px Inter,Arial';g.fillText('ASUS',470,578);g.font='600 15px Inter,Arial';g.fillText('PRIME A520M-K',430,598)});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(BX1-BX0,BY1-BY0),std(0xffffff,.6,.12,{map:t}));p.position.set((BX0+BX1)/2,(BY0+BY1)/2,zb+.03);p.receiveShadow=true;groups.mb.add(p)}
HOLES.forEach(([x,y])=>{Cyl(3.4,1.6,M.screw,'mb',V(x,y,zb+.8),'z',20);Cyl(4.6,6,M.gold,'mb',V(x,y,zb-4.6),'z',6)});
/*zócalo: se dibuja junto al procesador*/
// bobinas al aire: 4 en columna junto al zócalo (lado de los puertos) y 4 en fila arriba; condensadores en columna entre bobinas y zócalo
Inst(new THREE.BoxGeometry(8,8,6),M.choke,'mb',[113,127,141,155].map(y=>[110,y,zb+3]).concat([65,76,87,98].map(x=>[x,168,zb+3])));
const capPos=[...[108,117,126,135,144,153].map(y=>[95,y]),[124,180],[132,180],[-26,150],[-26,158]];
Inst(new THREE.CylinderGeometry(3.2,3.2,9,20),M.cap,'mb',capPos.map(([x,y])=>[x,y,zb+4.5,Math.PI/2]));
Inst(new THREE.CylinderGeometry(3.25,3.25,.4,20),M.capTop,'mb',capPos.map(([x,y])=>[x,y,zb+9.1,Math.PI/2]));
Inst(new THREE.CylinderGeometry(4,4,10,20),std(0x6b5a2e,.35,.6),'mb',[[150,-22],[160,-22],[150,-10],[160,-10]].map(([x,y])=>[x,y,zb+5,Math.PI/2]));
B(140,148,-4,4,zb,zb+1.2,M.chip,'mb');
// puertos traseros sobre la board (de arriba abajo, como en la foto): PS/2, VGA, HDMI, 2 USB, red + USB, audio
[[179,192,16,M.metal],[141,171,12,M.metal],[120,133,8,M.metal],[98,111,16,M.metal],[52,73,30,M.metal],[36,50,24,M.plastic]].forEach(([y0,y1,h,m])=>B(164,178.5,y0,y1,zb,zb+h,m,'mb'));
// ranuras de RAM: 2, oscuras, del lado del frente
[-15,-6.5].forEach(x=>{B(x-3,x+3,58,188,zb,zb+8,M.plastic,'mb');B(x-3.2,x+3.2,188,193,zb,zb+11,M.plastic,'mb');B(x-3.2,x+3.2,53,58,zb,zb+11,M.plastic,'mb')});
// PCIe x16 y dos x1
[[39,128,40],[103,128,14.5],[103,128,-7]].forEach(([x0,x1,y])=>{B(x0,x1,y-3.5,y+3.5,zb,zb+11,M.plastic,'mb');B(x0-6,x0,y-3.8,y+3.8,zb,zb+12,M.slotGrey,'mb')});
B(-30,7,-14,25,zb,zb+7,M.heat,'mb');                            // chipset (único disipador de la board)
B(30,40,96,106,zb,zb+1.2,M.chip,'mb');
Cyl(10,3.2,M.battery,'mb',V(130,66,zb+1.6),'z',40);
B(-42,-33,85,140,zb,zb+16,M.plasticSoft,'mb');                   // ATX 24 pines
Inst(new THREE.BoxGeometry(3,3,1),M.gold,'mb',Array.from({length:24},(_,i)=>[(i%2?-39.5:-35.5),87.5+(i>>1)*4.2,zb+16.2]));
B(150,168,182,191,zb,zb+14,M.plasticSoft,'mb');                  // EPS 8 pines (en la foto está unos 25 mm más hacia el frente)
B(-42,-34,-28,-6,zb,zb+9,M.plastic,'mb');                        // SATA
const pins=[];[[-20,-30,9,2],[10,-30,5,2],[40,-30,5,2],[150,-29,5,2],[105,161,4,1],[-30,64,4,1]].forEach(([x,y,n,rows])=>{for(let c=0;c<n;c++)for(let rr=0;rr<rows;rr++)pins.push([x+c*2.54,y+rr*2.54,zb+4,Math.PI/2])});
Inst(new THREE.BoxGeometry(.64,8,.64),M.gold,'mb',pins);
{const r=rng(99),items=[];for(let i=0;i<160;i++){const x=-38+r()*210,y=-30+r()*218;if((x>0&&x<170&&y>55&&y<192)||(x>35&&x<132&&y>-12&&y<48)||x<-20&&y>50)continue;items.push([x,y,zb+.4,0,0,0,1+r()*2,.8+r()*1.2,1])}
 Inst(new THREE.BoxGeometry(1.6,1,.8),M.chip,'mb',items);}
B(X+.1,X+1.1,52,189,-96,-52,M.io,'mb');
const port=(y0,y1,z0,z1,mat=M.plastic,d=3)=>B(X+1.1,X+1.1+d,y0,y1,z0,z1,mat,'mb');
port(160,174,-90,-84,M.metal);port(160,174,-80,-74,M.metal);
port(140,153,-90,-85,M.usb);port(140,153,-80,-75,M.usb);
port(122,136,-90,-80,M.metal);port(122,136,-74,-66,M.metal);
port(100,116,-90,-82,M.metal);port(100,112,-75,-70,M.metal);
[-88,-80,-72].forEach(z=>[56,66].forEach(y=>Cyl(2.7,1.2,[M.usb,std(0x2fa84f,.5,.1),std(0xd23b6a,.5,.1)][(z+88)/8],'mb',V(X+1.7,y+4,z+4),'x',16)));
// anclas de esta board (las usan procesador, disipador, RAM y SSD): centro del zócalo, ranuras donde van 2 módulos, M.2 (inicio en x y centro en y)
const cx=43,cy=103,RAM_X=[-15,-6.5],M2=[40,72];
// zócalo AM4 (PGA 1331): base blanca con agujeros para los pines y palanca metálica (forma aproximada)
{const holes=std(0xffffff,.6,0,{map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#e9e4d6';g.fillRect(0,0,w,h);g.fillStyle='#57534a';for(let y=4;y<h;y+=6.9)for(let x=4;x<w;x+=6.9){if(Math.abs(x-128)<26&&Math.abs(y-128)<26)continue;g.beginPath();g.arc(x,y,1.4,0,7);g.fill()}})});
 B(cx-22,cx+22,cy-24,cy+24,zb,zb+4,M.ivory,'mb');
 {const p=new THREE.Mesh(new THREE.PlaneGeometry(40,40),holes);p.position.set(cx,cy,zb+4.05);groups.mb.add(p)}
 const lv=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,50,10),M.metal);lv.position.set(cx+24,cy,zb+2.5);groups.mb.add(lv);B(cx+23,cx+25.5,cy+24,cy+34,zb+1.5,zb+3.5,M.metal,'mb')}
