//@@pieza teclado/logitech-k120 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción). Es el teclado del combo Logitech MK120
//@@datos {"tipo":"teclado","nombre":"Teclado Logitech K120 negro (membrana, tamaño completo, con cable; viene en el combo MK120)","medidasMm":{"ancho":450,"fondo":155,"alto":23.5,"fuente":"Logitech: 450 × 155 × 23,5 mm, 550 g (ficha del MK120); Bechtle: 450 × 155 × 23,6 mm"},"fuentes":["https://speedlogic.com.co/tienda/combos-perifericos/combo-logitech-teclado-mouse-mk120/","https://www.logitech.com/en-ca/product/desktop-mk120","https://support.logi.com/hc/en-au/articles/360023239554-MK120-Technical-Specifications"],"fotos":["refs/productos/combo-logitech-mk120/1.png"],"detalle":{"W":450,"D":155,"H":23.5,"layout":"full","color":1316119,"keyColor":1776671,"slim":true,"cable":true,"brand":"logitech"}}
// ══ Logitech K120: teclado de oficina de membrana, tamaño completo (con teclado numérico), negro, perfil bajo, sin luces y con cable
//    que sale atrás. Según la foto del combo MK120 de Speed Logic (refs/productos/combo-logitech-mk120/1.png).
//    Aproximado: distribución (se usa la española; la tienda no la dice), alto del frente y de atrás, alto de las teclas.
marcar('kb');
buildKeyboardTKL({x0:-567,x1:-412,z0:-800,z1:-350,hf:10,hb:15,H:23.5,keyH:6,led:false,full:true,plate:std(new THREE.Color('#141517').convertSRGBToLinear(),.55,.08),
  labels:['450 mm','155 mm','23,5 mm'],cable:[[-412,F+10,-560],[-380,F+2,-560],[-330,F+2,-540],[-290,F+2,-430],[-230,F+2,-250],[-205,F+2,-130]]});
correr('kb');
