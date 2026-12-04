//@@pieza teclado/logitech-g213 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"teclado","nombre":"Teclado Logitech G213 Prodigy RGB (membrana, tamaño completo, reposamuñecas, con cable)","medidasMm":{"ancho":452,"fondo":218,"alto":33,"fuente":"Logitech: 452 × 218 × 33 mm (el fondo incluye el reposamuñecas), 1000 g; la hoja técnica dice 1,1 kg"},"fuentes":["https://speedlogic.com.co/tienda/teclados/teclado-gamer-logitech-g213-rgb/","https://www.logitechg.com/product/g213-rgb-gaming-keyboard","https://static.pcrichard.com/docs/920-008083_Specifications-Sheet_01.pdf"],"fotos":["refs/productos/teclado-logitech-g213/1.png"],"detalle":{"W":452,"D":218,"H":33,"layout":"full","wrist":true,"color":1316119,"rgb":true,"cable":true,"brand":"logitech"}}
// ══ Logitech G213 Prodigy: tamaño completo, teclas de membrana de alto normal con RGB, reposamuñecas pegado, 4 teclas multimedia
//    sobre el teclado numérico y cable atrás. Según la foto de Speed Logic (refs/productos/teclado-logitech-g213/1.png).
//    Aproximado: fondo del reposamuñecas (≈ 55 mm de los 218), distribución española, alto del frente y de atrás.
marcar('kb');
buildKeyboardTKL({x0:-575,x1:-412,z0:-801,z1:-349,hf:18,hb:26,H:33,full:true,wrist:55,media:true,plate:std(new THREE.Color('#141517').convertSRGBToLinear(),.6,.1),
  labels:['452 mm','218 mm','33 mm'],cable:[[-412,F+16,-560],[-380,F+2,-560],[-330,F+2,-540],[-290,F+2,-430],[-230,F+2,-250],[-205,F+2,-130]]});
correr('kb');
