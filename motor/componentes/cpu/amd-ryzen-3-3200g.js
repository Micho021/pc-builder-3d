//@@pieza cpu/amd-ryzen-3-3200g — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"cpu","nombre":"AMD Ryzen 3 3200G","zocalo":"AM4","medidasMm":{"ancho":40,"largo":40,"fuente":"paquete AM4 estándar"},"traeDisipador":"AMD Wraith Stealth (ficha de PC Masters Bogotá: «solución térmica: Wraith Stealth Cooler»; foto de TigerTech)","fuentes":["https://pcmastersbogota.com.co/producto/amd-ryzen-3-3200g/","https://tigercomputadores.com/producto/procesador-amd-ryzen-3-3200g-am4-2/"],"fotos":["refs/productos/cpu-amd-ryzen-3-3200g/tigertech-1.webp"],"fotosNota":"Las fotos de PC Masters (pcmasters-1/2.jpg) son de la caja de un Ryzen 3 2200G según el nombre del archivo: no se usan para el modelo.","detalle":{"am5":false,"l1":"RYZEN 3","l2":"3200G","wraith":true}}
// ══ PROCESADOR AMD Ryzen 3 3200G (AM4, gráficos Radeon Vega 8 integrados). Va centrado en el zócalo de la board (cx, cy).
//    Forma: paquete AM4 de 40 × 40 mm con tapa plateada, igual a los demás AM4 (foto de TigerTech: tapa con «AMD RYZEN»).
//    Aproximado: la foto no deja leer el resto del grabado; «RYZEN 3 / 3200G» sigue la convención de la biblioteca.
// ── procesador AM4 (PGA: pines dorados abajo): paquete de 40 × 40 mm (medida estándar), tapa metálica y placa base del chip
{const sub=std(0x1d5230,.55,.15),ihsM=std(0xc8ccd1,.32,.85),gold=std(0xd4ad56,.28,1);
 B(cx-20,cx+20,cy-20,cy+20,zb+4,zb+5.2,sub,'cpu');                                    // placa del chip (sustrato)
 {const s=new THREE.Shape(),h=18,c=2;s.moveTo(-h+c,-h);s.lineTo(h-c,-h);s.lineTo(h,-h+c);s.lineTo(h,h-c);s.lineTo(h-c,h);s.lineTo(-h+c,h);s.lineTo(-h,h-c);s.lineTo(-h,-h+c);s.lineTo(-h+c,-h);
  
  const g=new THREE.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:true,bevelSize:.5,bevelThickness:.3,bevelSegments:2});const m=new THREE.Mesh(g,ihsM);m.position.set(cx,cy,zb+5.2);m.castShadow=m.receiveShadow=true;groups.cpu.add(m)}
 
 // grabado de la tapa
 {const t=canvasTex(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(60,62,66,.85)';g.font='700 46px Inter,Arial';g.textAlign='center';g.fillText('AMD',w/2,82);g.font='700 34px Inter,Arial';g.fillText('RYZEN 3',w/2,140);g.font='600 26px Inter,Arial';g.fillText('3200G',w/2,182);g.font='500 15px Inter,Arial';g.fillText('DIFFUSED IN USA · MADE IN CHINA',w/2,222)});
  t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;   // el armado está reflejado: se invierte para que se lea
  const p=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));p.position.set(cx,cy,zb+7.35);groups.cpu.add(p)}
 // triángulo dorado que marca la esquina del pin 1
 {const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(4,0);s.lineTo(0,4);s.lineTo(0,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),gold);m.position.set(cx-19.4,cy-19.4,zb+5.22);groups.cpu.add(m)}
 // parte de abajo
 {const it=[];for(let i=0;i<37;i++)for(let j=0;j<37;j++){const x=-18+i*1,y=-18+j*1;if(Math.abs(x)<4&&Math.abs(y)<4)continue;it.push([cx+x,cy+y,zb+3.25,Math.PI/2])}
  Inst(new THREE.CylinderGeometry(.16,.16,1.5,5),gold,'cpu',it)}}
