//@@pieza ram/corsair-vengeance-rs-ddr4-3200-2x8 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ram","nombre":"Corsair Vengeance RS 16 GB (2×8) DDR4-3200 RGB","memoria":"DDR4","modulos":2,"medidasMm":{"largo":133.35,"alto":44,"fuente":"largo DIMM estándar; alto aproximado"},"fuentes":["https://pcmastersbogota.com.co/producto/corsair-vegeance-rs-2x8-16gb-ddr4-argb/"],"fotos":["refs/productos/opcion-1-ram.webp"],"detalle":{"h":44,"color":1447706,"accent":3816514,"rgb":true,"brand":"CORSAIR VENGEANCE RS"}}
// ══ RAM Corsair Vengeance RS 2 × 8 GB en A2 y B2, con barra de luz RGB arriba (altura aproximada)
//    Va en las ranuras RAM_X de la board.
{const ramTex=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#121316';g.fillRect(0,0,w,h);const r=rng(41);for(let i=0;i<1400;i++){const v=36+r()*40|0;g.strokeStyle=`rgba(${v},${v},${v},.4)`;g.lineWidth=1;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  g.strokeStyle='#2a2c31';g.lineWidth=6;g.beginPath();g.moveTo(w*.08,h*.75);g.lineTo(w*.92,h*.75);g.stroke();
  g.fillStyle='#c9ccd2';g.font='600 34px Inter,Arial';g.fillText('DDR4-3200  8GB',w*.56,h*.62)});
ramTex.wrapS=THREE.RepeatWrapping;ramTex.repeat.x=-1;ramTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.dimm=std(0xffffff,.38,.7,{map:ramTex});M.dimmTop=std(0x1c1d21,.35,.75);}
RAM_X.forEach(x=>{B(x-.8,x+.8,56.3,189.6,zb+8,zb+38,M.pcb,'ram');
  B(x-3.4,x-.8,57,189,zb+11,zb+40,M.dimm,'ram');B(x+.8,x+3.4,57,189,zb+11,zb+40,M.dimm,'ram');
  B(x-3.4,x+3.4,57,189,zb+40,zb+41.5,M.dimmTop,'ram');
  // barra de luz: 10 zonas LED independientes bajo un difusor
  const seg=10,L=126/seg,im=new THREE.InstancedMesh(new THREE.BoxGeometry(5.2,L-.8,3.2),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),seg);
  for(let i=0;i<seg;i++){_o.position.set(x,60+L*(i+.5),zb+43.2);_o.rotation.set(0,0,0);_o.scale.set(1,1,1);_o.updateMatrix();im.setMatrixAt(i,_o.matrix);im.setColorAt(i,new THREE.Color(1,1,1))}
  groups.ram.add(im);
  B(x-2.9,x+2.9,59,187,zb+44.6,zb+45.6,new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.35,roughness:.9,depthWrite:false}),'ram');
  const sp=[0,1,2].map(k=>glow('ram',V(x,80+k*42,zb+48),38,.4));
  LEDS.push({ram:im,seg,sprites:sp,phase:0});});
{const light=new THREE.PointLight(0xffffff,1,170,2);light.position.set((RAM_X[0]+RAM_X[RAM_X.length-1])/2,123,zb+62);groups.ram.add(light);LEDS.push({light,phase:.2,ramLight:true})}
