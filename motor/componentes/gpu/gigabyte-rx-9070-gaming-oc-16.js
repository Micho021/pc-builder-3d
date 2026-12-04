//@@pieza gpu/gigabyte-rx-9070-gaming-oc-16 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"gpu","nombre":"Gigabyte Radeon RX 9070 GAMING OC 16 GB","medidasMm":{"largo":288,"alto":132,"grosor":50,"fuente":"Box.co.uk (GV-R9070GAMING OC-16GD): 288 × 132 × 50 mm; la ficha de Gigabyte de la versión sin OC (RX 9070 GAMING 16G) da las mismas: L = 288, W = 132, H = 50"},"ventiladores":3,"conector":"2 × 8 pines (según la foto 3 de Enjoy Videogames)","fuentes":["https://enjoyvideogames.com.co/product/tarjeta-de-video-gigabyte-gaming-radeon-rx-9070-gaming-edition-16gb/","https://box.co.uk/gigabyte-radeon-rx-9070-gv-r9070gaming-oc-16gd","https://www.gigabyte.com/Graphics-Card/GV-R9070GAMING-16GD/sp"],"fotos":["refs/productos/gpu-gigabyte-rx-9070-gaming-oc-16/2.jpg","refs/productos/gpu-gigabyte-rx-9070-gaming-oc-16/3.jpg","refs/productos/gpu-gigabyte-rx-9070-gaming-oc-16/6.jpg","refs/productos/gpu-gigabyte-rx-9070-gaming-oc-16/7.jpg"],"fotosNota":"fotos de Enjoy Videogames (por encargo, ~21 días, el 4/12/2026); casi todas las RX 9070 de las tiendas colombianas revisadas estaban agotadas","detalle":{"L":288,"H":132,"T":50,"fans":3,"conn":8,"connN":2,"brand":"GIGABYTE","edge":"RADEON","hub":"GIGABYTE","hubTexto":true,"chip":"AMD RADEON","accent":4869459,"style":"windforce","frente":1381910,"fanR":45,"fanX":[0.17,0.5,0.83]}}
// ══ GPU Gigabyte Radeon RX 9070 GAMING OC 16 GB: 288 × 132 × 50 mm (Box.co.uk; igual a la ficha de Gigabyte de la versión sin OC), 3 ventiladores.
//    Según las fotos de Enjoy Videogames (refs/productos/gpu-gigabyte-rx-9070-gaming-oc-16/, consultada el 4/12/2026): carcasa negra con la
//    mitad del final moteada en gris, bordes biselados gris oscuro, 3 ventiladores grandes (los de los lados con «GIGABYTE» en el centro, el del
//    medio con la «G» plateada), canto superior con «RADEON» en blanco junto al soporte, 2 conectores de 8 pines en el medio y «GIGABYTE» con luz
//    de colores al final (fotos 2 y 3); placa trasera gris oscuro con «GAMING», «GIGABYTE» y «AMD RADEON» y una rejilla al final (foto 3);
//    soporte con 2 DisplayPort y 2 HDMI (foto 6). Centros de los ventiladores medidos en la foto 7 (17 %, 50 % y 83 % del largo desde el soporte; casi se tocan, como en la foto).
//    Aproximado: el moteado, los biseles y las posiciones exactas de los conectores.
const gx1=178,gx0=gx1-288,gz0=zb,gz1=zb+132,gyT=41.6,gyB=gyT-50,fz=zb+66,fxs=[gx1-49,gx1-144,gx1-239],fR=[45,46,45];
{const blk=std(new THREE.Color('#151619').convertSRGBToLinear(),.45,.35),bis=std(new THREE.Color('#3a3d43').convertSRGBToLinear(),.35,.7),hole=std(0x050506,.9,0),
   frT=canvasTex(1024,470,(g,w,h)=>{g.fillStyle='#151619';g.fillRect(0,0,w,h);   // frente: moteado gris en el tramo del final (foto 7)
     const r=rng(97);g.fillStyle='#4a4d53';for(let i=0;i<900;i++){const x=w*(.0+.36*r()),y=h*r(),s=1+r()*3;g.beginPath();g.arc(x,y,s,0,7);g.fill()}}),
   bpT=canvasTex(1024,470,(g,w,h)=>{g.fillStyle='#2f3237';g.fillRect(0,0,w,h);g.save();g.translate(w,0);g.scale(-1,1);   // placa trasera (foto 3)
     g.strokeStyle='#45484e';g.lineWidth=4;g.beginPath();g.moveTo(w*.05,h*.62);g.lineTo(w*.4,h*.62);g.lineTo(w*.5,h*.9);g.stroke();
     g.fillStyle='#6a6e75';g.font='italic 900 64px Inter,Arial';g.fillText('GAMING',50,90);g.fillStyle='#c4c7cc';g.font='800 54px Inter,Arial';g.fillText('GIGABYTE',60,160);
     g.fillStyle='#7e828a';g.font='800 40px Inter,Arial';g.fillText('AMD',90,270);g.font='700 30px Inter,Arial';g.fillText('RADEON',90,305);g.restore()});
 const fr=std(0xffffff,.45,.35,{map:frT}),bp=std(0xffffff,.45,.6,{map:bpT});
 // PCB, contactos y carcasa (marco de 4 lados) con biseles gris oscuro en las esquinas
 B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
 B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
 B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,blk,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,blk,'gpu');
 B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,bis,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,bis,'gpu');
 // tapa frontal con 3 huecos (el del medio un poco más grande) y su textura moteada
 {const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
  fxs.forEach((fx,i)=>{const h=new THREE.Path();h.absarc(fx,-fz,fR[i]+1,0,Math.PI*2,true);s.holes.push(h)});
  const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
  {const p=geo.attributes.position,uv=geo.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-gx0)/288,(p.getZ(i)-gz0)/132);uv.needsUpdate=true}
  const plate=new THREE.Mesh(geo,fr);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate)}
 // biseles gris oscuro en las esquinas del frente (foto 7)
 [[gx0+1,gx0+16,gz1-14,gz1-1],[gx0+1,gx0+16,gz0+3,gz0+16],[gx1-14,gx1-2,gz1-14,gz1-1],[gx1-14,gx1-2,gz0+3,gz0+16]].forEach(([x0,x1,z0,z1])=>B(x0,x1,gyB-1.2,gyB-.2,z0,z1,bis,'gpu'));
 // disipador y ventiladores
 {const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+144,16,z]);Inst(new THREE.BoxGeometry(276,30,.45),M.alu,'gpu',items)}
 B(gx0+6,gx1-10,36,39,gz0+6,gz1-6,M.copper,'gpu');
 fxs.forEach((fx,i)=>Fan(fR[i]-3,'gpu',V(fx,gyB+8,fz),'-y',i%2?-12:12));
 // centros: «GIGABYTE» en los de los lados y la «G» plateada en el del medio (foto 7)
 fxs.forEach((fx,i)=>{const t=canvasTex(128,128,g=>{g.clearRect(0,0,128,128);g.save();g.translate(64,64);g.fillStyle='#1a1b1e';g.beginPath();g.arc(0,0,60,0,7);g.fill();
   if(i===1){g.strokeStyle='#c4c8ce';g.lineWidth=12;g.beginPath();g.moveTo(30,-28);g.lineTo(-28,-28);g.lineTo(-28,28);g.lineTo(28,28);g.lineTo(28,4);g.lineTo(4,4);g.stroke()}
   else{g.fillStyle='#e4e6ea';g.font='800 22px Inter,Arial';g.textAlign='center';g.fillText('GIGABYTE',0,8)}g.restore()});
  const p=new THREE.Mesh(new THREE.CircleGeometry(i===1?16:14,40),new THREE.MeshStandardMaterial({map:t,roughness:.4,metalness:.3}));p.rotation.x=Math.PI/2;p.position.set(fx,gyB-.9,fz);groups.gpu.add(p)});
 // 2 conectores de 8 pines en el canto superior, en el medio (foto 3)
 B(gx1-160,gx1-140,26,38,gz1,gz1+8,M.plasticSoft,'gpu');B(gx1-138,gx1-118,26,38,gz1,gz1+8,M.plasticSoft,'gpu');
 // soporte metálico con 2 DisplayPort y 2 HDMI (foto 6) y su rejilla en diagonal
 B(X+.1,X+1,gyB+2,49,-100,22,M.metal,'gpu');
 [[-88,-76],[-70,-58]].forEach(([z0,z1])=>B(X+1,X+3.5,21,27,z0,z1,M.plastic,'gpu'));[[-52,-38],[-32,-18]].forEach(([z0,z1])=>B(X+1,X+3.5,21,26.5,z0,z1,M.plastic,'gpu'));
 for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(.2,8,10),M.plastic);m.position.set(X+1.1,gyB+12,-84+k*18);m.rotation.x=.6;groups.gpu.add(m)}
 Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,-.6,16),'x',16);
 // placa trasera gris oscuro con su dibujo y la rejilla del final
 B(gx0+2,gx1-4,gyT,gyT+2.2,gz0+4,gz1-2,std(new THREE.Color('#2f3237').convertSRGBToLinear(),.45,.6),'gpu');
 {const p=new THREE.Mesh(new THREE.PlaneGeometry(gx1-gx0-8,gz1-gz0-8),bp);p.rotation.x=-Math.PI/2;p.position.set((gx0+gx1)/2-1,gyT+2.25,(gz0+gz1)/2+1);groups.gpu.add(p)}
 B(gx0+10,gx0+72,gyT+2.2,gyT+2.5,gz0+30,gz1-12,hole,'gpu');
 {const items=[];for(let x=gx0+12;x<gx0+70;x+=2.6)items.push([x,gyT+2.5,(gz0+gz1)/2+9]);Inst(new THREE.BoxGeometry(.6,1,gz1-gz0-46),bis,'gpu',items)}
 // canto superior (se ve por el vidrio): negro con aletas a la vista, «RADEON» junto al soporte y «GIGABYTE» con luz de colores al final (fotos 2 y 3)
 {const zf=gz1,y0=gyB+6,y1=gyT-6,items=[];B(gx0+1,gx1-2,gyB+2,gyT-1.5,zf-.5,zf+1.2,blk,'gpu');
  for(let x=gx0+70;x<gx1-110;x+=2.3)items.push([x,(y0+y1)/2,zf+1.4]);Inst(new THREE.BoxGeometry(.45,y1-y0,1.2),M.alu,'gpu',items);
  {const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.scale(-1,1);g.fillStyle='#e4e6ea';g.font='800 64px Inter,Arial';g.fillText('RADEON',-500,70);g.restore()});
   const p=new THREE.Mesh(new THREE.PlaneGeometry(70,13),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(gx1-60,(gyB+gyT)/2-6,zf+1.4);groups.gpu.add(p)}
  {const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.scale(-1,1);const gr=g.createLinearGradient(-500,0,-40,0);gr.addColorStop(0,'#28c8ff');gr.addColorStop(.5,'#ffe14a');gr.addColorStop(1,'#ff5a3c');g.fillStyle=gr;g.font='800 64px Inter,Arial';g.fillText('GIGABYTE',-480,70);g.restore()});
   const p=new THREE.Mesh(new THREE.PlaneGeometry(56,10.5),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));p.position.set(gx0+40,(gyB+gyT)/2-8,zf+1.4);groups.gpu.add(p)}}}
