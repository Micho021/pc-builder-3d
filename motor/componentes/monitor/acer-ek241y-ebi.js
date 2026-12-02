//@@pieza monitor/acer-ek241y-ebi — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"monitor","nombre":"Monitor Acer EK241Y (Cyberpuerta: «EK241Y Ebi»; ficha de CVA: EK241Y P0bi) 23,8\" 144 Hz","medidasMm":{"ancho":538.8,"alto":411,"fondo":192,"fuente":"ficha de Acer México distribuida por CVA para el número de parte UM.QE1AA.009: 538,8 × 411 × 192 mm con soporte"},"fuentes":["https://www.cyberpuerta.mx/Computo-Hardware/Monitores/Monitores/Monitor-Acer-EK241Y-Ebi-LED-IPS-23-8-1920x1080-Full-HD-FreeSync-144Hz-HDMI-Negro.html","https://apicvaservices.grupocva.com/api/v2/pdf_service/descarga_ficha/10479606","https://eprel.ec.europa.eu/fiches/electronicdisplays/Fiche_2347456_EN.pdf"],"fotos":["refs/productos/monitor-acer-ek241y-ebi/1.png","refs/productos/monitor-acer-ek241y-ebi/2.png","refs/productos/monitor-acer-ek241y-ebi/4.png","refs/productos/monitor-acer-ek241y-ebi/5.png"]}
// ══ Acer EK241Y P0bi (UM.QE1AA.009): 23,8", 538,8 × 411 × 192 mm con soporte (ficha de CVA, refs/productos/monitor-acer-ek241y-ebi/ficha-cva-UM.QE1AA.009.pdf).
//    Según las fotos de Cyberpuerta: marcos delgados arriba y a los lados, franja inferior un poco más ancha con el logo,
//    cuello recto y corto, base rectangular de esquinas redondeadas. Ancho de la base (≈ 210 mm): aproximado, de la foto 2.png;
//    su fondo (192 mm) es el de la ficha. Alto del soporte calculado para que el total dé los 411 mm de la ficha.
marcar('monitor');
buildMonitor({diag:23.8,x:-245,z:-605,standH:88,rect:[180,210,12],straight:true,neckW:42,hz:'144 Hz'});
correr('monitor');
