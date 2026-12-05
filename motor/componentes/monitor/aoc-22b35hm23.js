//@@pieza monitor/aoc-22b35hm23 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"monitor","nombre":"Monitor AOC 22B35HM23 21,5\" VA 120 Hz","fuentes":["https://speedlogic.com.co/tienda/monitores/monitor-led-aoc-22-va-full-hd-120hz-22b35hm23/"],"fotos":["refs/productos/opcion-3-monitor.jpg","refs/productos/opcion-4-monitor.jpg","refs/productos/opcion-5-monitor.jpg","refs/productos/opcion-6-monitor.jpg"]}
// ══ MONITOR AOC 22B35HM23: 21,5" 16:9, pantalla de 476 × 268 mm (calculada de la diagonal).
//    Base según la foto de Speed Logic (refs/productos/opcion-3-monitor.*): rectangular de esquinas redondeadas, unos 210 mm de ancho medidos contra la pantalla;
//    profundidad de la base, marco y cuello aproximados (la ficha no trae esas medidas)
marcar('monitor');
const screenTex=canvasTex(1024,576,(g,w,h)=>fondoPantalla(g,w,h,'120 Hz'));
{const g=new THREE.Group();g.position.set(-245,F,-557);groups.monitor.add(g);
 const mm=std(0xffffff,.55,.15,{map:matteTex});const add=(m,p=g)=>{m.castShadow=m.receiveShadow=true;p.add(m);return m};
 const base=add(new THREE.Mesh(THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(150,7,210,2,3):new THREE.BoxGeometry(150,7,210),mm));base.position.set(10,3.5,0);
 const neck=add(new THREE.Mesh(new THREE.BoxGeometry(20,118,44),mm));neck.position.set(30,62,0);neck.rotation.z=-.12;
 const head=new THREE.Group();head.position.set(0,96,0);head.rotation.z=-.06;g.add(head);
 const W=484,Hh=290;
 add(new THREE.Mesh(new THREE.BoxGeometry(14,Hh,W),mm),head).position.set(0,Hh/2,0);
 add(new THREE.Mesh(new THREE.BoxGeometry(26,180,300),mm),head).position.set(18,Hh/2-10,0);
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(476,268),new THREE.MeshBasicMaterial({map:screenTex,toneMapped:false}));scr.rotation.y=-Math.PI/2;scr.position.set(-7.2,18+134,0);head.add(scr);
 const gl=new THREE.PointLight(0xaec4ff,.45,520,2);gl.position.set(-120,200,0);head.add(gl);}
// cotas (medidas que se muestran en la escena)
PER_DIMS.push(['monitor',[-262,F+402,-795],[-262,F+402,-319],'476 mm · 21,5″']);
PER_DIMS.push(['monitor',[-262,F+114,-822],[-262,F+382,-822],'268 mm']);
// pantalla calculada de la diagonal
correr('monitor');
