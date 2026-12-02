//@@pieza mouse/logitech-mk235 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"mouse","nombre":"Mouse del combo MK235","fuentes":["https://speedlogic.com.co/tienda/combos-perifericos/combo-logitech-teclado-mouse-mk235-inalambrico/"],"fotos":["refs/productos/opcion-3-kb.png","refs/productos/opcion-3-mouse.png","refs/productos/opcion-4-kb.png","refs/productos/opcion-4-mouse.png"],"detalle":{"kind":"m170","L":97.7,"W":61.5,"H":35.2,"name":"logitech","color":1842464,"receiver":true}}
// ══ MOUSE del combo MK235: 97,7 × 61,5 × 35,2 mm (ficha de Speed Logic), pequeño y simétrico, inalámbrico
marcar('mouse');
{const g=new THREE.Group();g.position.set(-440,F+2,-170);groups.mouse.add(g);const M=mouseModel('m170',{mat:std,srgb:true});M.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});g.add(M)}
// nano receptor USB en un puerto trasero de la board
B(X+4.1,X+10.7,141,152,-80,-77,std(0x15161a,.5,.1),'mb');   // va con la board para no desplazar la etiqueta del mouse
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['mouse',[-488.85,F+3,-130],[-391.15,F+3,-130],'97,7 mm']);
PER_DIMS.push(['mouse',[-378,F+3,-200.75],[-378,F+3,-139.25],'61,5 mm']);
PER_DIMS.push(['mouse',[-500,F+2,-170],[-500,F+37.2,-170],'35,2 mm']);
// mouse MK235
correr('mouse');
