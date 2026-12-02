//@@pieza fuente/corsair-cx650 — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"fuente","nombre":"Corsair CX650 80 Plus Bronze","formato":"ATX","medidasMm":{"ancho":150,"alto":86,"largo":125,"fuente":"ficha de Speed Logic: 150 × 86 × 125 mm"},"fuentes":["https://speedlogic.com.co/tienda/fuentes/fuente-corsair-650w-80-plus-cx650/"],"fotos":["refs/productos/opcion-2-psu.png","refs/productos/opcion-3-psu.png","refs/productos/opcion-4-psu.png","refs/productos/opcion-5-psu.png","refs/productos/opcion-6-psu.png"],"detalle":{"L":125,"brand":"CORSAIR CX650","watt":"650 W","cert":"80 Plus Bronze","amps":54,"modular":false}}
// ══ FUENTE Corsair CX650: 150 (ancho) × 86 (alto) × 125 (largo) mm, no modular, bajo la cubierta
//    Va en la bahía del gabinete: FUENTE = [y del piso de la fuente, z del centro]. Define py0, py1, px0, pz0 y pz1 (los usan cables y pared trasera).
{const psuLabel=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d8d9dc';g.fillRect(0,0,w,h);g.fillStyle='#16171a';g.font='700 64px Inter,Arial';g.fillText('650W',36,100);g.font='600 30px Inter,Arial';g.fillText('80 PLUS BRONZE',36,150);g.strokeStyle='#16171a';g.lineWidth=2;
  for(let i=0;i<6;i++){g.strokeRect(36,200+i*40,440,40);g.beginPath();g.moveTo(150,200+i*40);g.lineTo(150,240+i*40);g.stroke()}
  g.font='500 20px JetBrains Mono,monospace';['DC OUTPUT','+3.3V','+5V','+12V','-12V','+5Vsb'].forEach((t,i)=>g.fillText(t,44,227+i*40));
  g.fillStyle='#16171a';for(let i=0;i<40;i++)g.fillRect(36+i*11,460,i%3?4:7,34)});
psuLabel.wrapS=THREE.RepeatWrapping;psuLabel.repeat.x=-1;psuLabel.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.psuLabel=std(0xffffff,.5,.05,{map:psuLabel});}
const py0=FUENTE[0],py1=py0+86,px0=X-125,pz=FUENTE[1],pz0=pz-75,pz1=pz+75;   // ancho 150 y alto 86 (norma ATX); largo 125 mm
B(px0,X+.5,py0,py1,pz-75,pz+75,M.shell,'psu');
B(px0+15,X-15,py0+10,py1-10,pz+75,pz+75.4,M.psuLabel,'psu');
B(X+.5,X+1,py0+6,py1-6,pz-71,pz+5,M.honey,'psu');
B(X+.5,X+5,py0+50,py1-12,pz+15,pz+39,M.plastic,'psu');B(X+5,X+6,py0+54,py1-16,pz+19,pz+35,M.chip,'psu');
B(X+.5,X+5,py0+30,py0+44,pz+45,pz+57,std(0x8a1d1d,.5,.1),'psu');
Fan(58,'psu',V(X-62,py0-1,pz),'-y',7);
