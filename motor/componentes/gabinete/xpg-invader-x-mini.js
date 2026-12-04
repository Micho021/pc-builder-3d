//@@pieza gabinete/xpg-invader-x-mini — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gabinete","nombre":"XPG Invader X Mini (negro, tipo pecera: vidrio al frente y al lado + 5 ARGB)","medidasMm":{"fondo":359,"ancho":210,"alto":460,"fuente":"ficha de XPG: 460 × 210 × 359 mm (alto × ancho × fondo); igual en la reseña de TechPowerUp"},"boards":["ATX","Micro-ATX","ITX"],"graficaMaxMm":330,"disipadorMaxMm":166,"fuenteMaxMm":180,"fuentes":["https://www.xpg.com/us/xpg/pc-component-invader-x-mini-compact-mid-tower-chassis?tab=spec","https://www.techpowerup.com/review/xpg-invader-x-mini/","https://clonesyperifericos.com/comprar/chasis-xpg-invader-x-mini-black/"],"fotos":["refs/productos/gabinete-xpg-invader-x-mini/1.jpg","refs/productos/gabinete-xpg-invader-x-mini/2.jpg","refs/productos/gabinete-xpg-invader-x-mini/3.jpg","refs/productos/gabinete-xpg-invader-x-mini/4.jpg","refs/productos/gabinete-xpg-invader-x-mini/5.jpg","refs/productos/gabinete-xpg-invader-x-mini/6.jpg"],"fotosNota":"de la galería de Clones y Periféricos; sus fotos 7 y 8 no se usan: la 8 es de otro gabinete (HYTE Y40 blanco) y la 7 no se pudo confirmar como de este modelo","anclas":{"OFF":[-7,17,-0.2],"FUENTE":[-232,-7],"ranuras":7},"panel":"vidrio templado de 4 mm (izquierdo y frente, esquina sin columna)"}
// ══ GABINETE XPG Invader X Mini: 359 (fondo) × 210 (ancho) × 460 (alto) mm, mid tower ATX/Micro-ATX/ITX, gráfica hasta 330 mm, disipador hasta
//    166 mm, fuente hasta 180 mm, 5 ventiladores ARGB de 120 mm incluidos (4 de aspas invertidas + 1 normal), soportes: atrás 1 × 120, techo
//    2 × 120/140, cubierta de la fuente 2 × 120; puertos USB-C, USB-A, audio, reset y encendido — todo de la ficha de XPG. 7 ranuras (TechPowerUp).
//    Forma según las fotos de Clones y Periféricos (refs/productos/gabinete-xpg-invader-x-mini/): «pecera»: vidrio ahumado al frente y en el lado
//    izquierdo, unidos en una esquina sin columna (fotos 1, 3 y 5); logo XPG vertical arriba en el borde derecho del frente (fotos 1, 3 y 5);
//    base de lámina perforada de ~98 mm de alto al frente y a la izquierda (fotos 1, 3 y 4), con la fuente adentro; 2 ventiladores sobre la
//    cubierta de la fuente soplando hacia arriba, 2 en el techo y 1 atrás (fotos 3 y 4); techo de malla con los puertos adelante a la derecha (foto 3).
//    Posiciones medidas sobre la foto 4 (lateral, 0,68 mm por píxel): ventiladores del techo a 112 y 237 mm de la trasera, los de abajo a 95 y
//    210 mm; trasero con el centro a 90 mm del techo; la bandeja de la board termina a ~274 mm de la trasera.
//    Aproximado: alto de la base perforada (98 mm) y de la cubierta interna (~107 mm), patas (10 mm, dentro de los 460), orden de los puertos,
//    ancho del borde del frente donde va el logo.
//    Frente = -x, vidrio = +z (izquierda del gabinete).
{const m=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#0b0b0c';g.fillRect(0,0,w,h);   // malla fina del techo (foto 3)
   for(let y=4,r=0;y<h;y+=7,r++)for(let x=(r%2?7:3.5);x<w;x+=7){g.clearRect(x-2.4,y-2.4,4.8,4.8)}},[7,8]);
 M.xpMesh=std(0xffffff,.75,.25,{map:m,transparent:true,alphaTest:.5,side:THREE.DoubleSide,envMapIntensity:.4});
 const p=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#141518';g.fillRect(0,0,w,h);g.fillStyle='#050506';   // base perforada (agujeros chicos en tresbolillo, fotos 1 y 4)
   for(let y=5,r=0;y<h;y+=9,r++)for(let x=(r%2?4.5:9);x<w;x+=9){g.beginPath();g.arc(x,y,2.6,0,7);g.fill()}},[3,1]);
 M.xpBase=std(0xffffff,.7,.35,{map:p});
 const t=canvasTex(96,320,g=>{g.clearRect(0,0,96,320);g.translate(96,0);g.scale(-1,1);   // en espejo: el armado está reflejado
   g.save();g.translate(48,160);g.rotate(Math.PI/2);g.fillStyle='#8a8d93';g.font='italic 900 68px Arial';g.textAlign='center';g.fillText('XPG',0,24);g.restore()});
 M.xpLogo=new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5});}
const OFF=new THREE.Vector3(-7,17,-0.2);inside.position.copy(OFF);   // la pared trasera (X=186,5 de la board) queda en CX; misma distancia al techo y al lateral derecho que en las otras cajas
const CX=179.5,CY=225,CZ=105,t=1.2,shY=-127,shIn=-118;   // CY: 450 mm de cuerpo + 10 mm de patas = 460 mm de la ficha; shY: borde de arriba de la base perforada; shIn: cubierta interna
const F=-CY-10;   // altura del escritorio donde apoya el gabinete (bajo las patas): la usan los periféricos
const GLASS=new THREE.MeshStandardMaterial({color:0x07080a,transparent:true,opacity:.16,roughness:.05,metalness:0,envMapIntensity:.3,depthWrite:false});   // vidrio ahumado
B(-CX,CX,-CY,CY,-CZ,-CZ+t,M.shell,'case');                       // lateral derecho (chapa), detrás de la board
B(-CX,CX,-CY,-CY+t,-CZ,CZ,M.shell,'case');                       // piso
B(-CX,CX,CY-t,CY,-CZ,CZ,M.shell,'case');                         // techo
B(-CX+34,CX-8,CY,CY+.6,-CZ+8,CZ-8,M.xpMesh,'case');              // malla del techo (foto 3); adelante quedan los puertos
// base perforada al frente y a la izquierda, lisa a la derecha (fotos 1, 3 y 4), con un borde liso de ~6 mm
B(-CX,-CX+t,-CY,shY,-CZ,CZ,M.xpBase,'case');B(-CX-.4,-CX,shY-6,shY,-CZ,CZ,M.shell,'case');B(-CX-.4,-CX,-CY,-CY+6,-CZ,CZ,M.shell,'case');
B(-CX,CX,-CY,shY,CZ-t,CZ,M.xpBase,'case');B(-CX,CX,shY-6,shY,CZ,CZ+.4,M.shell,'case');B(-CX,CX,-CY,-CY+6,CZ,CZ+.4,M.shell,'case');
// cubierta interna de la fuente (bandeja donde van los 2 ventiladores de abajo); entre el vidrio y la cubierta, la base sube por dentro
B(-CX+t,CX-t,shIn-2,shIn,-CZ+t,CZ-t,M.shell,'case');B(-CX+t,CX-t,shY,shIn,CZ-6,CZ-t,M.shell,'case');B(-CX+t,-CX+6,shY,shIn,-CZ+t,CZ-t,M.shell,'case');
// frente: vidrio de la base al techo; borde liso a la derecha con el logo XPG vertical arriba (fotos 1, 3 y 5)
{const fg=B(-CX-4,-CX,shY,CY,-CZ+12,CZ,GLASS,'case');fg.castShadow=false;fg.renderOrder=5}
B(-CX-4,-CX,shY,CY,-CZ,-CZ+12,M.shell,'case');B(-CX-4,-CX,CY-3,CY,-CZ,CZ,M.shell,'case');
{const pl=new THREE.Mesh(new THREE.PlaneGeometry(7,23),M.xpLogo);pl.rotation.y=-Math.PI/2;pl.position.set(-CX-4.2,CY-34,-CZ+6);groups.case.add(pl)}
// puertos en el techo, adelante a la derecha (foto 3; orden aproximado): encendido, reset, USB-C, USB-A, audio
{const y=CY+.2,x=-CX+18;Cyl(4.5,1.2,M.screw,'case',V(x,y,-CZ+18),'y',20);Cyl(2,1,M.plastic,'case',V(x,y,-CZ+30),'y',12);
 B(x-1.6,x+1.6,y-.4,y,-CZ+38,-CZ+46,M.plastic,'case');B(x-2.5,x+2.5,y-.4,y,-CZ+52,-CZ+64,M.usb,'case');Cyl(2.4,1,M.plastic,'case',V(x,y,-CZ+72),'y',16)}
// 5 ventiladores ARGB de 120 mm (ficha): 2 en el techo y 2 sobre la cubierta de la fuente (aspas invertidas: aspiran desde abajo) y 1 atrás
[67.5,-57.5].forEach((x,i)=>rgbFan(V(x,CY-t-13,15),'y',V(0,-45,0),.1+i*.2));
[84.5,-30.5].forEach((x,i)=>rgbFan(V(x,shIn+13,15),'y',V(0,45,0),.5+i*.2));
rgbFan(V(CX-t-13,135,25),'x',V(-45,0,0),.9);
// patas redondas en las esquinas (fotos 1 y 4)
[[-CX+28,-CZ+20],[-CX+28,CZ-20],[CX-28,-CZ+20],[CX-28,CZ-20]].forEach(([x,z])=>Cyl(12,10,M.rubber,'case',V(x,-CY-5,z),'y',24));
// trasera: 7 ranuras de expansión (TechPowerUp; las primeras las ocupa la gráfica)
for(let i=RANURAS_GRAFICA;i<7;i++){const c=40-20.32*i+OFF.y;B(CX+.1,CX+.9,c-7,c+7,-86,18,M.metal,'case');Cyl(3,3,M.screw,'case',V(CX+2,c,22),'x',16);
  for(let k=0;k<6;k++)B(CX+.9,CX+1,c-3,c+3,-74+k*14,-66+k*14,M.plastic,'case')}
B(CX+.1,CX+.6,-110,52,19,30,M.shellIn,'case');
// lateral izquierdo: vidrio templado de la base al techo, sin columna en la esquina del frente (fotos 1, 3 y 4)
{const sg=B(-CX-4,CX-2,shY,CY,CZ-4,CZ,GLASS,'panel');sg.castShadow=false;sg.renderOrder=5}
B(CX-6,CX,shY,CY,CZ-t,CZ,M.shell,'panel');

const FUENTE=[-232,-7];   // piso de la fuente 8 mm sobre el piso del gabinete; su tapa (86 mm) queda 11 mm bajo la cubierta interna (shIn)
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(CX-t,CX,-CY,CY,-CZ,CZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [75,195,-35,85],                                                           // ventilador trasero
  [40-20.32*6+OFF.y-9,40+OFF.y+9,-86,18],                                    // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);
B(CX-.2,CX+.4,75,195,-35,85,grilleHoles,'case');
}
