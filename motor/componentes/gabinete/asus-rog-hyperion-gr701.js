//@@pieza gabinete/asus-rog-hyperion-gr701 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gabinete","nombre":"ASUS ROG Hyperion GR701","medidasMm":{"fondo":639,"ancho":268,"alto":659,"fuente":"ficha de Speed Logic (exterior, con el marco en X y las asas)"},"graficaMaxMm":460,"radiadorTechoMm":420,"fuentes":["https://speedlogic.com.co/tienda/cajas/caja-asus-rog-hyperion-gr701-vidrio-templado-4-fan-negro/"],"fotos":["refs/productos/opcion-7-case.png"],"anclas":{"OFF":[111.8,16.5,-10],"FUENTE":[-300,10],"RAD_TECHO":[-16.5,271,10],"ranuras":7}}
// ══ GABINETE ASUS ROG Hyperion GR701: medidas exteriores 639 (prof.) × 268 (ancho) × 659 (alto) mm (ficha de Speed Logic),
//    que incluyen el marco en X y las asas. El cuerpo interior es más pequeño (medida aproximada). Frente = -x, vidrio = +z
//    Anclas: OFF (dónde queda la board), FUENTE = [-300,10] (bahía de la fuente), RAD_TECHO = [-16.5, 271, 10] (radiador de 360 mm bajo el techo). Las ranuras que tapa la gráfica las dice la escena (RANURAS_GRAFICA).
{const topMesh=canvasTex(512,512,(g,w,h)=>{hexes(g,w,h,'#1a1b1e','#020203',7,18);speckle(g,w,h,4000,.08,91)},[5,4]);
M.topMesh=std(0xffffff,.7,.3,{map:topMesh,envMapIntensity:.5});}
const OFF=new THREE.Vector3(111.8,16.5,-10);inside.position.copy(OFF);   // dónde queda la board dentro de este gabinete
const CX=319.5,CY=329.5,CZ=134,t=1.2;
const F=-CY;   // altura del escritorio donde apoya el gabinete: la usan los periféricos
const IX0=-CX+45,IX1=CX-20,IY0=-CY+40,IY1=CY-40,IZ=CZ-8,shY=IY0+120;       // cuerpo interior (aproximado)
const GLASS=new THREE.MeshStandardMaterial({color:0x0e1013,transparent:true,opacity:.1,roughness:.05,metalness:0,envMapIntensity:.25,depthWrite:false});
const frameM=std(0x0a0a0c,.55,.15,{envMapIntensity:.25}),frameDark=std(0x3a3d43,.45,.6),triM=Object.assign(M.topMesh.clone(),{side:THREE.DoubleSide});
function bigFan(r,part,pos,axis,lightOff,phase){const f=Fan(r,part,pos,axis,8,true);const light=new THREE.PointLight(0xffffff,1,300,2);light.position.copy(pos).add(lightOff);groups[part].add(light);
  LEDS.push({mats:[f.userData.ledMat],sprites:[glow(part,pos.clone(),r*2.6)],light,phase})}
// cuerpo
B(IX0,IX1,IY0,IY1,-IZ,-IZ+t,M.shell,'case');                    // lateral derecho, detrás de la board
B(IX0,IX1,IY0,IY0+t,-IZ,IZ,M.shell,'case');                     // piso
B(IX0,IX1,IY1-t,IY1,-IZ,IZ,M.shell,'case');                     // techo
B(IX0+30,IX1-40,IY1,IY1+.8,-IZ+16,IZ-16,M.topMesh,'case');       // rejilla superior sobre el radiador
// (la pared trasera se arma más abajo, con sus aberturas)                     // trasera
B(IX0-6,IX0,IY0,IY1,-IZ,IZ,M.shell,'case');                     // frente (detrás del marco)
// marco frontal en X de aluminio, con los brazos que salen hacia las asas (forma aproximada)
{const fx=IX0-14,len=Math.hypot(2*IZ,IY1-IY0)+40,ang=Math.atan2(IY1-IY0,2*IZ);
 [1,-1].forEach(sg=>{const m=new THREE.Mesh(new THREE.BoxGeometry(18,len,52),frameM);m.position.set(fx,0,0);m.rotation.x=sg*(Math.PI/2-ang);m.castShadow=true;groups.case.add(m)});
 // triángulos con rejilla arriba y abajo, con franja de luz
 [1,-1].forEach((sg,i)=>{const sh=new THREE.Shape();const yE=sg*(IY1-IY0)/2*0.92,yC=sg*28;sh.moveTo(-IZ+30,yE);sh.lineTo(IZ-30,yE);sh.lineTo(0,yC+sg*30);sh.lineTo(-IZ+30,yE);
   const g=new THREE.ShapeGeometry(sh);g.rotateY(-Math.PI/2);const m=new THREE.Mesh(g,triM);m.position.set(fx-9,0,0);groups.case.add(m);
   const mat=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});const st=new THREE.Mesh(new THREE.BoxGeometry(3,4,2*IZ-90),mat);st.position.set(fx-10,yE-sg*14,0);groups.case.add(st);
   LEDS.push({mats:[mat],sprites:[glow('case',V(fx-30,yE-sg*30,0),170,.35)],phase:.2+i*.4})});
 // asas: arriba y abajo, salen del frente y llegan a la medida exterior
 [[CY-24,CY,IY1],[-CY,-CY+24,IY0]].forEach(([y0,y1,yb])=>{[-1,1].forEach(z=>{B(-CX,IX1-80,y0,y1,z*(IZ-22)-14,z*(IZ-22)+14,frameM,'case');
   const up=y0>0;B(-CX,-CX+24,up?yb:y1,up?y0:yb,z*(IZ-22)-14,z*(IZ-22)+14,frameM,'case');B(IX1-104,IX1-80,up?yb:y1,up?y0:yb,z*(IZ-22)-14,z*(IZ-22)+14,frameM,'case')});
   B(-CX,-CX+24,y0,y1,-IZ+8,IZ-8,frameM,'case')});
 B(IX1-20,IX1,IY1-60,IY1,-IZ,IZ,frameDark,'case');}
// 3 ventiladores al frente y 1 atrás (incluidos; tamaño aproximado)
[165,30,-105].forEach((y,i)=>bigFan(64,'case',V(IX0+t+14,y,0),'x',V(60,0,0),i*.2));
bigFan(64,'case',V(IX1-t-14,150,10),'x',V(-60,0,0),.7);
// cubierta de la fuente
B(IX0+t,IX1-t,shY-2,shY,-IZ+t,IZ-6,M.shell,'case');
B(IX0+t,IX1-t,IY0+t,shY,IZ-8,IZ-6,M.shell,'case');
B(-60,20,shY+.05,shY+.3,-110,-70,M.chip,'case');                 // paso de cables
// 7 ranuras de expansión: las primeras las ocupa la gráfica (RANURAS_GRAFICA, lo dice la escena)
for(let i=RANURAS_GRAFICA;i<7;i++){const c=40-20.32*i+OFF.y;B(IX1+.1,IX1+.9,c-7,c+7,-96,8,M.metal,'case');Cyl(3,3,M.screw,'case',V(IX1+2,c,12),'x',16);
  for(let k=0;k<6;k++)B(IX1+.9,IX1+1,c-3,c+3,-84+k*14,-76+k*14,M.plastic,'case')}
// panel lateral de vidrio templado con marco
{const sg=B(IX0+4,IX1-4,IY0+4,IY1-4,IZ-4,IZ,GLASS,'panel');sg.castShadow=false;sg.renderOrder=5}
B(IX0,IX1,IY1-4,IY1,IZ-t,IZ,M.shell,'panel');B(IX0,IX1,IY0,IY0+4,IZ-t,IZ,M.shell,'panel');B(IX1-4,IX1,IY0,IY1,IZ-t,IZ,M.shell,'panel');B(IX0,IX0+4,IY0,IY1,IZ-t,IZ,M.shell,'panel');

const FUENTE=[-300,10],RAD_TECHO=[-16.5,271,10];
// pared trasera con aberturas (board, ventilador, ranuras y fuente); la escena la llama después de poner la fuente
function cerrarGabinete(){
rearWall(IX1-t,IX1,IY0,IY1,-IZ,IZ,[
  [52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],                                   // puertos de la board
  [80,220,-60,80],                                                           // ventilador trasero
  [40-20.32*6+OFF.y-9,40+OFF.y+9,-96,8],                     // ranuras de expansión
  [py0+OFF.y+2,py1+OFF.y-2,pz0+OFF.z+2,pz1+OFF.z-2]]);             // fuente
B(IX1-.2,IX1+.4,80,220,-60,80,grilleHoles,'case');
}
