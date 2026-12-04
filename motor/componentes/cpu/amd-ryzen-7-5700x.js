//@@pieza cpu/amd-ryzen-7-5700x — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"cpu","nombre":"AMD Ryzen 7 5700X","zocalo":"AM4","medidasMm":{"ancho":40,"largo":40,"fuente":"paquete AM4 estándar"},"graficos":false,"fuentes":["https://pcmastersbogota.com.co/producto/amd-ryzen-7-5700x/"],"fotos":["refs/productos/cpu-amd-ryzen-7-5700x/1.jpg"],"fotosNota":"PC Masters solo muestra la caja; el grabado sigue el de los demás AM4 de la biblioteca. No se confirmó en una página leíble si trae disipador","detalle":{"am5":false,"l1":"RYZEN 7","l2":"5700X","wraith":false}}
// ══ PROCESADOR AMD Ryzen 7 5700X (AM4), 8 núcleos, sin gráficos integrados. Va centrado en el zócalo de la board (cx, cy).
// ── paquete AM4 de 40 × 40 mm (estándar), igual al del Ryzen 5 5600 de la biblioteca; solo cambia el grabado. La tienda solo muestra la caja.
{const sub=std(0x1d5230,.55,.15),ihsM=std(0xc8ccd1,.32,.85),gold=std(0xd4ad56,.28,1);
 B(cx-20,cx+20,cy-20,cy+20,zb+4,zb+5.2,sub,'cpu');                                    // placa del chip (sustrato)
 {const s=new THREE.Shape(),h=18,c=2;s.moveTo(-h+c,-h);s.lineTo(h-c,-h);s.lineTo(h,-h+c);s.lineTo(h,h-c);s.lineTo(h-c,h);s.lineTo(-h+c,h);s.lineTo(-h,h-c);s.lineTo(-h,-h+c);s.lineTo(-h+c,-h);
  
  const g=new THREE.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:true,bevelSize:.5,bevelThickness:.3,bevelSegments:2});const m=new THREE.Mesh(g,ihsM);m.position.set(cx,cy,zb+5.2);m.castShadow=m.receiveShadow=true;groups.cpu.add(m)}
 
 // grabado de la tapa
 {const t=canvasTex(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(60,62,66,.85)';g.font='700 46px Inter,Arial';g.textAlign='center';g.fillText('AMD',w/2,82);g.font='700 34px Inter,Arial';g.fillText('RYZEN 7',w/2,140);g.font='600 26px Inter,Arial';g.fillText('5700X',w/2,182);g.font='500 15px Inter,Arial';g.fillText('DIFFUSED IN USA · MADE IN CHINA',w/2,222)});
  t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;   // el armado está reflejado: se invierte para que se lea
  const p=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));p.position.set(cx,cy,zb+7.35);groups.cpu.add(p)}
 // triángulo dorado que marca la esquina del pin 1
 {const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(4,0);s.lineTo(0,4);s.lineTo(0,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),gold);m.position.set(cx-19.4,cy-19.4,zb+5.22);groups.cpu.add(m)}
 // parte de abajo
 {const it=[];for(let i=0;i<37;i++)for(let j=0;j<37;j++){const x=-18+i*1,y=-18+j*1;if(Math.abs(x)<4&&Math.abs(y)<4)continue;it.push([cx+x,cy+y,zb+3.25,Math.PI/2])}
  Inst(new THREE.CylinderGeometry(.16,.16,1.5,5),gold,'cpu',it)}}
