//@@pieza gpu/asrock-arc-a580-challenger-8 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gpu","nombre":"ASRock Intel Arc A580 Challenger 8GB OC","medidasMm":{"largo":270,"alto":130,"grosor":47,"fuente":"medidas de TechPowerUp (27,0 × 13,0 cm, 47 mm de grosor); Newegg da 271 mm de largo y 2,4 ranuras"},"ventiladores":2,"conector":"2 × 8 pines (TechPowerUp y Newegg)","consumoW":185,"consumoFuente":"Max TDP de PassMark (Newegg dice 175 W)","fuenteRecomendadaW":650,"salidas":"3 DisplayPort 2.0 y 1 HDMI 2.0 (TechPowerUp)","fuentes":["https://www.techpowerup.com/review/asrock-arc-a580-challenger/3.html","https://www.newegg.com/asrock-challenger-a580-cl-8go-arc-a580-8gb-graphics-card-double-fans/p/N82E16814930112R","https://tienda.computadoresepc.com/producto/tarjeta-grafica-intel-arc-a580-8-gb-gddr6-asrock-challenger-dual-fan/","https://www.videocardbenchmark.net/gpu.php?gpu=Intel+Arc+A580&id=4940"],"fotos":["refs/productos/gpu-asrock-arc-a580-challenger/2.png","refs/productos/gpu-asrock-arc-a580-challenger/3.png","refs/productos/gpu-asrock-arc-a580-challenger/5.png","refs/productos/gpu-asrock-arc-a580-challenger/6.png"],"detalle":{"L":270,"H":130,"T":47,"fans":2,"conn":8,"connN":2,"brand":"ASRock","edge":"intel ARC","hub":"ASRock","accent":8028296,"style":"challengerA","chip":"intel ARC","fanR":49,"fanX":[0.29,0.76],"placaTrasera":0.66}}
// ══ GPU ASRock Intel Arc A580 Challenger 8GB OC: 270 × 130 × 47 mm (TechPowerUp), 2 ventiladores, 2 conectores de 8 pines.
//    Forma según las fotos de Computadores EPC (refs/productos/gpu-asrock-arc-a580-challenger/): NO es el Challenger de la RX 7600 ni el de la B570.
//    - Frente (fotos 2 y 6): placa plana negra cepillada con esquinas redondeadas, franja diagonal más clara entre los ventiladores,
//      ventiladores grandes con aro fino brillante; centros: 29 % y 76 % del largo desde el soporte (medido en la foto 2).
//    - Atrás (foto 3): la PCB y la placa trasera cubren ~2/3 del largo desde el soporte; el resto es disipador descubierto (pasa el aire).
//    - Canto superior (foto 5): borde de la carcasa con «ASRock» junto al soporte e «intel ARC» en el extremo; entre ambos se ven las aletas,
//      4 tubos de cobre que asoman en el extremo y los 2 conectores de 8 pines al final de la PCB.
//    Aproximado: ancho de la franja, alto del borde de la carcasa, número de aletas y la forma de las aspas (Fan() genérico).
const gx1=178,gx0=gx1-270,gz0=zb,gz1=zb+130,gyT=41.6,gyB=gyT-47,fz=zb+65,fxs=[gx1-270*.29,gx1-270*.76],pcbX0=gx1-270*.66;
B(pcbX0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
// carcasa: bandeja con borde (arriba y abajo) y placa frontal con esquinas redondeadas
B(gx0+1,gx1-2,gyB+2,gyB+10,gz1-2.5,gz1-.5,M.shroud,'gpu');B(gx0+1,gx1-2,gyB+2,gyB+10,gz0+2,gz0+4,M.shroud,'gpu');
B(gx0+1,gx0+3,gyB+2,gyB+10,gz0+2,gz1-.5,M.shroud,'gpu');B(gx1-4,gx1-2,gyB+2,gyB+10,gz0+2,gz1-.5,M.shroud,'gpu');
{const s=new THREE.Shape(),a=gx0+1,b=gx1-2,lo=gz0+2,hi=gz1-.5,r=9,P=(x,z)=>[x,-z];
 s.moveTo(...P(a+r,hi));s.lineTo(...P(b-r,hi));s.quadraticCurveTo(...P(b,hi),...P(b,hi-r));s.lineTo(...P(b,lo+r));s.quadraticCurveTo(...P(b,lo),...P(b-r,lo));
 s.lineTo(...P(a+r,lo));s.quadraticCurveTo(...P(a,lo),...P(a,lo+r));s.lineTo(...P(a,hi-r));s.quadraticCurveTo(...P(a,hi),...P(a+r,hi));
 fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,50,0,Math.PI*2,true);s.holes.push(h)});
 const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
 const plate=new THREE.Mesh(geo,M.shroud);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate);}
// franja diagonal y cepillado (textura sobre la cara frontal; en la textura, x = 0 es el extremo y x = 1 el soporte; arriba = canto superior)
{const t=canvasTex(1024,512,g=>{const w=1024,h=512;g.clearRect(0,0,w,h);
   g.strokeStyle='rgba(120,124,130,.10)';g.lineWidth=2;for(let x=-h;x<w;x+=6){g.beginPath();g.moveTo(x,h);g.lineTo(x+h*.35,0);g.stroke()}
   const X=f=>(1-f)*w;g.fillStyle='rgba(20,21,24,.65)';g.beginPath();g.moveTo(X(.36),h);g.lineTo(X(.47),h);g.lineTo(X(.66),0);g.lineTo(X(.55),0);g.closePath();g.fill();
   g.strokeStyle='rgba(130,134,140,.3)';g.lineWidth=3;[[.36,.55],[.47,.66]].forEach(([p,q])=>{g.beginPath();g.moveTo(X(p),h);g.lineTo(X(q),0);g.stroke()});
   g.globalCompositeOperation='destination-out';[.29,.76].forEach(f=>{g.beginPath();g.arc(X(f),h*(1-65/130),50/130*h,0,7);g.fill()});g.globalCompositeOperation='source-over'});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(268,128),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.5,metalness:.3,depthWrite:false}));
 m.rotation.x=Math.PI/2;m.position.set(gx0+135,gyB-.75,gz0+65);groups.gpu.add(m)}
// aro fino brillante alrededor de cada ventilador
fxs.forEach(fx=>{const t=new THREE.Mesh(new THREE.TorusGeometry(50,.7,8,90),std(0x5a5e64,.18,.9));t.rotation.x=Math.PI/2;t.position.set(fx,gyB-.6,fz);groups.gpu.add(t)});
// disipador: aletas a todo lo largo (se ven por el canto superior) y, en el tercio sin PCB, hasta la altura de la placa trasera
{const items=[];for(let z=gz0+6;z<gz1-4;z+=2.3)items.push([gx0+135,gyB+10+(gyT-2-(gyB+10))/2,z]);Inst(new THREE.BoxGeometry(262,gyT-2-(gyB+10),.45),M.alu,'gpu',items)}
{const items=[];for(let x=gx0+4;x<pcbX0-2;x+=2.3)items.push([x,gyT+1,gz0+65]);Inst(new THREE.BoxGeometry(.45,4,120),M.alu,'gpu',items)}
B(gx0+6,gx1-10,gyT-4,gyT-2,gz0+6,gz1-6,M.copper,'gpu');
// 4 tubos de cobre que asoman doblados en el extremo (foto 5)
for(let k=0;k<4;k++){const z=gz0+30+k*22,b=new THREE.Mesh(new THREE.TorusGeometry(5,2.8,10,20,Math.PI),M.copper);b.rotation.z=Math.PI/2;b.position.set(gx0+3,gyB+24,z);b.castShadow=true;groups.gpu.add(b)}
fxs.forEach((fx,i)=>Fan(47,'gpu',V(fx,gyB+8,fz),'-y',i?-12:12));
// centros de los ventiladores: «ASRock» (lado del soporte) y «CHALLENGER» (foto de frente)
fxs.forEach(fx=>{const t=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.fillStyle='#0e0f11';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.strokeStyle='#3a3d42';g.lineWidth=8;g.beginPath();g.arc(128,128,112,0,7);g.stroke();
  const asr=fx>gx0+135;g.save();g.translate(128,128);g.scale(-1,1);g.fillStyle='#f2f3f5';g.font=(asr?'800 44px':'800 30px')+' Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(asr?'ASRock':'CHALLENGER',0,4);g.restore()});
  const h=new THREE.Mesh(new THREE.CircleGeometry(15,40),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.4,metalness:.2}));h.rotation.x=Math.PI/2;h.position.set(fx,gyB+2,fz);groups.gpu.add(h)});
// soporte de 2 ranuras con 3 DisplayPort y 1 HDMI (foto 4); el disipador sobresale hacia la tercera ranura
B(X+.1,X+1,9,49,-100,22,M.metal,'gpu');
[[-86,-72],[-66,-52],[-46,-32],[-26,-12]].forEach(([z0,z1],i)=>B(X+1,X+3.5,i===1?20:21,i===1?26:27,z0,z1,M.plastic,'gpu'));
for(let k=0;k<7;k++)B(X+1,X+1.2,8,16,-90+k*14,-80+k*14,M.plastic,'gpu');
Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16);
// 2 conectores de 8 pines al final de la PCB (foto 5); el cable de la escena llega a gx1 − 152
[gx1-163,gx1-140].forEach(x=>B(x-10.5,x+10.5,28,38,gz1,gz1+7,M.plasticSoft,'gpu'));

// placa trasera (solo sobre la PCB) con las líneas blancas de la foto 3, y el texto del borde de la carcasa
{const bp=std(0x24272c,.32,.85),wh=std(0xe6e8eb,.4,.2);
 B(pcbX0+1,gx1-4,gyT,gyT+2.2,gz0+4,gz1-2,bp,'gpu');
 [[.25,.9],[.48,.7],[.72,.95]].forEach(([q,len])=>B(gx1-4-(gx1-4-pcbX0)*len,gx1-8,gyT+2.2,gyT+2.4,gz0+130*q,gz0+130*q+1.6,wh,'gpu'));
 [['ASRock',gx1-28,'800 64px'],['intel ARC',gx0+30,'500 60px']].forEach(([txt,x,font])=>{
   const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.translate(512,0);g.scale(-1,1);g.fillStyle='#e9ebee';g.font=font+' Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,52);g.restore()});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(42,7.9),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));m.position.set(x,gyB+6,gz1+.05);groups.gpu.add(m)})}
