//@@pieza base/perifericos — funciones comunes de los periféricos (opciones 1–7). Va antes de los periféricos.
// Coordenadas del mundo: el usuario se sienta hacia -x; su derecha es +z. F = altura del escritorio (la define el gabinete).
const matteTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#17181b';g.fillRect(0,0,w,h);speckle(g,w,h,14000,.1,131)},[2,2]);
const fabricTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#232428';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4){g.fillStyle=y%8?'rgba(255,255,255,.05)':'rgba(0,0,0,.3)';g.fillRect(0,y,w,2)}for(let x=0;x<w;x+=4){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,0,1,h)}speckle(g,w,h,4000,.07,121)},[4,4]);
const leatherTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#1c1d20';g.fillRect(0,0,w,h);speckle(g,w,h,12000,.07,161);g.strokeStyle='rgba(255,255,255,.04)';for(let i=0;i<40;i++){g.beginPath();g.arc(Math.random()*w,Math.random()*h,6+Math.random()*20,0,3);g.stroke()}},[2,2]);
const flatBasis=new THREE.Matrix4().makeBasis(V(0,0,1),V(1,0,0),V(0,1,0));   // plano acostado: u hacia la derecha del usuario, v hacia atrás
function deskCable(pts,r=2){const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),80,r,8,false),M.cable);m.castShadow=true;return m}
// los cables van en grupos aparte (para no correr la etiqueta de la pieza) y se ocultan junto con su periférico
const extraOf={};function extra(part,mesh,at){if(at)mesh.position.copy(at);(extraOf[part]||(extraOf[part]=(()=>{const g=new THREE.Group();scene.add(g);return g})())).add(mesh)}
const PER_DIMS=[];   // cotas de periféricos: [pieza, punto A, punto B, texto]
const mm=n=>n.toLocaleString('es-CO',{maximumFractionDigits:1})+' mm';

// ── Pad de tela con borde cosido
function buildPad(o){
  const t=canvasTex(512,512,(g,w,h)=>{g.fillStyle=o.color||'#131417';g.fillRect(0,0,w,h);speckle(g,w,h,22000,.05,o.seed||111);g.strokeStyle=o.edge||'#2d3036';g.lineWidth=6;g.strokeRect(4,4,w-8,h-8)});
  B(o.x0,o.x1,F,F+o.th,o.z0,o.z1,std(0xffffff,.95,0,{map:t,envMapIntensity:.15}),'pad');
  PER_DIMS.push(['pad',[o.x0-25,F+1,o.z0],[o.x0-25,F+1,o.z1],o.labels[0]],['pad',[o.x0,F+1,o.z1+25],[o.x1,F+1,o.z1+25],o.labels[1]]);}

// ── Teclado TKL de 87 teclas (distribución española): teclas flotantes, RGB bajo cada tecla
function buildKeyboardTKL(o){
  const u=19.05,K=[];const R=(d,a)=>a.forEach(k=>K.push([d,k[0],k[1]||1,k[2]||'',k[3]||1]));
  if(o.us){   // distribución en inglés (EE. UU.), la que trae un teclado comprado en Amazon EE. UU.
  R(5.5,[[0,1,'Esc'],[2,1,'F1'],[3,1,'F2'],[4,1,'F3'],[5,1,'F4'],[6.5,1,'F5'],[7.5,1,'F6'],[8.5,1,'F7'],[9.5,1,'F8'],[11,1,'F9'],[12,1,'F10'],[13,1,'F11'],[14,1,'F12'],[15.25,1,'PrtSc'],[16.25,1,'ScrLk'],[17.25,1,'Pause']]);
  R(4,[...['`','1','2','3','4','5','6','7','8','9','0','-','='].map((l,i)=>[i,1,l]),[13,2,'⌫'],[15.25,1,'Ins'],[16.25,1,'Home'],[17.25,1,'PgUp']]);
  R(3,[[0,1.5,'Tab'],...'QWERTYUIOP'.split('').map((l,i)=>[1.5+i,1,l]),[11.5,1,'['],[12.5,1,']'],[13.5,1.5,'\\'],[15.25,1,'Del'],[16.25,1,'End'],[17.25,1,'PgDn']]);
  R(2,[[0,1.75,'Caps'],...'ASDFGHJKL'.split('').map((l,i)=>[1.75+i,1,l]),[10.75,1,';'],[11.75,1,"'"],[12.75,2.25,'Enter']]);
  R(1,[[0,2.25,'Shift'],...['Z','X','C','V','B','N','M',',','.','/'].map((l,i)=>[2.25+i,1,l]),[12.25,2.75,'Shift'],[16.25,1,'↑']]);
  R(0,[[0,1.25,'Ctrl'],[1.25,1.25,'Win'],[2.5,1.25,'Alt'],[3.75,6.25,''],[10,1.25,'Alt'],[11.25,1.25,'Fn'],[12.5,1.25,'Menu'],[13.75,1.25,'Ctrl'],[15.25,1,'←'],[16.25,1,'↓'],[17.25,1,'→']]);
  }else{
  R(5.5,[[0,1,'Esc'],[2,1,'F1'],[3,1,'F2'],[4,1,'F3'],[5,1,'F4'],[6.5,1,'F5'],[7.5,1,'F6'],[8.5,1,'F7'],[9.5,1,'F8'],[11,1,'F9'],[12,1,'F10'],[13,1,'F11'],[14,1,'F12'],[15.25,1,'Impr'],[16.25,1,'Bloq'],[17.25,1,'Pausa']]);
  R(4,[...['º','1','2','3','4','5','6','7','8','9','0',"'",'¡'].map((l,i)=>[i,1,l]),[13,2,'⌫'],[15.25,1,'Ins'],[16.25,1,'Inicio'],[17.25,1,'RePág']]);
  R(3,[[0,1.5,'Tab'],...'QWERTYUIOP'.split('').map((l,i)=>[1.5+i,1,l]),[11.5,1,'`'],[12.5,1,'+'],[13.5,1.5,'↵'],[15.25,1,'Supr'],[16.25,1,'Fin'],[17.25,1,'AvPág']]);
  R(2,[[0,1.75,'Mayús'],...'ASDFGHJKLÑ'.split('').map((l,i)=>[1.75+i,1,l]),[11.75,1,'´'],[12.75,1,'Ç'],[13.75,1.25,'']]);
  R(1,[[0,1.25,'⇧'],[1.25,1,'<'],...['Z','X','C','V','B','N','M',',','.','-'].map((l,i)=>[2.25+i,1,l]),[12.25,2.75,'⇧'],[16.25,1,'↑']]);
  R(0,[[0,1.25,'Ctrl'],[1.25,1.25,'Win'],[2.5,1.25,'Alt'],[3.75,6.25,''],[10,1.25,'AltGr'],[11.25,1.25,'Fn'],[12.5,1.25,'Menú'],[13.75,1.25,'Ctrl'],[15.25,1,'←'],[16.25,1,'↓'],[17.25,1,'→']]);
  }
  // o.sesenta: teclado compacto del 60 % (sin fila de funciones, flechas ni bloque de navegación), según la foto de cada teclado
  if(o.sesenta){const k60=K.filter(k=>k[0]!==5.5&&k[1]<15);K.length=0;K.push(...k60)}
  const {x0,x1,z0,z1}=o,mz=(z1-z0-(o.sesenta?15:18.25)*u)/2,mx=(x1-x0-(o.sesenta?5:6.5)*u)/2;
  const kz=(s,w)=>z0+mz+(s+w/2)*u,kx=(d,h)=>x0+mx+(d+h/2)*u;
  const W=2048,H=Math.round(2048*(x1-x0)/(z1-z0));
  const legend=canvasTex(W,H,g=>{const sx=W/(z1-z0),sy=H/(x1-x0);g.clearRect(0,0,W,H);g.fillStyle='rgba(222,226,232,.9)';g.textAlign='center';g.textBaseline='middle';
    K.forEach(([d,s,w,l,h])=>{if(!l)return;g.font=`600 ${l.length>2?24:36}px Inter,Arial`;g.fillText(l,(kz(s,w)-z0)*sx,(x1-kx(d,h))*sy)})});
  const base=F,yp=x=>base+o.hf+(x-x0)/(x1-x0)*(o.hb-o.hf),slope=Math.atan2(o.hb-o.hf,x1-x0);
  {const s=new THREE.Shape();s.moveTo(x0,0);s.lineTo(x1,0);s.lineTo(x1,o.hb);s.lineTo(x0,o.hf);s.lineTo(x0,0);
   const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:true,bevelSize:2.5,bevelThickness:2.5,bevelSegments:3}),o.plate);m.position.set(0,base,z0);m.castShadow=m.receiveShadow=true;groups.kb.add(m)}
  const keyMat=std(0xffffff,.6,.05,{map:matteTex}),items=[],leds=[],phases=[];
  K.forEach(([d,s,w,l,h])=>{const x=kx(d,h),z=kz(s,w);items.push([x,yp(x)+7.5,z,0,0,slope,h*u-2.6,9,w*u-2.6]);leds.push([x,yp(x)+.9,z,slope,h*u-.4,1.2,w*u-.4]);phases.push((z-z0)/(z1-z0)*.85)});
  Inst(THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(1,1,1,1,.22):new THREE.BoxGeometry(1,1,1),keyMat,'kb',items);
  const ledIm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),leds.length);
  leds.forEach((it,i)=>{_o.position.set(it[0],it[1],it[2]);_o.rotation.set(0,0,it[3]);_o.scale.set(it[4],it[5],it[6]);_o.updateMatrix();ledIm.setMatrixAt(i,_o.matrix);ledIm.setColorAt(i,new THREE.Color(1,1,1))});
  groups.kb.add(ledIm);
  const kbLight=new THREE.PointLight(0xffffff,1,240,2);kbLight.position.set((x0+x1)/2,base+60,(z0+z1)/2);groups.kb.add(kbLight);
  LEDS.push({inst:ledIm,phases,light:kbLight});
  const leg=new THREE.Mesh(new THREE.PlaneGeometry(z1-z0,x1-x0).applyMatrix4(flatBasis),new THREE.MeshStandardMaterial({map:legend,transparent:true,alphaTest:.25,roughness:.5,depthWrite:false}));
  const xc=(x0+x1)/2;leg.position.set(xc,yp(xc)+12.2,(z0+z1)/2);leg.rotation.z=slope;groups.kb.add(leg);
  if(o.cable)extra('kb',deskCable(o.cable));
  PER_DIMS.push(['kb',[x0-22,F+2,z0],[x0-22,F+2,z1],o.labels[0]],['kb',[x0,F+2,z0-22],[x1,F+2,z0-22],o.labels[1]],['kb',[x1+12,F,z1+12],[x1+12,F+o.H,z1+12],o.labels[2]]);}

// ── Mouse: 'ergo' = diestro con apoyo para el pulgar; 'sym' = simétrico. Medidas L × W × H en mm
function buildMouse(o){
  const g=new THREE.Group();g.position.set(o.x,F+(o.on||0),o.z);groups.mouse.add(g);
  const add=m=>{m.castShadow=m.receiveShadow=true;g.add(m);return m};
  {const M=mouseModel(o.kind,{color:o.color,mat:std,srgb:true});M.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});g.add(M);if(o.rgb&&M.userData.rgbMats.length)LEDS.push({mats:M.userData.rgbMats,phase:.3})}
  if(o.cable)extra('mouse',deskCable(o.cable,1.5));
  const L=o.L/2,Wh=o.W/2;
  PER_DIMS.push(['mouse',[o.x-L,F+3,o.z+Wh+30],[o.x+L,F+3,o.z+Wh+30],o.labels[0]],['mouse',[o.x+L+20,F+3,o.z-Wh],[o.x+L+20,F+3,o.z+Wh],o.labels[1]],['mouse',[o.x-L-14,F,o.z],[o.x-L-14,F+o.H,o.z],o.labels[2]]);}

// ── Audífonos de diadema: copas ovaladas, almohadillas, horquillas, banda (con o sin banda elástica) y micrófono
function buildHeadset(o){
  const g=new THREE.Group();g.position.set(o.x,F,o.z);groups.headset.add(g);
  const add=m=>{m.castShadow=m.receiveShadow=true;g.add(m);return m};
  const shell=std(o.shell,.45,.2,{map:o.shell===0xffffff?null:matteTex}),pad=std(0xffffff,.9,0,{map:fabricTex}),acc=std(o.accent,.35,o.metal?.8:.2),fork=std(o.fork||0x9aa0a8,.3,.9);
  const CZ0=70,CYc=52;
  [-1,1].forEach(sd=>{
    const c=add(new THREE.Mesh(new THREE.CylinderGeometry(1,1,24,56),shell));c.rotation.x=Math.PI/2;c.scale.set(36,1,46);c.position.set(0,CYc,sd*(CZ0+5));
    const cap=add(new THREE.Mesh(new THREE.CylinderGeometry(1,1,2,48),acc));cap.rotation.x=Math.PI/2;cap.scale.set(30,1,39);cap.position.set(0,CYc,sd*(CZ0+17.5));
    const cu=add(new THREE.Mesh(new THREE.TorusGeometry(26,9,16,48),pad));cu.scale.set(1.05,1.38,1);cu.position.set(0,CYc,sd*(CZ0-11));
    const fk=add(new THREE.Mesh(new THREE.BoxGeometry(6,52,5),fork));fk.position.set(-31,CYc+26,sd*(CZ0+5));
    const fk2=add(new THREE.Mesh(new THREE.BoxGeometry(6,52,5),fork));fk2.position.set(31,CYc+26,sd*(CZ0+5));
    const top=add(new THREE.Mesh(new THREE.BoxGeometry(68,6,8),fork));top.position.set(0,CYc+52,sd*(CZ0+5));});
  const arc=(rz,ry,yc,w,th,mat)=>{for(let i=0;i<40;i++){const a0=i/40*Math.PI,a1=(i+1)/40*Math.PI,z0=rz*Math.cos(a0),y0=yc+ry*Math.sin(a0),z1=rz*Math.cos(a1),y1=yc+ry*Math.sin(a1);
    const m=add(new THREE.Mesh(new THREE.BoxGeometry(w,th,Math.hypot(z1-z0,y1-y0)+.8),mat));m.position.set(0,(y0+y1)/2,(z0+z1)/2);m.rotation.x=Math.atan2(-(y1-y0),z1-z0)}};
  arc(78,86,108,o.strap?14:30,o.strap?4:7,o.strap?fork:pad);
  if(o.strap)arc(72,72,108,32,2.5,std(o.strapColor||0x2a2c31,.9,0,{map:fabricTex}));
  if(o.mic){add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-20,26,-(CZ0+14)),V(-60,16,-(CZ0+10)),V(-104,20,-52)]),40,2.3,8,false),std(0x16171a,.5,.1)));
    add(new THREE.Mesh(new THREE.SphereGeometry(o.foam?10:5,20,14),o.foam?pad:std(0x16171a,.5,.1))).position.set(-108,20,-50);}
  if(o.cable)extra('headset',deskCable([[8,12,-(CZ0+12)],[40,1,-(CZ0+30)],[120,1,-60],[200,1,60],[260,1,300]],1.4),g.position);}

// ── Monitor 16:9: pantalla calculada de la diagonal; marco, base y cuello aproximados
function buildMonitor(o){
  const d=o.diag*25.4,W=d*16/Math.hypot(16,9),H=d*9/Math.hypot(16,9);
  const tex=canvasTex(1024,576,(g,w,h)=>{const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#2a5bd7');sk.addColorStop(.55,'#8fc5ff');sk.addColorStop(.56,'#5aa64a');sk.addColorStop(1,'#2f6b2a');g.fillStyle=sk;g.fillRect(0,0,w,h);
    g.fillStyle='#fff6c8';g.beginPath();g.arc(820,110,46,0,7);g.fill();g.fillStyle='#3d7a36';for(let i=0;i<7;i++){g.beginPath();g.ellipse(i*170+40,330,180,60,0,Math.PI,0);g.fill()}
    g.fillStyle='rgba(255,255,255,.85)';[[160,90],[420,140],[600,70]].forEach(([x,y])=>{g.beginPath();g.ellipse(x,y,70,22,0,0,7);g.fill()});
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(24,h-64,150,40);g.fillStyle='#fff';g.font='600 26px Inter,Arial';g.fillText(o.hz,44,h-36)});
  const g=new THREE.Group();g.position.set(o.x,F,o.z);groups.monitor.add(g);
  const mm2=std(0xffffff,.55,.15,{map:matteTex});const add=(m,p=g)=>{m.castShadow=m.receiveShadow=true;p.add(m);return m};
  // base: o.rect = [fondo, ancho] rectangular de esquinas redondeadas (según la foto de cada monitor); si no, ovalada
  // o.patas = [ancho entre puntas, largo hacia adelante]: pie de patas en «V» (dos patas abiertas hacia adelante y una corta hacia atrás), según la foto de cada monitor
  if(o.patas){const [aw,al]=o.patas,leg=(x1,z1)=>{const L=Math.hypot(x1-32,z1),m=add(new THREE.Mesh(new THREE.BoxGeometry(L,6,14),mm2));m.position.set((32+x1)/2,3,z1/2);m.rotation.y=-Math.atan2(z1,x1-32)};
    leg(32-al,-aw/2);leg(32-al,aw/2);leg(32+al*.35,0)}
  else if(o.rect){const b=add(new THREE.Mesh(THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(o.rect[0],o.rect[2]||8,o.rect[1],2,3):new THREE.BoxGeometry(o.rect[0],o.rect[2]||8,o.rect[1]),mm2));b.position.set(14,(o.rect[2]||8)/2,0)}
  else{const base=add(new THREE.Mesh(new THREE.CylinderGeometry(1,1,7,48),mm2));base.scale.set(o.base[0],1,o.base[1]);base.position.set(10,3.5,0)}
  const neck=add(new THREE.Mesh(new THREE.BoxGeometry(22,o.standH+20,o.neckW||46),mm2));neck.position.set(32,(o.standH+20)/2,0);neck.rotation.z=o.straight?0:-.1;
  const head=new THREE.Group();head.position.set(0,o.standH,0);head.rotation.z=-.06;g.add(head);
  const PW=W+8,PH=H+26;
  add(new THREE.Mesh(new THREE.BoxGeometry(14,PH,PW),mm2),head).position.set(0,PH/2,0);
  add(new THREE.Mesh(new THREE.BoxGeometry(28,PH*.62,PW*.6),mm2),head).position.set(19,PH/2-10,0);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));scr.rotation.y=-Math.PI/2;scr.position.set(-7.2,18+H/2,0);head.add(scr);
  const gl=new THREE.PointLight(0xaec4ff,.45,560,2);gl.position.set(-120,200,0);head.add(gl);
  const y0=F+o.standH+18,xs=o.x-17;
  PER_DIMS.push(['monitor',[xs,y0+H+30,o.z-W/2],[xs,y0+H+30,o.z+W/2],`${mm(Math.round(W))} · ${String(o.diag).replace('.',',')}″`],['monitor',[xs,y0,o.z-W/2-26],[xs,y0+H,o.z-W/2-26],mm(Math.round(H))]);}
const ledMat=()=>new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});   // material de luz (LED)
// Ubicación: cada periférico se dibuja en el lugar de su escena original; si la escena pide otro lugar en ESCRITORIO[parte] = [x, z]
// (centro de la pieza sobre el escritorio), correr() lo traslada entero, con sus cables.
const ESCRITORIO={};const _marcas={};
function marcar(p){_marcas[p]=[groups[p].children.length,extraOf[p]?extraOf[p].children.length:0,PER_DIMS.length]}
function correr(p){const d=ESCRITORIO[p];if(!d)return;const [n0,e0,c0]=_marcas[p],nuevos=groups[p].children.slice(n0),b=new THREE.Box3();nuevos.forEach(o=>b.expandByObject(o));if(b.isEmpty())return;
  const c=b.getCenter(new THREE.Vector3()),dx=d[0]-c.x,dz=d[1]-c.z;nuevos.concat(extraOf[p]?extraOf[p].children.slice(e0):[]).forEach(o=>{o.position.x+=dx;o.position.z+=dz});
  PER_DIMS.slice(c0).forEach(c=>{if(c[0]===p)[c[1],c[2]].forEach(q=>{q[0]+=dx;q[2]+=dz})})}
