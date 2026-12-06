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
  // o.k75: teclado del 75 % (Redragon K673 Ucal Pro, fotos de Speed Logic): fila de funciones pegada al resto, columna de navegación
  // a la derecha, flechas en la esquina y perilla arriba a la derecha (distribución española; teclas de la columna aproximadas)
  if(o.k75){K.length=0;
    R(5.25,[[0,1,'Esc'],...['F1','F2','F3','F4'].map((l,i)=>[1.25+i,1,l]),...['F5','F6','F7','F8'].map((l,i)=>[5.5+i,1,l]),...['F9','F10','F11','F12'].map((l,i)=>[9.75+i,1,l]),[14,1,'Supr']]);
    R(4,[...['º','1','2','3','4','5','6','7','8','9','0',"'",'¡'].map((l,i)=>[i,1,l]),[13,2,'⌫'],[15,1,'Inicio']]);
    R(3,[[0,1.5,'Tab'],...'QWERTYUIOP'.split('').map((l,i)=>[1.5+i,1,l]),[11.5,1,'`'],[12.5,1,'+'],[13.5,1.5,'↵'],[15,1,'RePág']]);
    R(2,[[0,1.75,'Mayús'],...'ASDFGHJKLÑ'.split('').map((l,i)=>[1.75+i,1,l]),[11.75,1,'´'],[12.75,1,'Ç'],[13.75,1.25,''],[15,1,'AvPág']]);
    R(1,[[0,1.25,'⇧'],[1.25,1,'<'],...['Z','X','C','V','B','N','M',',','.','-'].map((l,i)=>[2.25+i,1,l]),[12.25,1.75,'⇧'],[14,1,'↑'],[15,1,'Fin']]);
    R(0,[[0,1.25,'Ctrl'],[1.25,1.25,'Win'],[2.5,1.25,'Alt'],[3.75,6.25,''],[10,1,'AltGr'],[11,1,'Fn'],[12,1,'Ctrl'],[13,1,'←'],[14,1,'↓'],[15,1,'→']])}
  // o.full: tamaño completo con teclado numérico (Logitech K120 y G213, fotos de Speed Logic)
  if(o.full){R(4,[[18.5,1,'Num'],[19.5,1,'/'],[20.5,1,'*'],[21.5,1,'-']]);R(3,[[18.5,1,'7'],[19.5,1,'8'],[20.5,1,'9'],[21.5,1,'+',2]]);R(2,[[18.5,1,'4'],[19.5,1,'5'],[20.5,1,'6']]);
    R(1,[[18.5,1,'1'],[19.5,1,'2'],[20.5,1,'3'],[21.5,1,o.us?'Enter':'Intro',2]]);R(0,[[18.5,2,'0'],[20.5,1,'.']]);
    K.forEach(k=>{if(k[4]===2&&k[1]===21.5)k[0]-=1})}
  const {x0,x1,z0,z1}=o,mz=(z1-z0-(o.sesenta?15:o.k75?16:o.full?22.5:18.25)*u)/2,mx=(x1-x0-(o.sesenta?5:o.k75?6.25:6.5)*u)/2;
  const kz=(s,w)=>z0+mz+(s+w/2)*u,kx=(d,h)=>x0+mx+(d+h/2)*u;
  const W=2048,H=Math.round(2048*(x1-x0)/(z1-z0));
  const legend=canvasTex(W,H,g=>{const sx=W/(z1-z0),sy=H/(x1-x0);g.clearRect(0,0,W,H);g.fillStyle=o.legendColor||'rgba(222,226,232,.9)';   // o.legendColor: letras de color (Logitech G413: rojas, iluminadas)
  g.textAlign='center';g.textBaseline='middle';
    K.forEach(([d,s,w,l,h])=>{if(!l)return;g.font=`600 ${l.length>2?24:36}px Inter,Arial`;g.fillText(l,(kz(s,w)-z0)*sx,(x1-kx(d,h))*sy)})});
  const base=F,yp=x=>base+o.hf+(x-x0)/(x1-x0)*(o.hb-o.hf),slope=Math.atan2(o.hb-o.hf,x1-x0);
  {const s=new THREE.Shape();s.moveTo(x0,0);s.lineTo(x1,0);s.lineTo(x1,o.hb);s.lineTo(x0,o.hf);s.lineTo(x0,0);
   const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:true,bevelSize:2.5,bevelThickness:2.5,bevelSegments:3}),o.plate);m.position.set(0,base,z0);m.castShadow=m.receiveShadow=true;groups.kb.add(m)}
  const kH=o.keyH||9,keyMat=std(0xffffff,.6,.05,{map:matteTex}),items=[],leds=[],phases=[];
  K.forEach(([d,s,w,l,h])=>{const x=kx(d,h),z=kz(s,w);items.push([x,yp(x)+3+kH/2,z,0,0,slope,h*u-2.6,kH,w*u-2.6]);leds.push([x,yp(x)+.9,z,slope,h*u-.4,1.2,w*u-.4]);phases.push((z-z0)/(z1-z0)*.85)});
  Inst(THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(1,1,1,1,.22):new THREE.BoxGeometry(1,1,1),keyMat,'kb',items);
  if(o.led!==false){const ledIm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),leds.length);
  leds.forEach((it,i)=>{_o.position.set(it[0],it[1],it[2]);_o.rotation.set(0,0,it[3]);_o.scale.set(it[4],it[5],it[6]);_o.updateMatrix();ledIm.setMatrixAt(i,_o.matrix);ledIm.setColorAt(i,o.ledColor?new THREE.Color(o.ledColor):new THREE.Color(1,1,1))});
  groups.kb.add(ledIm);
  const kbLight=new THREE.PointLight(o.ledColor||0xffffff,1,240,2);kbLight.position.set((x0+x1)/2,base+60,(z0+z1)/2);groups.kb.add(kbLight);
  // o.ledColor: luz de un solo color fija (Logitech G413: rojo), sin la animación RGB
  if(!o.ledColor)LEDS.push({inst:ledIm,phases,light:kbLight})}
  const leg=new THREE.Mesh(new THREE.PlaneGeometry(z1-z0,x1-x0).applyMatrix4(flatBasis),(o.legendColor?new THREE.MeshBasicMaterial({map:legend,transparent:true,alphaTest:.25,depthWrite:false,toneMapped:false}):new THREE.MeshStandardMaterial({map:legend,transparent:true,alphaTest:.25,roughness:.5,depthWrite:false})));
  const xc=(x0+x1)/2;leg.position.set(xc,yp(xc)+3.2+kH,(z0+z1)/2);leg.rotation.z=slope;groups.kb.add(leg);
  // o.rim: borde de color (Redragon Fizz Pro: contorno rojo arriba y franja roja abajo, según las fotos de Speed Logic; ancho aproximado)
  if(o.rim){const rm=std(o.rim,.45,.2),w=3,yb=base+(o.hf+o.hb)/2,L=Math.hypot(x1-x0,o.hb-o.hf);
    [z0-2.5+w/2,z1+2.5-w/2].forEach(z=>{const m=new THREE.Mesh(new THREE.BoxGeometry(L+5,1.2,w),rm);m.position.set((x0+x1)/2,yb+.6,z);m.rotation.z=slope;groups.kb.add(m)});
    [[x0-2.5+w/2,o.hf],[x1+2.5-w/2,o.hb]].forEach(([x,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,1.2,z1-z0+5),rm);m.position.set(x,base+h+.6,(z0+z1)/2);m.rotation.z=slope;groups.kb.add(m)});
    const b=new THREE.Mesh(new THREE.BoxGeometry(x1-x0+5.6,Math.min(o.hf,o.hb)*.35,z1-z0+5.6),rm);b.position.set((x0+x1)/2,base+Math.min(o.hf,o.hb)*.175,(z0+z1)/2);groups.kb.add(b)}
  // o.logo = {t, d, s, w, color}: letrero sobre la placa en la fila d y la columna s (en teclas), w teclas de ancho
  if(o.logo){const L=o.logo,lw=L.w*u,lh=u*.55,t=canvasTex(512,Math.round(512*lh/lw),(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=L.color||'#e0202a';g.textAlign='center';g.textBaseline='middle';g.font='italic 800 '+Math.round(h*.8)+'px Arial';g.fillText(L.t,w/2,h/2)});
    const x=kx(L.d,1),p=new THREE.Mesh(new THREE.PlaneGeometry(lw,lh).applyMatrix4(flatBasis),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(x,yp(x)+2.9,kz(L.s,0));p.rotation.z=slope;groups.kb.add(p)}
  if(o.k75){const x=kx(5.25,1),z=kz(15,1);Cyl(u*.42,11,std(0x2a2b2f,.35,.7),'kb',V(x,yp(x)+5.5,z),'y',36)}   // perilla
  // o.wrist: reposamuñecas pegado al frente (G213; alto aproximado). Las cotas miden el teclado completo
  if(o.wrist){const m=new THREE.Mesh(THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(o.wrist+2,o.hf*.8,z1-z0+5,2,3):new THREE.BoxGeometry(o.wrist+2,o.hf*.8,z1-z0+5),o.plate);
    m.position.set(x0-o.wrist/2+1,base+o.hf*.4,(z0+z1)/2);m.castShadow=m.receiveShadow=true;groups.kb.add(m)}
  // o.media: 4 teclas multimedia pequeñas sobre el teclado numérico (G213, foto de Speed Logic; tamaño aproximado)
  if(o.media)for(let i=0;i<4;i++){const x=kx(5.5,1),m=new THREE.Mesh(new THREE.BoxGeometry(9,4,12),std(0x0e0f11,.8,0));m.position.set(x,yp(x)+4.5,kz(18.6+i*.95,1));m.rotation.z=slope;groups.kb.add(m)}
  const xw=x0-(o.wrist||0);
  if(o.cable)extra('kb',deskCable(o.cable));
  PER_DIMS.push(['kb',[xw-22,F+2,z0],[xw-22,F+2,z1],o.labels[0]],['kb',[xw,F+2,z0-22],[x1,F+2,z0-22],o.labels[1]],['kb',[x1+12,F,z1+12],[x1+12,F+o.H,z1+12],o.labels[2]]);}

// ── Mouse: 'ergo' = diestro con apoyo para el pulgar; 'sym' = simétrico. Medidas L × W × H en mm
function buildMouse(o){
  const g=new THREE.Group();g.position.set(o.x,F+(o.on||0),o.z);groups.mouse.add(g);
  const add=m=>{m.castShadow=m.receiveShadow=true;g.add(m);return m};
  {const M=mouseModel(o.kind,{color:o.color,accent:o.accent,mat:std,srgb:true});M.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});g.add(M);if(o.rgb&&M.userData.rgbMats.length)LEDS.push({mats:M.userData.rgbMats,phase:.3})}
  if(o.cable)extra('mouse',deskCable(o.cable,1.5));
  const L=o.L/2,Wh=o.W/2;
  PER_DIMS.push(['mouse',[o.x-L,F+3,o.z+Wh+30],[o.x+L,F+3,o.z+Wh+30],o.labels[0]],['mouse',[o.x+L+20,F+3,o.z-Wh],[o.x+L+20,F+3,o.z+Wh],o.labels[1]],['mouse',[o.x-L-14,F,o.z],[o.x-L-14,F+o.H,o.z],o.labels[2]]);}

// ── Audífonos de diadema: copas ovaladas, almohadillas, horquillas, banda (con o sin banda elástica) y micrófono
function buildHeadset(o){
  const g=new THREE.Group();g.position.set(o.x,F,o.z);groups.headset.add(g);
  const add=m=>{m.castShadow=m.receiveShadow=true;g.add(m);return m};
  // claro:true (6/12/2026, Arctis Nova 7 blanca): sin la textura mate, que es oscura y apagaría el blanco
  const mate=o.claro?undefined:{map:matteTex};
  const shell=std(o.shell,.45,.2,{map:o.shell===0xffffff||o.claro?null:matteTex}),pad=std(o.padColor!=null?o.padColor:0xffffff,.9,0,o.claro?undefined:{map:fabricTex}),acc=std(o.accent,o.forkPlastic?.5:.35,o.metal?.8:o.forkPlastic?.05:.2,o.forkPlastic?mate:undefined),fork=std(o.fork||0x9aa0a8,o.forkPlastic?.55:.3,o.forkPlastic?.1:.9,o.forkPlastic?mate:undefined);
  const CZ0=70,CYc=52;
  [-1,1].forEach(sd=>{
    const c=add(new THREE.Mesh(new THREE.CylinderGeometry(1,1,24,56),shell));c.rotation.x=Math.PI/2;c.scale.set(36,1,46);c.position.set(0,CYc,sd*(CZ0+5));
    const cap=add(new THREE.Mesh(new THREE.CylinderGeometry(1,1,2,48),acc));cap.rotation.x=Math.PI/2;cap.scale.set(30,1,39);cap.position.set(0,CYc,sd*(CZ0+17.5));
    const cu=add(new THREE.Mesh(new THREE.TorusGeometry(26,9,16,48),pad));cu.scale.set(1.05,1.38,1);cu.position.set(0,CYc,sd*(CZ0-11));
    const fk=add(new THREE.Mesh(new THREE.BoxGeometry(6,52,5),fork));fk.position.set(-31,CYc+26,sd*(CZ0+5));
    const fk2=add(new THREE.Mesh(new THREE.BoxGeometry(6,52,5),fork));fk2.position.set(31,CYc+26,sd*(CZ0+5));
    const top=add(new THREE.Mesh(new THREE.BoxGeometry(68,6,8),fork));top.position.set(0,CYc+52,sd*(CZ0+5));
    // o.inner: tela de color dentro de la almohadilla (H120: roja); o.rgbArc: arco de luz en la mitad de adelante de la tapa (H120; recorrido aproximado)
    if(o.inner!=null){const t=add(new THREE.Mesh(new THREE.CircleGeometry(22,40),std(o.inner,.95,0,{map:fabricTex,side:THREE.DoubleSide})));t.scale.set(1.05,1.38,1);t.position.set(0,CYc,sd*(CZ0-6))}
    if(o.rgbArc){const m=new THREE.MeshBasicMaterial({color:0xff3a8a,toneMapped:false}),a=add(new THREE.Mesh(new THREE.TorusGeometry(31,1.1,8,40,Math.PI*.9),m));a.scale.set(1,1.3,1);a.rotation.z=Math.PI*.55;a.position.set(0,CYc,sd*(CZ0+18.6));LEDS.push({mats:[m],phase:sd*.2})}
    if(o.bisagra){const bz=add(new THREE.Mesh(new THREE.BoxGeometry(14,8,9),std(o.bisagra,.4,.3)));bz.position.set(0,CYc+54,sd*(CZ0+5))}});   // bisagra de color (G325: lila)
  const arc=(rz,ry,yc,w,th,mat)=>{for(let i=0;i<40;i++){const a0=i/40*Math.PI,a1=(i+1)/40*Math.PI,z0=rz*Math.cos(a0),y0=yc+ry*Math.sin(a0),z1=rz*Math.cos(a1),y1=yc+ry*Math.sin(a1);
    const m=add(new THREE.Mesh(new THREE.BoxGeometry(w,th,Math.hypot(z1-z0,y1-y0)+.8),mat));m.position.set(0,(y0+y1)/2,(z0+z1)/2);m.rotation.x=Math.atan2(-(y1-y0),z1-z0)}};
  arc(78,86,108,o.strap?14:30,o.strap?4:7,o.strap?fork:pad);
  if(o.bandPad!=null)arc(74.5,82.5,108,26,2.5,std(o.bandPad,.9,0,{map:fabricTex}));   // cara de abajo de la banda de color (H120: roja)
  if(o.strap)arc(72,72,108,32,2.5,std(o.strapColor||0x2a2c31,.9,0,o.claro?undefined:{map:fabricTex}));
  if(o.mic){add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-20,26,-(CZ0+14)),V(-60,16,-(CZ0+10)),V(-104,20,-52)]),40,2.3,8,false),std(o.micColor!=null?o.micColor:0x16171a,.5,.1)));
    add(new THREE.Mesh(new THREE.SphereGeometry(o.foam?10:5,20,14),o.foam?pad:std(o.micColor!=null?o.micColor:0x16171a,.5,.1))).position.set(-108,20,-50);}
  if(o.cable)extra('headset',deskCable([[8,12,-(CZ0+12)],[40,1,-(CZ0+30)],[120,1,-60],[200,1,60],[260,1,300]],1.4),g.position);}

// ── Monitor 16:9: pantalla calculada de la diagonal; marco, base y cuello aproximados
function buildMonitor(o){
  const d=o.diag*25.4,W=d*16/Math.hypot(16,9),H=d*9/Math.hypot(16,9);
  const tex=canvasTex(1024,576,(g,w,h)=>fondoPantalla(g,w,h,o.hz));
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
// ── Audífonos acostados (5/12/2026, pedido por la persona: «la posición de los audífonos es muy poco natural»). Antes quedaban parados,
//    como si los tuviera puesta una cabeza invisible. Ahora quedan como se dejan en un escritorio: acostados, las almohadillas de canto
//    sobre la mesa y la diadema hacia el fondo (lejos de quien mira desde la cámara inicial), un poco girados. El cable de escritorio de los
//    alámbricos se oculta (su recorrido estaba hecho para la pose de pie). La plantilla lo llama después de armar la escena.
function acostarAudifonos(){const G=groups.headset;if(!G||!G.children.length||typeof HOME==='undefined')return;
  const kids=G.children.slice(),b0=new THREE.Box3();kids.forEach(o=>b0.expandByObject(o));if(b0.isEmpty())return;
  const c0=b0.getCenter(new THREE.Vector3()),sz=b0.getSize(new THREE.Vector3()),y0=b0.min.y,d=HOME.tgt.clone().sub(HOME.pos);
  if(sz.y<.7*Math.max(sz.x,sz.z))return;   // ya está acostada (ej. la G Pro X 2 de la opción 7)
  // el brazo del micrófono se sube junto a la diadema (gira en su base hacia arriba, como se guarda en la diadema real): si no, al acostarla
  // queda saliendo hacia un lado en el aire. Se reconoce como el tubo del modelo y la esfera (punta) que está adelante de la copa.
  kids.forEach(k=>{const tubos=[];k.traverse(o=>{if(o.isMesh&&o.geometry.type==='TubeGeometry')tubos.push(o)});tubos.forEach(t=>{
    const pts=t.geometry.parameters&&t.geometry.parameters.path&&t.geometry.parameters.path.points;if(!pts||pts.length<2||t.parent!==k)return;
    const base=pts[0].clone().applyMatrix4(t.matrix),punta=pts[pts.length-1].clone().applyMatrix4(t.matrix);if(punta.x>base.x-30)return;   // no apunta hacia adelante: no es el micrófono
    const piv=new THREE.Group();piv.position.copy(base);k.add(piv);k.updateMatrixWorld(true);
    k.children.filter(o=>o.isMesh&&(o===t||(o.geometry.type==='SphereGeometry'&&o.position.distanceTo(punta)<25))).forEach(o=>piv.attach(o));
    piv.rotation.z=Math.PI/2-Math.atan2(punta.y-base.y,punta.x-base.x);   // de «hacia adelante» a «hacia arriba»
  })});
  b0.makeEmpty();kids.forEach(o=>b0.expandByObject(o));
  const P=new THREE.Group();P.position.set(c0.x,y0,c0.z);G.add(P);const P0=P.position.clone();kids.forEach(o=>{o.position.sub(P.position);P.add(o)});
  // las copas van a lo largo del eje horizontal más largo; la diadema (+y) se acuesta hacia el fondo. Se inclina un poco más de 90° hasta que
  // la diadema también toca la mesa (como cae de verdad: apoyada en el canto de las copas y en la diadema, sin quedar flotando)
  const ejeZ=sz.z>=sz.x,sg=ejeZ?(d.x>0?1:-1):(d.z>0?-1:1);
  P.updateMatrixWorld(true);const inv=P.matrixWorld.clone().invert(),pts=[],q=new THREE.Vector3();let ymax=0;
  P.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;const pa=o.geometry.attributes.position,m=inv.clone().multiply(o.matrixWorld),k=Math.max(1,Math.floor(pa.count/400));
    for(let i=0;i<pa.count;i+=k){q.fromBufferAttribute(pa,i).applyMatrix4(m);pts.push([q.x,q.y,q.z]);ymax=Math.max(ymax,q.y)}});
  const yd=ymax*.72,giro=(t,p)=>ejeZ?p[0]*Math.sin(t)+p[1]*Math.cos(t):p[1]*Math.cos(t)-p[2]*Math.sin(t);
  let th=sg*Math.PI/2;for(let ph=0;ph<=.7;ph+=.01){const t=sg*(Math.PI/2+ph);let mb=1e9,mo=1e9;pts.forEach(p=>{const y=giro(t,p);if(p[1]>yd)mb=Math.min(mb,y);else mo=Math.min(mo,y)});th=t;if(mb<=mo+1)break}
  if(ejeZ)P.rotation.set(0,d.x>0?.3:-.3,th,'YXZ');else P.rotation.set(th,d.z>0?-.3:.3,0,'YXZ');
  P.updateMatrixWorld(true);const b1=new THREE.Box3().setFromObject(P),c1=b1.getCenter(new THREE.Vector3());
  P.position.x+=c0.x-c1.x;P.position.z+=c0.z-c1.z;P.position.y+=y0-b1.min.y;
  // cable de escritorio de los alámbricos: su primer punto (donde sale de la copa) se lleva a la nueva posición de la copa; desde ahí baja a
  // la mesa y sigue el recorrido de antes sobre el escritorio
  if(extraOf.headset){P.updateMatrixWorld(true);const T=P.matrixWorld.clone().multiply(new THREE.Matrix4().makeTranslation(-P0.x,-P0.y,-P0.z));
    extraOf.headset.children.forEach(m=>{const pa=m.isMesh&&m.geometry.type==='TubeGeometry'&&m.geometry.parameters.path;if(!pa||!pa.points)return;
      const w=pa.points.map(p=>p.clone().add(m.position)),ini=w[0].clone().applyMatrix4(T),piso=Math.min(...w.slice(1).map(p=>p.y));
      const resto=w.slice(1).filter(p=>p.distanceTo(ini)>60),baja=new THREE.Vector3(ini.x,piso,ini.z).lerp(resto[0]||ini,.25);baja.y=piso;
      const nuevos=[ini,new THREE.Vector3(ini.x,(ini.y+piso)/2,ini.z).lerp(baja,.4),baja,...resto].map(p=>p.sub(m.position));
      m.geometry.dispose();m.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(nuevos),80,m.geometry.parameters?m.geometry.parameters.radius:1.4,8,false)})}}
