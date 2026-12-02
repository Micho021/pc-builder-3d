//@@pieza mouse/logitech-g203-blanco — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"mouse","nombre":"Mouse Logitech G203 LIGHTSYNC blanco (con cable)","medidasMm":{"largo":116.6,"ancho":62.15,"alto":38.2,"fuente":"ficha de Logitech: 116,6 × 62,15 × 38,2 mm, 85 g, cable de 2,1 m"},"fuentes":["https://www.newegg.com/logitech-910-005791-g203-lightsync-usb-wired/p/N82E16826197391","https://logitechg.com/en-sa/products/gaming-mice/g203-lightsync-rgb-gaming-mouse.html"],"fotos":["refs/productos/mouse-logitech-g203-blanco/01.jpg","refs/productos/mouse-logitech-g203-blanco/02.jpg","refs/productos/mouse-logitech-g203-blanco/04.jpg"],"detalle":{"kind":"g203","L":116.6,"W":62.15,"H":38.2,"name":"G203","color":15592942}}
// ══ Logitech G203 LIGHTSYNC blanco (910-005791): la misma forma «g203» de mouseModel que la versión negra (mismo producto, otro color).
//    Color según las fotos de Newegg (refs/productos/mouse-logitech-g203-blanco/): cuerpo blanco grisáceo mate, rueda gris,
//    logo G y franja trasera con luz RGB, cable blanco. Perfil y recorrido de la franja: aproximados (como en la negra).
marcar('mouse');
buildMouse({kind:'g203',color:0xeeeeee,x:-460,z:-170,on:2,L:116.6,W:62.15,H:38.2,rgb:true,labels:['116,6 mm','62,15 mm','38,2 mm'],
  cable:[[-387,F+9,-170],[-360,F+3,-162],[-300,F+3,-130],[-240,F+3,-110],[-205,F+3,-100]]});
correr('mouse');
