//@@pieza gabinete/diypc-diy-s05-bk — no la usa ninguna opción (se probó en la 14 y se cambió: su frente es cerrado y solo respira por ranuras en los bordes)
//@@datos {"tipo":"gabinete","nombre":"DIYPC DIY-S05-BK","medidasMm":{"fondo":413,"ancho":200,"alto":422,"fuente":"ficha de Newegg: 16.26\" × 7.87\" × 16.6\" (413 × 200 × 422 mm; Newegg no dice el orden: se toma fondo × ancho × alto, que es lo que muestran las fotos)"},"boards":["ATX","Micro-ATX","ITX"],"graficaMaxMm":370,"disipadorMaxMm":166,"fuenteMaxMm":180,"fuentes":["https://www.newegg.com/diypc-atx-mid-tower-steel-cases-black-diy-s05-bk/p/N82E16811353265"],"fotos":["refs/productos/gabinete-diypc-diy-s05-bk/01.jpg","refs/productos/gabinete-diypc-diy-s05-bk/03.jpg","refs/productos/gabinete-diypc-diy-s05-bk/04.jpg","refs/productos/gabinete-diypc-diy-s05-bk/05.jpg","refs/productos/gabinete-diypc-diy-s05-bk/06.jpg","refs/productos/gabinete-diypc-diy-s05-bk/07.jpg","refs/productos/gabinete-diypc-diy-s05-bk/09.jpg"],"anclas":{"OFF":[20,-3,-0.2],"FUENTE":[-192,-7],"ranuras":7},"panel":"acero sin ventana"}
// ══ GABINETE DIYPC DIY-S05-BK: torre ATX de acero negro, 413 (fondo) × 200 (ancho) × 422 (alto) mm (ficha de Newegg; orden de las medidas supuesto,
//    ver la ficha), 3 ventiladores de 120 mm incluidos (2 al frente, 1 atrás), lateral sin ventana, ATX/Micro-ATX/ITX, gráfica hasta 370 mm,
//    disipador hasta 166 mm, fuente hasta 180 mm, puertos arriba (1 USB 3.0, 2 USB 2.0 y audio) — todo de la ficha de Newegg.
//    Forma según las fotos de Newegg (refs/productos/gabinete-diypc-diy-s05-bk/): frente liso negro con una franja de ranuras verticales en
//    cada borde y un labio con ranuras arriba; tapa lateral con un rectángulo en relieve y una rejilla perforada hacia atrás; adentro la fuente
//    va abajo atrás sin cubierta, una jaula de discos abajo adelante y los 2 ventiladores del frente; 7 ranuras de expansión atrás.
//    Aproximado (medido sobre las fotos, no en la ficha): grosor del frente (14 mm), alto de las patas (8 mm, dentro de los 422 mm), tamaño de
//    la rejilla lateral y de la jaula de discos, posición de los puertos de arriba.
//    Frente = -x, tapa lateral = +z (izquierda del gabinete).
{const perf=canvasTex(64,512,(g,w,h)=>{g.fillStyle='#1d1e21';g.fillRect(0,0,w,h);g.fillStyle='#040405';
   for(let y=4;y<h;y+=9)g.fillRect(10,y,w-20,4)});                                  // ranuras verticales de los bordes del frente (fotos 01 y 05)
 M.s05Slots=std(0xffffff,.6,.35,{map:perf});
 const side=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1c1d20';g.fillRect(0,0,w,h);g.fillStyle='#050506';
   for(let y=5;y<h;y+=10)for(let x=5+((y/10|0)%2)*5;x<w;x+=10){g.beginPath();g.arc(x,y,3,0,7);g.fill()}},[2,2]);   // rejilla perforada de la tapa (foto 01)
 M.s05Mesh=std(0xffffff,.65,.35,{map:side});
 M.s05Front=std(new THREE.Color('#202124').convertSRGBToLinear(),.5,.45);}
const OFF=new THREE.Vector3(20,-3,-.2);inside.position.copy(OFF);   // la pared trasera (X=186,5 de la board) queda en CX; misma distancia al techo y al lateral derecho que en las otras cajas
const CX=206.5,CY=207,CZ=100,t=1.2,FR=14;   // CY: 414 mm de cuerpo + 8 mm de patas = 422 mm de la ficha
const F=-CY-8;    // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const XF=-CX+FR;  // cara interior del frente
// cuerpo de acero
B(XF,CX,-CY,CY,-CZ,-CZ+t,M.shell,'case');                       // lateral derecho, detrás de la board
B(XF,CX,-CY,-CY+t,-CZ,CZ,M.shell,'case');                       // piso
B(XF,CX,CY-t,CY,-CZ,CZ,M.shell,'case');                         // techo
B(XF,XF+t,-CY,CY,-CZ,CZ,M.shellIn,'case');                      // chapa detrás del frente
// frente: placa lisa con una franja de ranuras en cada borde y un labio con ranuras arriba (fotos 01, 03 y 05)
B(-CX,XF,-CY,CY,-CZ,CZ,M.plastic,'case');
B(-CX-.6,-CX,-CY+2,CY-14,-CZ+12,CZ-12,M.s05Front,'case');
[[-CZ+2,-CZ+11],[CZ-11,CZ-2]].forEach(([a,b])=>B(-CX-.4,-CX,-CY+3,CY-3,a,b,M.s05Slots,'case'));
for(let k=0;k<4;k++)B(-CX-.8,-CX+3,CY-13+k*3,CY-12+k*3,-CZ+12,CZ-12,M.plasticSoft,'case');   // labio de arriba con ranuras (foto 03)
// puertos y botones arriba, junto al frente (foto 05; orden aproximado): USB 3.0 azul, 2 USB 2.0, audio, encendido
{const x0=-CX+18,x1=-CX+26;
 B(x0,x1,CY,CY+.6,-60,-48,M.usb,'case');B(x0,x1,CY,CY+.6,-44,-32,M.usbW,'case');B(x0,x1,CY,CY+.6,-28,-16,M.usbW,'case');
 [0,12].forEach(z=>Cyl(3,1,M.plasticSoft,'case',V(-CX+22,CY+.5,z),'y',20));
 Cyl(6,1.4,M.plastic,'case',V(-CX+22,CY+.6,42),'y',24);Cyl(1.6,1.6,M.metal,'case',V(-CX+22,CY+1.2,42),'y',16);}
// patas bajas en las esquinas (fotos 01 y 03)
[[-CX+30,-CZ+18],[-CX+30,CZ-18],[CX-30,-CZ+18],[CX-30,CZ-18]].forEach(([x,z])=>B(x-16,x+16,-CY-8,-CY,z-8,z+8,M.rubber,'case'));
// adentro: jaula de discos abajo adelante (foto 07; tamaño aproximado) — la fuente va abajo atrás, sin cubierta
B(XF+30,XF+150,-CY+t,-CY+t+1.2,-CZ+20,CZ-30,M.shellIn,'case');
B(XF+30,XF+150,-CY+110,-CY+111.2,-CZ+20,CZ-30,M.shellIn,'case');
[XF+30,XF+150].forEach(x=>B(x,x+1.2,-CY+t,-CY+111.2,-CZ+20,CZ-30,M.shellIn,'case'));
// 2 ventiladores de 120 mm al frente (ficha; fotos 06 y 07) y 1 atrás
Fan(57,'case',V(XF+t+13,75,10),'x',7);Fan(57,'case',V(XF+t+13,-50,10),'x',7);
Fan(57,'case',V(CX-t-13,132,25),'x',7);

// 7 ranuras de expansión con tapas perforadas: las primeras las ocupa la gráfica (RANURAS_GRAFICA, lo dice la escena)
for(let i=RANURAS_GRAFICA;i<7;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-86,18,M.metal,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,22),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-74+k*14,-66+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-118,52,19,30,M.shellIn,'case');
// tapa lateral de acero sin ventana (ficha), con un rectángulo en relieve y la rejilla perforada hacia atrás (foto 01; tamaño aproximado)
B(XF,CX,-CY,CY,CZ-t,CZ,M.shell,'panel');
B(XF+40,CX-30,-CY+30,CY-30,CZ,CZ+1.2,M.shell,'panel');
B(CX-150,CX-60,-70,110,CZ+1.2,CZ+1.6,M.s05Mesh,'panel');
[[CX+5,CY-40],[CX+5,-CY+40]].forEach(([x,y])=>Cyl(5,9,M.screw,'panel',V(x,y,CZ-6),'x',24));
const PANEL_TEXTO='Tapa lateral',PANEL_INICIAL=false;   // la tapa es de acero: la página empieza sin ella para ver las piezas

const FUENTE=[-192,-7];
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [72,192,-35,85],                                                           // ventilador trasero
  [40-20.32*6+OFF.y-9,40+OFF.y+9,-86,18],                                    // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);                       // fuente
B(CX-.2,CX+.4,72,192,-35,85,grilleHoles,'case');
}
