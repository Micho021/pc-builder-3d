//@@pieza gpu/asus-tuf-rx-9060-xt-oc-16 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gpu","nombre":"ASUS TUF Gaming Radeon RX 9060 XT 16GB GDDR6 OC Edition","medidasMm":{"largo":304,"alto":126,"grosor":50,"fuente":"ficha de ASUS: 304 × 126 × 50 mm (no dice cuál es el largo: se toma el mayor), 2,5 ranuras"},"ventiladores":3,"conector":"1 × 8 pines (ficha de ASUS)","consumoW":160,"consumoFuente":"Max TDP de PassMark para la RX 9060 XT 16GB (https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+9060+XT+16GB&id=5957)","fuenteRecomendadaW":550,"salidas":"1 HDMI 2.1b y 2 DisplayPort 2.1a (ficha de ASUS)","fuentes":["https://www.asus.com/be-fr/motherboards-components/graphics-cards/tuf-gaming/tuf-rx9060xt-o16g-gaming/techspec/","https://speedlogic.com.co/tienda/tarjetas-graficas/amd-tarjetas-graficas/tarjeta-de-video-asus-tuf-amd-radeon-rx-9060xt-oc-3x-16-gigas/"],"fotos":["refs/productos/gpu-asus-tuf-rx-9060-xt-16/2.png","refs/productos/gpu-asus-tuf-rx-9060-xt-16/3.png","refs/productos/gpu-asus-tuf-rx-9060-xt-16/4.png","refs/productos/gpu-asus-tuf-rx-9060-xt-16/5.png","refs/productos/gpu-asus-tuf-rx-9060-xt-16/6.png","refs/productos/gpu-asus-tuf-rx-9060-xt-16/7.png"],"detalle":{"L":304,"H":126,"T":50,"fans":3,"conn":8,"brand":"TUF GAMING","edge":"RADEON","hub":"TUF","accent":12172739,"style":"tuf","frente":2763824,"fanR":48,"fanX":[0.17,0.5,0.83]}}
// ══ GPU ASUS TUF Gaming RX 9060 XT 16GB OC: 304 × 126 × 50 mm, 2,5 ranuras, 3 ventiladores, 1 conector de 8 pines (ficha de ASUS).
//    Forma y colores según las fotos de Speed Logic (refs/productos/gpu-asus-tuf-rx-9060-xt-16/; la foto 4 trae por error el logo «RX 9070 XT»):
//    - Frente (fotos 2 y 4): carcasa gris oscuro mate con esquinas plateadas en diagonal (las 4), 3 ventiladores que casi llenan el alto;
//      centros al 17 %, 50 % y 83 % del largo desde el soporte (medido en la foto 4); logo TUF en los de los lados y ASUS en el del medio.
//    - Canto superior (fotos 3 y 6): «RADEON» grande en blanco en el centro, logo TUF amarillo y «TUF GAMING» hacia el extremo, aletas a los lados.
//    - Atrás (foto 7): placa trasera gris metálico de punta a punta, «AMD RADEON» junto al soporte, «TUF GAMING» grande y una ventana con
//      aletas en diagonal en el último ~22 % del largo.
//    - Soporte (foto 5): 2 DisplayPort y 1 HDMI.
//    Aproximado: posición del conector de 8 pines (no se ve en las fotos; va donde lo pone el visor), número de aletas y forma de las aspas (Fan() genérico).
const gx1=178,gx0=gx1-304,gz0=zb,gz1=zb+126,gyT=41.6,gyB=gyT-50,fz=zb+63,fxs=[gx1-304*.17,gx1-304*.5,gx1-304*.83];
{const gun=std(new THREE.Color('#2a2c30').convertSRGBToLinear(),.55,.45),silver=std(new THREE.Color('#b8bcc2').convertSRGBToLinear(),.25,.9),
      bpM=std(new THREE.Color('#55585e').convertSRGBToLinear(),.35,.85),yel=std(new THREE.Color('#e8c21c').convertSRGBToLinear(),.4,.3);
 // PCB, contactos y carcasa (marco de 4 lados)
 B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
 B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
 B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,gun,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+2,gz0+4,gun,'gpu');
 B(gx0+1,gx0+3,gyB+2,39.5,gz0+2,gz1-.5,gun,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+2,gz1-.5,gun,'gpu');
 // tapa frontal gris oscuro con 3 huecos redondos
 {const s=new THREE.Shape(),P=(x,z)=>[x,-z];s.moveTo(...P(gx0+1,gz1-.5));s.lineTo(...P(gx1-2,gz1-.5));s.lineTo(...P(gx1-2,gz0+2));s.lineTo(...P(gx0+1,gz0+2));s.lineTo(...P(gx0+1,gz1-.5));
  fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,50,0,Math.PI*2,true);s.holes.push(h)});
  const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
  const plate=new THREE.Mesh(geo,gun);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate)}
 // esquinas plateadas en diagonal (las 4, fotos 2 y 4): triángulos de ~34 × 30 mm
 [[gx0+1,1],[gx1-2,-1]].forEach(([x,sx])=>[[gz0+2,1],[gz1-.5,-1]].forEach(([z,sz])=>{const s=new THREE.Shape();s.moveTo(x,-z);s.lineTo(x+sx*34,-z);s.lineTo(x,-(z+sz*30));s.lineTo(x,-z);
   const g=new THREE.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,silver);m.position.y=gyB-1.1;groups.gpu.add(m)}));
 // disipador y ventiladores
 {const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+152,16,z]);Inst(new THREE.BoxGeometry(292,30,.45),M.alu,'gpu',items)}
 B(gx0+6,gx1-10,36,39,gz0+6,gz1-6,M.copper,'gpu');
 fxs.forEach((fx,i)=>Fan(46,'gpu',V(fx,gyB+8,fz),'-y',i%2?-12:12));
 // centros: TUF en los de los lados, ASUS en el del medio (foto 4)
 fxs.forEach((fx,i)=>{const t=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.fillStyle='#1a1b1e';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.strokeStyle='#4a4d52';g.lineWidth=6;g.beginPath();g.arc(128,128,112,0,7);g.stroke();
   g.save();g.translate(128,128);g.scale(-1,1);g.fillStyle='#e9ebee';g.font=(i===1?'800 46px':'900 64px')+' Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(i===1?'ASUS':'TUF',0,4);g.restore()});
   const h=new THREE.Mesh(new THREE.CircleGeometry(15,40),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.4,metalness:.3}));h.rotation.x=Math.PI/2;h.position.set(fx,gyB+2,fz);groups.gpu.add(h)});
 // conector de 8 pines en el canto superior (posición aproximada: no se ve en las fotos)
 B(gx1-304*.62-10.5,gx1-304*.62+10.5,28,38,gz1,gz1+7,M.plasticSoft,'gpu');
 // soporte con 2 DisplayPort y 1 HDMI (foto 5)
 B(X+.1,X+1,gyB+2,49,-100,22,M.metal,'gpu');
 [[-88,-76],[-70,-58]].forEach(([z0,z1])=>B(X+1,X+3.5,21,27,z0,z1,M.plastic,'gpu'));B(X+1,X+3.5,21,26.5,-52,-38,M.plastic,'gpu');
 for(let k=0;k<7;k++)B(X+1,X+1.2,gyB+6,gyB+16,-90+k*14,-80+k*14,M.plastic,'gpu');
 Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,-.6,16),'x',16);
 // placa trasera gris metálico con ventana de aletas al final (foto 7) y los textos «AMD RADEON» / «TUF GAMING»
 {const xw=gx0+304*.22;B(xw,gx1-4,gyT,gyT+2.2,gz0+4,gz1-2,bpM,'gpu');B(gx0+2,gx0+8,gyT,gyT+2.2,gz0+4,gz1-2,bpM,'gpu');
  B(gx0+8,xw,gyT,gyT+2.2,gz0+4,gz0+14,bpM,'gpu');B(gx0+8,xw,gyT,gyT+2.2,gz1-14,gz1-2,bpM,'gpu');
  const items=[];for(let x=gx0+12;x<xw-4;x+=4)items.push([x,gyT+1,(gz0+gz1)/2,0,.5,0]);Inst(new THREE.BoxGeometry(.6,1.8,gz1-gz0-34),M.alu,'gpu',items);
  [['TUF GAMING',gx0+304*.42,'900 76px',90,22],['AMD RADEON',gx1-48,'800 54px',60,14]].forEach(([txt,x,font,w,h])=>{
    const t=canvasTex(512,128,g=>{g.clearRect(0,0,512,128);g.save();g.translate(512,0);g.scale(-1,1);g.fillStyle='#22242a';g.font=font+' Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,66);g.restore()});
    const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5,metalness:.4}));p.rotation.x=-Math.PI/2;p.position.set(x,gyT+2.3,(gz0+gz1)/2);groups.gpu.add(p)})}
 // canto superior (se ve por el vidrio): «RADEON» en blanco al centro, logo TUF amarillo y «TUF GAMING» hacia el extremo, aletas asomando
 {const zf=gz1,y0=gyB+6,y1=gyT-6,items=[];B(gx0+1,gx1-2,gyB+2,gyT-1.5,zf-.5,zf+1.2,gun,'gpu');
  for(let x=gx0+12;x<gx0+70;x+=2.3)items.push([x,(y0+y1)/2,zf+1.4]);for(let x=gx1-60;x<gx1-12;x+=2.3)items.push([x,(y0+y1)/2,zf+1.4]);Inst(new THREE.BoxGeometry(.45,y1-y0,1.2),M.alu,'gpu',items);
  const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.translate(512,0);g.scale(-1,1);g.fillStyle='#eef0f3';g.font='800 70px Arial';g.textAlign='center';g.fillText('RADEON',256,74);g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(110,20),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(gx0+304*.52,(gyB+gyT)/2,zf+1.4);groups.gpu.add(p);
  B(gx0+86,gx0+100,gyB+18,gyB+30,zf+1.2,zf+1.8,yel,'gpu');
  const t2=canvasTex(512,64,g=>{g.clearRect(0,0,512,64);g.save();g.translate(512,0);g.scale(-1,1);g.fillStyle='#d8dade';g.font='700 44px Arial';g.textAlign='center';g.fillText('TUF GAMING',256,48);g.restore()});
  const p2=new THREE.Mesh(new THREE.PlaneGeometry(50,6.5),new THREE.MeshBasicMaterial({map:t2,transparent:true,depthWrite:false}));p2.position.set(gx0+93,gyB+9,zf+1.4);groups.gpu.add(p2)}}
