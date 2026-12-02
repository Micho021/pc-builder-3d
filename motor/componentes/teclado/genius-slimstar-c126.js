//@@pieza teclado/genius-slimstar-c126 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"teclado","nombre":"Combo Genius SlimStar C126 (teclado + mouse con cable)","fuentes":["https://tigercomputadores.com/producto/combo-teclado-y-mouse-genius-slimstar-c126/"],"fotos":["refs/productos/opcion-5-kb.img","refs/productos/opcion-5-mouse.img","refs/productos/opcion-6-kb.img","refs/productos/opcion-6-mouse.img"],"detalle":{"W":295,"D":115,"H":15,"layout":"full","color":1316119,"keyColor":1710878,"slim":true,"brand":"GENIUS"}}
// ══ TECLADO del combo Genius SlimStar C126: 295 × 115 × 15 mm (ficha de TigerTech), compacto, sin bloque numérico (distribución aproximada),
//    perfil bajo y sin luces. Distribución española (la ficha no indica el idioma)
marcar('kb');
const KB={x0:-532,x1:-417,z0:-705,z1:-410,u:18.6};
KB.mz=(KB.z1-KB.z0-15*KB.u)/2;KB.mx=(KB.x1-KB.x0-6.5*KB.u)/2;
const KEYS=[];{const R=(d,a)=>a.forEach(k=>KEYS.push([d,k[0],k[1]||1,k[2]||'',k[3]||1]));
 R(5.5,[[0,1,'Esc'],[2,1,'F1'],[3,1,'F2'],[4,1,'F3'],[5,1,'F4'],[6.5,1,'F5'],[7.5,1,'F6'],[8.5,1,'F7'],[9.5,1,'F8'],[11,1,'F9'],[12,1,'F10'],[13,1,'F11'],[14,1,'F12'],[15.25,1,'Impr'],[16.25,1,'Bloq'],[17.25,1,'Pausa']]);
 R(4,[...['º','1','2','3','4','5','6','7','8','9','0',"'",'¡'].map((l,i)=>[i,1,l]),[13,2,'⌫'],[15.25,1,'Ins'],[16.25,1,'Inicio'],[17.25,1,'RePág'],[18.5,1,'Num'],[19.5,1,'/'],[20.5,1,'*'],[21.5,1,'-']]);
 R(3,[[0,1.5,'Tab'],...'QWERTYUIOP'.split('').map((l,i)=>[1.5+i,1,l]),[11.5,1,'`'],[12.5,1,'+'],[13.5,1.5,'↵'],[15.25,1,'Supr'],[16.25,1,'Fin'],[17.25,1,'AvPág'],[18.5,1,'7'],[19.5,1,'8'],[20.5,1,'9']]);
 R(2,[[0,1.75,'Mayús'],...'ASDFGHJKLÑ'.split('').map((l,i)=>[1.75+i,1,l]),[11.75,1,'´'],[12.75,1,'Ç'],[13.75,1.25,''],[18.5,1,'4'],[19.5,1,'5'],[20.5,1,'6'],[21.5,1,'+',2]]);
 R(1,[[0,1.25,'⇧'],[1.25,1,'<'],...['Z','X','C','V','B','N','M',',','.','-'].map((l,i)=>[2.25+i,1,l]),[12.25,2.75,'⇧'],[16.25,1,'↑'],[18.5,1,'1'],[19.5,1,'2'],[20.5,1,'3']]);
 R(0,[[0,1.25,'Ctrl'],[1.25,1.25,'Win'],[2.5,1.25,'Alt'],[3.75,6.25,''],[10,1.25,'AltGr'],[11.25,1.25,'Fn'],[12.5,1.25,'Menú'],[13.75,1.25,'Ctrl'],[15.25,1,'←'],[16.25,1,'↓'],[17.25,1,'→'],[18.5,2,'0'],[20.5,1,'.'],[21.5,1,'Intro',2]]);}
for(let i=KEYS.length-1;i>=0;i--)if(KEYS[i][1]>=15)KEYS.splice(i,1);   // compacto: se quitan las teclas que no caben en 295 mm
const kz=(s,w)=>KB.z0+KB.mz+(s+w/2)*KB.u, kx=(d,h)=>KB.x0+KB.mx+(d+h/2)*KB.u;
const legendTex=canvasTex(2048,647,(g,W,H)=>{const {x0,x1,z0,z1}=KB,sx=W/(z1-z0),sy=H/(x1-x0);
  g.clearRect(0,0,W,H);g.fillStyle='rgba(235,237,240,.92)';g.textAlign='center';g.textBaseline='middle';
  KEYS.forEach(([d,s,w,l,h])=>{if(!l)return;g.font=`600 ${l.length>2?19:28}px Inter,Arial`;g.fillText(l,(kz(s,w)-z0)*sx,(x1-kx(d,h))*sy)})});
{const {x0,x1,z0,z1,u}=KB,base=F,body=std(0xffffff,.55,.08,{map:matteTex}),keyMat=std(0xffffff,.55,.04,{map:matteTex});
 const yp=x=>base+10+(x-x0)/(x1-x0)*4, slope=Math.atan2(4,x1-x0);
 {const s=new THREE.Shape();s.moveTo(x0,0);s.lineTo(x1,0);s.lineTo(x1,14);s.lineTo(x0,10);s.lineTo(x0,0);
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:true,bevelSize:2,bevelThickness:2,bevelSegments:3}),body);m.position.set(0,base,z0);m.castShadow=m.receiveShadow=true;groups.kb.add(m)}
 const items=[];KEYS.forEach(([d,s,w,l,h])=>{const x=kx(d,h),z=kz(s,w);items.push([x,yp(x)+3.2,z,0,0,slope,h*u-3,6,w*u-3])});
 Inst(THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(1,1,1,1,.22):new THREE.BoxGeometry(1,1,1),keyMat,'kb',items);
 const leg=new THREE.Mesh(new THREE.PlaneGeometry(z1-z0,x1-x0).applyMatrix4(flatBasis),new THREE.MeshStandardMaterial({map:legendTex,transparent:true,alphaTest:.25,roughness:.5,depthWrite:false}));
 const xc=(x0+x1)/2;leg.position.set(xc,yp(xc)+6.4,(z0+z1)/2);leg.rotation.z=slope;groups.kb.add(leg);}
// cotas (medidas que se muestran en la escena)
{const {x0,x1,z0,z1}=KB;   // cotas del teclado (ficha)
 PER_DIMS.push(['kb',[x0-22,F+2,z0],[x0-22,F+2,z1],'295 mm']);PER_DIMS.push(['kb',[x0,F+2,z0-22],[x1,F+2,z0-22],'115 mm']);PER_DIMS.push(['kb',[x1+12,F,z1+12],[x1+12,F+15,z1+12],'15 mm']);}
correr('kb');
