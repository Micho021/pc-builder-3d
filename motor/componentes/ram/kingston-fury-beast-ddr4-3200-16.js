//@@pieza ram/kingston-fury-beast-ddr4-3200-16 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ram","nombre":"Kingston FURY Beast 16 GB DDR4-3200 (1 módulo)","memoria":"DDR4","modulos":1,"medidasMm":{"largo":133.35,"alto":34.1,"grosor":7.2,"fuente":"Kingston: tabla de la serie FURY Beast DDR4 (133,35 × 34,1 × 7,2 mm) y hoja de datos KF432C16BB1/16"},"fuentes":["https://pcmig.com.mx/producto/memoria-kingston-fury-beast-ddr4-16gb-3200-mhz/","https://www.kingston.com/dataSheets/KF432C16BB1_16.pdf"],"fotos":["refs/productos/ram-kingston-fury-beast-ddr4-3200-16/1.jpg"],"detalle":{"h":34,"color":1118995,"accent":2236965,"rgb":false,"brand":"KINGSTON FURY BEAST"}}
// ══ RAM Kingston FURY Beast DDR4-3200 16 GB, un solo módulo: 133,35 × 34,1 × 7,2 mm (Kingston).
//    Según la foto de PCMIG (refs/productos/ram-kingston-fury-beast-ddr4-3200-16/1.jpg): disipador negro mate de dos piezas,
//    la de la izquierda con el logo «FURY» grande y la de la derecha con un corte en diagonal y «BEAST»; sin luces.
//    Va en la primera ranura de RAM_X (con un solo módulo, la ranura exacta la dice el manual de la placa: aproximado).
{const t=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#111214';g.fillRect(0,0,w,h);
   g.fillStyle='#1c1d21';g.beginPath();g.moveTo(w*.55,0);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(w*.48,h);g.fill();   // pieza derecha con corte en diagonal
   g.strokeStyle='#2c2e33';g.lineWidth=4;g.beginPath();g.moveTo(w*.55,0);g.lineTo(w*.48,h);g.stroke();
   g.save();g.translate(w,0);g.scale(-1,1);   // el armado está reflejado: el texto va en espejo
   g.fillStyle='#d5d7dc';g.font='italic 900 120px Inter,Arial';g.fillText('FURY',w*.06,h*.72);
   g.font='italic 600 40px Inter,Arial';g.fillStyle='#9a9da4';g.fillText('BEAST',w*.78,h*.4);g.restore();speckle(g,w,h,3000,.08,19)});
 M.fury=std(0xffffff,.55,.35,{map:t});M.furyTop=std(0x0f1012,.5,.4);}
{const x=RAM_X[0];
 B(x-.65,x+.65,56.3,189.6,zb+8,zb+38,M.pcb,'ram');
 B(x-3.6,x-.65,57,189,zb+10,zb+42.1,M.fury,'ram');B(x+.65,x+3.6,57,189,zb+10,zb+42.1,M.fury,'ram');
 B(x-3.6,x+3.6,57,189,zb+42.1,zb+42.6,M.furyTop,'ram');}
