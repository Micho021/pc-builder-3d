//@@pieza gpu/nvidia-gtx-1660-super-6-mundotech — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"gpu","nombre":"GeForce GTX 1660 SUPER 6 GB GDDR6 (Mundo Tech; la tienda no dice el fabricante de la tarjeta)","medidasMm":{"largo":250,"alto":118,"grosor":40,"fuente":"APROXIMADO: estimado de la única foto de Mundo Tech (la tienda no publica medidas)"},"ventiladores":2,"conector":"no verificado (la foto no deja ver el canto superior)","consumoW":125,"consumoFuente":"PassMark, «Max TDP: 125 W»","fuenteRecomendadaW":null,"fuentes":["https://mundotechcolombia.com/producto/nvidia-geforce-gtx-1660-super-6gb-gddr6/","https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+GTX+1660+SUPER&id=4159"],"fotos":["refs/productos/gpu-gtx-1660-super-mundotech/1.webp"],"detalle":{"L":250,"H":118,"T":40,"fans":2,"conn":8,"brand":"","edge":"GeForce GTX 1660 SUPER","hub":"D","accent":3816770,"style":"generic","fanR":45,"fanX":null}}
// ══ GPU GeForce GTX 1660 SUPER 6 GB (Mundo Tech). La página solo dice «Marca: NVIDIA» y tiene UNA foto (refs/productos/gpu-gtx-1660-super-mundotech/1.webp):
//    carcasa negra con facetas en ángulo (bordes gris oscuro), 2 ventiladores negros de 9 aspas con un centro negro y una «D» blanca, soporte de metal.
//    TODO lo que es medida es APROXIMADO: largo, alto y grosor se estimaron de la foto (proporción largo/alto ≈ 2,1); centros de los ventiladores
//    medidos sobre la foto (≈ 26 % y 72 % del largo desde el soporte). La foto no deja ver el canto superior ni el conector de energía: se dibuja
//    un conector de 8 pines donde llega el cable de las escenas (no verificado). Sin placa trasera visible en la foto (por confirmar).
const gx1=178,gx0=gx1-250,gz0=zb,gz1=zb+118,gyT=41.6,gyB=gyT-40,fz=zb+59,fxs=[gx1-65,gx1-180];
{const C=c=>new THREE.Color(c).convertSRGBToLinear(),blk=std(C('#111214'),.5,.25),edge=std(C('#2e3136'),.4,.45);
 // PCB y contactos de la ranura
 B(gx0,gx1,40,gyT,gz0+1,gz1,M.gpuPcb,'gpu');
 B(39,128,40.2,41.4,zb-6,zb+1,M.gold,'gpu');
 // marco de la carcasa
 B(gx0+1,gx1-2,gyB+2,39.5,gz1-3,gz1-.5,blk,'gpu');B(gx0+1,gx1-2,gyB+2,39.5,gz0+3,gz0+5,blk,'gpu');
 B(gx0+1,gx0+3,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');B(gx1-4,gx1-2,gyB+2,39.5,gz0+3,gz1-.5,blk,'gpu');
 // tapa frontal negra con los 2 huecos de los ventiladores
 {const s=new THREE.Shape();s.moveTo(gx0+1,-(gz1-.5));s.lineTo(gx1-2,-(gz1-.5));s.lineTo(gx1-2,-(gz0+3));s.lineTo(gx0+1,-(gz0+3));s.lineTo(gx0+1,-(gz1-.5));
  fxs.forEach(fx=>{const h=new THREE.Path();h.absarc(fx,-fz,47,0,Math.PI*2,true);s.holes.push(h)});
  const geo=new THREE.ExtrudeGeometry(s,{depth:2.4,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:2,curveSegments:64});geo.rotateX(-Math.PI/2);
  const plate=new THREE.Mesh(geo,blk);plate.position.y=gyB;plate.castShadow=plate.receiveShadow=true;groups.gpu.add(plate)}
 // facetas: bordes gris oscuro en ángulo alrededor de los ventiladores y en los extremos (foto; trazado aproximado)
 {const W=1024,H=Math.round(1024*118/250),t=canvasTex(W,H,g=>{g.clearRect(0,0,W,H);g.strokeStyle='#3a3e44';g.lineWidth=7;
    const P=(p,q)=>[W-p*W,q*H],line=pts=>{g.beginPath();pts.forEach((v,i)=>{const [x,y]=P(...v);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()};
    line([[.03,.1],[.1,.04],[.45,.04],[.5,.12],[.55,.04],[.9,.04],[.97,.12],[.97,.6]]);
    line([[.03,.9],[.1,.96],[.45,.96],[.5,.88],[.55,.96],[.88,.96],[.97,.85]]);
    g.globalCompositeOperation='destination-out';[[65/250,.5],[180/250,.5]].forEach(([p,q])=>{const [x,y]=P(p,q);g.beginPath();g.arc(x,y,47/250*W,0,7);g.fill()})});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(gx1-gx0-3,gz1-gz0-3.5),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.45,metalness:.3}));
  p.rotation.x=Math.PI/2;p.position.set((gx0+gx1)/2,gyB-.75,(gz0+gz1)/2);groups.gpu.add(p)}
 // aro gris oscuro alrededor de cada ventilador (foto)
 fxs.forEach(fx=>{const r=new THREE.Mesh(new THREE.TorusGeometry(47.5,1.4,8,72),edge);r.rotation.x=Math.PI/2;r.position.set(fx,gyB-.6,fz);groups.gpu.add(r)});
 // disipador, ventiladores y centro negro con la «D» blanca
 {const items=[];for(let z=gz0+7;z<gz1-6;z+=2.3)items.push([gx0+125,22,z]);Inst(new THREE.BoxGeometry(236,24,.45),M.alu,'gpu',items)}
 B(gx0+6,gx1-10,35,39,gz0+6,gz1-6,M.copper,'gpu');
 fxs.forEach((fx,i)=>{Fan(44,'gpu',V(fx,gyB+8,fz),'-y',i?-12:12);
   const t=canvasTex(256,256,g=>{g.clearRect(0,0,256,256);g.fillStyle='#0f1012';g.beginPath();g.arc(128,128,124,0,7);g.fill();
     g.save();g.translate(128,128);g.scale(-1,1);g.fillStyle='#f1f2f4';g.font='italic 900 120px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('D',0,6);g.restore()});
   const h=new THREE.Mesh(new THREE.CircleGeometry(14,40),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.4,metalness:.3}));h.rotation.x=Math.PI/2;h.position.set(fx,gyB+3,fz);groups.gpu.add(h)});
 // canto superior negro con «GeForce GTX 1660 SUPER» (no se ve en la foto: aproximado) y conector de 8 pines (no verificado) en gx1-50
 {const zf=gz1;B(gx0+1,gx1-2,gyB+2,gyT-1.5,zf-.5,zf+1.2,blk,'gpu');
  const t=canvasTex(512,96,g=>{g.clearRect(0,0,512,96);g.save();g.scale(-1,1);g.fillStyle='#d9dce0';g.font='700 46px Arial';g.fillText('GeForce GTX 1660 SUPER',-505,64);g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(110,17),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(gx0+105,(gyB+gyT)/2,zf+1.4);groups.gpu.add(p);
  B(gx1-61,gx1-40,gyT-11,gyT-2,zf-2,zf+7,M.plastic,'gpu')}
 // soporte de metal (foto: plateado oscuro); puertos no visibles en la foto: se dibujan 3 genéricos (aproximado)
 B(X+.1,X+1,gyB+2,49,-100,22,M.metal,'gpu');
 B(X+1,X+3.5,23,30,-12,4,M.plastic,'gpu');B(X+1,X+3.5,23,29,-34,-20,M.plastic,'gpu');B(X+1,X+3.5,23,30,-56,-40,M.plastic,'gpu');
 for(let k=0;k<6;k++)B(X+1,X+1.2,34,44,-92+k*15,-83+k*15,M.plastic,'gpu');
 Cyl(3,3,M.screw,'gpu',V(X+2,40,16),'x',16);Cyl(3,3,M.screw,'gpu',V(X+2,19.7,16),'x',16)}
