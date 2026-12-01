//@@pieza gpu/msi-rtx-3050-ventus-2x-6g — la usa la opción 6 (desde el 30/11/2026, en vez de la ASRock Arc B570, agotada)
//@@datos {"tipo":"gpu","nombre":"MSI GeForce RTX 3050 Ventus 2X 6G OC","medidasMm":{"largo":189,"alto":109,"grosor":42,"fuente":"ficha oficial de MSI (Specification)"},"ventiladores":2,"conector":"la ficha de MSI no nombra conector de corriente (70 W)","consumoW":70,"fuenteRecomendadaW":300,"salidas":"ficha de MSI: 1 DisplayPort 1.4a y 2 HDMI 2.1; una foto de PC Masters muestra un panel con 3 DisplayPort y 1 HDMI (otra versión)","fuentes":["https://www.msi.com/Graphics-Card/GeForce-RTX-3050-VENTUS-2X-6G-OC/Specification","https://pcmastersbogota.com.co/producto/msi-ventus-x2-rtx-3050-de-6gb-oc/"],"fotos":["refs/productos/gpu-msi-rtx-3050-ventus-2x-6g/1.png","refs/productos/gpu-msi-rtx-3050-ventus-2x-6g/2.png","refs/productos/gpu-msi-rtx-3050-ventus-2x-6g/3.png","refs/productos/gpu-msi-rtx-3050-ventus-2x-6g/4.png"],"detalle":{"L":189,"H":109,"T":42,"fans":2,"conn":0,"brand":"MSI","edge":"GEFORCE RTX","hub":"MSI","accent":5922147,"style":"dual"}}
// ══ GPU MSI GeForce RTX 3050 Ventus 2X 6G OC: 189 × 109 × 42 mm, 70 W, fuente recomendada 300 W (ficha oficial de MSI).
//    Forma y colores según las fotos de PC Masters (refs/productos/gpu-msi-rtx-3050-ventus-2x-6g/): carcasa gris oscura con franjas en ángulo
//    gris claro, 2 ventiladores TORX con el logo MSI en el centro, placa trasera negra con el escudo MSI y «GEFORCE RTX».
//    Puertos según la ficha de MSI (1 DisplayPort y 2 HDMI); una foto de la tienda muestra otro panel (3 DisplayPort y 1 HDMI). Aproximado: franjas y ventiladores.
const gx1=178,gx0=gx1-189,gz0=zb,gz1=zb+109,gyT=41.6,gyB=gyT-42,fz=zb+54.5,fxs=[gx1-56,gx1-136];   // centros de los ventiladores medidos sobre la foto de frente
{const blk=std(new THREE.Color('#2a2c30').convertSRGBToLinear(),.5,.3),gris=std(new THREE.Color('#5a5d63').convertSRGBToLinear(),.45,.4),negro=std(new THREE.Color('#121316').convertSRGBToLinear(),.55,.2);
 B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
 B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
 // placa trasera negra con «GEFORCE RTX» (foto 3)
 B(gx0+1,gx1-2,gyT,gyT+1.2,gz0+2,gz1-1,negro,'gpu');
 {const t=canvasTex(512,128,g=>{g.clearRect(0,0,512,128);g.save();g.scale(-1,1);g.fillStyle='#e8eaed';g.font='800 56px Inter,Arial';g.fillText('GEFORCE RTX',-470,80);g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(70,17),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.rotation.x=-Math.PI/2;p.position.set(gx0+70,gyT+1.25,(gz0+gz1)/2);groups.gpu.add(p)}
 // marco de la carcasa
 B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,blk,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,blk,'gpu');
 B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');
 // tapa frontal gris oscura con los 2 huecos de los ventiladores
 {const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
  fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,42,0,Math.PI*2,true);s.holes.push(h)});
  const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
  const plate=new THREE.Mesh(geo,blk);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate)}
 // franjas en ángulo gris claro (arriba y abajo, entre los ventiladores y en los extremos), como en la foto de frente
 [[gx1-14,gx1-4,gz1-14,gz1-4],[gx0+8,gx0+18,gz0+6,gz0+16],[(fxs[0]+fxs[1])/2-4,(fxs[0]+fxs[1])/2+4,gz1-10,gz1-3],[(fxs[0]+fxs[1])/2-4,(fxs[0]+fxs[1])/2+4,gz0+4,gz0+11]].forEach(([a,b,c,d])=>B(a,b,gyB-.6,gyB+.4,c,d,gris,'gpu'));
 // disipador, ventiladores y centro plateado con el logo ASUS
 {const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+94,22,z]);Inst(new THREE.BoxGeometry(176,24,.45),M.alu,'gpu',items)}
 B(gx0+6,gx1-10,35,39,gz0+6,gz1-6,M.copper,'gpu');
 fxs.forEach((fx,i)=>{Fan(40,'gpu',V(fx,gyB+8,fz),'-y',i?-12:12);
   const t=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.fillStyle='#3a3c41';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.fillStyle='#1a1b1e';g.beginPath();g.arc(128,128,104,0,7);g.fill();
     g.save();g.translate(128,128);g.scale(-1,1);g.fillStyle='#e8eaed';g.font='800 60px Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('msi',0,4);g.restore()});
   const h=new THREE.Mesh(new THREE.CircleGeometry(13,40),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.35,metalness:.6}));h.rotation.x=Math.PI/2;h.position.set(fx,gyB+3,fz);groups.gpu.add(h)});
 // canto superior negro
 B(gx0+1,gx1-2,gyB+2,gyT-1.5,gz1-.5,gz1+1.2,blk,'gpu');
 // soporte plateado: DisplayPort y 2 HDMI (ficha de MSI) y rejilla de ventilación
 B(X+.1,X+1,gyB+2,49,-100,22,M.metal,'gpu');
 B(X+1,X+3.5,23,30,-12,4,M.plastic,'gpu');                     // DisplayPort 1.4a
 B(X+1,X+3.5,23,29,-34,-20,M.plastic,'gpu');                   // HDMI 2.1
 B(X+1,X+3.5,23,29,-56,-42,M.plastic,'gpu');                   // HDMI 2.1
 for(let k=0;k<7;k++)B(X+1,X+1.2,34,44,-92+k*15,-83+k*15,M.plastic,'gpu');
 Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16)}
