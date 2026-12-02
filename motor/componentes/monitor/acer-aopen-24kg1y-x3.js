//@@pieza monitor/acer-aopen-24kg1y-x3 — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"monitor","nombre":"Monitor Acer AOpen 24KG1Y X3bip 23,8\" 200 Hz","medidasMm":{"ancho":null,"alto":null,"fondo":null,"fuente":"Newegg y Acer no publican las medidas exteriores de este modelo (consultado el 1 dic 2026): solo el área visible sale de la ficha (23,8\" en 16:9 = 527 × 296 mm); marcos, soporte y base: aproximados, de las fotos"},"fuentes":["https://www.newegg.com/p/N82E16824011533"],"fotos":["refs/productos/monitor-acer-aopen-24kg1y-x3/05.png","refs/productos/monitor-acer-aopen-24kg1y-x3/07.png","refs/productos/monitor-acer-aopen-24kg1y-x3/11.png","refs/productos/monitor-acer-aopen-24kg1y-x3/13.png"]}
// ══ Acer AOpen 24KG1Y X3bip (UM.QX1AA.310): 23,8" IPS 1920 × 1080, 200 Hz, solo inclinación, VESA 100 × 100 (ficha de Newegg).
//    Según las fotos de Newegg (refs/productos/monitor-acer-aopen-24kg1y-x3/): marcos delgados arriba y a los lados, franja inferior
//    un poco más ancha con el logo, cuello recto y angosto, base rectangular plana más ancha que honda; atrás, «AOPEN» arriba al centro.
//    Ancho de la base (≈ 210 mm), su fondo (≈ 170 mm) y el alto del soporte (≈ 85 mm): aproximados, proporciones de las fotos 05 y 13.
marcar('monitor');
buildMonitor({diag:23.8,x:-245,z:-605,standH:85,rect:[170,210,10],straight:true,neckW:36,hz:'200 Hz'});
correr('monitor');
