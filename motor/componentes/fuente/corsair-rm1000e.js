//@@pieza fuente/corsair-rm1000e — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"fuente","nombre":"Corsair RM1000e 1000 W ATX 3.0","formato":"ATX","medidasMm":{"ancho":150,"alto":86,"largo":160,"fuente":"ancho y alto ATX; largo aproximado"},"fuentes":["https://tigercomputadores.com/producto/fuente-corsair-1000w-rm1000e-cybenetics-gold-atx-3-0/"],"fotos":["refs/productos/opcion-7-psu.jpg"],"detalle":{"L":160,"brand":"CORSAIR RM1000e","watt":"1000 W","cert":"80 Plus Gold","amps":83,"modular":true}}
// ══ FUENTE Corsair RM1000e: 150 (ancho) × 86 (alto) × 160 (largo) mm (largo aproximado), modular, bajo la cubierta
//    Va en la bahía del gabinete: FUENTE = [y del piso de la fuente, z del centro]. Define py0, py1, px0, pz0 y pz1 (los usan cables y pared trasera).
{const psuLabel=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d8d9dc';g.fillRect(0,0,w,h);g.fillStyle='#16171a';g.font='700 64px Inter,Arial';g.fillText('1000W',36,100);g.font='600 30px Inter,Arial';g.fillText('CYBENETICS GOLD',36,150);g.strokeStyle='#16171a';g.lineWidth=2;
  for(let i=0;i<6;i++){g.strokeRect(36,200+i*40,440,40);g.beginPath();g.moveTo(150,200+i*40);g.lineTo(150,240+i*40);g.stroke()}
  g.font='500 20px JetBrains Mono,monospace';['DC OUTPUT','+3.3V','+5V','+12V','-12V','+5Vsb'].forEach((t,i)=>g.fillText(t,44,227+i*40));
  g.fillStyle='#16171a';for(let i=0;i<40;i++)g.fillRect(36+i*11,460,i%3?4:7,34)});
psuLabel.wrapS=THREE.RepeatWrapping;psuLabel.repeat.x=-1;psuLabel.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.psuLabel=std(0xffffff,.5,.05,{map:psuLabel});}
const py0=FUENTE[0],py1=py0+86,px0=X-160,pz=FUENTE[1],pz0=pz-75,pz1=pz+75;   // ancho 150 y alto 86 (norma ATX); largo 160 mm
B(px0,X+.5,py0,py1,pz-75,pz+75,M.shell,'psu');
B(px0+15,X-15,py0+10,py1-10,pz+75,pz+75.4,M.psuLabel,'psu');
B(X+.5,X+1,py0+6,py1-6,pz-71,pz+5,M.honey,'psu');
B(X+.5,X+5,py0+50,py1-12,pz+15,pz+39,M.plastic,'psu');B(X+5,X+6,py0+54,py1-16,pz+19,pz+35,M.chip,'psu');
Fan(64,'psu',V(X-80,py0-1,pz),'-y',7);
