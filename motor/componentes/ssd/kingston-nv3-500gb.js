//@@pieza ssd/kingston-nv3-500gb — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"ssd","nombre":"Kingston NV3 500 GB NVMe (PCIe 4.0, SNV3S/500G)","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280 (Cometware: «M.2 2280»)"},"fuentes":["https://cometware.com/tienda/kingston-500gb-nv3-5000-3000mb-s-pcie-4-0/"],"fotos":["refs/productos/ssd-kingston-nv3-500gb/1.webp"],"fotosNota":"la foto de Cometware muestra PCB azul y etiqueta blanca, distinta del NV3 de 1 TB de la biblioteca (etiqueta negra, otra foto y otra tienda)","detalle":{"brand":"Kingston","model":"NV3","cap":"500GB","labelBg":"#f4f4f2","labelFg":"#1b1b1b","pcb":"#1f4f9c"}}
// ══ SSD Kingston NV3 500 GB (M.2 2280), según la foto de Cometware (refs/productos/ssd-kingston-nv3-500gb/1.webp, consultada el 4/12/2026):
//    PCB azul, etiqueta blanca desde la media luna del tornillo hasta cerca de los contactos con «Kingston» y su logo azul, «NV3»,
//    «PCIe 4.0 NVMe M.2», «WARRANTY VOID IF REMOVED», «500GB» y los sellos de certificación (simplificados). Va en el M.2 de la board (M2).
{const t=canvasTex(640,176,(g,w,h)=>{g.fillStyle='#1f4f9c';g.fillRect(0,0,w,h);
   g.fillStyle='#f4f4f2';g.fillRect(30,14,w*.82-30,h-30);
   g.fillStyle='#1b1b1b';g.font='700 30px Georgia,serif';g.fillText('Kingston',44,56);g.fillStyle='#2f78c8';g.beginPath();g.arc(196,46,12,0,7);g.fill();
   g.fillStyle='#1b1b1b';g.font='500 14px Inter,Arial';g.fillText('WARRANTY VOID IF REMOVED',212,44);
   g.font='400 30px Inter,Arial';g.fillText('NV3',44,96);g.font='500 15px Inter,Arial';g.fillText('PCIe 4.0 NVMe M.2',44,118);
   g.font='700 30px Inter,Arial';g.fillText('500',400,66);g.font='500 18px Inter,Arial';g.fillText('GB',458,66);
   g.font='800 22px Inter,Arial';g.fillText('CE  UK CA',44,152);g.font='italic 800 18px Inter,Arial';g.fillText('nvm',230,140);
   g.fillStyle='#c9a24a';for(let i=0;i<12;i++)g.fillRect(w-38,8+i*13.5,38,9)});
 t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;t.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
 M.ssd=std(0xffffff,.45,.1,{map:t});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.5,std(new THREE.Color('#1f4f9c').convertSRGBToLinear(),.55,.1),'ssd');B(M2[0]+1,M2[0]+79,M2[1]-10,M2[1]+10,zb+2.5,zb+3.4,M.ssd,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
