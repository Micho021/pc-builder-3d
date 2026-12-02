//@@pieza audifonos/logitech-h111 — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"audifonos","nombre":"Diadema Logitech H111","fuentes":["https://speedlogic.com.co/tienda/diademas/diadema-logitech-h111/"],"fotos":["refs/productos/opcion-3-headset.png","refs/productos/opcion-4-headset.png","refs/productos/opcion-5-headset.png","refs/productos/opcion-6-headset.png"],"detalle":{"type":"onear","color":5922405,"accent":9080726,"band":10133672,"metal":true,"mic":true,"cable":true}}
// ══ DIADEMA Logitech H111 (forma aproximada; la ficha no da medidas). Colores según su foto (refs/productos/opcion-3-headset.*):
//    diadema y horquillas plateadas, copas gris oscuro, micrófono negro; diadema delgada, copas redondas
//    con almohadillas de cuerina, micrófono a la izquierda y un solo cable de 3,5 mm
marcar('headset');
{const g=new THREE.Group();g.position.set(-470,F,-930);groups.headset.add(g);
 const add=m=>{m.castShadow=m.receiveShadow=true;g.add(m);return m};
 const hm=std(0xffffff,.45,.15,{map:matteTex}),pm=std(0xffffff,.8,0,{map:leatherTex}),silver=std(new THREE.Color('#a7aaaf').convertSRGBToLinear(),.35,.6),shellM=std(new THREE.Color('#45484d').convertSRGBToLinear(),.5,.2);
 const CZ0=64,CYc=40;
 [-1,1].forEach(sd=>{
  const shell=add(new THREE.Mesh(new THREE.CylinderGeometry(32,30,18,48),shellM));shell.rotation.x=Math.PI/2;shell.position.set(0,CYc,sd*(CZ0+4));
  const cush=add(new THREE.Mesh(new THREE.TorusGeometry(24,7,14,40),pm));cush.position.set(0,CYc,sd*(CZ0-8));
  const fork=add(new THREE.Mesh(new THREE.BoxGeometry(10,30,5),silver));fork.position.set(0,CYc+44,sd*(CZ0+4));});
 for(let i=0;i<40;i++){const rz=68,ry=82,yc=86,a0=i/40*Math.PI,a1=(i+1)/40*Math.PI,z0=rz*Math.cos(a0),y0=yc+ry*Math.sin(a0),z1=rz*Math.cos(a1),y1=yc+ry*Math.sin(a1);
   const m=add(new THREE.Mesh(new THREE.BoxGeometry(14,4,Math.hypot(z1-z0,y1-y0)+.8),silver));m.position.set(0,(y0+y1)/2,(z0+z1)/2);m.rotation.x=Math.atan2(-(y1-y0),z1-z0)}
 add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-10,24,-(CZ0+14)),V(-55,14,-(CZ0+8)),V(-100,18,-48)]),40,2,8,false),hm));
 add(new THREE.Mesh(new THREE.SphereGeometry(6,16,12),hm)).position.set(-104,18,-46);
 extra('headset',deskCable([[8,12,-(CZ0+12)],[40,1,-(CZ0+30)],[120,1,-60],[200,1,40],[260,1,250]],1.3),g.position);}
correr('headset');
