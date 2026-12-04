//@@pieza cpu/intel-core-i3-12100f — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"cpu","nombre":"Intel Core i3-12100F (12.ª generación, sin gráficos integrados)","zocalo":"LGA1700","medidasMm":{"ancho":37.5,"largo":45,"fuente":"paquete LGA1700 de 45 × 37,5 mm (ficha de Intel)"},"traeDisipador":true,"graficos":false,"fuentes":["https://clonesyperifericos.com/comprar/procesador-intel-core-i3-12100f-4-30-ghz/"],"fotos":["refs/productos/cpu-intel-core-i3-12100f/1.jpg","refs/productos/cpu-intel-core-i3-12100f/2.jpg","refs/productos/cpu-intel-core-i3-12100f/3.jpg","refs/productos/cpu-intel-core-i3-12100f/4.jpg"],"fotosNota":"fotos 1 a 4 de Clones y Periféricos (la caja; en la 1 se asoma el chip con «intel CORE»); las fotos 5 a 8 de esa galería son de procesadores AMD y no se usan. La tienda dice que incluye el disipador Intel Laminar RM1 (disipador/intel-laminar-rm1)","detalle":{"intel":true,"l1":"CORE i3","l2":"i3-12100F","wraith":false,"laminar":true}}
// ══ PROCESADOR Intel Core i3-12100F (LGA1700), 4 núcleos, sin gráficos integrados: necesita tarjeta gráfica. Va centrado en el zócalo (cx, cy).
// ── mismo paquete LGA1700 del i5-12400F de la biblioteca (45 × 37,5 mm, tapa aproximada); solo cambia el grabado.
{const sub=std(new THREE.Color('#1f3d2a').convertSRGBToLinear(),.55,.15),ihsM=std(0xc8ccd1,.32,.85),gold=std(0xd4ad56,.28,1);
 B(cx-18.75,cx+18.75,cy-22.5,cy+22.5,zb+4,zb+5.2,sub,'cpu');
 {const s=new THREE.Shape(),w=14.5,h=17,e=6;s.moveTo(-w,-h);s.lineTo(w,-h);s.lineTo(w,-h+e);s.lineTo(w+3.5,-h+e);s.lineTo(w+3.5,h-e);s.lineTo(w,h-e);s.lineTo(w,h);s.lineTo(-w,h);s.lineTo(-w,h-e);s.lineTo(-w-3.5,h-e);s.lineTo(-w-3.5,-h+e);s.lineTo(-w,-h+e);s.lineTo(-w,-h);
  const g=new THREE.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:true,bevelSize:.5,bevelThickness:.3,bevelSegments:2});const m=new THREE.Mesh(g,ihsM);m.position.set(cx,cy,zb+5.2);m.castShadow=m.receiveShadow=true;groups.cpu.add(m)}
 // grabado de la tapa
 {const t=canvasTex(256,300,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(60,62,66,.85)';g.textAlign='center';g.font='700 52px Inter,Arial';g.fillText('intel',w/2,92);g.font='700 34px Inter,Arial';g.fillText('CORE i3',w/2,160);g.font='600 26px Inter,Arial';g.fillText('i3-12100F',w/2,210)});
  t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;   // el armado está reflejado: se invierte para que se lea
  const p=new THREE.Mesh(new THREE.PlaneGeometry(27,32),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));p.position.set(cx,cy,zb+7.35);groups.cpu.add(p)}
 // triángulo dorado de la esquina del pin 1
 {const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(4,0);s.lineTo(0,4);s.lineTo(0,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),gold);m.position.set(cx-18.2,cy-21.9,zb+5.22);groups.cpu.add(m)}
 // contactos planos abajo
 {const it=[];for(let i=0;i<36;i++)for(let j=0;j<43;j++){const x=-17.5+i,y=-21+j;if(Math.abs(x)<6&&Math.abs(y)<8)continue;it.push([cx+x,cy+y,zb+3.95,Math.PI/2])}
  Inst(new THREE.BoxGeometry(.55,.1,.55),gold,'cpu',it)}}
