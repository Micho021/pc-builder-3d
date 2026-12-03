//@@pieza gabinete/cougar-airface-pure-pro — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gabinete","nombre":"Cougar Airface Pure Pro (negro, vidrio templado + 4 ARGB)","medidasMm":{"fondo":375,"ancho":220,"alto":460,"fuente":"ficha de Speed Logic: 220 × 460 × 375 mm (igual en e-catalog y Cowcotland)"},"boards":["ATX","Micro-ATX","ITX"],"graficaMaxMm":320,"disipadorMaxMm":175,"fuenteMaxMm":160,"fuentes":["https://speedlogic.com.co/tienda/cajas/caja-cougar-airface-pure-pro-negra-v-t-4argb-negra/","https://e-catalog.com/COUGAR-AIRFACE-PURE-PRO-BLACK.htm"],"fotos":["refs/productos/gabinete-cougar-airface-pure-pro/1.jpg","refs/productos/gabinete-cougar-airface-pure-pro/2.jpg","refs/productos/gabinete-cougar-airface-pure-pro/3.jpg","refs/productos/gabinete-cougar-airface-pure-pro/4.jpg","refs/productos/gabinete-cougar-airface-pure-pro/5.jpg"],"anclas":{"OFF":[1,17,-5.2],"FUENTE":[-232,-7],"ranuras":7},"panel":"vidrio templado (izquierdo)"}
// ══ GABINETE Cougar Airface Pure Pro: 375 (fondo) × 220 (ancho) × 460 (alto) mm, mid tower ATX/Micro-ATX/ITX, 7 ranuras, gráfica hasta 320 mm,
//    disipador hasta 175 mm, fuente hasta 160 mm, 4 ventiladores ARGB PWM de 120 mm incluidos (3 al frente, 1 atrás), puertos USB-C 3.2 Gen 2,
//    2 USB-A 3.0, audio y botón RGB — todo de la ficha de Speed Logic.
//    Forma según las 5 fotos de Speed Logic (refs/productos/gabinete-cougar-airface-pure-pro/): frente de malla fina de arriba abajo con un marco
//    acanalado (aletas verticales a los dos lados) y los 3 ventiladores ARGB detrás; techo de malla; vidrio de arriba abajo en el lado izquierdo;
//    cubierta de la fuente con aberturas; puertos en la franja de abajo del lado del vidrio, cerca del frente (fotos 1 y 4); patas redondas.
//    Aproximado (medido sobre las fotos, no en la ficha): alto de la cubierta de la fuente (≈ 100 mm), patas (10 mm, dentro de los 460 mm),
//    número de aletas del marco y orden de los puertos.
//    Frente = -x, vidrio = +z (izquierda del gabinete).
{const m=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#0b0b0c';g.fillRect(0,0,w,h);   // malla fina del frente y del techo (fotos 2 y 3)
   for(let y=4,r=0;y<h;y+=7,r++)for(let x=(r%2?7:3.5);x<w;x+=7){g.clearRect(x-2.4,y-2.4,4.8,4.8)}},[7,8]);
 M.cgMesh=std(0xffffff,.75,.25,{map:m,transparent:true,alphaTest:.5,side:THREE.DoubleSide,envMapIntensity:.4});
 const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.translate(512,0);g.scale(-1,1);   // en espejo: el armado está reflejado
   g.fillStyle='#7d8086';g.font='700 50px Arial';g.textAlign='center';g.fillText('COUGAR',256,64)});
 M.cgLogo=new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.6});}
const OFF=new THREE.Vector3(1,17,-5.2);inside.position.copy(OFF);   // la pared trasera (X=186,5 de la board) queda en CX; misma distancia al techo y al lateral derecho que en las otras cajas
const CX=187.5,CY=225,CZ=110,t=1.2,shY=-125;   // CY: 450 mm de cuerpo + 10 mm de patas = 460 mm de la ficha
const F=-CY-10;   // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const GLASS=new THREE.MeshStandardMaterial({color:0x0e1013,transparent:true,opacity:.1,roughness:.05,metalness:0,envMapIntensity:.25,depthWrite:false});
B(-CX,CX,-CY,CY,-CZ,-CZ+t,M.shell,'case');                       // lateral derecho (chapa), detrás de la board
B(-CX,CX,-CY,-CY+t,-CZ,CZ,M.shell,'case');                       // piso
B(-CX,CX,CY-t,CY,-CZ,CZ,M.shell,'case');                         // techo
B(-CX+30,CX-20,CY,CY+.6,-CZ+14,CZ-14,M.cgMesh,'case');           // malla del techo (foto 2)
// frente: marco negro con aletas verticales a los lados (marco acanalado) y malla de arriba abajo (fotos 1 a 3)
B(-CX-6,-CX,-CY,-CY+10,-CZ,CZ,M.shell,'case');B(-CX-6,-CX,CY-10,CY,-CZ,CZ,M.shell,'case');
B(-CX-6,-CX,-CY,CY,-CZ,-CZ+12,M.shell,'case');B(-CX-6,-CX,-CY,CY,CZ-12,CZ,M.shell,'case');
for(let k=0;k<4;k++){const d=2+k*2.6;[[-CZ+d,-CZ+d+1.2],[CZ-d-1.2,CZ-d]].forEach(([z0,z1])=>B(-CX-9,-CX-6,-CY+14,CY-14,z0,z1,M.shell,'case'))}
B(-CX-4.5,-CX-3.9,-CY+10,CY-10,-CZ+12,CZ-12,M.cgMesh,'case');
{const pl=new THREE.Mesh(new THREE.PlaneGeometry(36,6.5),M.cgLogo);pl.rotation.y=-Math.PI/2;pl.position.set(-CX-6.2,-CY+16,0);groups.case.add(pl)}
// cubierta de la fuente con aberturas (foto 5)
B(-CX+30,CX-t,shY-2,shY,-CZ+t,CZ-6,M.shell,'case');
B(-CX+30,CX-t,-CY+t,shY,CZ-8,CZ-6,M.shell,'case');
[[-CX+60],[-CX+110]].forEach(([x])=>B(x-18,x+18,shY-.4,shY+.2,-40,40,M.shellIn,'case'));
// puertos en la franja de abajo del lado del vidrio, cerca del frente (fotos 1 y 4; orden aproximado): botón, USB-C, 2 USB-A, audio, botón RGB
{const z=CZ+.2,y=-CY+14;Cyl(4.5,1.2,M.screw,'case',V(-CX+22,y,z),'z',20);B(-CX+34,-CX+42,y-1.6,y+1.6,z-.4,z,M.plastic,'case');
 [-CX+50,-CX+62].forEach(x=>B(x-6,x+6,y-2.5,y+2.5,z-.4,z,M.usb,'case'));Cyl(2.4,1,M.plastic,'case',V(-CX+74,y,z),'z',16);Cyl(2.4,1,M.plastic,'case',V(-CX+84,y,z),'z',16)}
// 4 ventiladores ARGB de 120 mm (ficha): 3 al frente (aspiran) y 1 atrás (expulsa)
[125,0,-125].forEach((y,i)=>rgbFan(V(-CX+t+13,y,0),'x',V(45,0,0),.1+i*.2));
rgbFan(V(CX-t-13,133.5,30),'x',V(-45,0,0),.7);
// patas redondas en las esquinas (fotos 1 y 3)
[[-CX+30,-CZ+22],[-CX+30,CZ-22],[CX-30,-CZ+22],[CX-30,CZ-22]].forEach(([x,z])=>Cyl(14,10,M.rubber,'case',V(x,-CY-5,z),'y',24));
// trasera: 7 ranuras de expansión (ficha; las primeras las ocupa la gráfica)
for(let i=RANURAS_GRAFICA;i<7;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-86,18,M.metal,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,22),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-74+k*14,-66+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-110,52,19,30,M.shellIn,'case');
// lateral izquierdo: vidrio templado de arriba abajo (fotos 1 y 4)
{const sg=B(-CX+2,CX-2,-CY+24,CY-2,CZ-4,CZ,GLASS,'panel');sg.castShadow=false;sg.renderOrder=5}
B(-CX,CX,-CY,-CY+24,CZ-t,CZ,M.shell,'panel');B(CX-6,CX,-CY,CY,CZ-t,CZ,M.shell,'panel');

const FUENTE=[-232,-7];   // piso de la fuente 8 mm sobre el piso del gabinete; su tapa (86 mm) queda 4 mm bajo la cubierta (shY)
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [73.5,193.5,-30,90],                                                       // ventilador trasero
  [40-20.32*6+OFF.y-9,40+OFF.y+9,-86,18],                                    // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);
B(CX-.2,CX+.4,73.5,193.5,-30,90,grilleHoles,'case');
}
