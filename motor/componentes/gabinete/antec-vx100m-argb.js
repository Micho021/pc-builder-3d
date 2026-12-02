//@@pieza gabinete/antec-vx100m-argb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gabinete","nombre":"Antec VX100M ARGB","medidasMm":{"fondo":325,"ancho":195,"alto":388,"fuente":"ficha de Solotodo (mismo SKU 0-761345-10175-2): «325 x 388 x 195 mm»"},"boards":["Micro-ATX","ITX"],"graficaMaxMm":275,"disipadorMaxMm":160,"fuentes":["https://www.cyberpuerta.mx/Computo-Hardware/Componentes/Gabinetes/Gabinete-Antec-VX100M-ARGB-Mini-Tower-Micro-ATX-Mini-ITX-USB-2-0-3-0-sin-Fuente-3-Ventiladores-Instalados-Negro.html","https://www.solotodo.cl/products/276688"],"fotos":["refs/productos/gabinete-antec-vx100m-argb/1.jpg","refs/productos/gabinete-antec-vx100m-argb/2.jpg"],"anclas":{"OFF":[-24,-14,7.3],"FUENTE":[-179,-7],"ranuras":4}}
// ══ GABINETE Antec VX100M ARGB: 325 (prof.) × 195 (ancho) × 388 (alto) mm (ficha de Solotodo, mismo SKU que Cyberpuerta).
// Forma según las 2 fotos de Cyberpuerta (refs/productos/gabinete-antec-vx100m-argb/): frente entero de malla perforada con
// 2 ventiladores ARGB detrás y el logo «Antec» abajo a la derecha; lateral izquierdo de vidrio con 4 tornillos en las esquinas
// que baja hasta la cubierta de la fuente (abajo, chapa negra lisa); techo de malla con los puertos al frente; 1 ventilador
// ARGB atrás (Solotodo: 3 × 120 mm incluidos; 2 al frente y 1 atrás, como en las fotos); patas rectangulares.
// Aproximado: alto de la cubierta de la fuente, posición de los ventiladores frontales y de los puertos (estimados de la foto).
// Frente = -x, vidrio = +z. Anclas: OFF (dónde queda la board), FUENTE = [-179,-7] (bahía de la fuente).
{const m=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#0b0b0c';g.fillRect(0,0,w,h);   // malla de agujeros redondos en tresbolillo: los agujeros son transparentes
   for(let y=6,r=0;y<h;y+=11,r++)for(let x=(r%2?11:5.5);x<w;x+=11){g.clearRect(x-3.4,y-3.4,6.8,6.8)}},[6,7]);   // (agujero cuadrado en la textura; a esta escala se ve redondo)
 M.vxMesh=std(0xffffff,.75,.25,{map:m,transparent:true,alphaTest:.5,side:THREE.DoubleSide,envMapIntensity:.4});
 const t=canvasTex(256,64,g=>{g.clearRect(0,0,256,64);g.translate(256,0);g.scale(-1,1);   /* en espejo: el armado está reflejado */g.fillStyle='#c9ccd1';g.font='italic 700 40px Inter,Arial';g.textAlign='center';g.fillText('Antec',128,46)});
 M.vxLogo=new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5});}
const OFF=new THREE.Vector3(-24,-14,7.3);inside.position.copy(OFF);   // dónde queda la board dentro de este gabinete
const CX=162.5,CY=194,CZ=97.5,t=1.2,shY=-102;
const F=-CY-9;   // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const GLASS=new THREE.MeshStandardMaterial({color:0x0e1013,transparent:true,opacity:.1,roughness:.05,metalness:0,envMapIntensity:.25,depthWrite:false});
B(-CX,CX,-CY,CY,-CZ,-CZ+t,M.shell,'case');                       // lateral derecho, detrás de la board
B(-CX,CX,-CY,-CY+t,-CZ,CZ,M.shell,'case');                       // piso
B(-CX,CX,CY-t,CY,-CZ,CZ,M.shell,'case');                         // techo
B(-CX+40,CX-30,CY,CY+1,-CZ+14,CZ-14,M.vxMesh,'case');            // malla del techo (foto 2.jpg)
// puertos en el techo, al frente (foto 2.jpg): encendido, 2 USB 2.0, 1 USB 3.0 y audio (cantidades de Solotodo; posición aproximada)
Cyl(4.5,1.4,M.screw,'case',V(-CX+18,CY+.8,-40),'y',24);
[[-22,M.usb],[-6,M.plastic],[10,M.plastic]].forEach(([z,mt])=>B(-CX+14,-CX+22,CY,CY+.8,z-6,z+6,mt,'case'));
[24,34].forEach(z=>Cyl(2.4,1,M.plastic,'case',V(-CX+18,CY+.5,z),'y',16));
// frente: malla perforada de arriba abajo con un marco negro y el logo abajo a la derecha
B(-CX-4,-CX,-CY,-CY+10,-CZ,CZ,M.shell,'case');B(-CX-4,-CX,CY-10,CY,-CZ,CZ,M.shell,'case');           // marco frontal (abajo y arriba)
B(-CX-4,-CX,-CY,CY,-CZ,-CZ+10,M.shell,'case');B(-CX-4,-CX,-CY,CY,CZ-10,CZ,M.shell,'case');           // marco frontal (lados)
B(-CX-3,-CX-2.4,-CY+10,CY-10,-CZ+10,CZ-10,M.vxMesh,'case');                                       // malla: deja ver los ventiladores
{const p=new THREE.Mesh(new THREE.PlaneGeometry(36,9),M.vxLogo);p.rotation.y=-Math.PI/2;p.position.set(-CX-4.8,-CY+26,-CZ+30);groups.case.add(p)}
// cubierta de la fuente (abajo); el lateral izquierdo es chapa lisa a esa altura
B(-CX+30,CX-t,shY-2,shY,-CZ+t,CZ-6,M.shell,'case');
B(-CX+30,CX-t,-CY+t,shY,CZ-8,CZ-6,M.shell,'case');
// 3 ventiladores ARGB de 120 mm: 2 al frente (aspiran) y 1 atrás (expulsa)
rgbFan(V(-CX+t+13,78,2),'x',V(45,0,0),.1);rgbFan(V(-CX+t+13,-46,2),'x',V(45,0,0),.3);
rgbFan(V(CX-t-13,115,30),'x',V(-45,0,0),.55);
// patas rectangulares (foto 1.jpg)
[[-CX+30,-CZ+18],[-CX+30,CZ-18],[CX-30,-CZ+18],[CX-30,CZ-18]].forEach(([x,z])=>B(x-22,x+22,-CY-8,-CY,z-8,z+8,M.rubber,'case'));
// trasera: 4 ranuras de expansión (las primeras las ocupa la gráfica)
for(let i=RANURAS_GRAFICA;i<4;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-86,18,M.metal,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,22),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-74+k*14,-66+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-55,52,19,30,M.shellIn,'case');
// panel lateral izquierdo: vidrio templado desde el techo hasta la cubierta de la fuente, 4 tornillos en las esquinas; abajo, chapa
{const sg=B(-CX+2,CX-2,shY+2,CY-2,CZ-4,CZ,GLASS,'panel');sg.castShadow=false;sg.renderOrder=5}
B(-CX,CX,-CY,shY+2,CZ-t,CZ,M.shell,'panel');
[[-CX+12,CY-12],[CX-12,CY-12],[-CX+12,shY+14],[CX-12,shY+14]].forEach(([x,y])=>Cyl(4,3,M.screw,'panel',V(x,y,CZ+1),'z',20));

const FUENTE=[-179,-7];
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [55,175,-30,90],                                                           // ventilador trasero
  [40-20.32*3+OFF.y-9,40+OFF.y+9,-86,18],                     // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);
B(CX-.2,CX+.4,55,175,-30,90,grilleHoles,'case');
}
