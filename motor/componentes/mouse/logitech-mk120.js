//@@pieza mouse/logitech-mk120 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción). Es el mouse del combo Logitech MK120
//@@datos {"tipo":"mouse","nombre":"Mouse del combo Logitech MK120 negro (con cable)","medidasMm":{"largo":113,"ancho":62,"alto":38,"fuente":"Logitech (ficha del MK120): 113 × 62 × 38 mm, 90 g. Bechtle da 132,1 × 38,1 × 28 mm (no cuadra). Logitech dice que el combo trae el mouse M100"},"fuentes":["https://speedlogic.com.co/tienda/combos-perifericos/combo-logitech-teclado-mouse-mk120/","https://www.logitech.com/en-ca/product/desktop-mk120","https://support.logi.com/hc/en-au/articles/360023239554-MK120-Technical-Specifications"],"fotos":["refs/productos/combo-logitech-mk120/1.png"],"fotosNota":"la foto del combo lo muestra pequeño; la forma sale de las fotos del M110 (refs/productos/mouse-logitech-m110-silent/), que tiene la misma medida","detalle":{"kind":"m110","L":113,"W":62,"H":38,"name":"MK120","color":1316119}}
// ══ Mouse del combo Logitech MK120 (M100): se usa la forma «m110» de mouseModel, porque el M100 y el M110 tienen la misma medida
//    (113 × 62 × 38 mm) y en la foto del combo se ven iguales: negro, ovalado, franja gris abajo y cable por delante.
//    Aproximado: forma tomada del M110.
marcar('mouse');
buildMouse({kind:'m110',x:-460,z:-170,on:2,L:113,W:62,H:38,rgb:false,labels:['113 mm','62 mm','38 mm'],
  cable:[[-398,F+9,-170],[-370,F+3,-162],[-300,F+3,-130],[-240,F+3,-110],[-205,F+3,-100]]});
correr('mouse');
