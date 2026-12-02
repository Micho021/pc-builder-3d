//@@pieza ssd/patriot-p300-512gb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ssd","nombre":"Patriot P300 512 GB NVMe","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280"},"fuentes":["https://speedlogic.com.co/tienda/unidades-ssd/m-2-nvme/unidad-de-estado-solido-m-2-512gb-patriot-p300-pcle-gen-3x4-1700-x-1100/"],"fotos":["refs/productos/opcion-2-ssd.png","refs/productos/opcion-3-ssd.png","refs/productos/opcion-4-ssd.png"],"detalle":{"brand":"PATRIOT","model":"P300","cap":"512 GB","labelBg":"#f3f3f1","labelFg":"#111111"}}
// ══ SSD Patriot P300 512 GB (M.2 2280)
//    Va en el M.2 de la board (M2).
{// SSD Patriot P300 según su foto (refs/productos/opcion-2-ssd.*): PCB negra con etiqueta blanca «PATRIOT P300»
const ssdTex=canvasTex(640,176,(g,w,h)=>{g.fillStyle='#101114';g.fillRect(0,0,w,h);g.fillStyle='#f3f3f1';g.fillRect(70,14,w-140,h-28);g.fillStyle='#111';g.font='italic 900 40px Inter,Arial';g.fillText('PATRIOT',92,62);g.font='700 28px Inter,Arial';g.fillText('P300',92,102);g.font='500 18px Inter,Arial';g.fillText('PCIe Gen3 x4 M.2 2280',92,138);g.fillStyle='#c9a24a';for(let i=0;i<12;i++)g.fillRect(w-40,8+i*13.5,40,9)});
ssdTex.wrapS=THREE.RepeatWrapping;ssdTex.repeat.x=-1;ssdTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.ssd=std(0xffffff,.45,.1,{map:ssdTex});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.5,M.gpuPcb,'ssd');B(M2[0]+1,M2[0]+79,M2[1]-10,M2[1]+10,zb+2.5,zb+3.4,M.ssd,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
