//@@pieza teclado/acteck-ac-928984 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"teclado","nombre":"Kit Acteck AC-928984 (teclado y mouse con cable USB)","medidasMm":{"ancho":440,"fondo":137,"alto":24,"fuente":"ficha técnica de Acteck AC-928984 (44 × 13,7 × 2,4 cm, 105 teclas)"},"fuentes":["https://www.cyberpuerta.mx/Computo-Hardware/Dispositivos-de-Entrada/Kits-de-Teclado-y-Mouse/Kit-de-Teclado-y-Mouse-Acteck-AC-928984-Alambrico-USB-Negro.html","https://cdn.shopify.com/s/files/1/0791/2233/4011/files/Ficha_tecnica_AC-928984_V1.pdf"],"fotos":["refs/productos/teclado-acteck-ac-928984/1.jpg"],"detalle":{"W":440,"D":137,"H":24,"layout":"full","color":1316379,"keyColor":1513501,"slim":true,"brand":"TrueBasix"}}
// ══ TECLADO del kit Acteck AC-928984: 440 × 137 × 24 mm, 105 teclas, con cable USB de 1,5 m (ficha técnica de Acteck).
//    Según la foto de Cyberpuerta (refs/productos/teclado-acteck-ac-928984/1.jpg): negro, tamaño completo con teclado numérico,
//    teclas planas de membrana, distribución en español (Ñ, Ç) y la marca «TrueBasix» sobre las flechas. Sin luces.
//    El mouse del kit no se dibuja: en la escena va el Logitech G203 (el del kit queda de repuesto).
marcar('kb');
const KB={x0:-540,x1:-403,z0:-777,z1:-337,u:19.05};   // 137 × 440 mm (ficha de Acteck)
KB.mz=(KB.z1-KB.z0-22.5*KB.u)/2;KB.mx=(KB.x1-KB.x0-6.5*KB.u)/2;
const KEYS=[];{const R=(d,a)=>a.forEach(k=>KEYS.push([d,k[0],k[1]||1,k[2]||'',k[3]||1]));
 R(5.5,[[0,1,'Esc'],[2,1,'F1'],[3,1,'F2'],[4,1,'F3'],[5,1,'F4'],[6.5,1,'F5'],[7.5,1,'F6'],[8.5,1,'F7'],[9.5,1,'F8'],[11,1,'F9'],[12,1,'F10'],[13,1,'F11'],[14,1,'F12'],[15.25,1,'Impr'],[16.25,1,'Bloq'],[17.25,1,'Pausa']]);
 R(4,[...['º','1','2','3','4','5','6','7','8','9','0',"'",'¡'].map((l,i)=>[i,1,l]),[13,2,'⌫'],[15.25,1,'Ins'],[16.25,1,'Inicio'],[17.25,1,'RePág'],[18.5,1,'Num'],[19.5,1,'/'],[20.5,1,'*'],[21.5,1,'-']]);
 R(3,[[0,1.5,'Tab'],...'QWERTYUIOP'.split('').map((l,i)=>[1.5+i,1,l]),[11.5,1,'`'],[12.5,1,'+'],[13.5,1.5,'↵'],[15.25,1,'Supr'],[16.25,1,'Fin'],[17.25,1,'AvPág'],[18.5,1,'7'],[19.5,1,'8'],[20.5,1,'9']]);
 R(2,[[0,1.75,'Mayús'],...'ASDFGHJKLÑ'.split('').map((l,i)=>[1.75+i,1,l]),[11.75,1,'´'],[12.75,1,'Ç'],[13.75,1.25,''],[18.5,1,'4'],[19.5,1,'5'],[20.5,1,'6'],[21.5,1,'+',2]]);
 R(1,[[0,1.25,'⇧'],[1.25,1,'<'],...['Z','X','C','V','B','N','M',',','.','-'].map((l,i)=>[2.25+i,1,l]),[12.25,2.75,'⇧'],[16.25,1,'↑'],[18.5,1,'1'],[19.5,1,'2'],[20.5,1,'3']]);
 R(0,[[0,1.25,'Ctrl'],[1.25,1.25,'Win'],[2.5,1.25,'Alt'],[3.75,6.25,''],[10,1.25,'AltGr'],[11.25,1.25,'Fn'],[12.5,1.25,'Menú'],[13.75,1.25,'Ctrl'],[15.25,1,'←'],[16.25,1,'↓'],[17.25,1,'→'],[18.5,2,'0'],[20.5,1,'.'],[21.5,1,'Intro',2]]);}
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
 PER_DIMS.push(['kb',[x0-22,F+2,z0],[x0-22,F+2,z1],'440 mm']);PER_DIMS.push(['kb',[x0,F+2,z0-22],[x1,F+2,z0-22],'137 mm']);PER_DIMS.push(['kb',[x1+12,F,z1+12],[x1+12,F+24,z1+12],'24 mm']);}
// etiqueta «TrueBasix» sobre las flechas (foto de Cyberpuerta) y cable USB que sale por detrás, a la derecha del centro
{const t=canvasTex(256,64,g=>{g.clearRect(0,0,256,64);g.fillStyle='rgba(215,217,222,.9)';g.font='600 34px Inter,Arial';g.textAlign='center';g.fillText('TrueBasix',128,44)});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(36,9).applyMatrix4(flatBasis),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));
 p.position.set(KB.x1-48,F+15.2,KB.z0+310);groups.kb.add(p);
 extra('kb',deskCable([[KB.x0-2,F+9,KB.z0+318],[KB.x0-30,F+2,KB.z0+322],[KB.x0-90,F+2,KB.z0+380]],1.6));}
correr('kb');
