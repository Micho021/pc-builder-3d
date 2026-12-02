//@@pieza ssd/kingston-nv3-1tb — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"ssd","nombre":"Kingston NV3 1 TB NVMe","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280"},"fuentes":["https://tigercomputadores.com/producto/disco-ssd-1tb-kingston-nv3-nvme/"],"fotos":["refs/productos/opcion-1-ssd.jpg"],"detalle":{"brand":"KINGSTON","model":"NV3","cap":"1 TB","labelBg":"#1e1f22","labelFg":"#f0f0f0"}}
// ══ SSD Kingston NV3 1 TB (M.2)
//    Va en el M.2 de la board (M2).
{const ssdTex=canvasTex(640,176,(g,w,h)=>{g.fillStyle='#101114';g.fillRect(0,0,w,h);g.fillStyle='#e8e9ec';g.font='600 46px Inter,Arial';g.fillText('KINGSTON',30,64);g.font='800 40px Inter,Arial';g.fillText('NV3',30,110);g.font='500 26px Inter,Arial';g.fillStyle='#b9bcc2';g.fillText('1TB · M.2 NVMe',140,110);g.fillStyle='#4a4f58';g.fillRect(30,136,340,6);g.fillStyle='#c9a24a';for(let i=0;i<12;i++)g.fillRect(w-40,8+i*13.5,40,9)});
ssdTex.wrapS=THREE.RepeatWrapping;ssdTex.repeat.x=-1;ssdTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.ssd=std(0xffffff,.45,.1,{map:ssdTex});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.5,M.gpuPcb,'ssd');B(M2[0]+1,M2[0]+79,M2[1]-10,M2[1]+10,zb+2.5,zb+3.4,M.ssd,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
