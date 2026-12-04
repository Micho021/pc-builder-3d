//@@pieza mouse/redragon-m711-cobra-blanco — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"mouse","nombre":"Mouse Redragon Cobra M711 RGB blanco (con cable)","medidasMm":{"largo":127,"ancho":66,"alto":40,"fuente":"las fuentes no coinciden: MouseSpecs ≈ 127 × 66 × 40 mm, ≈ 105 g; EloShapes 130 × 60 × 42,1 mm, 100 g. Hay varias versiones del M711 (la FPS es otra); se usan las de MouseSpecs (aproximado)"},"fuentes":["https://speedlogic.com.co/tienda/mouse/mouse-gamer-redragon-cobra-m711w-rgb-blanco/","https://mousespecs.org/redragon-cobra-m711/","https://www.eloshapes.com/mouse/compare?p=redragon-m711"],"fotos":["refs/productos/mouse-redragon-m711-cobra-blanco/1.png","refs/productos/mouse-redragon-m711-cobra-blanco/2.png","refs/productos/mouse-redragon-m711-cobra-blanco/3.png","refs/productos/mouse-redragon-m711-cobra-blanco/4.png","refs/productos/mouse-redragon-m711-cobra-blanco/5.png"],"detalle":{"kind":"m711","L":127,"W":66,"H":40,"name":"COBRA","color":15987697}}
// ══ Redragon Cobra M711 blanco: forma «m711» de mouseModel (plantilla), según las fotos de Speed Logic
//    (refs/productos/mouse-redragon-m711-cobra-blanco/): largo, blanco brillante, franja de luz alrededor de la parte baja, franja iluminada
//    en el lomo con 3 botones de DPI, logo del dragón iluminado, 2 botones a la izquierda y cable blanco por delante.
//    Aproximado: medidas (ver la ficha), perfil, recorrido de las luces; el cable sobre el escritorio se dibuja oscuro.
marcar('mouse');
buildMouse({kind:'m711',x:-460,z:-170,on:2,L:127,W:66,H:40,rgb:true,labels:['≈ 127 mm','≈ 66 mm','≈ 40 mm'],
  cable:[[-382,F+9,-170],[-355,F+3,-162],[-300,F+3,-130],[-240,F+3,-110],[-205,F+3,-100]]});
correr('mouse');
