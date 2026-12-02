//@@pieza gabinete/thermaltake-versa-h17 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gabinete","nombre":"Thermaltake Versa H17","medidasMm":{"fondo":438,"ancho":205,"alto":398,"fuente":"ficha oficial de Thermaltake (thermaltake.com/products/versa-h17): 398 (alto) × 205 (ancho) × 438 (fondo) mm"},"boards":["Micro-ATX","ITX"],"graficaMaxMm":350,"disipadorMaxMm":155,"fuenteMaxMm":220,"fuentes":["https://thermaltake.com/products/versa-h17","https://enjoyvideogames.com.co/product/chasis-thermaltake-versa-h17-mini-tower-micro-atx-acero-1-ventilador-negro/"],"fotos":["refs/productos/gabinete-thermaltake-versa-h17/1.jpg","refs/productos/gabinete-thermaltake-versa-h17/2.jpg","refs/productos/gabinete-thermaltake-versa-h17/3.jpg","refs/productos/gabinete-thermaltake-versa-h17/4.jpg","refs/productos/gabinete-thermaltake-versa-h17/5.jpg","refs/productos/gabinete-thermaltake-versa-h17/6.jpg","refs/productos/gabinete-thermaltake-versa-h17/7.jpg","refs/productos/gabinete-thermaltake-versa-h17/8.jpg"],"anclas":{"OFF":[32.5,-16,2.3],"FUENTE":[-177.8,-7],"ranuras":4},"panel":"acero sin ventana"}
// ══ GABINETE Thermaltake Versa H17: 438 (fondo) × 205 (ancho) × 398 (alto) mm, ficha oficial de Thermaltake (lateral «No Window»,
//    acero SPCC negro, 1 ventilador trasero de 120 mm, 4 ranuras, Micro-ATX/ITX, gráfica hasta 350 mm, disipador hasta 155 mm, fuente hasta 220 mm).
//    Forma según las 8 fotos de la galería de Enjoy (refs/productos/gabinete-thermaltake-versa-h17/): frente liso negro con textura
//    cepillada vertical y una franja de rejilla fina en cada borde; logo Tt redondo con «Thermaltake» abajo a la derecha; botones y
//    puertos arriba, junto al frente; rejilla rectangular en la mitad trasera del techo; 4 patas redondas; cubierta de fuente
//    con el logo «Thermaltake» en relieve y una abertura adelante; ventilador trasero negro con el centro naranja del logo Tt.
//    Aproximado (medido sobre las fotos, no en la ficha): grosor del frente (16 mm), alto de las patas (12 mm, se cuentan dentro
//    de los 398 mm), alto de la cubierta de la fuente, posición y tamaño de la rejilla del techo, orden de los puertos de arriba.
//    Frente = -x, tapa lateral = +z (izquierda del gabinete).
{const r=rng(17);
 const brushT=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#26272a';g.fillRect(0,0,w,h);
   for(let i=0;i<2600;i++){const x=r()*w,v=34+r()*20|0;g.fillStyle=`rgba(${v},${v},${v+2},${.25+r()*.3})`;g.fillRect(x,0,.5+r()*.7,h)}},[1,3]);   // cepillado vertical fino (fotos 1 y 7)
 M.ttFront=std(0xffffff,.42,.55,{map:brushT,envMapIntensity:.7});
 const perf=canvasTex(64,512,(g,w,h)=>{g.fillStyle='#1d1e21';g.fillRect(0,0,w,h);g.fillStyle='#050506';
   for(let y=3;y<h;y+=6)for(let x=3+((y/6|0)%2)*3;x<w;x+=6){g.beginPath();g.arc(x,y,1.6,0,7);g.fill()}});
 M.ttPerf=std(0xffffff,.6,.35,{map:perf});
 const topMesh=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1c1d20';g.fillRect(0,0,w,h);g.fillStyle='#030304';
   for(let y=4;y<h;y+=8)for(let x=4+((y/8|0)%2)*4;x<w;x+=8){g.beginPath();g.arc(x,y,2.6,0,7);g.fill()}},[3,3]);
 M.ttTopMesh=std(0xffffff,.65,.35,{map:topMesh});
 M.ttHub=std(new THREE.Color('#c85a1e').convertSRGBToLinear(),.5,.1);}
const OFF=new THREE.Vector3(32.5,-16,2.3);inside.position.copy(OFF);   // la pared trasera (X=186,5 de la board) queda en CX; misma distancia al techo y al lateral derecho que en las otras cajas Micro-ATX
const CX=219,CY=193,CZ=102.5,t=1.2,FR=16,shY=-88;   // CY: 386 mm de cuerpo + 12 mm de patas = 398 mm de la ficha
const F=-CY-12;   // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const XF=-CX+FR;  // cara interior del frente
// cuerpo de acero
B(XF,CX,-CY,CY,-CZ,-CZ+t,M.shell,'case');                       // lateral derecho, detrás de la board
B(XF,CX,-CY,-CY+t,-CZ,CZ,M.shell,'case');                       // piso
B(XF,CX,CY-t,CY,-CZ,CZ,M.shell,'case');                         // techo
B(XF,XF+t,-CY,CY,-CZ,CZ,M.shellIn,'case');                      // chapa detrás del frente
// rejilla del techo en la mitad trasera (foto 8, vista de arriba; posición aproximada)
B(13,196,CY,CY+.5,-73,73,M.ttTopMesh,'case');
// frente: placa con textura cepillada y una franja de rejilla fina en cada borde (fotos 1, 2 y 7)
B(-CX,XF,-CY,CY,-CZ,CZ,M.plastic,'case');
B(-CX-.6,-CX,-CY+2,CY-2,-CZ+13,CZ-13,M.ttFront,'case');
[[-CZ+1.5,-CZ+12],[CZ-12,CZ-1.5]].forEach(([a,b])=>B(-CX-.4,-CX,-CY+3,CY-3,a,b,M.ttPerf,'case'));
{const tx=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.translate(256,0);g.scale(-1,1);   /* en espejo: el armado está reflejado */g.strokeStyle='#c9ccd1';g.lineWidth=12;g.beginPath();g.arc(128,100,72,0,7);g.stroke();
   g.fillStyle='#c9ccd1';g.font='700 84px Arial';g.textAlign='center';g.fillText('Tt',128,128);g.font='600 38px Arial';g.fillText('Thermaltake',128,226)});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(26,26),new THREE.MeshStandardMaterial({map:tx,transparent:true,depthWrite:false,roughness:.5}));
 p.rotation.y=-Math.PI/2;p.position.set(-CX-.8,-CY+34,-CZ+34);groups.case.add(p)}   // abajo a la derecha mirando el frente (fotos 1 y 7)
// botones y puertos arriba, junto al frente (fotos 2, 3 y 8): USB 3.0 azul, 2 USB 2.0, encendido, reinicio y audio (orden aproximado)
{const x0=-CX+20,x1=-CX+28;
 B(x0,x1,CY,CY+.6,-62,-50,M.usb,'case');B(x0,x1,CY,CY+.6,-46,-34,M.usbW,'case');B(x0,x1,CY,CY+.6,-30,-18,M.usbW,'case');
 B(x0-2,x1+2,CY,CY+1.6,-6,6,M.plastic,'case');Cyl(1.8,1,M.metal,'case',V(-CX+24,CY+.6,16),'y',16);
 [34,48].forEach(z=>Cyl(3,1,M.plasticSoft,'case',V(-CX+24,CY+.5,z),'y',20));}
// patas redondas (fotos 1 y 7)
[[-CX+40,-CZ+24],[-CX+40,CZ-24],[CX-34,-CZ+24],[CX-34,CZ-24]].forEach(([x,z])=>{Cyl(13,10,M.rubber,'case',V(x,-CY-7,z));Cyl(15,2,M.plastic,'case',V(x,-CY-1,z))});
// cubierta de la fuente con el logo en relieve al centro y una abertura atrás, sobre la fuente (fotos 4 y 5; tamaño aproximado)
B(XF+t,CX-t,shY-1.5,shY,-CZ+t,CZ-6,M.shell,'case');
B(XF+t,CX-105,-CY+t,shY,CZ-8,CZ-6,M.shell,'case');
B(CX-105,CX-t,-CY+t,shY-52,CZ-8,CZ-6,M.shell,'case');
{const tx=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.translate(512,0);g.scale(-1,1);g.fillStyle='#2c2d31';g.font='700 62px Arial';g.textAlign='center';g.fillText('Thermaltake',256,70)});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(120,22),new THREE.MeshStandardMaterial({map:tx,transparent:true,depthWrite:false,roughness:.6}));
 p.position.set(-15,(shY-CY)/2,CZ-5.8);groups.case.add(p)}
// ventilador trasero de 120 mm (ficha), negro con el centro naranja del logo Tt (fotos 3, 4 y 6)
{const f=Fan(57,'case',V(CX-t-13,119,25),'x',7);const hub=new THREE.Mesh(new THREE.CylinderGeometry(9,9,1,32),M.ttHub);hub.position.y=-5;f.add(hub)}

// 4 ranuras de expansión con tapas perforadas: las primeras las ocupa la gráfica (RANURAS_GRAFICA, lo dice la escena)
for(let i=RANURAS_GRAFICA;i<4;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-86,18,M.metal,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,22),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-74+k*14,-66+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-55,52,19,30,M.shellIn,'case');
// tapa lateral de acero, sin ventana (ficha: «No Window»); dos tornillos atrás (foto 6)
B(XF,CX,-CY,CY,CZ-t,CZ,M.shell,'panel');
[[CX+5,CY-40],[CX+5,-CY+40]].forEach(([x,y])=>Cyl(5,9,M.screw,'panel',V(x,y,CZ-6),'x',24));
const PANEL_TEXTO='Tapa lateral',PANEL_INICIAL=false;   // la tapa es de acero: la página empieza sin ella para ver las piezas

const FUENTE=[-177.8,-7];
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [59,179,-35,85],                                                           // ventilador trasero
  [40-20.32*3+OFF.y-9,40+OFF.y+9,-86,18],                                    // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);                       // fuente
B(CX-.2,CX+.4,59,179,-35,85,grilleHoles,'case');
}
