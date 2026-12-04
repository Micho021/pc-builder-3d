//@@pieza audifonos/logitech-g325-negra — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"audifonos","nombre":"Diadema Logitech G325 LIGHTSPEED negra (inalámbrica)","medidasMm":{"alto":194,"ancho":187,"fondo":81,"fuente":"ficha de Logitech: 194 × 187 × 81 mm, 212 g, drivers de 32 mm"},"fuentes":["https://speedlogic.com.co/tienda/diademas/diadema-logitech-g325-negra-lightspeed-inalambrica/","https://www.logitechg.com/en-za/products/gaming-audio/g325-lightspeed-headset.html"],"fotos":["refs/productos/audifonos-logitech-g325-negra/1.jpg","refs/productos/audifonos-logitech-g325-negra/4.jpg","refs/productos/audifonos-logitech-g325-negra/5.jpg","refs/productos/audifonos-logitech-g325-negra/6.jpg","refs/productos/audifonos-logitech-g325-negra/8.jpg"],"detalle":{"type":"gaming","color":1316119,"accent":1513499,"band":1316119,"logo":"G","logoColor":"#3a3b40","mic":false,"cable":false,"oval":1.22,"bisagra":9076991}}
// ══ Logitech G325 LIGHTSPEED negra: copas ovaladas negras mate con la tapa de tela, almohadillas de espuma, banda ancha acolchada y bisagra
//    con un detalle lila (fotos de Speed Logic, refs/productos/audifonos-logitech-g325-negra/: 1, 4, 5, 6 y 8). Sin micrófono de brazo: usa
//    micrófonos internos (foto 6, «micrófono beamforming»). Inalámbrica (receptor LIGHTSPEED o Bluetooth): sin cable.
//    Aproximado: forma de las copas y de la banda (genéricas de buildHeadset), tamaño de la bisagra.
marcar('headset');
buildHeadset({x:-470,z:-1060,shell:0x141517,accent:0x1b1c20,fork:0x1d1e22,bisagra:new THREE.Color('#8a7cff').convertSRGBToLinear().getHex(),mic:false,cable:false});
correr('headset');
