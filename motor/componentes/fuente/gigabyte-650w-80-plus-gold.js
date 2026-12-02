//@@pieza fuente/gigabyte-650w-80-plus-gold — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"fuente","nombre":"Gigabyte 650 W 80 Plus Gold","formato":"ATX","medidasMm":{"ancho":150,"alto":86,"largo":140,"fuente":"MIPS Colombia: 150 × 140 × 86 mm (ancho × largo × alto)"},"fuentes":["https://mipscolombia.com.co/producto/fuente-de-poder-gigabyte-650w-80-plus-gold/"],"fotos":["refs/productos/opcion-1-psu.webp"],"detalle":{"L":140,"brand":"GIGABYTE","watt":"650 W","cert":"80 Plus Gold","amps":54,"modular":false}}
// ══ FUENTE Gigabyte 650 W: 150 (ancho) × 86 (alto) × 140 (largo) mm (ficha de MIPS Colombia; corregido el 28/11/2026: antes largo y ancho estaban invertidos), no modular (abajo atrás, bajo la cubierta)
//    Va en la bahía del gabinete: FUENTE = [y del piso de la fuente, z del centro]. Define py0, py1, px0, pz0 y pz1 (los usan cables y pared trasera).
{const psuLabel=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d8d9dc';g.fillRect(0,0,w,h);g.fillStyle='#16171a';g.font='700 64px Inter,Arial';g.fillText('650W',36,100);g.font='600 30px Inter,Arial';g.fillText('80 PLUS GOLD',36,150);g.strokeStyle='#16171a';g.lineWidth=2;
  for(let i=0;i<6;i++){g.strokeRect(36,200+i*40,440,40);g.beginPath();g.moveTo(150,200+i*40);g.lineTo(150,240+i*40);g.stroke()}
  g.font='500 20px JetBrains Mono,monospace';['DC OUTPUT','+3.3V','+5V','+12V','-12V','+5Vsb'].forEach((t,i)=>g.fillText(t,44,227+i*40));
  g.fillStyle='#16171a';for(let i=0;i<40;i++)g.fillRect(36+i*11,460,i%3?4:7,34)});
psuLabel.wrapS=THREE.RepeatWrapping;psuLabel.repeat.x=-1;psuLabel.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.psuLabel=std(0xffffff,.5,.05,{map:psuLabel});}
const py0=FUENTE[0],py1=py0+86,px0=X-140,pz=FUENTE[1],pz0=pz-75,pz1=pz+75;   // 150 de ancho × 86 de alto × 140 de largo (ficha de MIPS Colombia)
B(px0,X+.5,py0,py1,pz0,pz1,M.shell,'psu');
B(px0+15,X-15,py0+10,py1-10,pz1,pz1+.4,M.psuLabel,'psu');
B(X+.5,X+1,py0+6,py1-6,pz-66,pz+10,M.honey,'psu');
B(X+.5,X+5,py0+50,py1-12,pz+20,pz+44,M.plastic,'psu');B(X+5,X+6,py0+54,py1-16,pz+24,pz+40,M.chip,'psu');
B(X+.5,X+5,py0+30,py0+44,pz+48,pz+60,std(0x8a1d1d,.5,.1),'psu');
Fan(58,'psu',V(X-70,py0-1,pz),'-y',7);
