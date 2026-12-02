//@@pieza gpu/asus-dual-rtx-3050-oc-6 — no la usa el ejemplo de este repositorio (reemplaza a la MSI RTX 3050 LP, agotada el 30/11/2026)
//@@datos {"tipo":"gpu","nombre":"ASUS Dual GeForce RTX 3050 OC 6 GB (DUAL-RTX3050-O6G)","medidasMm":{"largo":201,"alto":120,"grosor":37,"fuente":"ficha técnica de ASUS: 201 x 120 x 37 mm, 2 ranuras; Speed Logic: «2 ranuras y 20 cm de largo»"},"ventiladores":2,"conector":"ninguno (se alimenta por la ranura)","consumoW":70,"fuenteRecomendadaW":450,"salidas":"1 DVI-D, 1 HDMI 2.1, 1 DisplayPort 1.4a","fuentes":["https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx3050-o6g/techspec/","https://speedlogic.com.co/tienda/tarjetas-graficas/nvidia/tarjeta-de-video-nvidia-geforce-asus-rtx-3050-dual-oc-auto-ex-6-gigas/","https://www.nvidia.com/es-la/geforce/news/rtx-3050-6gb-out-now/"],"fotos":["refs/productos/gpu-asus-rtx-3050-dual-6/1.png","refs/productos/gpu-asus-rtx-3050-dual-6/2.png","refs/productos/gpu-asus-rtx-3050-dual-6/3.png","refs/productos/gpu-asus-rtx-3050-dual-6/4.png"],"detalle":{"L":201,"H":120,"T":37,"fans":2,"conn":0,"brand":"ASUS","edge":"GEFORCE RTX","hub":"ASUS","accent":15527148,"style":"dual"}}
// ══ GPU ASUS Dual RTX 3050 OC 6G: 201 × 120 × 37 mm, 2 ranuras, sin conector de energía (70 W por la ranura, NVIDIA), fuente recomendada 450 W
//    (ficha técnica de ASUS). Forma y colores según las 4 fotos de Speed Logic (refs/productos/gpu-asus-rtx-3050-dual-6/): carcasa negra con
//    franjas blancas en diagonal (arriba junto al soporte, entre los ventiladores arriba y abajo hacia el extremo), 2 ventiladores negros grandes
//    con el logo ASUS en un centro plateado, «GEFORCE RTX» en blanco en el canto de arriba, soporte plateado con DisplayPort, HDMI y DVI-D.
//    Aproximado: posición y ancho de las franjas, diámetro de los ventiladores y ubicación de los puertos (medidos sobre las fotos, sin regla);
//    las fotos no muestran la cara de atrás: se dibuja sin placa trasera (por confirmar).
const gx1=178,gx0=gx1-201,gz0=zb,gz1=zb+120,gyT=41.6,gyB=gyT-37,fz=zb+60,fxs=[gx1-64,gx1-149];   // centros de los ventiladores medidos sobre la foto de frente
{const blk=std(new THREE.Color('#121316').convertSRGBToLinear(),.5,.25),white=std(new THREE.Color('#eceef0').convertSRGBToLinear(),.45,.1);
 // PCB y contactos de la ranura
 B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
 B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
 // marco de la carcasa
 B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,blk,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,blk,'gpu');
 B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');
 // tapa frontal negra con los 2 huecos de los ventiladores
 {const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
  fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,44,0,Math.PI*2,true);s.holes.push(h)});
  const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
  const plate=new THREE.Mesh(geo,blk);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate)}
 // franjas blancas en diagonal sobre la tapa (dibujadas en las coordenadas de la foto de frente: p = 0 en el soporte, q = 0 arriba)
 {const W=1024,H=Math.round(1024*120/201),t=canvasTex(W,H,g=>{g.clearRect(0,0,W,H);g.fillStyle='#eceef0';
    const P=(p,q)=>[W-p*W,q*H],poly=pts=>{g.beginPath();pts.forEach((v,i)=>{const [x,y]=P(...v);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fill()};
    poly([[.02,.03],[.20,.03],[.28,.16],[.24,.16]]);            // arriba, junto al soporte
    poly([[.44,.03],[.56,.03],[.50,.22],[.46,.22]]);            // entre los ventiladores, arriba
    poly([[.47,.80],[.52,.80],[.60,.97],[.50,.97]]);            // entre los ventiladores, abajo
    poly([[.78,.97],[.97,.97],[.97,.88],[.86,.88]]);            // abajo, hacia el extremo
    // los ventiladores tapan las franjas: se borran sus círculos
    g.globalCompositeOperation='destination-out';[[64/201,.5],[149/201,.5]].forEach(([p,q])=>{const [x,y]=P(p,q);g.beginPath();g.arc(x,y,44/201*W,0,7);g.fill()})});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(gx1-gx0-3,gz1-gz0-3.5),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.45,metalness:.1}));
  p.rotation.x=Math.PI/2;p.position.set((gx0+gx1)/2,gyB-.75,(gz0+gz1)/2);groups.gpu.add(p)}
 // disipador, ventiladores y centro plateado con el logo ASUS
 {const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+100,22,z]);Inst(new THREE.BoxGeometry(188,24,.45),M.alu,'gpu',items)}
 B(gx0+6,gx1-10,35,39,gz0+6,gz1-6,M.copper,'gpu');
 fxs.forEach((fx,i)=>{Fan(41,'gpu',V(fx,gyB+8,fz),'-y',i?-12:12);
   const t=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.fillStyle='#b9bdc3';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.fillStyle='#1a1b1e';g.beginPath();g.arc(128,128,104,0,7);g.fill();
     g.save();g.translate(128,128);g.scale(-1,1);g.fillStyle='#e8eaed';g.font='800 60px Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('ASUS',0,4);g.restore()});
   const h=new THREE.Mesh(new THREE.CircleGeometry(13,40),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.35,metalness:.6}));h.rotation.x=Math.PI/2;h.position.set(fx,gyB+3,fz);groups.gpu.add(h)});
 // canto superior (se ve por el vidrio): negro con «GEFORCE RTX» en blanco hacia la mitad (foto 3)
 {const zf=gz1;B(gx0+1,gx1-2,gyB+2,gyT-1.5,zf-.5,zf+1.2,blk,'gpu');
  const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.scale(-1,1);g.fillStyle='#eef0f3';g.font='800 64px Inter,Arial';g.fillText('GEFORCE RTX',-500,70);g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(92,17),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(gx0+95,(gyB+gyT)/2,zf+1.4);groups.gpu.add(p)}
 // soporte plateado: DisplayPort, HDMI y DVI-D (foto 4) y rejilla de ventilación
 B(X+.1,X+1,gyB+2,49,-100,22,M.metal,'gpu');
 B(X+1,X+3.5,23,30,-12,4,M.plastic,'gpu');                     // DisplayPort 1.4a
 B(X+1,X+3.5,23,29,-34,-20,M.plastic,'gpu');                   // HDMI 2.1
 B(X+1,X+4,21,32,-66,-40,M.plastic,'gpu');Cyl(2.2,2,M.screw,'gpu',V(X+3,26.5,-38),'x',12);Cyl(2.2,2,M.screw,'gpu',V(X+3,26.5,-68),'x',12);   // DVI-D con sus tornillos
 for(let k=0;k<7;k++)B(X+1,X+1.2,34,44,-92+k*15,-83+k*15,M.plastic,'gpu');
 Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16)}
