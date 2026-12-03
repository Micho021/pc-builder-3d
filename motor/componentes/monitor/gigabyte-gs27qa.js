//@@pieza monitor/gigabyte-gs27qa — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"monitor","nombre":"Monitor Gigabyte GS27QA 27\" QHD 180 Hz SS IPS","fuentes":["https://speedlogic.com.co/tienda/monitores/monitor-led-gigabyte-27-ssips-2k-qhd-1ms-180hz-gs27qa/"],"fotos":["refs/productos/monitor-gigabyte-gs27qa/1.png","refs/productos/monitor-gigabyte-gs27qa/2.png","refs/productos/monitor-gigabyte-gs27qa/3.png","refs/productos/monitor-gigabyte-gs27qa/5.png"],"medidasMm":{"ancho":619,"alto":447,"fondo":172,"altoSinBase":365.5,"fuente":"ficha de Speed Logic: con base 619 × 447 × 172 mm, sin base 619 × 365,5 × 50,2 mm; 5,26 kg; VESA 100 × 100; solo inclinación (−5° a +20°)"}}
// ══ Gigabyte GS27QA, 27" 2560 × 1440 a 180 Hz (SS IPS), 2 HDMI 2.0 y 1 DisplayPort 1.4 (ficha de Speed Logic).
//    Forma según las 5 fotos de Speed Logic (refs/productos/monitor-gigabyte-gs27qa/): bordes finos en 3 lados y franja abajo con el logo,
//    cuello recto y delgado, pie bajo de patas en «V» que casi no sobresale hacia adelante (foto de costado); atrás, una carcasa hexagonal (foto 3).
//    Medidas de la ficha: la base sube la pantalla ≈ 81 mm (447 − 365,5). Aproximado (medido a ojo en las fotos): ancho entre las puntas del pie
//    (≈ 175 mm), largo de las patas (≈ 120 mm) y ancho del cuello; la carcasa de atrás se dibuja con la forma común de buildMonitor (no hexagonal).
marcar('monitor');
buildMonitor({diag:27,x:-255,z:-610,standH:81,base:[95,120],patas:[175,120],straight:true,neckW:36,hz:'180 Hz'});
correr('monitor');
