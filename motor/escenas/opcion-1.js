// Escena 3D de la opción 14 (EE. UU., Newegg) (la usa generar.mjs con plantilla/pc.html). Cada parte empieza con «//@@ nombre».
//@@ escena
const HOME={pos:new THREE.Vector3(-1700,700,-1500),tgt:new THREE.Vector3(-280,-70,-420)},CAM_MAX=2200,LUZ_IN=[-20,60,-40],ROOTZ=0,RANURAS_GRAFICA=2;   // encuadre de esta escena; ranuras de expansión que ocupa la gráfica
//@@usa base/escena-pc
//@@usa gabinete/gamemax-defender-mesh
//@@usa board/gigabyte-b550m-ds3h
//@@usa cpu/amd-ryzen-5-5600
//@@usa disipador/amd-wraith-stealth

//@@usa ram/corsair-vengeance-lpx-ddr4-3200-2x8
//@@usa ssd/kingston-nv3-1tb
//@@usa gpu/gigabyte-rtx-5060-windforce-8

//@@usa fuente/corsair-cx650
// ══ CABLES (recorrido aproximado)
const pf=px0;
const p24=[[pf,-120,-45],[pf-30,-100,-58],[-40,-70,-62],[-60,-20,-62],[-64,60,-75],[-68,112,-84]];   // al conector de 24 pines de la B550M DS3H (como en la opción 1, misma placa)
bundle(p24,6,3.2,1.6,[0,0,1]);bundle(p24,6,3.2,1.6,[0,1,0]);
B(-74,-64,86,139,zb+2,zb+16,M.plasticSoft,'cables');
bundle([[pf,-130,-55],[-20,-110,-75],[-56,40,-88],[-56,180,-88],[40,203,-88],[159,203,-88],[159,193,-88]],4,2.6,1.4,[0,0,1]);
B(150,168,191,197,zb+1,zb+14,M.plasticSoft,'cables');
Cyl(11,24,M.sleeve,'cables',V(pf-10,-125,-50),'x',20);
bundle([[pf,-125,-20],[pf-30,-96,30],[-32,-25,30],[-32,10,40],[4,33,gz1+16]],4,2.6,1.4,[1,0,0]);   // cable PCIe de 8 pines de la RTX 5060 WINDFORCE (conector como en la opción 1)
B(-6,14,27,39,gz1+7,gz1+15,M.plasticSoft,'cables');

cerrarGabinete();   // pared trasera con sus aberturas (la define el gabinete)

//@@usa base/perifericos
ESCRITORIO.monitor=[-235,-687];ESCRITORIO.kb=[-271,-518];ESCRITORIO.mouse=[-440,-300];ESCRITORIO.headset=[-470,-1010];   // como en la opción 12 (sin pad)
//@@usa teclado/hyperx-alloy-origins-core
//@@usa mouse/logitech-g203-blanco
//@@usa audifonos/logitech-h111
//@@usa monitor/acer-aopen-24kg1y-x3
// ══ MEDIDAS (coordenadas del armado)
const dimMat=new THREE.LineBasicMaterial({color:0x8a93a0});
const dimLabels=[];
// el texto, si no se da, es el largo de la línea en mm (la línea sale de las medidas de la ficha de cada pieza)
function dline(a,b,text){if(text===undefined){const L=Math.round(V(...a).distanceTo(V(...b))*10)/10;text=String(L).replace('.',',')+' mm'}const g=new THREE.BufferGeometry().setFromPoints([V(...a),V(...b)]);groups.dims.add(new THREE.Line(g,dimMat));dimLabels.push({text,pos:V((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)})}
dline([-CX-40,-CY,CZ],[-CX-40,CY,CZ]);dline([-CX,-CY-20,CZ+26],[CX,-CY-20,CZ+26]);dline([-CX-40,-CY-20,-CZ],[-CX-40,-CY-20,CZ]);
dline([gx0+OFF.x,-36,gz1+OFF.z+22],[gx1+OFF.x,-36,gz1+OFF.z+22]);
dline([BX0+OFF.x,BY1+OFF.y+12,zb+OFF.z],[BX1+OFF.x,BY1+OFF.y+12,zb+OFF.z]);
groups.dims.visible=false;

// medidas de los periféricos (coordenadas del mundo, sin reflejo). "≈" = medida aproximada
const dimsPer=new THREE.Group();dimsPer.visible=false;scene.add(dimsPer);const perDims=[];
function dlineP(part,a,b,text){const A=V(...a),Bv=V(...b),g=new THREE.Group();
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([A,Bv]),dimMat));
  const d=Bv.clone().sub(A).normalize(),up=Math.abs(d.y)>.9?V(1,0,0):V(0,1,0);
  [A,Bv].forEach(p=>g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([p.clone().addScaledVector(up,-7),p.clone().addScaledVector(up,7)]),dimMat)));
  dimsPer.add(g);perDims.push({part,g,text,pos:A.clone().add(Bv).multiplyScalar(.5)})}
PER_DIMS.forEach(d=>dlineP(...d));   // cotas de los periféricos (las da cada pieza)

const floor=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.ShadowMaterial({opacity:0.22}));
floor.rotation.x=-Math.PI/2;floor.position.y=F;floor.receiveShadow=true;scene.add(floor);

//@@ despiece
const EXPLODE={mb:V(0,0,0),cpu:V(0,12,90),cooler:V(0,200,170),ram:V(0,60,110),ssd:V(0,0,70),gpu:V(0,-40,240),psu:V(0,-10,250),case:V(0,0,0),panel:V(0,0,320),cables:V(0,0,0),dims:V(0,0,0)};
//@@ centros
centers.case=V(-CX+10,CY-25,-CZ);centers.mb=V(0+OFF.x,0+OFF.y,-(zb+OFF.z));
//@@ foco
  if(id)focus=id==='case'?V(0,-5,0):centers[id].clone().add(mz(groups[id].position));
//@@ orden
const ORDER=['cpu','ram','ssd','gpu','psu','kb','mouse','headset','monitor','mb','case'];
//@@ conexiones3d
CONN_H=[[52+OFF.y,189+OFF.y,-96+OFF.z,-52+OFF.z],[40-20.32*3+OFF.y-9,40+OFF.y+9,-92,12],[py0+OFF.y+2,py1+OFF.y-2,-82+OFF.z+2,68+OFF.z-2]],CONN_X=CX;
