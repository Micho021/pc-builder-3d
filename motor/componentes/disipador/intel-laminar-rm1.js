//@@pieza disipador/intel-laminar-rm1 — en la biblioteca desde el 4/12/2026 (aún no la usa ninguna opción)
//@@datos {"tipo":"disipador","nombre":"Intel Laminar RM1 (viene en la caja de los Core i5 de 12.ª a 14.ª generación, como el i5-12400F)","clase":"aire","zocalos":["LGA1700"],"medidasMm":{"largo":100,"ancho":100,"alto":47,"fuente":"Intel: alto total 47 mm (de la base al tope del ventilador), tamaño hasta 100 × 100 mm, hasta 350 g"},"fuentes":["https://www.intel.com/content/www/us/en/support/articles/000089190/processors/intel-core-processors.html","https://www.geeknetic.es/comparador-precios/laminar-rm1-procesador-ventilador-negro-azul-disipador-de-cpu/comprar/"],"fotos":["refs/productos/disipador-intel-laminar-rm1/1.png"],"fotosNota":"una sola foto (Geeknetic, en perspectiva): la base y el núcleo de cobre no se ven; son aproximados"}
// ══ Disipador Intel Laminar RM1, según la foto de Geeknetic (refs/productos/disipador-intel-laminar-rm1/1.png, consultada el 4/12/2026)
//    y la ficha de Intel (47 mm de alto, hasta 100 × 100 mm): aletas radiales de aluminio gris azulado alrededor de todo el disipador,
//    aro de luz azul arriba, ventilador de 7 aspas gris oscuro con «intel» en el centro, y 4 pines de empuje negros en las esquinas
//    (patrón de montaje LGA1700 de 78 × 78 mm). Aproximado: diámetro del ventilador, alto de las aletas, núcleo de cobre y brazos.
grupo('cooler').userData.part='cpu';   // el disipador se selecciona como parte del procesador
{const z0=zb+7.4,top=z0+47,fin=std(new THREE.Color('#5b6b7a').convertSRGBToLinear(),.4,.75),dark=std(new THREE.Color('#2f3a45').convertSRGBToLinear(),.6,.2),blk=std(new THREE.Color('#141518').convertSRGBToLinear(),.7,.1);
 // núcleo de cobre y placa base (no se ven en la foto)
 Cyl(15,10,std(0xb87333,.35,.9),'cooler',V(cx,cy,z0+5),'z',32);
 Cyl(36,3,fin,'cooler',V(cx,cy,z0+11),'z',48);
 // aletas radiales: 52 láminas de r = 33 a 50, del ras de la base hasta casi arriba (la foto las muestra un poco inclinadas)
 {const it=[];for(let i=0;i<52;i++){const a=i/52*Math.PI*2;it.push([cx+Math.cos(a)*41.5,cy+Math.sin(a)*41.5,z0+22,0,0,a+.18])}Inst(new THREE.BoxGeometry(17,1.1,40),fin,'cooler',it)}
 // aro de luz azul en el borde de arriba
 const led=new THREE.MeshBasicMaterial({color:0x2ec8f2,toneMapped:false}),ring=new THREE.Mesh(new THREE.TorusGeometry(34.5,1.3,8,72),led);ring.position.set(cx,cy,z0+42.8);groups.cooler.add(ring);   // azul fijo, como en la foto (no cambia de color)
 // ventilador de 7 aspas gris oscuro y el centro con «intel»
 Fan(33,'cooler',V(cx,cy,z0+36),'z',10);
 Cyl(13,4,dark,'cooler',V(cx,cy,z0+42),'z',40);
 {const t=canvasTex(128,128,g=>{g.clearRect(0,0,128,128);g.save();g.translate(64,64);g.scale(-1,1);g.fillStyle='#d9dde2';g.font='700 34px Inter,Arial';g.textAlign='center';g.fillText('intel',0,12);g.restore()});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(24,24),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));p.position.set(cx,cy,z0+44.05);groups.cooler.add(p)}
 // 4 pines de empuje negros en las esquinas (78 × 78 mm) con su brazo hasta el disipador
 [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sy])=>{const x=cx+sx*39,y=cy+sy*39;
   Cyl(4.2,24,blk,'cooler',V(x,y,zb+12),'z',16);Cyl(5.4,4,blk,'cooler',V(x,y,zb+25),'z',16);Cyl(2.2,6,blk,'cooler',V(x,y,zb+1),'z',10);
   const a=Math.atan2(sy,sx),arm=new THREE.Mesh(new THREE.BoxGeometry(14,6,2.5),dark);arm.position.set(x-Math.cos(a)*7,y-Math.sin(a)*7,z0+4);arm.rotation.z=a;groups.cooler.add(arm)})}
