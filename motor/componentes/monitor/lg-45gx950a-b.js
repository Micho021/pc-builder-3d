//@@pieza monitor/lg-45gx950a-b — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"monitor","nombre":"Monitor LG UltraGear OLED 45\" 5K2K curvo (45GX950A-B)","fuentes":["https://speedlogic.com.co/tienda/monitores/monitor-oled-lg-45-wuhd-curvo-5k2k-003ms-330hz-45gx950a-b/"],"fotos":["refs/productos/opcion-7-monitor.jpg"]}
// ══ monitor LG 45GX950A: OLED 44,5" curvo 800R (cóncavo: los bordes van hacia el usuario), 991,6 mm de ancho (forma aproximada)
//    Escena de la opción 7: a la derecha del gabinete; formas aproximadas, medidas de las fichas.
marcar('monitor');
 {const xs=-150,zc=1100,R=800,half=991.6/2/R,yb=F+190,Hs=420,body=std(0x1a1b1e,.5,.3);
  const scr=canvasTex(1536,640,(g,w,h)=>{const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#14062c');sk.addColorStop(.5,'#7b2a9e');sk.addColorStop(.52,'#ff8a3d');sk.addColorStop(1,'#1d0b18');g.fillStyle=sk;g.fillRect(0,0,w,h);
    g.fillStyle='#ffd27a';g.beginPath();g.arc(w*.5,h*.5,90,0,7);g.fill();g.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<30;i++){const x=i*55,hh=60+(i*37%140);g.fillRect(x,h*.52-hh,40,hh)}
    g.fillStyle='rgba(255,255,255,.85)';g.font='600 34px Inter,Arial';g.fillText('5K2K OLED',40,h-40)});
  scr.wrapS=THREE.RepeatWrapping;scr.repeat.x=-1;scr.offset.x=1;
  const sm=new THREE.Mesh(new THREE.CylinderGeometry(R,R,Hs,64,1,true,Math.PI/2-half,2*half),new THREE.MeshBasicMaterial({map:scr,toneMapped:false,side:THREE.DoubleSide}));sm.position.set(xs-R,yb+Hs/2+12,zc);groups.monitor.add(sm);
  const bk=new THREE.Mesh(new THREE.CylinderGeometry(R+10,R+10,Hs+24,64,1,true,Math.PI/2-half-.008,2*half+.016),std(0x1a1b1e,.5,.3,{side:THREE.DoubleSide}));bk.position.set(xs-R,yb+Hs/2+12,zc);bk.castShadow=true;groups.monitor.add(bk);
  B(xs+40,xs+80,F,yb+260,zc-40,zc+40,body,'monitor');B(xs-40,xs+190,F,F+14,zc-160,zc+160,body,'monitor');
  const gl=new THREE.PointLight(0xff9a5a,.4,1200,2);gl.position.set(xs-400,yb+220,zc);groups.monitor.add(gl)}
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['monitor',[-170,F+660,1100-495.8],[-170,F+660,1100+495.8],'991,6 mm']);
correr('monitor');
