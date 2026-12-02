//@@pieza mouse/genius-dx-125-c126 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"mouse","nombre":"Mouse del combo Genius C126","fuentes":["https://tigercomputadores.com/producto/combo-teclado-y-mouse-genius-slimstar-c126/"],"fotos":["refs/productos/opcion-5-kb.img","refs/productos/opcion-5-mouse.img","refs/productos/opcion-6-kb.img","refs/productos/opcion-6-mouse.img"],"detalle":{"kind":"dx125","L":105,"W":60,"H":37,"name":"GENIUS","color":1842464}}
// ══ MOUSE del combo Genius C126 (DX-125): 105 × 60 × 37 mm (ficha de Genius), simétrico, con cable
marcar('mouse');
{const g=new THREE.Group();g.position.set(-440,F+2,-170);groups.mouse.add(g);const M=mouseModel('dx125',{mat:std,srgb:true});M.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});g.add(M);extra('mouse',deskCable([[-363,F+4,-170],[-335,F+3,-163],[-292,F+3,-138],[-240,F+3,-112],[-205,F+3,-100]],1.5))}
// nano receptor USB en un puerto trasero de la board
B(X+4.1,X+10.7,141,152,-80,-77,std(0x15161a,.5,.1),'mb');   // va con la board para no desplazar la etiqueta del mouse
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['mouse',[-492.5,F+3,-130],[-387.5,F+3,-130],'105 mm']);
PER_DIMS.push(['mouse',[-378,F+3,-200],[-378,F+3,-140],'60 mm']);
PER_DIMS.push(['mouse',[-505,F+2,-170],[-505,F+37,-170],'35 mm']);
// mouse MK235
correr('mouse');
