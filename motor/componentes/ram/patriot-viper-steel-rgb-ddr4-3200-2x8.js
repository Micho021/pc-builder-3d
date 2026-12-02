//@@pieza ram/patriot-viper-steel-rgb-ddr4-3200-2x8 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ram","nombre":"2 × Patriot Viper Steel RGB 8 GB DDR4-3200","memoria":"DDR4","modulos":2,"medidasMm":{"largo":133.35,"alto":"aproximado","fuente":"largo DIMM estándar"},"fuentes":["https://speedlogic.com.co/tienda/memorias-ram/memoria-ram-para-pc-ddr4-8gb-3200mhz-viper-patriot-steel-rgb/"],"fotos":["refs/productos/opcion-2-ram.png","refs/productos/opcion-3-ram.png","refs/productos/opcion-4-ram.png"],"detalle":{"h":44,"color":2763566,"accent":13214542,"rgb":true,"brand":"VIPER STEEL","emblema":true}}
// ══ RAM 2 × Patriot Viper Steel RGB 8 GB (altura aproximada), barra RGB de 10 zonas
//    Va en las ranuras RAM_X de la board.
{// disipador de RAM gris acero (genérico)
// RAM Patriot Viper Steel RGB según su foto (refs/productos/opcion-2-ram.*): disipador gris oscuro con el emblema dorado de la víbora al centro
const ramTex=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#2a2b2e';g.fillRect(0,0,w,h);const r=rng(41);for(let i=0;i<1400;i++){const v=34+r()*26|0;g.strokeStyle=`rgba(${v},${v},${v+3},.4)`;g.lineWidth=1;const y=r()*h;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  g.fillStyle='#c9a34e';g.beginPath();g.moveTo(w*.44,h*.22);g.lineTo(w*.56,h*.22);g.lineTo(w*.545,h*.5);g.lineTo(w*.5,h*.84);g.lineTo(w*.455,h*.5);g.closePath();g.fill();g.fillStyle='#2a2b2e';g.beginPath();g.moveTo(w*.47,h*.32);g.lineTo(w*.53,h*.32);g.lineTo(w*.5,h*.6);g.closePath();g.fill()});
ramTex.wrapS=THREE.RepeatWrapping;ramTex.repeat.x=-1;ramTex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
M.dimm=std(0xffffff,.36,.75,{map:ramTex});M.dimmTop=std(0x3a3d43,.35,.8);}
RAM_X.forEach(x=>{B(x-.8,x+.8,56.3,189.6,zb+8,zb+38,M.pcb,'ram');
  B(x-3.4,x-.8,57,189,zb+11,zb+40,M.dimm,'ram');B(x+.8,x+3.4,57,189,zb+11,zb+40,M.dimm,'ram');
  B(x-3.4,x+3.4,57,189,zb+40,zb+41.5,M.dimmTop,'ram');
  const seg=10,L=126/seg,im=new THREE.InstancedMesh(new THREE.BoxGeometry(5.2,L-.8,3.2),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),seg);
  for(let i=0;i<seg;i++){_o.position.set(x,60+L*(i+.5),zb+43.2);_o.rotation.set(0,0,0);_o.scale.set(1,1,1);_o.updateMatrix();im.setMatrixAt(i,_o.matrix);im.setColorAt(i,new THREE.Color(1,1,1))}
  groups.ram.add(im);
  B(x-2.9,x+2.9,59,187,zb+44.6,zb+45.6,new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.35,roughness:.9,depthWrite:false}),'ram');
  LEDS.push({ram:im,seg,sprites:[0,1,2].map(k=>glow('ram',V(x,80+k*42,zb+48),38,.4)),phase:0});});
{const light=new THREE.PointLight(0xffffff,1,170,2);light.position.set((RAM_X[0]+RAM_X[RAM_X.length-1])/2,123,zb+62);groups.ram.add(light);LEDS.push({light,phase:.2,ramLight:true})}
