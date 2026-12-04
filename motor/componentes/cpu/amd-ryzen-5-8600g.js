//@@pieza cpu/amd-ryzen-5-8600g — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"cpu","nombre":"AMD Ryzen 5 8600G (gráficos Radeon 760M, con disipador Wraith Stealth)","zocalo":"AM5","medidasMm":{"ancho":40,"largo":40,"fuente":"paquete AM5 estándar"},"traeDisipador":true,"graficos":true,"fuentes":["https://speedlogic.com.co/tienda/procesadores/amd/procesador-amd-ryzen-5-8600g-43-6-core-radeon-am5/","https://shop-us-en.amd.com/amd-ryzen-5-8600G-processor","https://tomshardware.com/pc-components/cpus/amd-ryzen-5-8600g-cpu-review"],"fotos":["refs/productos/cpu-amd-ryzen-5-8600g/1.png"],"fotosNota":"la foto de Speed Logic muestra la caja y el procesador; AMD dice que trae el Wraith Stealth","detalle":{"am5":true,"l1":"RYZEN 5","l2":"8600G","wraith":true}}
// ══ PROCESADOR AMD Ryzen 5 8600G (AM5), 6 núcleos, con gráficos integrados Radeon 760M. Va centrado en el zócalo de la board (cx, cy).
// ── paquete AM5 de 40 × 40 mm (medida estándar) con la tapa de muescas; grabado según la foto de Speed Logic
//    (refs/productos/cpu-amd-ryzen-5-8600g/1.png: «AMD RYZEN … 8000 Series»). El texto pequeño de la tapa no se lee: no se dibuja.
{const sub=std(0x1d5230,.55,.15),ihsM=std(0xc8ccd1,.32,.85),gold=std(0xd4ad56,.28,1);
 B(cx-20,cx+20,cy-20,cy+20,zb+4,zb+5.2,sub,'cpu');                                    // placa del chip (sustrato)
 {const s=new THREE.Shape(),h=17.5,c=2;s.moveTo(-h+c,-h);s.lineTo(h-c,-h);s.lineTo(h,-h+c);s.lineTo(h,h-c);s.lineTo(h-c,h);s.lineTo(-h+c,h);s.lineTo(-h,h-c);s.lineTo(-h,-h+c);s.lineTo(-h+c,-h);
  [[-1,-9],[-1,9],[1,-9],[1,9]].forEach(([sx,y])=>{const p=new THREE.Path(),x=sx*h;p.moveTo(x-sx*.01,y-3.5);p.lineTo(x-sx*5,y-3.5);p.lineTo(x-sx*5,y+3.5);p.lineTo(x-sx*.01,y+3.5);s.holes.push(p)});
  const g=new THREE.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:true,bevelSize:.5,bevelThickness:.3,bevelSegments:2});const m=new THREE.Mesh(g,ihsM);m.position.set(cx,cy,zb+5.2);m.castShadow=m.receiveShadow=true;groups.cpu.add(m)}
 // condensadores visibles en las muescas de la tapa
 {const it=[];[[-1,-9],[-1,9],[1,-9],[1,9]].forEach(([sx,y])=>{for(let k=0;k<3;k++)it.push([cx+sx*14.7,cy+y-2+k*2,zb+5.5])});Inst(new THREE.BoxGeometry(1.4,.8,.6),M.chip,'cpu',it)}
 // grabado de la tapa
 {const t=canvasTex(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(60,62,66,.85)';g.font='700 46px Inter,Arial';g.textAlign='center';g.fillText('AMD',w/2,82);g.font='700 34px Inter,Arial';g.fillText('RYZEN 5',w/2,140);g.font='600 26px Inter,Arial';g.fillText('8600G',w/2,182);});
  t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;   // el armado está reflejado: se invierte para que se lea
  const p=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));p.position.set(cx,cy,zb+7.35);groups.cpu.add(p)}
 // triángulo dorado que marca la esquina del pin 1
 {const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(4,0);s.lineTo(0,4);s.lineTo(0,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),gold);m.position.set(cx-19.4,cy-19.4,zb+5.22);groups.cpu.add(m)}
 // parte de abajo
 {const it=[];for(let i=0;i<38;i++)for(let j=0;j<38;j++){const x=-18+i*0.9730,y=-18+j*0.9730;if(Math.abs(x)<5&&Math.abs(y)<5)continue;it.push([cx+x,cy+y,zb+3.95,Math.PI/2])}
  Inst(new THREE.BoxGeometry(.55,.1,.55),gold,'cpu',it)}}
