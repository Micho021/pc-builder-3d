//@@pieza teclado/logitech-g413 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"teclado","nombre":"Teclado Logitech G413 Carbon (mecánico, tamaño completo, luz roja, con cable)","medidasMm":{"ancho":445,"fondo":132,"alto":34,"fuente":"Logitech (hoja técnica del G413): 445 × 132 × 34 mm, 1105 g sin cable; Tom's Hardware midió el cuerpo en 15,6 mm adelante y 19,4 mm atrás"},"fuentes":["https://pcmastersbogota.com.co/producto/logitech-g413-led-rojo-mecanico/","https://support.logi.com/hc/en-au/articles/360023462373-G413-Carbon-Silver-Mechanical-Gaming-Keyboard-Technical-Specifications","https://www.tomshardware.com/uk/news/logitech-g413-carbon-mechanical-keyboard,34184.html"],"fotos":["refs/productos/teclado-logitech-g413/1.png","refs/productos/teclado-logitech-g413/2.png","refs/productos/teclado-logitech-g413/3.png"],"detalle":{"W":445,"D":132,"H":34,"layout":"full","color":1513759,"rgb":false,"legend":"#ff2a2a","cable":true,"brand":"logitech"}}
// ══ Logitech G413 Carbon: tamaño completo, placa de aluminio cepillado gris muy oscuro, teclas negras flotantes con luz roja fija
//    (sin RGB), logo «G» arriba a la derecha y cable atrás. Según las fotos de PC Masters (refs/productos/teclado-logitech-g413/).
//    Aproximado: distribución española, alto del frente y de atrás.
marcar('kb');
buildKeyboardTKL({x0:-560,x1:-428,z0:-797,z1:-352,hf:16,hb:22,H:34,full:true,ledColor:0xff1e1e,legendColor:'#ff2a2a',plate:std(new THREE.Color('#1e1f23').convertSRGBToLinear(),.4,.7),
  logo:{t:'G',d:5.5,s:21.5,w:.8,color:'#8a8d93'},
  labels:['445 mm','132 mm','34 mm'],cable:[[-428,F+16,-560],[-380,F+2,-560],[-330,F+2,-540],[-290,F+2,-430],[-230,F+2,-250],[-205,F+2,-130]]});
correr('kb');
