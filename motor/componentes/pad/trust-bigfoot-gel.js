//@@pieza pad/trust-bigfoot-gel — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"pad","nombre":"Mousepad Trust Bigfoot Gel negro","fuentes":["https://speedlogic.com.co/tienda/pad-mouse/pad-mouse-trust-bigfoot-gel-negro/"],"fotos":["refs/productos/opcion-3-pad.jpg","refs/productos/opcion-4-pad.jpg","refs/productos/opcion-5-pad.jpg","refs/productos/opcion-6-pad.jpg"],"detalle":{"gel":true}}
// ══ MOUSEPAD Trust Bigfoot Gel: negro con reposamuñecas de gel. La ficha no publica medidas: tamaño aproximado
marcar('pad');
{const pm=std(0xffffff,.95,0,{map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#141517';g.fillRect(0,0,w,h);speckle(g,w,h,9000,.05,171)})});
 {const sh=new THREE.Shape();sh.moveTo(-95,0);sh.bezierCurveTo(-95,70,-70,115,10,115);sh.bezierCurveTo(80,115,110,70,110,0);sh.bezierCurveTo(110,-70,80,-115,10,-115);sh.bezierCurveTo(-70,-115,-95,-70,-95,0);
  const pg=new THREE.ExtrudeGeometry(sh,{depth:2,bevelEnabled:true,bevelSize:1,bevelThickness:.8,bevelSegments:2,curveSegments:40});pg.rotateX(Math.PI/2);const pd=new THREE.Mesh(pg,pm);pd.position.set(-470,F+2.8,-170);pd.castShadow=pd.receiveShadow=true;groups.pad.add(pd)}   // forma redondeada como el pad real
 const gel=new THREE.Mesh(new THREE.SphereGeometry(1,40,20,0,Math.PI*2,0,Math.PI/2),std(0x0c0d0f,.55,0,{envMapIntensity:.3}));
 gel.scale.set(36,16,80);gel.position.set(-528,F+3,-170);gel.castShadow=true;groups.pad.add(gel);}
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['pad',[-595,F+1,-285],[-595,F+1,-55],'≈ 230 mm']);
PER_DIMS.push(['pad',[-570,F+1,-30],[-370,F+1,-30],'≈ 200 mm']);
// Trust Bigfoot: medidas no publicadas
correr('pad');
