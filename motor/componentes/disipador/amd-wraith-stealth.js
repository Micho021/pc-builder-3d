//@@pieza disipador/amd-wraith-stealth — la usa la opción 1 (el ejemplo de este repositorio)
//@@datos {"tipo":"disipador","nombre":"AMD Wraith Stealth","clase":"aire","zocalos":["AM4"],"medidasMm":{"alto":54,"fuente":"LANOC Reviews"},"fuentes":["https://lanoc.org/review/cases-and-cooling/"],"fotos":["refs/cooler/w46.jpg","refs/cooler/w47.jpg","refs/cooler/w48.jpg","refs/cooler/w53.jpg"],"nota":"viene en la caja del Ryzen 5 5600GT; en las opciones 1 y 6 se muestra como el que trae el Ryzen 5 5600"}
// ── Disipador AMD Wraith Stealth, según las fotos de LANOC Reviews (refs/cooler/, lanoc.org «Ryzen ITX cooler roundup», consultada el 27/11/2026):
//    54 mm de alto (LANOC), disipador redondo de aletas radiales de aluminio con núcleo macizo (unos 23 mm de alto en la foto de costado),
//    aro negro de plástico encima con el ventilador de 7 aspas negras y «AMD» en el centro, 4 tornillos con resorte y tapa negra estriada
//    en las esquinas del montaje AM4 (54 × 90 mm) y una cruz de aluminio en la base. Diámetros aproximados a partir de las fotos.
grupo('cooler').userData.part='cpu';   // el disipador se selecciona como parte del procesador
Cyl(14,23,M.alu,'cooler',V(cx,cy,zb+19),'z');
{const items=[];for(let i=0;i<56;i++){const a=i/56*Math.PI*2;items.push([cx+Math.cos(a)*30.5,cy+Math.sin(a)*30.5,zb+19,0,0,a])}Inst(new THREE.BoxGeometry(33,1,23),M.alu,'cooler',items)}
// cruz de la base, de la mitad hacia cada tornillo
[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sy])=>{const L=Math.hypot(27,45),a=Math.atan2(sy*45,sx*27);const m=new THREE.Mesh(new THREE.BoxGeometry(L,4,2.4),M.alu);m.position.set(cx+sx*13.5,cy+sy*22.5,zb+8.7);m.rotation.z=a;m.castShadow=true;groups.cooler.add(m)});
// aro negro (31 mm de alto) con el ventilador adentro
Cyl(47,31,M.ringMat,'cooler',V(cx,cy,zb+46),'z',64,true);
Cyl(47,1.6,M.plastic,'cooler',V(cx,cy,zb+31.3),'z',64);
Fan(41,'cooler',V(cx,cy,zb+52),'z',10);
{const t=canvasTex(128,128,g=>{g.clearRect(0,0,128,128);g.save();g.translate(64,64);g.scale(-1,1);g.fillStyle='#e8e9ec';g.font='800 40px Inter,Arial';g.textAlign='center';g.fillText('AMD',0,14);g.restore()});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(20,20),new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5}));p.position.set(cx,cy,zb+57.4);groups.cooler.add(p)}
// 4 tornillos con resorte en las esquinas del montaje AM4 y las pestañas del aro que los sostienen
[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sy])=>{const x=cx+sx*27,y=cy+sy*45;
  Cyl(1.6,26,M.metal,'cooler',V(x,y,zb+17),'z',12);Cyl(2.6,14,std(0x16171a,.6,.2),'cooler',V(x,y,zb+20),'z',12);Cyl(4.2,6,std(0x141517,.7,.1),'cooler',V(x,y,zb+33),'z',16);
  const a=Math.atan2(sy*45,sx*27);const tab=new THREE.Mesh(new THREE.BoxGeometry(12,8,3),M.plastic);tab.position.set(x-Math.cos(a)*5,y-Math.sin(a)*5,zb+31);tab.rotation.z=a;groups.cooler.add(tab)});
B(cx-50,cx-43,cy-4,cy+4,zb+40,zb+52,M.plastic,'cooler');
