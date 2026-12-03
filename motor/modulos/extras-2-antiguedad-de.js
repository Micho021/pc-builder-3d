// ══ EXTRAS 2: antigüedad de los precios, guía del primer encendido, consumo de la opción 9 (Xbox) y flujo de aire
(()=>{const OPT=typeof BOOT_OPT!=='undefined'?BOOT_OPT:0,esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const store={get:k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  const title=((document.querySelector('h1')||{}).textContent||'').trim().slice(0,60);

  // ── 1. ANTIGÜEDAD DE LOS PRECIOS: cada precio muestra hace cuántos días se consultó (verde < 7 días, ámbar ≤ 30, rojo > 30)
  (()=>{if(typeof PARTS==='undefined')return;const MES={ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,sept:8,oct:9,nov:10,dic:11,jan:0,apr:3,aug:7,dec:11};   // meses en español y en inglés (páginas en inglés)
    const en=t=>{const m=t&&t.match(/(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.? (\d{1,2}), (20\d\d)/i);return m?new Date(+m[3],MES[m[1].toLowerCase()],+m[2]):null};   // «Dec 1, 2026» (inglés de EE. UU.)
    const num=t=>{const m=t&&t.match(/(\d{1,2})\/(\d{1,2})\/(20\d\d)/);return m?new Date(+m[3],+m[2]-1,+m[1]):en(t)};
    const txt=t=>{const m=t&&t.match(/(\d{1,2}) (ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic)\.? (20\d\d)/i);return m?new Date(+m[3],MES[m[2].toLowerCase()],+m[1]):en(t)};
    const tot=document.getElementById('total');const base=tot&&tot.parentNode?num(tot.parentNode.textContent):null;
    const today=new Date();today.setHours(0,0,0,0);
    const days=d=>Math.round((today-d)/864e5);
    const info=d=>{if(!d)return{c:'none',t:'sin fecha de consulta',h:'Esta pieza no tiene una fecha de consulta guardada: verifica el precio antes de comprar.'};const n=days(d),c=n<7?'new':n<=30?'mid':'old';
      return{c,t:n<=0?'consultado hoy':n===1?'hace 1 día':`hace ${n} días`,h:'Precio consultado el '+d.toLocaleDateString('es-CO')+'. '+(c==='new'?'Reciente.':c==='mid'?'Conviene volver a verificarlo.':'Muy viejo: verifícalo antes de comprar.')}};
    function tag(){document.querySelectorAll('.part[data-id]').forEach(b=>{if(b.querySelector('.age'))return;const p=PARTS.find(q=>q.id===b.dataset.id);if(!p||!p.price)return;
      const i=info(txt(p.st)||txt(p.d)||base),s=document.createElement('span');s.className='age age-'+i.c;s.title=i.h;s.textContent=i.t;(b.querySelector('.st')||b).after(s)})}
    tag();const parts=document.getElementById('parts');if(parts)new MutationObserver(tag).observe(parts,{childList:true,subtree:true});
    if(base&&tot){const i=info(base),s=document.createElement('p');s.className='age-sum age-'+i.c;s.title=i.h;s.textContent=`Precios consultados ${i.t.replace(/^consultado /,'')} (${base.toLocaleDateString('es-CO')})`;const sub=document.getElementById('subs');(sub||tot.parentNode).after(s)}})();

  // ── 2. GUÍA DEL PRIMER ENCENDIDO (opciones 1–7): pasos marcables según la placa, la memoria y la gráfica
  (()=>{const B=typeof PRIMER_ENCENDIDO!=='undefined'?PRIMER_ENCENDIDO:null;   // del JSON de la opción (primerEncendido): placa, tecla de arranque, perfil de RAM, gráfica y frecuencia
    if(!B)return;const tabs=document.querySelector('.tabs');const ref=document.getElementById('panelParts');if(!tabs||!ref)return;
    const S=[
      ['Antes de encender','Revisa que estén conectados el cable de 24 pines de la placa, el de 8 pines del procesador'+(B.gpu==='nvidia'||B.gpu==='arc'||B.gpu==='amd'?', el de la tarjeta gráfica':'')+' y el del panel frontal (botón de encendido). Enciende el interruptor de atrás de la fuente.'],
      ['Entrar a la BIOS','Al prender, presiona varias veces la tecla Supr (Delete). Revisa que aparezcan el procesador, toda la memoria RAM y el disco SSD.'],
      ['Activar el perfil de la RAM','En la BIOS de la '+B.mb+' busca '+B.prof+' y actívalo. Sin esto, la memoria trabaja más lenta de lo que dice su caja.'],
      ...(B.gpu==='arc'?[['Activar Resizable BAR (necesario para Intel Arc)','En la BIOS activa «Above 4G Decoding» y «Re-Size BAR Support». Intel pide estas dos opciones para que las tarjetas Arc rindan bien.']]:[]),
      ...(B.gpu==='igpu'?[['Memoria para los gráficos integrados (opcional)','En la BIOS de ASUS puedes subir «UMA Frame Buffer Size» para reservar más memoria a los gráficos integrados. Guarda con F10 y reinicia.']]:[['Guardar y salir','Guarda los cambios con F10. El equipo se reinicia.']]),
      ['Instalar Windows','Prepara una memoria USB de 8 GB o más con la herramienta de creación de medios de Microsoft. Conéctala, prende el PC y presiona '+B.boot+' para elegir arrancar desde la USB.'],
      ['Drivers del chipset','Descarga e instala los drivers de chipset de AMD desde amd.com/support, para tu placa ('+B.mb+').'],
      ['Drivers de la gráfica',B.gpu==='nvidia'?'Instala la NVIDIA App desde nvidia.com: descarga el driver más reciente de la tarjeta.':B.gpu==='arc'?'Instala el driver de Intel Arc desde intel.com (Intel Arc Graphics Driver).':B.gpu==='amd'?'Instala AMD Software: Adrenalin Edition desde amd.com: descarga el driver más reciente de la tarjeta Radeon.':'Instala AMD Software: Adrenalin Edition desde amd.com: incluye el driver de los gráficos integrados.'],
      ['Frecuencia del monitor',(B.hz.includes('Hz')?'En Windows, Configuración › Pantalla › Pantalla avanzada, elige la frecuencia de ':'En Windows, Configuración › Pantalla › Pantalla avanzada, elige la frecuencia ')+B.hz+'. Si queda en 60 Hz, se desaprovecha el monitor.'],
      ['Revisar temperaturas','Con un programa de monitoreo (por ejemplo HWiNFO), juega un rato y mira la temperatura del procesador y de la gráfica. Si el procesador se acerca a 90 °C, revisa el disipador y la pasta térmica.']];
    const KEY='boot-'+title;let done=store.get(KEY)||{};
    // va dentro de la pestaña de compatibilidad, debajo de las revisiones
    const host=document.getElementById('panelComp');if(!host)return;
    const pn=document.createElement('section');pn.className='boot';pn.id='bootGuide';host.appendChild(pn);
    const draw=()=>{const n=S.filter((x,i)=>done[i]).length;pn.innerHTML='<div class="bt-sum"><b>Guía del primer encendido</b><span>'+`${n} de ${S.length} pasos hechos`+'</span></div><div class="buy-bar" aria-hidden="true"><i style="width:'+(n/S.length*100).toFixed(1)+'%"></i></div><ol class="bt-list">'+
      S.map((s,i)=>'<li class="bt'+(done[i]?' ok':'')+'"><label><input type="checkbox" data-i="'+i+'"'+(done[i]?' checked':'')+'><span><b>'+esc(s[0])+'</b><small>'+esc(s[1])+'</small></span></label></li>').join('')+'</ol>';
      pn.querySelectorAll('input').forEach(c=>c.onchange=()=>{if(c.checked)done[c.dataset.i]=1;else delete done[c.dataset.i];store.set(KEY,done);draw()})};draw();
  })();

  // ── 3. CONSUMO DE LA OPCIÓN 9: Xbox Series S (cifras de Microsoft) + televisor (la ficha no publica el consumo: lo escribe la persona)
  (()=>{if(OPT!==9)return;const aside=document.querySelector('aside');if(!aside)return;
    const box=document.createElement('section');box.className='pw';box.innerHTML='<h3 class="ph">Consumo eléctrico y costo de la luz</h3>'+
      '<div class="pw-bars"><div><span>Xbox Series S jugando</span><b>74 W</b><i style="--w:100%"></i></div><div><span>Xbox Series S en el menú</span><b>63 W</b><i style="--w:85%"></i></div></div>'+
      '<p class="small">Promedios medidos en el enchufe por Microsoft (<a href="https://learn.microsoft.com/en-us/gaming/sustainability/lab-platform-baselines" target="_blank" rel="noopener">datos de laboratorio de Xbox ↗</a>).</p>'+
      '<div class="pw-in"><label for="p8tv">Televisor (W)<input id="p8tv" type="number" min="0" step="1" placeholder="ver etiqueta"></label><label for="p8h">Horas de juego al día<input id="p8h" type="number" min="0" max="24" step="0.5" value="3"></label><label for="p8k">Precio del kWh ($)<input id="p8k" type="number" min="0" step="1" value="900"></label></div>'+
      '<p class="pw-out" id="p8out"></p><p class="small">La ficha del Volker TV32HEL2F4 no publica su consumo: búscalo en la etiqueta de atrás del televisor o en su manual (en vatios, W) y escríbelo arriba. El precio del kWh es aproximado: cámbialo por el de tu recibo de luz.</p>';
    const anchor=aside.querySelector('.note');if(anchor)aside.insertBefore(box,anchor);else aside.appendChild(box);
    const v=id=>parseFloat(document.getElementById(id).value)||0,out=document.getElementById('p8out');
    const calc=()=>{const w=74+v('p8tv'),kwh=w*v('p8h')*30/1000,cost=Math.round(kwh*v('p8k'));
      out.innerHTML='≈ <b>'+kwh.toFixed(1).replace('.',',')+' kWh al mes</b> · <b>$'+cost.toLocaleString('es-CO')+'</b> al mes en luz'+(v('p8tv')?'':' <span class="small">(solo la consola: falta el televisor)</span>')};
    box.querySelectorAll('input').forEach(i=>i.addEventListener('input',calc));calc()})();

  // ── 4. FLUJO DE AIRE: partículas azules entran por los ventiladores de adelante y abajo; naranjas salen por los de arriba y atrás
  (()=>{const F=(window.__FANS||[]).filter(f=>f.part==='case'||f.part==='aio');const bR=document.getElementById('bReset'),view=document.getElementById('view');
    if(!F.length||!bR||!groups.case)return;
    const bt=document.createElement('button');bt.className='tb';bt.id='bAir';bt.textContent='Flujo de aire';bt.setAttribute('aria-pressed','false');bR.parentNode.insertBefore(bt,bR);
    const lg=document.createElement('div');lg.className='air-lg';lg.hidden=true;lg.innerHTML='<span><i class="air-c"></i>Aire frío entra</span><span><i class="air-h"></i>Aire caliente sale</span><small>Dirección según la ubicación de cada ventilador: los de adelante y abajo meten aire, los de arriba y atrás lo sacan (la configuración habitual).</small>';view.appendChild(lg);
    let on=false,raf=0,sys=[];const V3=THREE.Vector3;
    function build(){scene.updateMatrixWorld(true);const cb=new THREE.Box3().setFromObject(groups.case),C=cb.getCenter(new V3());
      const rear=groups.case.localToWorld(new V3(1,0,0)).sub(groups.case.localToWorld(new V3(0,0,0))).normalize(),up=new V3(0,1,0);
      F.forEach(f=>{const P=f.g.getWorldPosition(new V3()),ax=f.axis.replace('-','');const a=new V3(ax==='x'?1:0,ax==='y'?1:0,ax==='z'?1:0).transformDirection(f.g.parent.matrixWorld).normalize();
        const out=P.clone().sub(C);if(a.dot(out)<0)a.negate();   // a apunta hacia afuera del gabinete
        const vert=Math.abs(a.dot(up))>.7,exhaust=vert?P.y>C.y:P.clone().sub(C).dot(rear)>0;
        const flow=exhaust?a.clone():a.clone().negate(),L=Math.max(160,(f.r||60)*3.2),N=110,pos=new Float32Array(N*3),ph=new Float32Array(N),off=[];
        const s1=new V3().crossVectors(flow,Math.abs(flow.y)<.9?up:new V3(1,0,0)).normalize(),s2=new V3().crossVectors(flow,s1).normalize();
        for(let i=0;i<N;i++){ph[i]=Math.random();const an=Math.random()*Math.PI*2,rr=Math.sqrt(Math.random())*(f.r||60)*.9;off.push(s1.clone().multiplyScalar(Math.cos(an)*rr).addScaledVector(s2,Math.sin(an)*rr))}
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
        const m=new THREE.PointsMaterial({color:exhaust?0xff8a3c:0x49c6ff,size:13,transparent:true,opacity:1,depthWrite:false,blending:THREE.AdditiveBlending});
        const pts=new THREE.Points(g,m);pts.frustumCulled=false;scene.add(pts);
        const cone=new THREE.Mesh(new THREE.ConeGeometry(14,30,16),new THREE.MeshBasicMaterial({color:m.color,transparent:true,opacity:.9,depthTest:false}));cone.renderOrder=6;
        cone.position.copy(P).addScaledVector(flow,exhaust?L*.55:-L*.15);cone.quaternion.setFromUnitVectors(up,flow);scene.add(cone);
        // entrada: de afuera hacia el ventilador y un poco adentro; salida: de adentro hacia afuera
        sys.push({pts,cone,pos,ph,off,P,flow,L,start:exhaust?-.25:-1,end:exhaust?1:.35})})}
    function tick(){if(!on)return;const t=performance.now()/1000;sys.forEach(s=>{for(let i=0;i<s.ph.length;i++){const u=(s.ph[i]+t*.45)%1,k=s.start+(s.end-s.start)*u;
        const p=s.P.clone().addScaledVector(s.flow,k*s.L).add(s.off[i]);s.pos[i*3]=p.x;s.pos[i*3+1]=p.y;s.pos[i*3+2]=p.z}s.pts.geometry.attributes.position.needsUpdate=true});raf=requestAnimationFrame(tick)}
    function stop(){on=false;cancelAnimationFrame(raf);sys.forEach(s=>{scene.remove(s.pts);scene.remove(s.cone);s.pts.geometry.dispose();s.pts.material.dispose();s.cone.geometry.dispose();s.cone.material.dispose()});sys=[];lg.hidden=true;bt.setAttribute('aria-pressed','false')}
    bt.onclick=()=>{if(on){stop();return}on=true;build();lg.hidden=false;bt.setAttribute('aria-pressed','true');tick()}})();
})();

