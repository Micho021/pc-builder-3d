//@@pieza disipador/cooler-master-hyper-212-rgb-black — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"disipador","nombre":"Cooler Master Hyper 212 RGB Black Edition (torre, 1 ventilador RGB de 120 mm)","clase":"aire","zocalos":["AM4","AM5","LGA1700"],"medidasMm":{"largo":120,"ancho":79.6,"alto":158.8,"fuente":"Cooler Master: 120 × 79,6 × 158,8 mm, 4 tubos de calor de contacto directo, ventilador SF120R RGB de 120 mm. Cooler Master avisa que algunas unidades llegan sin el soporte para AM5"},"fuentes":["https://pcmastersbogota.com.co/producto/aire-cooler-master-hyper-212-rgb-black/","https://www.coolermaster.com/en-global/products/hyper-212-rgb-black-edition-with-lga1700/","https://www.tomshardware.com/reviews/cooler-master-hyper-212-black-edition-rgb-silencio,5967.html"],"fotos":["refs/productos/disipador-cooler-master-hyper-212-rgb-black/1.png","refs/productos/disipador-cooler-master-hyper-212-rgb-black/2.png","refs/productos/disipador-cooler-master-hyper-212-rgb-black/3.png","refs/productos/disipador-cooler-master-hyper-212-rgb-black/4.png"],"nota":"en la foto 4 tiene 2 ventiladores (se vende un segundo aparte); la versión de PC Masters trae 1"}
// ══ Disipador de torre Cooler Master Hyper 212 RGB Black Edition, según las fotos de PC Masters (refs/productos/disipador-cooler-master-hyper-212-rgb-black/)
//    y la ficha de Cooler Master (120 × 79,6 × 158,8 mm): torre de aletas negras de 120 mm de ancho, tapa negra cepillada arriba con el logo y las puntas
//    de los tubos (foto 3), 4 tubos de calor de cobre niquelado que bajan a la base de contacto directo (foto 2), ventilador de 120 mm con marco negro y
//    luz RGB en el frente, soplando hacia atrás (hacia los puertos). Aproximado: fondo de la torre (≈ 52 mm + 25 del ventilador), alto donde empiezan
//    las aletas y recorrido de los tubos.
grupo('cooler').userData.part='cpu';   // el disipador se selecciona como parte del procesador
{const blk=std(new THREE.Color('#1a1b1e').convertSRGBToLinear(),.5,.6),pipe=std(0xb9bcc2,.3,.95),z0=zb+7.4,ztop=z0+158.8,fz0=z0+40,fx0=cx-26,fx1=cx+26;
 // base de contacto directo con los 4 tubos a la vista y el soporte de montaje
 B(cx-20,cx+20,cy-19,cy+19,z0,z0+7,std(0x2a2c30,.45,.7),'cooler');
 Inst(new THREE.CylinderGeometry(3,3,38,14),pipe,'cooler',[-10.5,-3.5,3.5,10.5].map(dy=>[cx,cy+dy,z0+1.6,0,0,Math.PI/2]));
 B(cx-4,cx+4,cy-46,cy+46,z0+7,z0+10,std(0x2a2c30,.5,.6),'cooler');
 // tubos: suben de la base por delante y por detrás de la torre (en U)
 [-10.5,-3.5,3.5,10.5].forEach((dy,i)=>[-1,1].forEach(sx=>{const x=cx+sx*(10+(i%2)*8),y=cy+dy*3.6;
   const c=new THREE.CatmullRomCurve3([V(cx+sx*6,cy+dy,z0+4),V(cx+sx*14,cy+dy*2.2,z0+14),V(x,y,fz0),V(x,y,ztop-6)]);
   const m=new THREE.Mesh(new THREE.TubeGeometry(c,30,3,10,false),pipe);m.castShadow=true;groups.cooler.add(m)}));
 // torre de aletas negras (una cada 1,9 mm) y tapa negra cepillada
 {const it=[];for(let z=fz0;z<ztop-7;z+=1.9)it.push([cx,cy,z]);Inst(new THREE.BoxGeometry(fx1-fx0,120,.45),blk,'cooler',it)}
 B(fx0-.5,fx1+.5,cy-60.5,cy+60.5,ztop-7,ztop,std(new THREE.Color('#202226').convertSRGBToLinear(),.35,.75),'cooler');
 {const t=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#202226';g.fillRect(0,0,w,h);g.strokeStyle='rgba(80,84,90,.35)';for(let x=0;x<w;x+=3){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}
    [[-1],[1]].forEach(([s])=>[[70,70],[110,95],[70,120],[110,145],[70,180]].forEach(([dx,y])=>{const x=w/2+s*(w/2-dx);g.fillStyle='#6b6e74';g.beginPath();g.arc(x,y,17,0,7);g.fill();g.fillStyle='#2a2c30';g.beginPath();g.arc(x,y,11,0,7);g.fill()}));
    g.save();g.translate(w/2,h/2);g.scale(-1,1);g.fillStyle='#8a8d93';g.fillRect(-34,-62,68,124);g.fillStyle='#202226';g.font='800 24px Inter,Arial';g.textAlign='center';g.fillText('COOLER',0,-10);g.fillText('MASTER',0,20);g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(120,53),std(0xffffff,.4,.5,{map:t}));p.rotation.z=Math.PI/2;p.position.set(cx,cy,ztop+.05);groups.cooler.add(p)}
 // ventilador de 120 mm en el frente (lado de −x), marco negro y aro de luz RGB
 const fx=fx0-13,fzc=fz0+(ztop-fz0)/2-4,frm=std(new THREE.Color('#0e0f11').convertSRGBToLinear(),.7,.05);
 [[-1],[1]].forEach(([s])=>{B(fx-12.5,fx+12.5,cy+s*56,cy+s*60,fzc-60,fzc+60,frm,'cooler');B(fx-12.5,fx+12.5,cy-56,cy+56,fzc+s*56-2,fzc+s*56+2,frm,'cooler')});
 Fan(56,'cooler',V(fx,cy,fzc),'x',12);
 const led=new THREE.MeshBasicMaterial({color:0x8a5cff,toneMapped:false}),ring=new THREE.Mesh(new THREE.TorusGeometry(55,1.2,8,64),led);ring.rotation.y=Math.PI/2;ring.position.set(fx-12.8,cy,fzc);groups.cooler.add(ring);
 const hub=new THREE.Mesh(new THREE.RingGeometry(14,17,40),led);hub.rotation.y=-Math.PI/2;hub.position.set(fx-13,cy,fzc);groups.cooler.add(hub);
 LEDS.push({mats:[led],phase:.4});
 // grapas de alambre del ventilador
 [[-1],[1]].forEach(([s])=>{const m=new THREE.Mesh(new THREE.TorusGeometry(62,.8,6,40,Math.PI*.5),M.metal);m.rotation.y=Math.PI/2;m.rotation.x=s>0?Math.PI*.75:-Math.PI*.25;m.position.set(fx+8,cy,fzc);groups.cooler.add(m)})}
