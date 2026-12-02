//@@pieza mouse/logitech-g-pro-x-superlight-2-negro — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"mouse","nombre":"Mouse Logitech G Pro X Superlight 2 negro","fuentes":["https://speedlogic.com.co/tienda/mouse/mouse-gamer-logitech-g-pro-x-superlight-2-negro-inalambrico/"],"fotos":["refs/productos/opcion-7-mouse.png"],"detalle":{"kind":"sl2","L":125,"W":63.5,"H":40,"name":"SUPERLIGHT","color":328966,"receiver":true}}
// ══ mouse Logitech G Pro X Superlight 2: 125 × 63,5 × 40 mm
//    Escena de la opción 7: a la derecha del gabinete; formas aproximadas, medidas de las fichas.
marcar('mouse');
 {const m=mouseModel('sl2',{color:0x111214,mat:std,srgb:true});m.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});m.position.set(-470,F+4,1480);groups.mouse.add(m)}
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['mouse',[-532.5,F+6,1540],[-407.5,F+6,1540],'125 mm']);
correr('mouse');
