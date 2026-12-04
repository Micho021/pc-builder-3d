//@@pieza fuente/thermaltake-smart-500w — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"fuente","nombre":"Thermaltake Smart 500W 80 Plus White (no modular)","formato":"ATX","medidasMm":{"ancho":150,"alto":86,"largo":140,"fuente":"Memory Express y AvaDirect: 86 × 150 × 140 mm (cada tienda nombra los lados distinto; J&B Hi-Fi: 150 de ancho, 86 de alto, 140 de fondo)"},"fuentes":["https://pcmastersbogota.com.co/producto/thermaltake-smart-80p-white-500w/","https://www.memoryexpress.com/Products/MX64839","https://jbhifi.com.au/products/thermaltake-500w-psu-80"],"fotos":["refs/productos/fuente-thermaltake-smart-500w/1.jpg","refs/productos/fuente-thermaltake-smart-500w/2.jpg"],"fotosNota":"los amperios de +12 V no se encontraron en una fuente leíble: el visor de detalle no los muestra","detalle":{"L":140,"brand":"Thermaltake","watt":"500 W","cert":"80 Plus White","modular":false}}
// ══ FUENTE Thermaltake Smart 500W: 150 (ancho) × 86 (alto) × 140 (largo) mm, cables fijos (no modular), ventilador de 120 mm.
//    Según las fotos de PC Masters (refs/productos/fuente-thermaltake-smart-500w/, consultada el 4/12/2026): caja negra, rejilla de
//    alambre negra sobre el ventilador, costado con una franja blanca arriba (logo Thermaltake y «SMART SERIES») y abajo negro con el
//    sello «80 PLUS» y «SMART 500W» en blanco; los cables salen por una funda negra trenzada.
//    Va en la bahía del gabinete: FUENTE = [y del piso de la fuente, z del centro]. Define py0, py1, px0, pz0 y pz1.
{const t=canvasTex(560,344,(g,w,h)=>{g.fillStyle='#121315';g.fillRect(0,0,w,h);g.save();g.translate(w,0);g.scale(-1,1);
  g.fillStyle='#f4f4f4';g.fillRect(0,0,w,h*.36);
  g.fillStyle='#141414';g.beginPath();g.arc(42,62,20,0,7);g.fill();g.fillStyle='#f4f4f4';g.font='800 20px Inter,Arial';g.textAlign='center';g.fillText('Tt',42,69);
  g.textAlign='left';g.fillStyle='#141414';g.font='italic 800 34px Inter,Arial';g.fillText('Thermaltake',72,72);
  g.font='500 24px Inter,Arial';g.fillText('SMART SERIES',w-200,60);g.font='500 11px Inter,Arial';g.fillText('POWER SUPPLY',w-120,80);
  g.strokeStyle='#e8e8e8';g.lineWidth=2;g.strokeRect(24,h*.62,40,62);g.fillStyle='#e8e8e8';g.font='700 18px Inter,Arial';g.textAlign='center';g.fillText('80',44,h*.62+28);g.font='600 9px Inter,Arial';g.fillText('PLUS',44,h*.62+46);
  g.textAlign='left';g.font='300 64px Inter,Arial';g.fillText('SMART',76,h*.83);g.font='800 64px Inter,Arial';g.fillText('500W',318,h*.83);g.restore()});
 M.ttSmart=std(0xffffff,.55,.2,{map:t});}
const py0=FUENTE[0],py1=py0+86,px0=X-140,pz=FUENTE[1],pz0=pz-75,pz1=pz+75;   // ancho 150 y alto 86; largo 140 mm
B(px0,X+.5,py0,py1,pz-75,pz+75,M.shell,'psu');
B(px0+2,X-2,py0+2,py1-2,pz+75,pz+75.4,M.ttSmart,'psu');                   // costado con la etiqueta (hacia el vidrio)
B(X+.5,X+1,py0+6,py1-6,pz-71,pz+5,M.honey,'psu');                         // rejilla trasera
B(X+.5,X+5,py0+50,py1-12,pz+15,pz+39,M.plastic,'psu');B(X+5,X+6,py0+54,py1-16,pz+19,pz+35,M.chip,'psu');   // toma de corriente
B(X+.5,X+5,py0+30,py0+44,pz+45,pz+57,M.plastic,'psu');                    // interruptor
Fan(58,'psu',V(X-70,py0-1,pz),'-y',7);                                    // ventilador de 120 mm hacia abajo
// rejilla de alambre negra sobre el ventilador (anillos y una cruz)
{const wire=std(0x0c0d0f,.5,.4);[14,26,38,50,58].forEach(r=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.7,6,48),wire);m.rotation.x=Math.PI/2;m.position.set(X-70,py0-2.5,pz);groups.psu.add(m)});
 B(X-129,X-11,py0-3.2,py0-1.8,pz-.6,pz+.6,wire,'psu');B(X-70.6,X-69.4,py0-3.2,py0-1.8,pz-59,pz+59,wire,'psu')}
Cyl(9,14,M.sleeve,'psu',V(px0-6,py0+50,pz),'x',20);                       // funda de los cables fijos
