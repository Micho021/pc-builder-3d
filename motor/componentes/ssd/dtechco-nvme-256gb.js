//@@pieza ssd/dtechco-nvme-256gb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ssd","nombre":"DTECHCO M.2 NVMe 256 GB","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280 (ficha de Mundo Tech: «SSD DTechCo M.2 NVMe PCIe formato 2280 de 256GB»)"},"fuentes":["https://mundotechcolombia.com/producto/discos-solidos-nvme-pcie-256gb/"],"fotos":["refs/productos/ssd-dtechco-nvme-256gb/mundotech-1.webp"],"detalle":{"brand":"DTechCo","model":"SOLID STATE DRIVE","cap":"256GB","etiqueta":"dtechco","labelLeftBg":"#451f80","labelBg":"#f7f8fa","labelFg":"#13151b"}}
// ══ SSD DTECHCO M.2 NVMe 256 GB (M.2 2280) según la foto de Mundo Tech Colombia (refs/productos/ssd-dtechco-nvme-256gb/mundotech-1.webp):
//    placa negra, contactos dorados en un extremo y una etiqueta que tapa casi todo el largo (de ~6 a ~76 mm desde los contactos, medido sobre la foto).
//    En la etiqueta: arriba a la izquierda un bloque morado (#451f80, color tomado de la foto) con el logo «DTechCo» en blanco; debajo, código de barras
//    y número de serie; a la derecha, en blanco, «SOLID STATE DRIVE / M.2 NVME 2280 256GB», código de barras y «MADE IN CHINA».
//    Aproximado: tamaño del bloque morado (~44 % del largo de la etiqueta, ~45 % del alto), tipografía del logo y códigos de barras (hechos por código).
//    Va en el M.2 de la board (M2).
{const ssdTex=canvasTex(640,176,(g,w,h)=>{
  g.fillStyle='#101114';g.fillRect(0,0,w,h);
  g.save();g.translate(w,h);g.rotate(Math.PI);   // la foto tiene los contactos a la izquierda; en la escena van a la derecha del lienzo: se gira 180°
  g.fillStyle='#c9a24a';for(let i=0;i<12;i++)g.fillRect(0,8+i*13.5,36,9);   // contactos dorados
  const x0=52,x1=608,y0=8,y1=h-8,lw=x1-x0,px=x0+lw*.44,py=y0+(y1-y0)*.45;
  g.fillStyle='#f7f8fa';g.fillRect(x0,y0,lw,y1-y0);                     // etiqueta blanca
  g.fillStyle='#451f80';g.fillRect(x0,y0,px-x0,py-y0);                  // bloque morado con el logo
  g.fillStyle='#ffffff';g.font='italic 700 46px Georgia,serif';g.textBaseline='middle';g.fillText('DTechCo',x0+18,(y0+py)/2+2);
  const barras=(bx,by,bw,bh,s)=>{let r=s;for(let x=bx;x<bx+bw;){r=(r*9301+49297)%233280;const a=1+(r%4);g.fillStyle='#13151b';g.fillRect(x,by,a,bh);x+=a+1+(r%3)}};
  barras(x0+12,py+10,px-x0-30,y1-py-38,7);g.fillStyle='#13151b';g.font='500 13px Arial';g.fillText('S/N:DTPVN2562505040',x0+12,y1-14);
  g.font='500 24px Arial';g.fillText('SOLID STATE DRIVE',px+24,y0+24);g.fillText('M.2 NVME 2280 256GB',px+24,y0+52);
  barras(px+24,y0+70,lw*.5,40,3);g.font='500 14px Arial';g.fillText('7 709657 128459',px+24,y0+124);g.fillText('MADE IN CHINA',x1-140,y1-14);
  g.restore()});
 ssdTex.wrapS=THREE.RepeatWrapping;ssdTex.repeat.x=-1;ssdTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
 M.ssd=std(0xffffff,.45,.1,{map:ssdTex});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.5,M.gpuPcb,'ssd');B(M2[0]+1,M2[0]+79,M2[1]-10,M2[1]+10,zb+2.5,zb+3.4,M.ssd,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
