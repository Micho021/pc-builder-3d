//@@pieza audifonos/logitech-g-pro-x-2-blanca — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"audifonos","nombre":"Diadema Logitech G Pro X 2 Lightspeed blanca","fuentes":["https://speedlogic.com.co/tienda/diademas/diadema-gamer-logitech-g-pro-x-2-lightspeed-bluetooth-blanco/"],"fotos":["refs/productos/opcion-7-headset.png"],"detalle":{"type":"pro","color":15987697,"accent":12172739,"pad":15790318,"band":12172739,"logo":"G","logoColor":"#9a9ea5","mic":true}}
// ══ diadema Logitech G Pro X 2 blanca (forma aproximada), acostada entre el gabinete y el pad
//    Escena de la opción 7: a la derecha del gabinete; formas aproximadas, medidas de las fichas.
marcar('headset');
 {const g=new THREE.Group();g.position.set(-420,F,330);g.rotation.y=.4;groups.headset.add(g);const w=std(0xe9eaec,.5,.1),d=std(0x2a2b2f,.7,.05);
  const band=new THREE.Mesh(new THREE.TorusGeometry(88,8,12,40,Math.PI),w);band.rotation.x=-Math.PI/2;band.position.y=12;band.castShadow=true;g.add(band);
  [-1,1].forEach(sg=>{const cup=new THREE.Mesh(new THREE.CylinderGeometry(46,46,34,32),w);cup.rotation.z=Math.PI/2;cup.position.set(sg*88,44,0);cup.castShadow=true;g.add(cup);
    const pad=new THREE.Mesh(new THREE.TorusGeometry(34,9,10,32),d);pad.rotation.y=Math.PI/2;pad.position.set(sg*70,44,0);g.add(pad)})}
correr('headset');
