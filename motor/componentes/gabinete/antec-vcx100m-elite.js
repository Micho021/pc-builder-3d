//@@pieza gabinete/antec-vcx100m-elite — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gabinete","nombre":"Antec VCX100M Elite","medidasMm":{"fondo":300,"ancho":195,"alto":390,"fuente":"ficha oficial de Antec (refs/case/fly4.png)"},"boards":["Micro-ATX","ITX"],"fuentes":["https://speedlogic.com.co/tienda/cajas/caja-antec-vcx100m-elite-vidrio-templado-5-rgb/"],"fotos":["refs/case/fly4.png","refs/case/flyer.png","refs/productos/opcion-4-case.jpg","refs/productos/opcion-3-case.jpg","refs/productos/opcion-5-case.jpg","refs/productos/opcion-6-case.jpg"],"anclas":{"OFF":[-36.5,-14,7.3],"FUENTE":[-179.8,-7],"ranuras":4}}
// ══ GABINETE Antec VCX100M Elite: 300 (prof.) × 195 (ancho) × 390 (alto) mm (ficha de Speed Logic). Frente = -x, vidrio = +z (izquierda del gabinete)
//    Anclas: OFF (dónde queda la board), FUENTE = [-179.8,-7] (bahía de la fuente). Las ranuras que tapa la gráfica las dice la escena (RANURAS_GRAFICA).
{const topMesh=canvasTex(512,512,(g,w,h)=>{hexes(g,w,h,'#1a1b1e','#020203',7,18);speckle(g,w,h,4000,.08,91)},[5,4]);
M.topMesh=std(0xffffff,.7,.3,{map:topMesh,envMapIntensity:.5});}
const OFF=new THREE.Vector3(-36.5,-14,7.3);inside.position.copy(OFF);   // dónde queda la board dentro de este gabinete
const CX=150,CY=195,CZ=97.5,t=1.2,shY=-100;
const F=-CY-9;   // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const GLASS=new THREE.MeshStandardMaterial({color:0x0e1013,transparent:true,opacity:.1,roughness:.05,metalness:0,envMapIntensity:.25,depthWrite:false});
B(-CX,CX,-CY,CY,-CZ,-CZ+t,M.shell,'case');                      // lateral derecho, detrás de la board
B(-CX,CX,-CY,-CY+t,-CZ,CZ,M.shell,'case');                      // piso
B(-CX,CX,CY-t,CY,-CZ,CZ,M.shell,'case');                        // techo
B(-CX+30,CX-30,CY,CY+.8,-CZ+18,CZ-18,M.topMesh,'case');          // rejilla superior sobre los 2 ventiladores
// (la pared trasera se arma más abajo, con sus aberturas)                        // trasera
// frente según la ficha oficial de Antec (refs/case/fly4.png): vidrio panorámico desde la cubierta de la fuente hacia arriba
// (une con el vidrio lateral, sin columna en la esquina) y abajo una franja sólida con el logo; techo de malla perforada
B(-CX-3,-CX,-CY,shY,-CZ,CZ,M.shell,'case');B(-CX,-CX+t,-CY,shY,-CZ,CZ,M.shellIn,'case');
{const fg=B(-CX-3,-CX,shY,CY,-CZ,CZ,GLASS,'case');fg.castShadow=false;fg.renderOrder=5}
B(-CX-3,-CX,CY-4,CY,-CZ,CZ,M.shell,'case');
{const t=canvasTex(256,64,g=>{g.clearRect(0,0,256,64);g.translate(256,0);g.scale(-1,1);   /* en espejo: el armado está reflejado */g.fillStyle='#c9ccd1';g.font='italic 700 40px Inter,Arial';g.textAlign='center';g.fillText('Antec',128,46)});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(48,12),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));p.rotation.y=-Math.PI/2;p.position.set(-CX-3.1,shY-22,-CZ+40);groups.case.add(p)}
// patas
[[-CX+28,-CZ+22],[-CX+28,CZ-22],[CX-28,-CZ+22],[CX-28,CZ-22]].forEach(([x,z])=>{Cyl(12,8,M.rubber,'case',V(x,-CY-5,z));Cyl(14,2,M.plastic,'case',V(x,-CY-1,z))});
// cubierta de la fuente
B(-CX+t,CX-t,shY-2,shY,-CZ+t,CZ-6,M.shell,'case');
B(-CX+t,CX-t,-CY+t,shY,CZ-8,CZ-6,M.shell,'case');
B(-80,-20,shY+.05,shY+.3,-85,-40,M.chip,'case');                 // paso de cables
// 5 ventiladores RGB fijos de 120 mm: 2 arriba, 1 atrás, 2 invertidos sobre la cubierta de la fuente
rgbFan(V(-70,CY-t-13,20),'y',V(0,-45,0),.1);rgbFan(V(50,CY-t-13,20),'y',V(0,-45,0),.25);
rgbFan(V(CX-t-13,110,30),'x',V(-45,0,0),.4);
rgbFan(V(-90,shY+13,30),'y',V(0,45,0),.6);rgbFan(V(30,shY+13,30),'y',V(0,45,0),.75);

// 4 ranuras de expansión: las primeras las ocupa la gráfica (RANURAS_GRAFICA, lo dice la escena)
for(let i=RANURAS_GRAFICA;i<4;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-86,18,M.metal,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,22),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-74+k*14,-66+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-55,52,19,30,M.shellIn,'case');
// panel lateral de vidrio templado con marco
{const sg=B(-CX+4,CX-4,shY,CY-4,CZ-4,CZ,GLASS,'panel');sg.castShadow=false;sg.renderOrder=5}
B(-CX,CX,CY-4,CY,CZ-t,CZ,M.shell,'panel');B(-CX,CX,-CY,shY,CZ-t,CZ,M.shell,'panel');
[[-CX+30,-CX+38,M.usb],[-CX+44,-CX+52,M.plastic],[-CX+58,-CX+66,M.plastic]].forEach(([a,b,m])=>B(a,b,-CY+44,-CY+50,CZ,CZ+.8,m,'panel'));
[-CX+76,-CX+86].forEach(x=>Cyl(2.6,1,M.plastic,'panel',V(x,-CY+47,CZ+.5),'z',16));Cyl(4.5,1.2,M.metal,'panel',V(-CX+100,-CY+47,CZ+.6),'z',24);B(CX-4,CX,-CY,CY,CZ-t,CZ,M.shell,'panel');B(-CX,-CX+4,-CY,CY,CZ-t,CZ,M.shell,'panel');
[[CX+5,CY-40],[CX+5,-CY+40]].forEach(([x,y])=>Cyl(5,9,M.screw,'panel',V(x,y,CZ-6),'x',24));


const FUENTE=[-179.8,-7];
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [50,170,-30,90],                                                           // ventilador trasero
  [40-20.32*3+OFF.y-9,40+OFF.y+9,-86,18],                     // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);
B(CX-.2,CX+.4,50,170,-30,90,grilleHoles,'case');             // fuente
}
