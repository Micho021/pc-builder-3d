//@@pieza mouse/logitech-g502-x-hero — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"mouse","nombre":"Mouse Logitech G502 X Hero (con cable)","fuentes":["https://speedlogic.com.co/tienda/mouse/mouse-gamer-logitech-g502-x-hero/"],"fotos":["refs/productos/mouse-logitech-g502-x-hero/1.png","refs/productos/mouse-logitech-g502-x-hero/2.png","refs/productos/mouse-logitech-g502-x-hero/3.png","refs/productos/mouse-logitech-g502-x-hero/4.png"],"detalle":{"kind":"g502","L":132,"W":75,"H":40,"name":"G502 X","color":1316119}}
// ══ Logitech G502 X Hero (con cable): usa el modelo del G502 HERO; las fotos de Speed Logic (refs/productos/mouse-logitech-g502-x-hero/)
//    muestran la misma silueta (apoyo del pulgar, botones laterales, rueda) con detalles distintos. Medidas del G502 HERO, aproximadas para el G502 X.
marcar('mouse');
buildMouse({kind:'g502',x:-460,z:-170,on:2,L:132,W:75,H:40,shape:'ergo',rgb:true,labels:['≈ 132 mm','≈ 75 mm','≈ 40 mm'],
  cable:[[-394,F+10,-172],[-360,F+3,-162],[-300,F+3,-130],[-240,F+3,-110],[-205,F+3,-100]]});
correr('mouse');
