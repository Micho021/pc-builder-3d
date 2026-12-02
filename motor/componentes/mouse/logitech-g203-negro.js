//@@pieza mouse/logitech-g203-negro — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"mouse","nombre":"Mouse Logitech G203 LIGHTSYNC negro (con cable)","medidasMm":{"largo":116.6,"ancho":62.15,"alto":38.2,"fuente":"ficha de Logitech: 116,6 × 62,15 × 38,2 mm, 85 g, cable de 2,1 m"},"fuentes":["https://pcmig.com.mx/producto/logitech-g203-rgb-lightsync-bk/","https://logitechg.com/en-sa/products/gaming-mice/g203-lightsync-rgb-gaming-mouse.html"],"fotos":["refs/productos/mouse-logitech-g203-negro/2.jpg","refs/productos/mouse-logitech-g203-negro/3.jpg","refs/productos/mouse-logitech-g203-negro/4.jpg","refs/productos/mouse-logitech-g203-negro/5.jpg"],"detalle":{"kind":"g203","L":116.6,"W":62.15,"H":38.2,"name":"G203","color":1184533}}
// ══ Logitech G203 LIGHTSYNC negro: forma «g203» de mouseModel (plantilla), hecha con la ficha de Logitech y las fotos de PCMIG
//    (refs/productos/mouse-logitech-g203-negro/): simétrico, logo G iluminado en la palma, franja RGB alrededor de la parte
//    baja de atrás, 2 botones a la izquierda y cable que sale por delante. Perfil y recorrido de la franja: aproximados.
marcar('mouse');
buildMouse({kind:'g203',x:-460,z:-170,on:2,L:116.6,W:62.15,H:38.2,rgb:true,labels:['116,6 mm','62,15 mm','38,2 mm'],
  cable:[[-387,F+9,-170],[-360,F+3,-162],[-300,F+3,-130],[-240,F+3,-110],[-205,F+3,-100]]});
correr('mouse');
