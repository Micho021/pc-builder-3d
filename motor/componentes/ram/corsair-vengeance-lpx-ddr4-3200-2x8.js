//@@pieza ram/corsair-vengeance-lpx-ddr4-3200-2x8 — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"ram","nombre":"Corsair Vengeance LPX 16 GB (2×8) DDR4-3200 CL16 (CMK16GX4M2D3200C16)","memoria":"DDR4","modulos":2,"medidasMm":{"largo":133.35,"alto":34,"fuente":"largo DIMM estándar; alto aproximado (≈ 34 mm), de la proporción de la foto V01 de Newegg"},"fuentes":["https://www.newegg.com/corsair-vengeance-lpx-16gb-ddr4-3200-cas-latency-cl16-desktop-memory-black/p/N82E16820236196"],"fotos":["refs/productos/ram-corsair-vengeance-lpx-ddr4-3200-2x8/V01.jpg","refs/productos/ram-corsair-vengeance-lpx-ddr4-3200-2x8/V02.jpg","refs/productos/ram-corsair-vengeance-lpx-ddr4-3200-2x8/V04.jpg"],"detalle":{"h":34,"color":1250068,"accent":1250068,"rgb":false,"brand":"VENGEANCE LPX","peine":true,"lpx":true}}
// ══ RAM Corsair Vengeance LPX 2 × 8 GB en A2 y B2, sin luces.
//    Según las fotos de Newegg (refs/productos/ram-corsair-vengeance-lpx-ddr4-3200-2x8/): disipador de aluminio negro de perfil bajo,
//    borde de arriba en «peine» (dientes rectangulares a lo largo), placa en ángulo al centro con «VENGEANCE» amarillo y «LPX» blanco,
//    «DDR4» chico debajo; abajo asoma la placa verde con los contactos dorados. Alto (≈ 34 mm) y número de dientes: aproximados, de la foto V01.
//    Va en las ranuras RAM_X de la board.
{const lpxTex=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#111214';g.fillRect(0,0,w,h);const r=rng(17);for(let i=0;i<900;i++){const v=26+r()*26|0;g.strokeStyle=`rgba(${v},${v},${v},.35)`;g.lineWidth=1;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  // placa central en ángulo (trapecio), como en la foto V01
  g.fillStyle='#1b1c1f';g.beginPath();g.moveTo(w*.36,h*.1);g.lineTo(w*.66,h*.1);g.lineTo(w*.62,h*.62);g.lineTo(w*.4,h*.62);g.closePath();g.fill();
  g.strokeStyle='#2c2d31';g.lineWidth=3;g.stroke();
  g.textAlign='center';g.fillStyle='#f5d31a';g.font='italic 800 52px Inter,Arial';g.fillText('VENGEANCE',w*.51,h*.36);
  g.fillStyle='#e9e9ea';g.font='700 26px Inter,Arial';g.fillText('LPX',w*.51,h*.52);g.fillStyle='#c9cacd';g.font='600 22px Inter,Arial';g.fillText('DDR4',w*.51,h*.78)});
lpxTex.wrapS=THREE.RepeatWrapping;lpxTex.repeat.x=-1;lpxTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.dimmLPX=std(0xffffff,.42,.6,{map:lpxTex});M.dimmLPXtop=std(0x16171a,.4,.65);}
RAM_X.forEach(x=>{B(x-.8,x+.8,56.3,189.6,zb+8,zb+38,M.pcb,'ram');
  B(x-3.2,x-.8,57,189,zb+12,zb+37,M.dimmLPX,'ram');B(x+.8,x+3.2,57,189,zb+12,zb+37,M.dimmLPX,'ram');
  B(x-3.2,x+3.2,57,189,zb+37,zb+38.5,M.dimmLPXtop,'ram');
  // «peine» de arriba: dientes de ≈ 5 mm con huecos de ≈ 3 mm (cuenta aproximada, de la foto V01)
  for(let y=58;y+5<=188;y+=8)B(x-3.2,x+3.2,y,y+5,zb+38.5,zb+42,M.dimmLPXtop,'ram');});
