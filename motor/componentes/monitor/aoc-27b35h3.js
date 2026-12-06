//@@pieza monitor/aoc-27b35h3 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"monitor","nombre":"Monitor AOC 27B35H3 27\" IPS FHD 120 Hz","fuentes":["https://speedlogic.com.co/tienda/monitores/monitores-led-aoc-27-ips-fhd-1ms-120hz-27b35h3/","https://aocdlw-prd-printservice-web.azurewebsites.net/api/print/monitor/27b35h3?locale=en"],"fotos":["refs/productos/monitor-aoc-27b35h3/1.jpg","refs/productos/monitor-aoc-27b35h3/2.jpg","refs/productos/monitor-aoc-27b35h3/5.jpg","refs/productos/monitor-aoc-27b35h3/7.jpg"],"medidasMm":{"conBase":[616,447.4,191.9],"sinBase":[616,358.8,35.9],"fuente":"hoja de datos de AOC (27b35h3)"}}
// ══ MONITOR AOC 27B35H3: 27" 16:9, negro.
//    Medidas de la hoja de AOC: con base 616 × 447,4 × 191,9 mm; sin base 616 × 358,8 × 35,9 mm. Pantalla de 598 × 336 mm (calculada de la diagonal,
//    igual a la «viewing area» que AOC publica para el 27B35HM).
//    De las fotos de Speed Logic (refs/productos/monitor-aoc-27b35h3/): bordes delgados arriba y a los lados y uno más ancho abajo (con el logo AOC),
//    espalda plana con un bloque bajo y centrado donde van los puertos, cuello corto y vertical, base negra trapezoidal de esquinas redondeadas.
//    Aproximado (sin medida publicada): ancho de la base (≈ 31 % del ancho del monitor en la foto de frente), tamaño del bloque de puertos y del cuello.
marcar('monitor');
const screenTex=canvasTex(1024,576,(g,w,h)=>fondoPantalla(g,w,h,'120 Hz'));
{const g=new THREE.Group();g.position.set(-245,F,-557);groups.monitor.add(g);
 const mm=std(0xffffff,.55,.15,{map:matteTex});   // negro mate (textura #17181b), como el 22B35HM23
 const add=(m,p=g)=>{m.castShadow=m.receiveShadow=true;p.add(m);return m};
 // base: trapecio redondeado, 150 mm adelante y 195 mm atrás, 180 mm de fondo (la profundidad total de 191,9 incluye la inclinación)
 {const s=new THREE.Shape(),fx=-95,bx=85,fz=75,bz=97,r=18;
  s.moveTo(fx,-fz+r);s.quadraticCurveTo(fx,-fz,fx+r,-fz-1);s.lineTo(bx-r,-bz);s.quadraticCurveTo(bx,-bz,bx,-bz+r);s.lineTo(bx,bz-r);s.quadraticCurveTo(bx,bz,bx-r,bz);
  s.lineTo(fx+r,fz+1);s.quadraticCurveTo(fx,fz,fx,fz-r);s.closePath();
  const geo=new THREE.ExtrudeGeometry(s,{depth:7,bevelEnabled:true,bevelThickness:2,bevelSize:2,bevelSegments:2,curveSegments:6});geo.rotateX(Math.PI/2);
  const base=add(new THREE.Mesh(geo,mm));base.position.set(5,9,0);}
 const neck=add(new THREE.Mesh(new THREE.BoxGeometry(22,108,52),mm));neck.position.set(38,62,0);
 const head=new THREE.Group();head.position.set(0,88.6,0);head.rotation.z=-.05;g.add(head);   // 447,4 − 358,8 = 88,6 mm bajo el panel
 const W=616,Hh=358.8;
 add(new THREE.Mesh(new THREE.BoxGeometry(16,Hh,W),mm),head).position.set(0,Hh/2,0);
 add(new THREE.Mesh(new THREE.BoxGeometry(20,150,380),mm),head).position.set(17,90,0);   // bloque de puertos: espesor total 36 mm (35,9 en la hoja)
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(598,336),new THREE.MeshBasicMaterial({map:screenTex,toneMapped:false}));scr.rotation.y=-Math.PI/2;scr.position.set(-8.2,15.5+168,0);head.add(scr);
 // logo AOC en el borde de abajo (gris claro, pequeño)
 {const lt=canvasTex(128,32,(c,w,h)=>{c.fillStyle='#18191b';c.fillRect(0,0,w,h);c.fillStyle='#bfc1c4';c.font='bold 22px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('AOC',w/2,h/2+1)});
  const lg=new THREE.Mesh(new THREE.PlaneGeometry(26,6.5),new THREE.MeshBasicMaterial({map:lt}));lg.rotation.y=-Math.PI/2;lg.position.set(-8.3,7.8,0);head.add(lg);}
 const gl=new THREE.PointLight(0xaec4ff,.5,600,2);gl.position.set(-140,230,0);head.add(gl);}
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['monitor',[-262,F+468,-856],[-262,F+468,-258],'598 mm · 27″']);
PER_DIMS.push(['monitor',[-262,F+104,-884],[-262,F+440,-884],'336 mm']);
// pantalla calculada de la diagonal
correr('monitor');
