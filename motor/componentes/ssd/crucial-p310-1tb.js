//@@pieza ssd/crucial-p310-1tb — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"ssd","nombre":"Crucial P310 1 TB NVMe (PCIe 4.0)","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280 (la etiqueta dice «2280 M.2 SSD»)"},"fuentes":["https://pcmastersbogota.com.co/producto/crucial-p310-1tb-pcie-gen4/"],"fotos":["refs/productos/ssd-crucial-p310-1tb/1.png","refs/productos/ssd-crucial-p310-1tb/3.jpg"],"detalle":{"brand":"crucial","model":"P310","cap":"1 TB","labelBg":"#0d0e10","labelFg":"#f2f2f2"}}
// ══ SSD Crucial P310 1 TB (M.2 2280), según las fotos de PC Masters (refs/productos/ssd-crucial-p310-1tb/1.png de frente, consultada el 4/12/2026):
//    PCB negra con borde gris, etiqueta negra que cubre casi todo, «crucial» con «by Micron» en blanco a la izquierda, «P310» y
//    «PCIe® Gen4 NVMe™ 2280 M.2 SSD» a la derecha, contactos dorados y media luna del tornillo. Va en el M.2 de la board (M2).
{const t=canvasTex(640,176,(g,w,h)=>{g.fillStyle='#2a2c30';g.fillRect(0,0,w,h);g.fillStyle='#0d0e10';g.fillRect(40,10,w-80,h-20);
   g.fillStyle='#f2f2f2';g.font='700 52px Inter,Arial';g.fillText('crucial',80,100);g.font='500 15px Inter,Arial';g.fillText('by Micron',150,124);
   g.font='700 34px Inter,Arial';g.fillText('P310',350,96);g.font='500 13px Inter,Arial';g.fillStyle='#c9cbd0';g.fillText('PCIe® Gen4 NVMe™ 2280 M.2 SSD',350,120);
   g.fillStyle='#c9a24a';for(let i=0;i<12;i++)g.fillRect(w-38,8+i*13.5,38,9)});
 t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;t.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
 M.ssd=std(0xffffff,.45,.1,{map:t});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.5,std(new THREE.Color('#2a2c30').convertSRGBToLinear(),.6,.1),'ssd');B(M2[0]+1,M2[0]+79,M2[1]-10,M2[1]+10,zb+2.5,zb+3.4,M.ssd,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
