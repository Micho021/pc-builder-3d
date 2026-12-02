//@@pieza teclado/corsair-k100-rgb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"teclado","nombre":"Teclado Corsair K100 RGB óptico","fuentes":["https://speedlogic.com.co/tienda/teclados/teclado-corsair-k100-rgb-optico-negro/"],"fotos":["refs/productos/opcion-7-kb.png"],"detalle":{"W":470,"D":166,"H":38,"layout":"full","color":1447706,"rgb":true,"media":true,"wrist":true,"cable":true,"brand":"CORSAIR"}}
// ══ teclado Corsair K100 RGB: 470 × 166 × 38 mm
//    Escena de la opción 7: a la derecha del gabinete; formas aproximadas, medidas de las fichas.
marcar('kb');
 {const x0=-560,x1=-394,z0=865,z1=1335,y=F+4;B(x0,x1,y,y+26,z0,z1,std(0x16171a,.5,.4),'kb');
  keycaps({wa:'z',a0:z0,a1:z1,b0:x0,b1:x1,front:'min',y:y+26,mat:std(0x141518,.7,0,{envMapIntensity:.35}),group:groups.kb});
  const mat=ledMat();B(x0+4,x0+6,y+4,y+22,z0+6,z1-6,mat,'kb');B(x0+10,x1-10,y+26.6,y+27,z0+8,z0+12,mat,'kb');
  LEDS.push({mats:[mat],sprites:[glow('kb',V((x0+x1)/2,y+40,(z0+z1)/2),360,.25)],phase:.3})}
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['kb',[-590,F+6,865],[-590,F+6,1335],'470 mm']);
correr('kb');
