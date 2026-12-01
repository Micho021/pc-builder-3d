//@@pieza gpu/msi-rtx-5070-ventus-3x-12 — modelada desde cero siguiendo GUIA-modelar-pieza.md (prueba de la guía)
//@@datos {"tipo":"gpu","nombre":"MSI GeForce RTX 5070 Ventus 3X OC 12 GB","medidasMm":{"largo":302,"alto":121,"grosor":49},"ventiladores":3,"conector":"16 pines","consumoW":250,"fuenteRecomendadaW":650,"fuentes":["https://speedlogic.com.co/tienda/tarjetas-graficas/nvidia/tarjeta-de-video-nvidia-msi-geforce-rtx-5070-ventus-3x-oc-12-gigas/"],"fotos":["refs/productos/gpu-msi-rtx-5070-ventus-3x/1.png","refs/productos/gpu-msi-rtx-5070-ventus-3x/2.png","refs/productos/gpu-msi-rtx-5070-ventus-3x/3.png","refs/productos/gpu-msi-rtx-5070-ventus-3x/4.png","refs/productos/gpu-msi-rtx-5070-ventus-3x/5.png"],"detalle":{"L":302,"H":121,"T":49,"fans":3,"conn":16,"brand":"MSI","edge":"GeForce RTX 5070 VENTUS 3X","hub":"MSI","accent":12896461,"style":"ventus","frente":12896461,"aroVentilador":1316120}}
// ══ GPU MSI RTX 5070 Ventus 3X OC 12G: 302 × 121 × 49 mm, 3 ventiladores, 1 conector de 16 pines, 250 W (ficha de Speed Logic).
//    Forma y colores según sus 5 fotos (refs/productos/gpu-msi-rtx-5070-ventus-3x/): frente plateado con un aro negro alrededor de cada uno
//    de los 3 ventiladores negros con el logo MSI, canto negro con «GEFORCE RTX» en blanco, placa trasera negra con el escudo de MSI y una
//    ventana al final por donde se ven las aletas, soporte metálico con 3 DisplayPort y 1 HDMI.
//    Aproximado: posición del conector de 16 pines, ancho de las franjas y de la ventana trasera (medidos sobre las fotos, sin regla).
const gx1=178,gx0=gx1-302,gz0=zb,gz1=zb+121,gyT=41.6,gyB=gyT-49,fz=zb+61,fxs=[gx0+52,gx0+151,gx0+250];
{const blk=std(new THREE.Color('#141518').convertSRGBToLinear(),.45,.35),silver=std(new THREE.Color('#c4c8cd').convertSRGBToLinear(),.25,.9),hole=std(0x050506,.9,0);
 // PCB, contactos y carcasa (marco de 4 lados)
 B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
 B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
 B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,blk,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,blk,'gpu');
 B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');
 // tapa frontal negra con 3 huecos para los ventiladores (los ventiladores casi llenan el alto, como en la foto de frente)
 {const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
  fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,49,0,Math.PI*2,true);s.holes.push(h)});
  const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
  const plate=new THREE.Mesh(geo,silver);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate)}
 // aro negro alrededor de cada ventilador (foto de frente)
 fxs.forEach(fx=>{const t=new THREE.Mesh(new THREE.TorusGeometry(50,3,10,72),blk);t.rotation.x=Math.PI/2;t.position.set(fx,gyB-.4,fz);t.castShadow=true;groups.gpu.add(t)});
 // disipador y ventiladores
 {const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+150,16,z]);Inst(new THREE.BoxGeometry(290,30,.45),M.alu,'gpu',items)}
 B(gx0+6,gx1-10,36,39,gz0+6,gz1-6,M.copper,'gpu');
 fxs.forEach((fx,i)=>Fan(46,'gpu',V(fx,gyB+8,fz),'-y',i%2?-12:12));
 // conector de 16 pines en el canto superior (posición aproximada)
 B(gx1-60,gx1-42,26,38,gz1,gz1+8,M.plasticSoft,'gpu');
 // soporte metálico con 3 DisplayPort y 1 HDMI (foto del soporte)
 B(X+.1,X+1,gyB+2,49,-100,22,M.metal,'gpu');
 [[-88,-76],[-70,-58],[-52,-40]].forEach(([z0,z1])=>B(X+1,X+3.5,21,27,z0,z1,M.plastic,'gpu'));B(X+1,X+3.5,21,26.5,-34,-20,M.plastic,'gpu');
 for(let k=0;k<7;k++)B(X+1,X+1.2,gyB+6,gyB+16,-90+k*14,-80+k*14,M.plastic,'gpu');
 Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,-.6,16),'x',16);
 // placa trasera negra (arriba de la PCB) con el escudo de MSI y una ventana al final, donde se ven las aletas (foto de atrás)
 B(gx0+2,gx0+10,gyT,gyT+2.2,gz0+4,gz1-2,blk,'gpu');B(gx0+92,gx1-4,gyT,gyT+2.2,gz0+4,gz1-2,blk,'gpu');
 B(gx0+10,gx0+92,gyT,gyT+2.2,gz0+4,gz0+22,blk,'gpu');B(gx0+10,gx0+92,gyT,gyT+2.2,gz1-22,gz1-2,blk,'gpu');
 {const items=[];for(let x=gx0+12;x<gx0+90;x+=2.6)items.push([x,gyT+1,(gz0+gz1)/2]);Inst(new THREE.BoxGeometry(.5,1.6,gz1-gz0-46),silver,'gpu',items)}
 {const t=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.save();g.translate(128,128);g.scale(-1,1);g.fillStyle='rgba(205,208,214,.95)';g.beginPath();g.moveTo(-70,-90);g.lineTo(70,-90);g.lineTo(60,30);g.lineTo(0,95);g.lineTo(-60,30);g.closePath();g.fill();g.fillStyle='#141518';g.beginPath();g.moveTo(-40,-55);g.lineTo(40,-55);g.lineTo(0,40);g.closePath();g.fill();g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(34,34),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.4,metalness:.6}));p.rotation.x=-Math.PI/2;p.position.set(gx0+150,gyT+2.3,(gz0+gz1)/2);groups.gpu.add(p)}
 // canto superior (se ve por el vidrio): negro con «GEFORCE RTX» en blanco cerca del extremo y aletas asomando
 {const zf=gz1,y0=gyB+6,y1=gyT-6,items=[];B(gx0+1,gx1-2,gyB+2,gyT-1.5,zf-.5,zf+1.2,blk,'gpu');
  for(let x=gx0+120;x<gx1-20;x+=2.3)items.push([x,(y0+y1)/2,zf+1.4]);Inst(new THREE.BoxGeometry(.45,y1-y0,1.2),M.alu,'gpu',items);
  const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.scale(-1,1);g.fillStyle='#eef0f3';g.font='800 64px Inter,Arial';g.fillText('GEFORCE RTX',-500,70);g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(100,19),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(gx0+62,(gyB+gyT)/2,zf+1.4);groups.gpu.add(p)}}
