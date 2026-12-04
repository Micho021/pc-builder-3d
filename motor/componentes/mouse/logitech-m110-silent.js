//@@pieza mouse/logitech-m110-silent — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"mouse","nombre":"Mouse Logitech M110 Silent negro (con cable)","medidasMm":{"largo":113,"ancho":61.7,"alto":38.4,"fuente":"Logitech: 112,96 × 61,7 × 38,4 mm, 85 g (la página rotula «alto» el largo)"},"fuentes":["https://speedlogic.com.co/tienda/mouse/mouse-logitech-m110-silent-usb-negro/","https://logitech.com/en-gb/products/mice/m110-silent-corded-mouse.html"],"fotos":["refs/productos/mouse-logitech-m110-silent/1.png","refs/productos/mouse-logitech-m110-silent/2.png","refs/productos/mouse-logitech-m110-silent/3.png","refs/productos/mouse-logitech-m110-silent/4.png"],"detalle":{"kind":"m110","L":113,"W":61.7,"H":38.4,"name":"M110","color":1316119}}
// ══ Logitech M110 Silent: forma «m110» de mouseModel (plantilla), hecha con la ficha de Logitech y las fotos de Speed Logic
//    (refs/productos/mouse-logitech-m110-silent/): simétrico, ovalado, negro con una franja gris abajo, rueda gris, «logi» en la palma
//    y cable por delante. Aproximado: perfil y alto de la franja.
marcar('mouse');
buildMouse({kind:'m110',x:-460,z:-170,on:2,L:113,W:61.7,H:38.4,rgb:false,labels:['113 mm','61,7 mm','38,4 mm'],
  cable:[[-398,F+9,-170],[-370,F+3,-162],[-300,F+3,-130],[-240,F+3,-110],[-205,F+3,-100]]});
correr('mouse');
