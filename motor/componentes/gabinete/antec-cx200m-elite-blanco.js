//@@pieza gabinete/antec-cx200m-elite-blanco — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gabinete","nombre":"Antec CX200M Elite White RGB (blanco)","medidasMm":{"fondo":350,"ancho":210,"alto":392,"fuente":"ficha de Speed Logic (350 x 210 x 392 mm, profundidad x anchura x altura)"},"boards":["Micro-ATX","ITX"],"graficaMaxMm":330,"disipadorMaxMm":164,"fuenteMaxMm":185,"fuentes":["https://speedlogic.com.co/tienda/cajas/caja-antec-cx200m-elite-vidrio-templado-5-rgb-fijo-blanco/"],"fotos":["refs/productos/gabinete-antec-cx200m-elite-blanco/1.png","refs/productos/gabinete-antec-cx200m-elite-blanco/2.png","refs/productos/gabinete-antec-cx200m-elite-blanco/3.png","refs/productos/gabinete-antec-cx200m-elite-blanco/4.png","refs/productos/gabinete-antec-cx200m-elite-blanco/5.png"],"anclas":{"OFF":[-11.5,-13,0],"FUENTE":[-181,0],"ranuras":4}}
// ══ Versión BLANCA del Antec CX200M RGB Elite. Misma forma y medidas que gabinete/antec-cx200m-elite-rgb (la ficha de Speed Logic da las
// mismas: 350 × 210 × 392 mm, 4 ranuras, 5 ventiladores RGB fijos de 120 mm: 2 arriba, 2 invertidos sobre la fuente y 1 atrás).
// Colores según las 5 fotos de Speed Logic (refs/productos/gabinete-antec-cx200m-elite-blanco/): chapa blanca por fuera y por dentro,
// malla hexagonal blanca, ventiladores con marco y aspas blancas, patas blancas; puertos USB frontales negros.
// Aproximado: el tono exacto del blanco y el brillo de la pintura (de la foto).
const WC=c=>new THREE.Color(c).convertSRGBToLinear();
const WTEX=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#eceef0';g.fillRect(0,0,w,h);speckle(g,w,h,16000,.05,62)},[3,3]);
const W={shell:std(0xffffff,.6,.08,{map:WTEX,bumpMap:powderBump,bumpScale:.3,envMapIntensity:.6}),
  shellIn:std(WC('#e2e4e7'),.7,.06,{envMapIntensity:.5}),plastic:std(WC('#e9ebee'),.55,.02),blade:std(WC('#f1f2f4'),.5,.02),
  rubber:std(WC('#d7d9dc'),.9,0)};
W.ring=Object.assign(W.plastic.clone(),{side:THREE.DoubleSide});
const grilleHolesW=grilleHoles.clone();grilleHolesW.color=WC('#e6e8eb');
// ventilador blanco: el mismo rgbFan de la base, con marco, buje y aspas blancas (fotos 1, 2 y 4)
function rgbFanW(...a){const n0=groups.case.children.length;rgbFan(...a);
  groups.case.children.slice(n0).forEach(o=>o.traverse(m=>{if(!m.isMesh)return;
    if(m.material===M.ringMat)m.material=W.ring;else if(m.material===M.plastic||m.material===M.plasticSoft)m.material=W.plastic;else if(m.material===M.blade)m.material=W.blade}))}
// Frente = -x, vidrio izquierdo = +z. Vidrio templado en el frente y el lado izquierdo, unidos sin marco.
//    Anclas: OFF (dónde queda la board), FUENTE = [-181,0] (bahía de la fuente). Las ranuras que tapa la gráfica las dice la escena (RANURAS_GRAFICA).
const frontMesh=canvasTex(512,512,(g,w,h)=>{hexes(g,w,h,'#f2f3f5','#b9bdc3',7,18);speckle(g,w,h,3000,.04,91)},[5,7]);
M.frontMesh=std(0xffffff,.7,.3,{map:frontMesh,envMapIntensity:.5});
const OFF=new THREE.Vector3(-11.5,-13,0);inside.position.copy(OFF);   // dónde queda la board dentro de este gabinete
const CX=175,CY=196,CZ=105,t=1.2,shY=-100;
const F=-CY-9;   // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const GLASS=new THREE.MeshStandardMaterial({color:0x0e1013,transparent:true,opacity:.1,roughness:.05,metalness:0,envMapIntensity:.25,depthWrite:false});
B(-CX,CX,-CY,CY,-CZ,-CZ+t,W.shell,'case');                       // lateral derecho, detrás de la board
B(-CX,CX,-CY,-CY+t,-CZ,CZ,W.shell,'case');                       // piso
B(-CX+14,CX-14,-CY-1,-CY,-CZ+14,CZ-14,M.frontMesh,'case');       // filtro de polvo inferior
B(-CX,CX,CY-t,CY,-CZ,CZ,W.shell,'case');                         // techo
B(-CX+20,CX-20,CY,CY+1,-CZ+16,CZ-16,M.frontMesh,'case');         // filtro de polvo superior
// (la pared trasera se arma más abajo, con sus aberturas)                         // trasera
B(-CX,-CX+t,-CY,CY,-CZ,-CZ+12,W.shell,'case');                   // marco frontal del lado derecho
{const fg=B(-CX-4,-CX,shY,CY,-CZ+12,CZ,GLASS,'case');fg.castShadow=false;fg.renderOrder=5}  // vidrio frontal (desde la base hasta el techo)
// base sólida con malla perforada al frente y al lado, y panel de puertos frontal (según la foto del producto)
B(-CX-3,-CX,-CY,shY,-CZ,CZ,M.frontMesh,'case');
B(-CX,CX,-CY,shY,CZ-2,CZ,M.frontMesh,'case');
B(-CX-3.4,-CX-.2,shY-1.5,shY+1,-CZ,CZ,W.shell,'case');B(-CX,CX,shY-1.5,shY+1,CZ-2.4,CZ,W.shell,'case');
B(-CX-4.6,-CX-3,-150,-128,28,96,W.plastic,'case');
B(-CX-5.6,-CX-4.6,-143,-136,34,46,M.usbW,'case');B(-CX-5.6,-CX-4.6,-143,-136,51,63,M.usbW,'case');
Cyl(2.2,2,M.plastic,'case',V(-CX-5,-139.5,72),'x',16);Cyl(4.5,2.4,M.screw,'case',V(-CX-5.2,-139.5,87),'x',24);
// cubierta de la fuente (los ventiladores invertidos van encima)
B(-CX+t,CX-t,shY-2,shY,-CZ+t,CZ-6,W.shell,'case');
B(-CX+t,CX-t,-CY+t,shY,CZ-8,CZ-6,W.shell,'case');
B(-25,22,shY+.05,shY+.3,-72,-30,M.chip,'case');                  // paso de cables
// 5 ventiladores RGB de 120 mm: 2 arriba, 2 invertidos sobre la cubierta de la fuente, 1 atrás
rgbFanW(V(-95,CY-t-13,20),'y',V(0,-45,0),.1);rgbFanW(V(30,CY-t-13,20),'y',V(0,-45,0),.25);
rgbFanW(V(CX-t-13,115,35),'x',V(-45,0,0),.4);
rgbFanW(V(-110,shY+13,30),'y',V(0,45,0),.6);rgbFanW(V(10,shY+13,30),'y',V(0,45,0),.75);
// patas
[[-CX+28,-CZ+24],[-CX+28,CZ-24],[CX-28,-CZ+24],[CX-28,CZ-24]].forEach(([x,z])=>{Cyl(11,7,W.rubber,'case',V(x,-CY-5,z));Cyl(13,2,W.plastic,'case',V(x,-CY-1,z))});
// trasera: rejilla del ventilador trasero y 4 ranuras de expansión (2 las ocupa la gráfica)

for(let i=RANURAS_GRAFICA;i<4;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-92,12,W.shell,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,16),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-80+k*14,-72+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-58,40,13,24,W.shellIn,'case');
// panel lateral izquierdo de vidrio templado
{const sg=B(-CX,CX-16,shY+1,CY,CZ-4,CZ,GLASS,'panel');sg.castShadow=false;sg.renderOrder=5}
B(CX-16,CX,-CY,CY,CZ-t,CZ,W.shell,'panel');
[[CX-8,CY-30],[CX-8,-CY+30]].forEach(([x,y])=>Cyl(4.5,6,M.screw,'panel',V(x,y,CZ+3),'z',24));

const FUENTE=[-181,0];
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
{const _s=M.shell,_i=M.shellIn;M.shell=W.shell;M.shellIn=W.shellIn;
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [55,175,-25,95],                                                           // ventilador trasero
  [40-20.32*3+OFF.y-9,40+OFF.y+9,-92,12],                     // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);
M.shell=_s;M.shellIn=_i}
B(CX-.2,CX+.4,55,175,-25,95,grilleHolesW,'case');             // fuente
}
