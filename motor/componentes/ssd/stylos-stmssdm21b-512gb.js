//@@pieza ssd/stylos-stmssdm21b-512gb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ssd","nombre":"Stylos NV2 512 GB NVMe (STMSSDM21B)","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280 (la foto de la caja dice «M.2 2280»)"},"fuentes":["https://www.cyberpuerta.mx/Computo-Hardware/Discos-Duros-SSD-NAS/SSD/SSD-Stylos-STMSSDM21B-NVMe-512GB-M-2-PCI-Express-3-0-2500-MB-s-Escritura-3000-MB-s-Lectura.html"],"fotos":["refs/productos/ssd-stylos-stmssdm21b-512gb/1.png","refs/productos/ssd-stylos-stmssdm21b-512gb/2.png","refs/productos/ssd-stylos-stmssdm21b-512gb/3.png"],"detalle":{"brand":"Stylos","model":"NV2","cap":"512GB","labelBg":"#f4f4f2","labelFg":"#16171a"}}
// ══ SSD Stylos NV2 512 GB (M.2 2280, PCIe 3.0) según las fotos de Cyberpuerta (refs/productos/ssd-stylos-stmssdm21b-512gb/):
//    placa negra, etiqueta blanca casi del largo de la placa con el logo de Stylos, «NV2» grande y una franja de colores
//    (rojo, naranja, amarillo, verde, azul) al borde. Va en el M.2 de la board (M2).
{const t=canvasTex(640,176,(g,w,h)=>{g.fillStyle='#f4f4f2';g.fillRect(0,0,w,h);
  ['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(w*.86,i*h/6,w*.14,h/6)});   // franja de colores
  g.fillStyle='#16171a';g.font='800 72px Inter,Arial';g.fillText('NV2',30,140);g.font='600 34px Inter,Arial';g.fillStyle='#d23b3b';g.fillText('Stylos',30,52);
  g.fillStyle='#4a4d53';g.font='500 24px Inter,Arial';g.fillText('PCIe 3.0 NVMe M.2 · 512GB',200,140)});
 t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;t.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
 M.ssdStylos=std(0xffffff,.5,.05,{map:t});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.5,M.gpuPcb,'ssd');B(M2[0]+3,M2[0]+76,M2[1]-10,M2[1]+10,zb+2.5,zb+3.3,M.ssdStylos,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
