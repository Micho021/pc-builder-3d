//@@pieza disipador/corsair-nautilus-360-argb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"disipador","nombre":"Corsair Nautilus 360 ARGB","clase":"líquida","zocalos":["AM4","AM5"],"radiadorMm":{"largo":397,"ancho":120,"grosor":27,"fuente":"aproximado (radiador de 360 mm con 3 ventiladores de 120 mm)"},"necesita":"RAD_TECHO (gabinete con radiador de 360 mm arriba)","fuentes":["https://tigercomputadores.com/producto/watercooler-corsair-nautilus-360-argb/"],"fotos":["refs/productos/opcion-7-aio.webp"],"detalle":{"brand":"CORSAIR","rgb":[3918079,16732064,9059327]}}
// ══ REFRIGERACIÓN LÍQUIDA Corsair Nautilus 360 ARGB: bomba sobre el procesador (cx, cy) y radiador de 360 mm con 3 ventiladores ARGB
//    bajo el techo del gabinete, en RAD_TECHO = [x del centro, y de la cara superior, z del centro] (lo define el gabinete). Forma aproximada.
const [rx,ry,rz]=RAD_TECHO;
grupo('aio');
Cyl(36,26,M.plastic,'aio',V(cx,cy,zb+20),'z',56);
Cyl(30,2,M.plasticSoft,'aio',V(cx,cy,zb+34),'z',56);
{const mat=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});const ring=new THREE.Mesh(new THREE.TorusGeometry(31,2,10,64),mat);ring.position.set(cx,cy,zb+33.5);groups.aio.add(ring);
 LEDS.push({mats:[mat],sprites:[glow('aio',V(cx,cy,zb+44),70,.4)],phase:.35})}
// radiador de 360 mm bajo el techo con 3 ventiladores ARGB
B(rx-198.5,rx+198.5,ry-27,ry,rz-60,rz+60,M.heatDark,'aio');
{const items=[];for(let x=rx-188.5;x<rx+188.5;x+=3)items.push([x,ry-13.5,rz]);Inst(new THREE.BoxGeometry(.4,22,116),M.alu,'aio',items)}
[rx-120,rx,rx+120].forEach((x,i)=>{const f=Fan(57,'aio',V(x,ry-39,rz),'y',9,true);LEDS.push({mats:[f.userData.ledMat],sprites:[glow('aio',V(x,ry-51,rz),120,.35)],phase:.1+i*.15})});
{const tm=std(0x111214,.6,.1);[[0,-8],[1,8]].forEach(([k,dz])=>{const c=new THREE.CatmullRomCurve3([V(cx-30,cy+10+k*14,zb+30),V(cx-80,cy+40,zb+60+dz),V(rx-103.5,ry-56,rz+10+dz),V(rx-188.5,ry-31,rz+dz)]);
  const m=new THREE.Mesh(new THREE.TubeGeometry(c,60,6,12,false),tm);m.castShadow=true;groups.aio.add(m)})}
