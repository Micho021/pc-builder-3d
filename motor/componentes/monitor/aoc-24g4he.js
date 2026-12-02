//@@pieza monitor/aoc-24g4he — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"monitor","nombre":"Monitor AOC 24G4HE 24\" Fast IPS FHD 200 Hz","medidasMm":{"ancho":540,"alto":424.3,"fondo":193.9,"fuente":"ficha de Speed Logic (con base)"},"fuentes":["https://speedlogic.com.co/tienda/monitores/monitor-led-aoc-24-fast-ips-fhd-05ms-200hz-24g4he/"],"fotos":["refs/productos/monitor-aoc-24g4he/1.jpeg","refs/productos/monitor-aoc-24g4he/2.jpeg","refs/productos/monitor-aoc-24g4he/3.jpeg","refs/productos/monitor-aoc-24g4he/4.jpeg"]}
// ══ AOC 24G4HE: marco negro de bordes finos, cuello corto y base plana hexagonal (fotos de Speed Logic, refs/productos/monitor-aoc-24g4he/).
//    Medidas de la ficha: 540 × 424,3 × 193,9 mm con base. La base hexagonal se dibuja rectangular de 194 × 230 mm (aproximado).
marcar('monitor');
buildMonitor({diag:23.8,x:-245,z:-605,standH:80,base:[80,100],rect:[194,230,8],straight:true,neckW:44,hz:'200 Hz'});
correr('monitor');
