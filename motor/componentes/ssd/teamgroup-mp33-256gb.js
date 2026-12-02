//@@pieza ssd/teamgroup-mp33-256gb — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ssd","nombre":"Teamgroup MP33 256 GB NVMe (OEM)","formato":"M.2 2280","medidasMm":{"largo":80,"ancho":22,"fuente":"formato M.2 2280 (Speed Logic: «(M2) Nvme 256gb Teamgroup Gen3»)"},"fuentes":["https://speedlogic.com.co/tienda/unidades-ssd/m-2-nvme/unidad-de-estado-solido-ssd-m2-nvme-256gb-teamgroup-gen3-2200x1200-oem/"],"fotos":["refs/productos/ssd-teamgroup-256gb-oem/1.png"],"detalle":{"brand":"TEAMGROUP","model":"MP33","cap":"256GB","etiqueta":"teamgroup","pcb":"#2c5590"}}
// ══ SSD Teamgroup MP33 256 GB (M.2 2280). Va en el M.2 de la board (M2).
// Según la foto de Speed Logic (refs/productos/ssd-teamgroup-256gb-oem/1.png): PCB azul; etiqueta de ~10 a ~92 % del largo con una franja negra
// arriba («TEAMGROUP» y el logo «Team» en blanco, la dirección web a la derecha) y el resto blanco: «M.2 Solid State Drive», «MP33» grande,
// código de barras y serie al centro, «256GB / 5 YEARS WARRANTY» a la derecha y sellos abajo. Proporciones de cada bloque: aproximadas (de la foto).
{const tex=canvasTex(1024,288,(g,w,h)=>{g.fillStyle='#2c5590';g.fillRect(0,0,w,h);
  const x0=w*.1,x1=w*.92,lw=x1-x0;g.fillStyle='#f7f8f9';g.fillRect(x0,h*.04,lw,h*.92);g.fillStyle='#0e0f11';g.fillRect(x0,h*.04,lw,h*.26);
  g.fillStyle='#fff';g.font=`600 ${h*.15}px Arial`;g.fillText('TEAMGROUP',x0+lw*.03,h*.23);g.font=`italic 800 ${h*.1}px Arial`;g.fillText('Team',x0+lw*.39,h*.22);
  g.font=`700 ${h*.055}px Arial`;g.fillText('https://www.teamgroupinc.com',x0+lw*.7,h*.25);
  g.fillStyle='#111';g.font=`${h*.05}px Arial`;g.fillText('Warranty void if removed',x0+lw*.03,h*.4);g.font=`700 ${h*.055}px Arial`;g.fillText('M.2 Solid State Drive',x0+lw*.03,h*.48);
  g.font=`500 ${h*.2}px Arial`;g.fillText('MP33',x0+lw*.03,h*.75);
  const bar=(bx,by,bw,bh,s)=>{let r=s;for(let x=bx;x<bx+bw;){r=(r*9301+49297)%233280;const a=1.5*(1+r%4);g.fillRect(x,by,a,bh);x+=a+1.5*(1+r%3)}};
  bar(x0+lw*.4,h*.33,lw*.26,h*.1,5);g.font=`700 ${h*.055}px Arial`;g.fillText('TM8FP6256G0C101',x0+lw*.4,h*.54);g.fillText('S/N:1F2210060230004',x0+lw*.4,h*.62);g.fillText('TPBF-220908004-1-224217',x0+lw*.4,h*.7);
  g.font=`800 ${h*.12}px Arial`;g.fillText('256GB',x0+lw*.79,h*.43);g.font=`700 ${h*.05}px Arial`;g.fillText('5 YEARS WARRANTY',x0+lw*.78,h*.5);bar(x0+lw*.78,h*.53,lw*.2,h*.25,9);
  g.font=`700 ${h*.06}px Arial`;g.fillText('PCIe   nvm   FC CE UK CA   RoHS',x0+lw*.03,h*.88);
  g.fillStyle='#c9a24a';for(let i=0;i<14;i++)g.fillRect(w-36,h*.08+i*h*.062,36,h*.04)});
 tex.wrapS=THREE.RepeatWrapping;tex.repeat.x=-1;tex.needsUpdate=true;   // el armado está reflejado: se invierte para que se lea
 M.ssd=std(0xffffff,.45,.1,{map:tex});}
B(M2[0],M2[0]+80,M2[1]-11,M2[1]+11,zb+1,zb+2.4,M.ssd,'ssd');
Cyl(3,2,M.screw,'ssd',V(M2[0]-3,M2[1],zb+2.6),'z',16);B(M2[0]+78,M2[0]+81,M2[1]-10,M2[1]+10,zb+1,zb+2,M.gold,'ssd');
