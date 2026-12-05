// ══ HABITACIÓN (5/12/2026, pedido por la persona: «una habitación estándar con una ventana con iluminación … como una opción aparte que
//    aparezca en todas las páginas, que solo se modela esta vez»). Botón «Habitación» (en Explorar → Ver): pone el PC y los periféricos sobre
//    un escritorio de madera, dentro de un cuarto con piso de madera, zócalo, dos paredes y una ventana por la que entra el sol.
//    Es genérica: no son medidas de ningún producto ni de un cuarto real (escritorio a 75 cm del piso, cuarto de 2,6 m de alto, ventana de
//    1,4 × 1,3 m). Se acomoda sola a cada opción: mide dónde quedaron las piezas, pone la pared del fondo detrás de la torre y del monitor
//    (del lado contrario a la cámara inicial) y la ventana en la pared del costado que no tapa la vista. Las paredes y el piso solo se ven
//    por dentro: al girar la cámara por detrás de una pared, la pared desaparece y no tapa el PC. No se puede seleccionar con el mouse.
//    Se arma la primera vez que se enciende y la elección se recuerda en el navegador.
const HAB=(()=>{
  let g=null,on=false;
  const FY=()=>(typeof floor!=='undefined'&&floor.position)?floor.position.y:0;
  function armar(){
    g=new THREE.Group();g.name='habitacion';
    // ── orientación: el eje local +X apunta hacia donde mira la cámara inicial (pared del fondo); la ventana va en el costado lejano
    const d=HOME.tgt.clone().sub(HOME.pos);
    const a=Math.abs(d.x)>=Math.abs(d.z)?(d.x>0?0:Math.PI):(d.z>0?-Math.PI/2:Math.PI/2);
    const aLocal=v=>v.clone().applyAxisAngle(new THREE.Vector3(0,1,0),-a);
    const cam=aLocal(HOME.pos),tgt=aLocal(HOME.tgt),s=cam.z-tgt.z>0?-1:1;   // s: lado (±z local) de la pared con ventana
    // ── lo que ocupan las piezas (sin medidas ni etiquetas), en coordenadas locales
    const caja=new THREE.Box3(),p=new THREE.Vector3();
    for(const k in groups){if(k==='dims'||!groups[k].visible)continue;const b=new THREE.Box3().setFromObject(groups[k]);if(b.isEmpty())continue;
      for(let i=0;i<8;i++){p.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z);caja.expandByPoint(aLocal(p))}}
    const y0=FY(),piso=y0-750,H=2600,techo=piso+H;
    const X=caja.max.x+40;                                         // pared del fondo, 4 cm detrás de lo más profundo
    const dx0=Math.min(caja.min.x-120,X-650),dz0=caja.min.z-150,dz1=caja.max.z+150;   // escritorio de al menos 65 cm de fondo
    const WZ=s>0?dz1+380:dz0-380;                                  // pared de la ventana, a 38 cm del escritorio
    const LX=4200,LZ=4200,zLejos=WZ-s*LZ,zc=(WZ+zLejos)/2,xc=X-LX/2;
    // ── materiales (texturas dibujadas aquí; madera y pintura genéricas)
    const madera=(w,h,tabla,c1,c2,veta)=>canvasTex(w,h,(t,W,Hh)=>{const r=rng(91);for(let y=0;y<Hh;y+=tabla){const v=r();t.fillStyle=v<.5?c1:c2;t.fillRect(0,y,W,tabla);
        t.globalAlpha=.18;for(let i=0;i<veta;i++){t.strokeStyle=r()<.5?'#3b2414':'#c99a6b';t.lineWidth=.6+r()*1.6;const yy=y+r()*tabla;t.beginPath();t.moveTo(0,yy);
          for(let x=0;x<=W;x+=W/8)t.lineTo(x,yy+Math.sin(x/W*6.28*(1+r()))*Math.min(tabla,64)*.06);t.stroke()}t.globalAlpha=1;
        t.fillStyle='rgba(30,18,10,.55)';t.fillRect(0,y,W,1.5);const corte=r()*W;t.fillRect(corte,y,1.5,tabla)}});
    const texPiso=madera(1024,1024,64,'#9a6b45','#a87850',26);texPiso.wrapS=texPiso.wrapT=THREE.RepeatWrapping;texPiso.repeat.set(LX/2400,LZ/2400);
    const texMesa=madera(1024,512,128,'#b88d60','#bd9265',14);
    const texPared=canvasTex(256,256,(t,W,Hh)=>{t.fillStyle='#d9d2c4';t.fillRect(0,0,W,Hh);speckle(t,W,Hh,4000,.03,7)},[6,3]);
    const mPiso=std(0xd8d8d8,.55,0,{map:texPiso}),mPared=std(0xffffff,.92,0,{map:texPared}),mBlanco=std(new THREE.Color('#e4e0d8').convertSRGBToLinear(),.5,0),
      mMesa=std(0xffffff,.45,0,{map:texMesa}),mPata=std(new THREE.Color('#1d1e21').convertSRGBToLinear(),.45,.7);
    mPared.shadowSide=THREE.DoubleSide;
    const caja3=(x0,x1,ya,yb,z0,z1,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,yb-ya,z1-z0),m);o.position.set((x0+x1)/2,(ya+yb)/2,(z0+z1)/2);o.castShadow=o.receiveShadow=true;g.add(o);return o};
    // ── piso (solo se ve desde arriba) y pared del fondo (solo desde adentro)
    {const o=new THREE.Mesh(new THREE.PlaneGeometry(LX,LZ),mPiso);o.rotation.x=-Math.PI/2;o.position.set(xc,piso,zc);o.receiveShadow=true;g.add(o)}
    {const o=new THREE.Mesh(new THREE.PlaneGeometry(LZ,H),mPared);o.rotation.y=-Math.PI/2;o.position.set(X,piso+H/2,zc);o.receiveShadow=o.castShadow=true;g.add(o)}
    // ── pared con la ventana: un hueco de 1,4 × 1,3 m centrado frente al escritorio, con el alféizar a 90 cm del piso
    const vw=1400,vx=Math.min((dx0+X)/2-80,X-vw/2-350);const vh=1300,vy0=piso+900,vy1=vy0+vh;
    {const sh=new THREE.Shape(),u=x=>(x-xc)*(s>0?-1:1);   // coordenada a lo largo de la pared (vista desde adentro)
     sh.moveTo(-LX/2,0);sh.lineTo(LX/2,0);sh.lineTo(LX/2,H);sh.lineTo(-LX/2,H);sh.lineTo(-LX/2,0);
     const hu=u(vx),hole=new THREE.Path();hole.moveTo(hu-vw/2,vy0-piso);hole.lineTo(hu-vw/2,vy1-piso);hole.lineTo(hu+vw/2,vy1-piso);hole.lineTo(hu+vw/2,vy0-piso);hole.lineTo(hu-vw/2,vy0-piso);sh.holes.push(hole);
     const geo=new THREE.ShapeGeometry(sh);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/LX*6,uv.getY(i)/H*3);
     const o=new THREE.Mesh(geo,mPared);o.rotation.y=s>0?Math.PI:0;o.position.set(xc,piso,WZ);o.receiveShadow=o.castShadow=true;g.add(o);
     // grosor del muro alrededor del hueco (lo que da sombra a los lados de la ventana)
     const zi=WZ,ze=WZ+s*160,za=Math.min(zi,ze),zb=Math.max(zi,ze);
     caja3(vx-vw/2-1,vx+vw/2+1,vy1,vy1+2,za,zb,mPared);caja3(vx-vw/2-2,vx-vw/2,vy0,vy1,za,zb,mPared);caja3(vx+vw/2,vx+vw/2+2,vy0,vy1,za,zb,mPared);
     // marco blanco, travesaño en cruz, alféizar y vidrio
     const zm=WZ+s*90,zm0=Math.min(zm-25,zm+25),zm1=Math.max(zm-25,zm+25),fw=55;
     caja3(vx-vw/2,vx+vw/2,vy0,vy0+fw,zm0,zm1,mBlanco);caja3(vx-vw/2,vx+vw/2,vy1-fw,vy1,zm0,zm1,mBlanco);
     caja3(vx-vw/2,vx-vw/2+fw,vy0,vy1,zm0,zm1,mBlanco);caja3(vx+vw/2-fw,vx+vw/2,vy0,vy1,zm0,zm1,mBlanco);
     caja3(vx-22,vx+22,vy0,vy1,zm0,zm1,mBlanco);caja3(vx-vw/2,vx+vw/2,vy0+vh*.62-18,vy0+vh*.62+18,zm0,zm1,mBlanco);
     {const zs=WZ-s*60;caja3(vx-vw/2-60,vx+vw/2+60,vy0-30,vy0,Math.min(zs,ze),Math.max(zs,ze),mBlanco)}
     const vidrio=new THREE.Mesh(new THREE.PlaneGeometry(vw,vh),new THREE.MeshStandardMaterial({color:0xdfeaf2,roughness:.05,metalness:0,transparent:true,opacity:.12,depthWrite:false}));
     vidrio.rotation.y=s>0?Math.PI:0;vidrio.position.set(vx,(vy0+vy1)/2,zm);g.add(vidrio);
     // afuera: luz blanca pareja, como sale una ventana en una foto de interior (la exposición es la del cuarto, lo de afuera se quema).
     // Pedido por la persona el 5/12/2026 en vez del cielo dibujado. No escribe profundidad, así las sombras de contacto no marcan sus esquinas.
     // es una caja blanca alrededor de la ventana, por fuera, sin la cara pegada al muro: se ve blanca desde cualquier ángulo (antes, un plano;
     // mirando hacia abajo se veía por debajo de su borde, gris) y, como sus caras miran hacia adentro, no tapa nada cuando la cámara sale del cuarto
     // degradado vertical como el cielo de una foto: muy claro arriba (de ahí sale el resplandor) y blanco suave abajo (no se come el marco).
     // El color depende solo de la altura, así que las uniones de las caras de la caja no se notan.
     {const D=5000,yc=piso+1500,geo=new THREE.BoxGeometry(9000,9000,D,1,36,1),pos=geo.attributes.position,col=new Float32Array(pos.count*3);
      for(let i=0;i<pos.count;i++){const t=Math.min(1,Math.max(0,(yc+pos.getY(i)-vy0)/(vh*1.3))),v=.88+.34*t;col[i*3]=v*.97;col[i*3+1]=v*.99;col[i*3+2]=v*1.03}
      geo.setAttribute('color',new THREE.BufferAttribute(col,3));
      const blanco=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false,side:THREE.BackSide,depthWrite:false}),nada=new THREE.MeshBasicMaterial({visible:false});
      const mats=[blanco,blanco,blanco,blanco,s>0?blanco:nada,s>0?nada:blanco];   // caras +x, −x, +y, −y, +z, −z: la del lado del muro no se dibuja
      const fuera=new THREE.Mesh(geo,mats);fuera.position.set(vx,yc,WZ+s*D/2);g.add(fuera)}}
    // ── zócalo blanco de 8 cm en las dos paredes
    caja3(X-14,X,piso,piso+80,Math.min(WZ,zLejos),Math.max(WZ,zLejos),mBlanco);
    caja3(X-LX,X,piso,piso+80,Math.min(WZ,WZ-s*14),Math.max(WZ,WZ-s*14),mBlanco);
    // ── escritorio genérico: tablero de madera de 3 cm y patas de metal negro
    caja3(dx0,X-6,y0-30,y0-.6,dz0,dz1,mMesa);
    [[dx0+40,dz0+40],[dx0+40,dz1-40],[X-50,dz0+40],[X-50,dz1-40]].forEach(([x,z])=>caja3(x-25,x+25,piso,y0-30,z-25,z+25,mPata));
    caja3(dx0+40,X-50,y0-110,y0-30,dz0+30,dz0+45,mPata);caja3(dx0+40,X-50,y0-110,y0-30,dz1-45,dz1-30,mPata);
    // ── luz del sol por la ventana (cálida, con sombras: el muro solo la deja pasar por el hueco) y un poco de luz rebotada adentro
    const sol=new THREE.DirectionalLight(new THREE.Color('#ffefd6'),1.1);sol.position.set(vx-700,vy1+1400,WZ+s*2600);sol.target.position.set(vx+150,y0,(dz0+dz1)/2-s*500);
    sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-2600,right:2600,top:2600,bottom:-2600,near:200,far:7000});sol.shadow.bias=-.0005;sol.shadow.normalBias=1;
    g.add(sol,sol.target);
    const rebote=new THREE.PointLight(new THREE.Color('#ffe9cf'),.35,3200,1.5);rebote.position.set(vx,vy0+200,WZ-s*700);g.add(rebote);
    g.rotation.y=a;
    g.traverse(o=>{if(o.isMesh)o.raycast=()=>{}});   // no se selecciona con el mouse
    scene.add(g)}
  function poner(v,guardar){on=v;if(v&&!g)armar();if(g)g.visible=v;if(typeof floor!=='undefined')floor.visible=!v;   // el piso de sombra coincide con el tablero
    if(typeof QUAL!=='undefined'&&QUAL.sombras)QUAL.sombras();
    const b=document.getElementById('bRoom');if(b)b.setAttribute('aria-pressed',String(v));
    if(guardar)try{localStorage.setItem('habitacion',v?'1':'0')}catch(e){}
    window.__redraw&&__redraw(600)}
  // botón en la barra (el orden de la interfaz lo lleva a Explorar → Ver)
  const tb=document.querySelector('#view .toolbar'),bP=document.getElementById('bPanel');
  if(tb){const b=document.createElement('button');b.className='tb';b.id='bRoom';b.type='button';b.setAttribute('aria-pressed','false');b.textContent='Habitación';
    b.title='Pone el PC sobre un escritorio, en un cuarto con una ventana por la que entra el sol';b.onclick=()=>poner(!on,true);
    tb.insertBefore(b,bP?bP.nextSibling:null)}
  let ini=false;try{ini=localStorage.getItem('habitacion')==='1'}catch(e){}
  if(ini)setTimeout(()=>poner(true,false),0);
  return{poner,get activa(){return on}}})();
