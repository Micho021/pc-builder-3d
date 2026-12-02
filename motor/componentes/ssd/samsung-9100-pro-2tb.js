//@@pieza ssd/samsung-9100-pro-2tb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ssd","nombre":"Samsung 9100 Pro 2 TB NVMe PCIe 5.0","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280"},"fuentes":["https://tigercomputadores.com/producto/disco-ssd-2tb-samsung-9100-pro-nvme/"],"fotos":["refs/productos/opcion-7-ssd.webp"],"detalle":{"brand":"SAMSUNG","model":"9100 PRO","cap":"2 TB","labelBg":"#141516","labelFg":"#f0f0f0"}}
// ══ SSD Samsung 9100 Pro 2 TB (M.2 2280)
//    Va en el M.2 de la board (M2).
{const ssdTex=canvasTex(640,176,(g,w,h)=>{g.fillStyle='#101114';g.fillRect(0,0,w,h);g.fillStyle='#e8e9ec';g.font='600 46px Inter,Arial';g.fillText('SAMSUNG',30,64);g.font='800 40px Inter,Arial';g.fillStyle='#ffffff';g.fillText('9100 PRO',30,110);g.font='500 24px Inter,Arial';g.fillStyle='#d84a4a';g.fillText('2TB · PCIe 5.0',250,110);g.fillStyle='#4a4f58';g.fillRect(30,136,340,6);g.fillStyle='#c9a24a';for(let i=0;i<12;i++)g.fillRect(w-40,8+i*13.5,40,9)});
ssdTex.wrapS=THREE.RepeatWrapping;ssdTex.repeat.x=-1;ssdTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.ssd=std(0xffffff,.45,.1,{map:ssdTex});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.5,M.gpuPcb,'ssd');B(M2[0]+1,M2[0]+79,M2[1]-10,M2[1]+10,zb+2.5,zb+3.4,M.ssd,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
