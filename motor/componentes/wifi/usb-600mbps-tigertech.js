//@@pieza wifi/usb-600mbps-tigertech — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"wifi","nombre":"Adaptador WiFi USB 600 Mbps doble banda","medidasMm":null,"fuentes":["https://tigercomputadores.com/producto/usb-wifi-600mbps-plug-and-play-pc/"],"fotos":["refs/productos/opcion-5-wifi.img","refs/productos/opcion-6-wifi.img"]}
// ══ ADAPTADOR WIFI USB 600 Mbps conectado en un puerto USB trasero. Según la foto de TigerTech (refs/productos/opcion-5-wifi.*):
//    cuerpo negro pequeño con etiqueta naranja y sin antena a la vista. El texto de la misma ficha dice «antena desmontable»: las fuentes no coinciden.
grupo('wifi');
{const wm=std(0x15161a,.5,.1);B(X+4.1,X+26,140,153,-90,-85,wm,'wifi');B(X+12,X+20,141,152,-85,-84.6,std(new THREE.Color('#e8792a').convertSRGBToLinear(),.6,.05),'wifi')}
