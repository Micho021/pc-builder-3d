//@@pieza mouse/redragon-m601-centrophorus — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"mouse","nombre":"Mouse Redragon Centrophorus M601 RGB negro (con cable)","medidasMm":{"largo":124,"ancho":71,"alto":39,"fuente":"Dangerfield: 124 × 71 × 39 mm, 140 g (otros vendedores: 136 g)"},"fuentes":["https://speedlogic.com.co/tienda/mouse/mouse-gamer-redragon-centrophorus2-m601-rgb/","https://dangerfield.com.au/products/m601-rgb-centrophor-mouse","https://rtings.com/mouse/reviews/redragon/m601-rgb-centrophorus"],"fotos":["refs/productos/mouse-redragon-m601-centrophorus/1.png","refs/productos/mouse-redragon-m601-centrophorus/2.png","refs/productos/mouse-redragon-m601-centrophorus/3.png","refs/productos/mouse-redragon-m601-centrophorus/4.png","refs/productos/mouse-redragon-m601-centrophorus/5.png"],"fotosNota":"la foto 5 muestra las pesas que trae (no se modelan)","detalle":{"kind":"m601","L":124,"W":71,"H":39,"name":"CENTROPHORUS","color":1316119}}
// ══ Redragon Centrophorus M601: forma «m601» de mouseModel (plantilla), hecha con las medidas de Dangerfield y las fotos de Speed Logic
//    (refs/productos/mouse-redragon-m601-centrophorus/): simétrico, clics con puntas abiertas, logo del dragón iluminado en la palma,
//    franja roja en el lomo, rayas de luz adelante a los lados, franja baja atrás, agujeros en los costados y cable por delante.
//    Aproximado: perfil, logo (se dibuja un óvalo con «RD»), recorrido de las luces.
marcar('mouse');
buildMouse({kind:'m601',x:-460,z:-170,on:2,L:124,W:71,H:39,rgb:true,labels:['124 mm','71 mm','39 mm'],
  cable:[[-385,F+9,-170],[-358,F+3,-162],[-300,F+3,-130],[-240,F+3,-110],[-205,F+3,-100]]});
correr('mouse');
