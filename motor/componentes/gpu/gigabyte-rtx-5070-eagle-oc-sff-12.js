//@@pieza gpu/gigabyte-rtx-5070-eagle-oc-sff-12 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"gpu","nombre":"Gigabyte GeForce RTX 5070 EAGLE OC SFF 12 GB","medidasMm":{"largo":290,"alto":120,"grosor":50,"fuente":"ficha de Gigabyte: L = 290, W = 120, H = 50 mm; la lista SFF-Ready de NVIDIA da 120 de alto × 290 de largo × 50 de grosor"},"ventiladores":3,"conector":"16 pines (aproximado: posición vista en la foto 8; no se leyó en la ficha)","fuentes":["https://pcmastersbogota.com.co/producto/gigabyte-eagle-rtx-5070-de-12gb/","https://www.gigabyte.com/Graphics-Card/GV-N5070EAGLE-OC-12GD/sp","https://nvidia.com/en-us/geforce/news/small-form-factor-sff-ready"],"fotos":["refs/productos/gpu-gigabyte-rtx-5070-eagle-12/3.png","refs/productos/gpu-gigabyte-rtx-5070-eagle-12/7.png","refs/productos/gpu-gigabyte-rtx-5070-eagle-12/8.png"],"fotosNota":"PC Masters titula «GIGABYTE EAGLE RTX 5070 DE 12GB», pero sus fotos son de la EAGLE OC SFF (así se llaman los archivos y lo dice la caja): se modeló la de las fotos; conviene confirmar la versión antes de comprar","detalle":{"L":290,"H":120,"T":50,"fans":3,"conn":16,"brand":"GIGABYTE","edge":"GEFORCE RTX","hub":"EAGLE","hubTexto":true,"accent":3065048,"style":"windforce","frente":1645340,"fanR":43,"fanX":[0.18,0.5,0.82]}}
// ══ GPU Gigabyte RTX 5070 EAGLE OC SFF 12 GB: 290 × 120 × 50 mm (ficha de Gigabyte y lista SFF-Ready de NVIDIA), 3 ventiladores.
//    Según las fotos de PC Masters (refs/productos/gpu-gigabyte-rtx-5070-eagle-12/, consultada el 4/12/2026): carcasa negra con paneles
//    gris oscuro en relieve, 3 ventiladores negros (los de los lados con «EAGLE» en celeste en el centro, el del medio con centro plateado),
//    canto superior con «GIGABYTE» junto al soporte, una línea de luz celeste en el medio y «GEFORCE RTX» al final (foto 3); placa trasera gris
//    con puntos y «EAGLE» celeste a la izquierda, el soporte en cruz del chip en el centro y una ventana con aletas al final (foto 8).
//    Ventiladores casi juntos como en la foto 7, a 18 %, 50 % y 82 % del largo desde el soporte (aproximado). Aproximado: puertos del soporte
//    (se ven 4 en la foto 3; se dibujan 3 DisplayPort y 1 HDMI) y la posición del conector de 16 pines.
const gx1=178,gx0=gx1-290,gz0=zb,gz1=zb+120,gyT=41.6,gyB=gyT-50,fz=zb+60,fxs=[gx1-52,gx1-145,gx1-238];
{const blk=std(new THREE.Color('#141518').convertSRGBToLinear(),.45,.35),gris=std(new THREE.Color('#2b2e33').convertSRGBToLinear(),.4,.55),cel=new THREE.MeshBasicMaterial({color:new THREE.Color('#3fd6e6').convertSRGBToLinear(),toneMapped:false}),
   bpT=canvasTex(1024,420,(g,w,h)=>{g.fillStyle='#3a3d42';g.fillRect(0,0,w,h);g.save();g.translate(w,0);g.scale(-1,1);   // placa trasera (foto 8)
     g.fillStyle='#55595f';for(let x=20;x<w*.33;x+=9)for(let y=30;y<h-30;y+=9)g.fillRect(x,y,3,3);
     g.fillStyle='#3a3d42';g.fillRect(40,h*.42,200,60);g.fillStyle='#3fb6d6';g.font='700 52px Inter,Arial';g.fillText('EAGLE',50,h*.42+50);
     g.fillStyle='#16171a';g.fillRect(w*.4,h*.25,150,150);g.fillStyle='#2a2c30';g.fillRect(w*.4+30,h*.25+30,90,90);
     g.fillStyle='#c9ccd1';g.font='800 50px Inter,Arial';g.fillText('GEFORCE RTX',w*.66,70);g.font='800 40px Inter,Arial';g.fillText('GIGABYTE',w*.76,h-28);g.restore()});
 const bp=std(0xffffff,.45,.6,{map:bpT}),hole=std(0x050506,.9,0);
 // PCB, contactos y carcasa (marco de 4 lados)
 B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
 B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
 B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,blk,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,blk,'gpu');
 B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');
 // tapa frontal negra con 3 huecos
 {const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
  fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,44.5,0,Math.PI*2,true);s.holes.push(h)});
  const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
  const plate=new THREE.Mesh(geo,blk);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate)}
 // paneles gris oscuro en relieve: arriba y abajo entre los ventiladores (foto 7) y aro fino gris en cada ventilador
 [[0,1],[1,2]].forEach(([a,b])=>{const mx=(fxs[a]+fxs[b])/2;B(mx-9,mx+9,gyB-1.4,gyB-.4,gz1-16,gz1-4,gris,'gpu');B(mx-9,mx+9,gyB-1.4,gyB-.4,gz0+5,gz0+17,gris,'gpu')});
 fxs.forEach(fx=>{const t=new THREE.Mesh(new THREE.TorusGeometry(45,1.2,8,72),gris);t.rotation.x=Math.PI/2;t.position.set(fx,gyB-.6,fz);groups.gpu.add(t)});
 // disipador y ventiladores
 {const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+145,16,z]);Inst(new THREE.BoxGeometry(278,30,.45),M.alu,'gpu',items)}
 B(gx0+6,gx1-10,36,39,gz0+6,gz1-6,M.copper,'gpu');
 fxs.forEach((fx,i)=>Fan(42,'gpu',V(fx,gyB+8,fz),'-y',i%2?-12:12));
 // centro de los ventiladores: «EAGLE» celeste en los de los lados, plateado en el del medio (foto 3)
 fxs.forEach((fx,i)=>{const t=canvasTex(128,128,g=>{g.clearRect(0,0,128,128);g.save();g.translate(64,64);g.fillStyle=i===1?'#b9bdc3':'#1a1b1e';g.beginPath();g.arc(0,0,60,0,7);g.fill();
   g.fillStyle=i===1?'#2a2c30':'#46c6e0';g.font='800 26px Inter,Arial';g.textAlign='center';g.fillText(i===1?'GIGABYTE':'EAGLE',0,9);g.restore()});
  const p=new THREE.Mesh(new THREE.CircleGeometry(13,40),new THREE.MeshStandardMaterial({map:t,roughness:.4,metalness:i===1?.7:.2}));p.rotation.x=Math.PI/2;p.position.set(fx,gyB-.9,fz);groups.gpu.add(p)});
 // conector de 16 pines en el canto superior, cerca del medio (foto 8; aproximado)
 B(gx1-150,gx1-132,26,38,gz1,gz1+8,M.plasticSoft,'gpu');
 // soporte metálico con 4 puertos (3 DisplayPort y 1 HDMI, aproximado)
 B(X+.1,X+1,gyB+2,49,-100,22,M.metal,'gpu');
 [[-88,-76],[-70,-58],[-52,-40]].forEach(([z0,z1])=>B(X+1,X+3.5,21,27,z0,z1,M.plastic,'gpu'));B(X+1,X+3.5,21,26.5,-34,-20,M.plastic,'gpu');
 for(let k=0;k<7;k++)B(X+1,X+1.2,gyB+6,gyB+16,-90+k*14,-80+k*14,M.plastic,'gpu');
 Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,-.6,16),'x',16);
 // placa trasera gris con su dibujo y la ventana del final (aletas a la vista)
 B(gx0+2,gx1-4,gyT,gyT+2.2,gz0+4,gz1-2,std(new THREE.Color('#3a3d42').convertSRGBToLinear(),.45,.6),'gpu');
 {const p=new THREE.Mesh(new THREE.PlaneGeometry(gx1-gx0-8,gz1-gz0-8),bp);p.rotation.x=-Math.PI/2;p.position.set((gx0+gx1)/2-1,gyT+2.25,(gz0+gz1)/2+1);groups.gpu.add(p)}
 B(gx0+14,gx0+88,gyT+2.2,gyT+2.5,gz0+22,gz1-22,hole,'gpu');
 {const items=[];for(let x=gx0+16;x<gx0+86;x+=2.6)items.push([x,gyT+2.5,(gz0+gz1)/2]);Inst(new THREE.BoxGeometry(.5,1,gz1-gz0-46),M.alu,'gpu',items)}
 // canto superior (se ve por el vidrio): negro, «GIGABYTE» junto al soporte, línea celeste en el medio y «GEFORCE RTX» al final (foto 3)
 {const zf=gz1;B(gx0+1,gx1-2,gyB+2,gyT-1.5,zf-.5,zf+1.2,blk,'gpu');
  B(gx1-170,gx1-80,gyB+4,gyB+5.6,zf+1.2,zf+1.6,cel,'gpu');
  const tx=(txt,x,wd)=>{const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.scale(-1,1);g.fillStyle='#d9dce1';g.font='800 64px Inter,Arial';g.fillText(txt,-500,70);g.restore()});
    const p=new THREE.Mesh(new THREE.PlaneGeometry(wd,wd*.19),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(x,(gyB+gyT)/2+6,zf+1.4);groups.gpu.add(p)};
  tx('GIGABYTE',gx1-36,62);tx('GEFORCE RTX',gx0+60,90)}}
