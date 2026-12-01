//@@pieza fuente/antec-mega-1000w — la usa la opción 7 (desde el 30/11/2026, en vez de la Corsair RM1000e)
//@@datos {"tipo":"fuente","nombre":"Antec MEGA 1000W 80 Plus Gold ATX 3.1 (PCIe 5.1), totalmente modular","formato":"ATX","medidasMm":{"ancho":150,"alto":86,"largo":140,"fuente":"140 × 150 × 86 mm según la ficha de Speed Logic (y PC International); la página de Antec solo da las medidas de la caja"},"fuentes":["https://speedlogic.com.co/tienda/fuentes/fuente-antec-mega-1000w-pcie-5-1-80p-gold-full-modular/","https://pcinternational.co.za/?p=125242","https://antec.com/product/power/mega-1000-atx3-1"],"fotos":["refs/productos/fuente-antec-mega-1000w/1.jpg","refs/productos/fuente-antec-mega-1000w/5.jpg","refs/productos/fuente-antec-mega-1000w/10.jpg"],"detalle":{"L":140,"brand":"ANTEC MEGA","watt":"1000 W","cert":"80 Plus Gold","modular":true,"etiqueta":{"fondo":"#141416","acento":"#c9a043","texto":"#f1f1ee","linea":"Full Modular Power Supply"}}}
// ══ FUENTE Antec MEGA 1000W: 150 (ancho) × 86 (alto) × 140 (largo) mm, totalmente modular, bajo la cubierta.
//    Forma y colores según las fotos de Speed Logic (refs/productos/fuente-antec-mega-1000w/): cuerpo gris oscuro mate; rejilla del ventilador de
//    ranuras rectas con un centro negro redondo con «Antec»; costado con banda negra bordeada en dorado, «MEGA» en dorado, «1000W» en blanco,
//    «Full Modular Power Supply» y el sello 80 Plus Gold; panel de conectores modulares en el frente. La cara trasera (enchufe e interruptor) no sale
//    en las fotos: se dibuja como la de las otras fuentes (aproximada).
//    Va en la bahía del gabinete: FUENTE = [y del piso de la fuente, z del centro]. Define py0, py1, px0, pz0 y pz1 (los usan cables y pared trasera).
{const lin=h=>new THREE.Color(h).convertSRGBToLinear();
 const lbl=canvasTex(512,320,(g,w,h)=>{g.fillStyle='#2a2b2f';g.fillRect(0,0,w,h);
   // banda negra inclinada con bordes dorados (como en la foto del costado)
   g.fillStyle='#141416';g.beginPath();g.moveTo(0,40);g.lineTo(w,70);g.lineTo(w,280);g.lineTo(0,250);g.closePath();g.fill();
   g.strokeStyle='#c9a043';g.lineWidth=7;g.beginPath();g.moveTo(0,40);g.lineTo(w,70);g.stroke();g.beginPath();g.moveTo(0,250);g.lineTo(w,280);g.stroke();
   g.fillStyle='#c9a043';g.font='600 20px Inter,Arial';g.fillText('Antec',22,72);
   g.font='800 96px Inter,Arial';g.fillText('MEGA',22,170);
   g.fillStyle='#f1f1ee';g.font='800 56px Inter,Arial';g.fillText('1000W',282,176);
   g.font='500 20px Inter,Arial';g.fillText('Full Modular Power Supply',248,210);
   g.fillStyle='#c9a043';g.font='600 16px Inter,Arial';g.fillText('ATX 3.1 | PCIe 5.1',24,200);
   g.strokeStyle='#c9a043';g.lineWidth=3;g.strokeRect(440,200,44,58);g.font='800 22px Inter,Arial';g.fillText('80',448,226);g.font='700 10px Inter,Arial';g.fillText('PLUS',449,242);g.fillText('GOLD',449,254)});
 lbl.wrapS=THREE.RepeatWrapping;lbl.repeat.x=-1;lbl.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
 M.psuLabel=std(0xffffff,.5,.1,{map:lbl});M.psuBody=std(lin('#2b2c30'),.55,.35);}
const py0=FUENTE[0],py1=py0+86,px0=X-140,pz=FUENTE[1],pz0=pz-75,pz1=pz+75;   // ancho 150 y alto 86 (norma ATX); largo 140 mm
B(px0,X+.5,py0,py1,pz-75,pz+75,M.psuBody,'psu');
B(px0+6,X-6,py0+6,py1-6,pz+75,pz+75.4,M.psuLabel,'psu');
B(X+.5,X+1,py0+6,py1-6,pz-71,pz+5,M.honey,'psu');
B(X+.5,X+5,py0+50,py1-12,pz+15,pz+39,M.plastic,'psu');B(X+5,X+6,py0+54,py1-16,pz+19,pz+35,M.chip,'psu');
// panel modular del frente: dos filas de conectores negros (según la foto)
Inst(new THREE.BoxGeometry(1.6,9,18),M.chip,'psu',[-50,-28,-6,16,38,60].flatMap(z=>[[px0-.8,py0+62,pz+z],[px0-.8,py0+40,pz+z]]));
Fan(64,'psu',V(X-70,py0-1,pz),'-y',7);
