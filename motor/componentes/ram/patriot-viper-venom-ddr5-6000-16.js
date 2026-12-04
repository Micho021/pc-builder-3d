//@@pieza ram/patriot-viper-venom-ddr5-6000-16 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"ram","nombre":"Patriot Viper Venom 16 GB DDR5-6000 (1 módulo según la foto)","memoria":"DDR5","modulos":1,"medidasMm":{"largo":133.35,"alto":36.5,"fuente":"largo estándar de un módulo DIMM; alto aproximado, medido en la foto de Speed Logic (≈ 36,5 mm)"},"fuentes":["https://speedlogic.com.co/tienda/memorias-ram/memoria-ram-para-pc-ddr5-16g-6000mhz-viper-patriot-venom/"],"fotos":["refs/productos/ram-patriot-viper-venom-ddr5-6000-16/1.png"],"fotosNota":"Speed Logic no dice si son 1 × 16 GB o 2 × 8 GB; su única foto muestra un módulo, así que se dibuja uno (como la Corsair RS «16G» de la opción 8: conviene confirmarlo antes de comprar)","detalle":{"h":36,"color":2829363,"accent":12566463,"rgb":false,"brand":"VIPER VENOM"}}
// ══ RAM Patriot Viper Venom DDR5-6000 16 GB, un módulo. Según la foto de Speed Logic (refs/productos/ram-patriot-viper-venom-ddr5-6000-16/1.png,
//    consultada el 4/12/2026): disipador gris oscuro con dos ranuras en diagonal y franjas en relieve, logo rojo de la víbora a la izquierda,
//    placa plateada en la derecha con «VIPER» en rojo; sin luces. Alto aproximado (medido en la foto).
//    Va en la primera ranura de RAM_X (con un solo módulo, la ranura exacta la dice el manual de la placa: aproximado).
{const t=canvasTex(280,1024,(g,W,H)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,W,H);speckle(g,W,H,4000,.07,29);const w=H,h=W;
   g.save();g.translate(W,0);g.rotate(Math.PI/2);g.translate(0,h);g.scale(1,-1);   // en el costado del módulo el largo va a lo alto del dibujo: se gira 90°
   g.fillStyle='#d9dbdf';g.beginPath();g.moveTo(w*.62,0);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(w*.8,h);g.lineTo(w*.72,h*.3);g.lineTo(w*.62,h*.3);g.fill();   // placa plateada
   g.strokeStyle='#1d1e21';g.lineWidth=14;[[.29,.36],[.36,.43]].forEach(([a,b])=>{g.beginPath();g.moveTo(w*a,h*.3);g.lineTo(w*b,h*.75);g.stroke()});   // ranuras en diagonal
   g.fillStyle='#3a3b40';g.beginPath();g.moveTo(w*.33,0);g.lineTo(w*.5,0);g.lineTo(w*.68,h);g.lineTo(w*.6,h);g.fill();
   g.fillStyle='#d4232b';g.beginPath();g.moveTo(w*.06,h*.3);g.lineTo(w*.24,h*.3);g.lineTo(w*.2,h*.45);g.lineTo(w*.15,h*.7);g.lineTo(w*.1,h*.45);g.fill();   // víbora (forma simplificada)
   g.fillStyle='#2b2c30';g.beginPath();g.arc(w*.12,h*.4,8,0,7);g.arc(w*.18,h*.4,8,0,7);g.fill();
   g.fillStyle='#d4232b';g.font='italic 900 64px Inter,Arial';g.fillText('VIPER',w*.73,h*.5);g.restore()});
 M.venom=std(0xffffff,.5,.4,{map:t});M.venomTop=std(new THREE.Color('#232428').convertSRGBToLinear(),.5,.4);}
{const x=RAM_X[0];
 B(x-.65,x+.65,56.3,189.6,zb+8,zb+38,M.pcb,'ram');
 B(x-3.4,x-.65,57,189,zb+10,zb+44.5,M.venom,'ram');B(x+.65,x+3.4,57,189,zb+10,zb+44.5,M.venom,'ram');
 B(x-3.4,x+3.4,57,189,zb+44.5,zb+45,M.venomTop,'ram');}
