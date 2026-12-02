//@@pieza gabinete/gamemax-defender-mesh — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"gabinete","nombre":"GameMax Defender Mesh (Defender MB)","medidasMm":{"fondo":415,"ancho":210,"alto":435,"fuente":"ficha de Newegg: (L) 415 × (W) 210 × (H) 435 mm"},"boards":["Micro-ATX","ITX"],"graficaMaxMm":410,"disipadorMaxMm":165,"fuenteMaxMm":265,"fuentes":["https://www.newegg.com/gamemax-micro-atx-front-panel-abs-mesh-top-panel-metal-cover-side-panel-left-tempered-glass-right-metal-cover-computer-case-black-defender-mb/p/N82E16811445056"],"fotos":["refs/productos/gabinete-gamemax-defender-mesh/01.jpg","refs/productos/gabinete-gamemax-defender-mesh/02.jpg","refs/productos/gabinete-gamemax-defender-mesh/04.jpg","refs/productos/gabinete-gamemax-defender-mesh/07.jpg","refs/productos/gabinete-gamemax-defender-mesh/09.jpg","refs/productos/gabinete-gamemax-defender-mesh/10.jpg","refs/productos/gabinete-gamemax-defender-mesh/11.jpg"],"anclas":{"OFF":[21,4.5,-0.2],"FUENTE":[-197.5,-7],"ranuras":4},"panel":"vidrio templado (izquierdo)"}
// ══ GABINETE GameMax Defender Mesh (modelo Defender MB): 415 (fondo) × 210 (ancho) × 435 (alto) mm, frente de malla (ABS + malla), techo de
//    metal perforado, lateral izquierdo de vidrio templado y derecho de chapa, 4 ventiladores ARGB de 120 mm incluidos (3 al frente, 1 atrás),
//    Micro-ATX/ITX, gráfica hasta 410 mm, disipador hasta 165 mm, fuente hasta 265 mm — todo de la ficha de Newegg.
//    Forma según las fotos de Newegg (refs/productos/gabinete-gamemax-defender-mesh/): frente con marco negro y malla de arriba abajo, con los
//    3 ventiladores de anillo ARGB detrás; vidrio de arriba abajo en el lado izquierdo (se ve la cubierta de la fuente con «GAMEMAX»); techo
//    perforado con los puertos y botones al frente; lado derecho liso con una franja perforada cerca del frente; 4 ranuras y ventilador ARGB atrás;
//    patas rectangulares en las esquinas.
//    Aproximado (medido sobre las fotos, no en la ficha): alto de la cubierta de la fuente (≈ 105 mm), alto de las patas (10 mm, dentro de los
//    435 mm), posición de los ventiladores del frente y de los puertos del techo.
//    Frente = -x, vidrio = +z (izquierda del gabinete).
{const m=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#0b0b0c';g.fillRect(0,0,w,h);   // malla fina: agujeros transparentes en tresbolillo (frente, foto 02)
   for(let y=5,r=0;y<h;y+=9,r++)for(let x=(r%2?9:4.5);x<w;x+=9){g.clearRect(x-3,y-3,6,6)}},[7,8]);
 M.gmMesh=std(0xffffff,.75,.25,{map:m,transparent:true,alphaTest:.5,side:THREE.DoubleSide,envMapIntensity:.4});
 const p=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1b1c1f';g.fillRect(0,0,w,h);g.fillStyle='#040405';
   for(let y=5;y<h;y+=10)for(let x=5+((y/10|0)%2)*5;x<w;x+=10){g.beginPath();g.arc(x,y,3,0,7);g.fill()}},[3,2]);   // techo y franja derecha perforados (fotos 04, 05 y 11)
 M.gmPerf=std(0xffffff,.65,.35,{map:p});
 const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.translate(512,0);g.scale(-1,1);   // en espejo: el armado está reflejado
   g.fillStyle='#8e9196';g.font='700 56px Arial';g.textAlign='center';g.fillText('GAMEMAX',256,68)});
 M.gmLogo=new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.6});}
const OFF=new THREE.Vector3(21,4.5,-.2);inside.position.copy(OFF);   // la pared trasera (X=186,5 de la board) queda en CX; misma distancia al techo y al lateral derecho que en las otras cajas
const CX=207.5,CY=212.5,CZ=105,t=1.2,shY=-107.5;   // CY: 425 mm de cuerpo + 10 mm de patas = 435 mm de la ficha
const F=-CY-10;   // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const GLASS=new THREE.MeshStandardMaterial({color:0x0e1013,transparent:true,opacity:.1,roughness:.05,metalness:0,envMapIntensity:.25,depthWrite:false});
B(-CX,CX,-CY,CY,-CZ,-CZ+t,M.shell,'case');                       // lateral derecho (chapa), detrás de la board
B(-CX+20,-CX+60,-CY+60,CY-60,-CZ-.4,-CZ,M.gmPerf,'case');        // su franja perforada cerca del frente (foto 11)
B(-CX,CX,-CY,-CY+t,-CZ,CZ,M.shell,'case');                       // piso
B(-CX,CX,CY-t,CY,-CZ,CZ,M.shell,'case');                         // techo
B(-CX+40,CX-12,CY,CY+.6,-CZ+10,CZ-10,M.gmPerf,'case');           // techo de metal perforado (fotos 04 y 05)
// puertos y botones en el techo, al frente (fotos 04 y 05; ficha: USB 3.0 y USB 2.0; orden aproximado)
Cyl(5,1.4,M.screw,'case',V(-CX+20,CY+.8,-48),'y',24);
[[-28,M.usb],[-12,M.plastic]].forEach(([z,mt])=>B(-CX+16,-CX+24,CY,CY+.8,z-6,z+6,mt,'case'));
[8,18].forEach(z=>Cyl(2.4,1,M.plastic,'case',V(-CX+20,CY+.5,z),'y',16));
// frente: marco negro y malla de arriba abajo que deja ver los 3 ventiladores (foto 02)
B(-CX-5,-CX,-CY,-CY+12,-CZ,CZ,M.shell,'case');B(-CX-5,-CX,CY-12,CY,-CZ,CZ,M.shell,'case');
B(-CX-5,-CX,-CY,CY,-CZ,-CZ+14,M.shell,'case');B(-CX-5,-CX,-CY,CY,CZ-14,CZ,M.shell,'case');
B(-CX-3.5,-CX-2.9,-CY+12,CY-12,-CZ+14,CZ-14,M.gmMesh,'case');
// cubierta de la fuente con el logo «GAMEMAX» del lado del vidrio (fotos 07 y 08)
B(-CX+30,CX-t,shY-2,shY,-CZ+t,CZ-6,M.shell,'case');
B(-CX+30,CX-t,-CY+t,shY,CZ-8,CZ-6,M.shell,'case');
{const pl=new THREE.Mesh(new THREE.PlaneGeometry(70,13),M.gmLogo);pl.position.set(-CX+70,(shY-CY)/2,CZ-5.8);groups.case.add(pl)}
// 4 ventiladores ARGB de 120 mm (ficha): 3 al frente (aspiran) y 1 atrás (expulsa)
[125,0,-125].forEach((y,i)=>rgbFan(V(-CX+t+13,y,2),'x',V(45,0,0),.1+i*.2));
rgbFan(V(CX-t-13,133.5,30),'x',V(-45,0,0),.7);
// patas rectangulares en las esquinas (fotos 01 y 03)
[[-CX+30,-CZ+18],[-CX+30,CZ-18],[CX-30,-CZ+18],[CX-30,CZ-18]].forEach(([x,z])=>B(x-22,x+22,-CY-10,-CY,z-8,z+8,M.rubber,'case'));
// trasera: 4 ranuras de expansión (las primeras las ocupa la gráfica)
for(let i=RANURAS_GRAFICA;i<4;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-86,18,M.metal,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,22),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-74+k*14,-66+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-55,52,19,30,M.shellIn,'case');
// lateral izquierdo: vidrio templado de arriba abajo (foto 07)
{const sg=B(-CX+2,CX-2,-CY+2,CY-2,CZ-4,CZ,GLASS,'panel');sg.castShadow=false;sg.renderOrder=5}
B(CX-6,CX,-CY,CY,CZ-t,CZ,M.shell,'panel');

const FUENTE=[-197.5,-7];
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [73.5,193.5,-30,90],                                                       // ventilador trasero
  [40-20.32*3+OFF.y-9,40+OFF.y+9,-86,18],                                    // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);
B(CX-.2,CX+.4,73.5,193.5,-30,90,grilleHoles,'case');
}
