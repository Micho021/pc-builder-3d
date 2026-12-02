//@@pieza fuente/xpg-pylon-550 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"fuente","nombre":"XPG PYLON 550W 80 Plus Bronze","formato":"ATX","medidasMm":{"ancho":150,"alto":86,"largo":140,"fuente":"ficha de XPG: 140 × 150 × 86 mm (Tom's Hardware da 85 mm de alto)"},"fuentes":["https://pcmig.com.mx/producto/fuente-de-poder-xpg-pylon-550w-80-plus-bronze-24-pin-atx-120mm/","https://www.xpg.com/en/xpg/670?tab=spec","https://www.tomshardware.com/reviews/xpg-pylon-550w-power-supply-review"],"fotos":["refs/productos/fuente-xpg-pylon-550/1.png","refs/productos/fuente-xpg-pylon-550/2.png","refs/productos/fuente-xpg-pylon-550/3.png"],"detalle":{"L":140,"brand":"XPG PYLON","watt":"550 W","cert":"80 Plus Bronze","amps":45.5,"modular":false}}
// ══ FUENTE XPG PYLON 550W: 150 (ancho) × 86 (alto) × 140 (largo) mm (ficha de XPG), cables fijos (no modular, Tom's Hardware),
//    ventilador de 120 mm. Según las fotos de PCMIG (refs/productos/fuente-xpg-pylon-550/): caja negra mate, rejilla con
//    el ventilador en una cara grande, «PYLON» grande en gris en el costado y el logo XPG; los cables salen por una funda negra.
//    +12 V: 45,5 A (tabla de Tom's Hardware).
//    Va en la bahía del gabinete: FUENTE = [y del piso de la fuente, z del centro]. Define py0, py1, px0, pz0 y pz1.
{const t=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#141517';g.fillRect(0,0,w,h);speckle(g,w,h,3000,.08,23);
  g.save();g.translate(w,0);g.scale(-1,1);g.fillStyle='#8c8f96';g.font='300 84px Inter,Arial';g.fillText('PYLON',w*.3,h*.68);g.font='italic 800 30px Inter,Arial';g.fillStyle='#c9ccd2';g.fillText('XPG',w*.08,h*.3);g.restore()});
 M.pylon=std(0xffffff,.6,.2,{map:t});}
const py0=FUENTE[0],py1=py0+86,px0=X-140,pz=FUENTE[1],pz0=pz-75,pz1=pz+75;   // ancho 150 y alto 86 (ficha); largo 140 mm
B(px0,X+.5,py0,py1,pz-75,pz+75,M.shell,'psu');
B(px0+6,X-6,py0+6,py1-6,pz+75,pz+75.4,M.pylon,'psu');                     // costado con «PYLON» (hacia el vidrio)
B(X+.5,X+1,py0+6,py1-6,pz-71,pz+5,M.honey,'psu');                         // rejilla trasera
B(X+.5,X+5,py0+50,py1-12,pz+15,pz+39,M.plastic,'psu');B(X+5,X+6,py0+54,py1-16,pz+19,pz+35,M.chip,'psu');   // toma de corriente
B(X+.5,X+5,py0+30,py0+44,pz+45,pz+57,std(0x8a1d1d,.5,.1),'psu');          // interruptor
Fan(58,'psu',V(X-70,py0-1,pz),'-y',7);                                    // ventilador de 120 mm hacia abajo
Cyl(9,14,M.sleeve,'psu',V(px0-6,py0+50,pz),'x',20);                       // funda de los cables fijos
