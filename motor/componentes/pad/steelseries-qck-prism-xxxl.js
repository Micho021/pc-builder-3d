//@@pieza pad/steelseries-qck-prism-xxxl — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"pad","nombre":"Mousepad SteelSeries QcK Prism XXXL RGB","fuentes":["https://tigercomputadores.com/producto/mousepad-steelseries-qck-prism-xxxl-rgb/"],"fotos":["refs/productos/opcion-7-pad.png"]}
// ══ pad SteelSeries QcK Prism XXXL: 1220 × 590 × 4 mm con borde RGB
//    Escena de la opción 7: a la derecha del gabinete; formas aproximadas, medidas de las fichas.
marcar('pad');
 B(-800,-210,F,F+4,490,1710,std(0x0b0b0d,1,0,{envMapIntensity:.2}),'pad');
 {const mat=ledMat();[[-800,-210,486,490],[-800,-210,1710,1714],[-804,-800,486,1714],[-210,-206,486,1714]].forEach(([x0,x1,z0,z1])=>B(x0,x1,F,F+3.5,z0,z1,mat,'pad'));
  LEDS.push({mats:[mat],sprites:[glow('pad',V(-505,F+30,1100),500,.18)],phase:.15})}
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['pad',[-830,F+2,490],[-830,F+2,1710],'1220 mm']);
PER_DIMS.push(['pad',[-800,F+2,460],[-210,F+2,460],'590 mm']);
correr('pad');
