//@@pieza wifi/tp-link-archer-t2u — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"wifi","nombre":"Adaptador WiFi USB TP-Link Archer T2U AC600","medidasMm":null,"fuentes":["https://speedlogic.com.co/tienda/redes/adaptador-inalambrico-usb-tplk-archer-t2u-ac600-1ant/"],"fotos":["refs/productos/opcion-3-wifi.png","refs/productos/opcion-4-wifi.png","refs/productos/opcion-9-wifi.png"]}
// ══ ADAPTADOR WIFI USB conectado en un puerto USB trasero
grupo('wifi');
{const wm=std(0x15161a,.5,.1);B(X+4.1,X+24,141,152,-89.5,-85.5,wm,'wifi');Cyl(2.6,64,wm,'wifi',V(X+20,152+32,-87.5),null,16)}
