//@@pieza teclado/redragon-k552-kumara — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"teclado","nombre":"Teclado Redragon Kumara K552 RGB (TKL, mecánico, con cable, switch rojo)","medidasMm":{"ancho":354,"fondo":123,"alto":37,"fuente":"Redragon (tienda oficial): 123 × 354 × 37 mm (los rótulos de largo y ancho están cruzados); Dangerfield: 354 × 124 × 37 mm, 872 g"},"fuentes":["https://speedlogic.com.co/tienda/teclados/teclado-redragon-kumara-rgb-mecanico-k552rgb-1/","https://redragonshop.com/products/redragon-kumara-k552","https://dangerfield.com.au/products/k552rgb-1-kumara-wired-kb"],"fotos":["refs/productos/teclado-redragon-k552-kumara/1.png","refs/productos/teclado-redragon-k552-kumara/2.png"],"detalle":{"W":354,"D":123,"H":37,"layout":"tkl","color":1316119,"rgb":true,"cable":true,"brand":"REDRAGON"}}
// ══ Redragon Kumara K552: mecánico sin teclado numérico (87 teclas), negro, RGB bajo cada tecla, cable al centro de atrás.
//    Según las fotos de Speed Logic (refs/productos/teclado-redragon-k552-kumara/): distribución latinoamericana con Ñ, marco negro
//    delgado y el logo rojo «REDRAGON» sobre la placa, entre la columna de navegación y las flechas.
//    Aproximado: alto del frente y de atrás, tamaño del logo, recorrido del cable.
marcar('kb');
buildKeyboardTKL({x0:-551,x1:-428,z0:-781,z1:-427,hf:16,hb:23,H:37,plate:std(new THREE.Color('#141517').convertSRGBToLinear(),.6,.1),
  logo:{t:'REDRAGON',d:2,s:16.75,w:2.9,color:'#e0202a'},labels:['354 mm','123 mm','37 mm'],
  cable:[[-428,F+14,-604],[-395,F+2,-600],[-340,F+2,-570],[-300,F+2,-440],[-230,F+2,-250],[-205,F+2,-130]]});
correr('kb');
