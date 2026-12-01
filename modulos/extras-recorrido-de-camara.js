// ══ EXTRAS: recorrido de cámara, captura de imagen y panel de consumo eléctrico
(()=>{const view=document.getElementById('view'),bR=document.getElementById('bReset');if(!bR)return;
  // ── recorrido cinematográfico: 5 tomas con cortes (fundido a negro) y franjas de cine; cada toma comprueba que nada tape la vista; se detiene al tocar la vista
  const bT=document.createElement('button');bT.className='tb';bT.id='bTour';bT.textContent='Recorrido';bT.setAttribute('aria-pressed','false');bR.parentNode.insertBefore(bT,bR);
  const fx=document.createElement('div');fx.className='cine';fx.innerHTML='<i class="cine-t"></i><i class="cine-b"></i><b class="cine-f"></b><span class="cine-l"></span>';view.appendChild(fx);
  let tour=null;
  const VV=(x,y,z)=>new THREE.Vector3(x,y,z),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,rc=new THREE.Raycaster();
  function boxOfAny(ids){const b=new THREE.Box3();ids.forEach(id=>{const g=groups[id];if(g&&g.visible){const bb=new THREE.Box3().setFromObject(g);if(!bb.isEmpty())b.union(bb)}});return b.isEmpty()?null:b}
  function solids(){const L=[];scene.traverseVisible(o=>{if(!o.isMesh)return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(m&&m.transparent&&m.opacity<.5)return;L.push(o)});return L}
  function isIn(o,g){for(let x=o;x;x=x.parent)if(x===g)return true;return false}
  // ¿se ve el objetivo desde p? el primer objeto sólido en la línea debe estar dentro de la caja del objetivo (y, si se pide, no ser la carcasa)
  function sees(p,t,box,S,avoid,bad){const d=t.clone().sub(p),L=d.length();rc.set(p,d.normalize());rc.near=1;rc.far=L*1.2;const h=rc.intersectObjects(S,false)[0];
    if(!h)return true;if(avoid&&isIn(h.object,avoid))return false;if(bad&&bad.some(g=>isIn(h.object,g)))return false;return box.clone().expandByScalar(box.getSize(VV()).length()*.04).containsPoint(h.point)}
  function clearPath(sh,box,S,avoid,others,bad){let n=0;for(let k=0;k<=4;k++){const u=k/4,p=sh.p0.clone().lerp(sh.p1,u),t=sh.t0.clone().lerp(sh.t1,u);
      if(!others.some(b=>b.containsPoint(p))&&sees(p,t,box,S,avoid,bad))n++}return n}
  function shots(){scene.updateMatrixWorld(true);const S=solids();
    const T0=HOME.tgt.clone(),P0=HOME.pos.clone(),d=P0.distanceTo(T0),dir=P0.clone().sub(T0),up=VV(0,1,0);dir.y=0;dir.normalize();
    const right=new THREE.Vector3().crossVectors(up,dir).normalize();
    const caseIds=groups.case?['case']:groups.pc?['pc']:['xbox'],caseB=boxOfAny(caseIds)||new THREE.Box3().setFromCenterAndSize(T0,VV(d*.3,d*.3,d*.3));
    const deskB=boxOfAny(['monitor','mouse','pad'])||boxOfAny(['xbox','tv','chair'])||caseB;
    const allB=Object.keys(groups).filter(k=>groups[k]&&groups[k].isObject3D&&groups[k].visible&&!caseIds.includes(k)).map(k=>new THREE.Box3().setFromObject(groups[k])).filter(b=>!b.isEmpty()&&b.getSize(VV()).length()<d*3);
    const cc=caseB.getCenter(VV()),cr=caseB.getSize(VV()).length()/2,dc=deskB.getCenter(VV()),dr=Math.max(deskB.getSize(VV()).length()/2,cr);
    // dirección horizontal girada un ángulo a partir de la vista inicial
    const swB=groups.desk?(boxOfAny(['pc','monitor','xbox'])||caseB):groups.tv&&!groups.case?(boxOfAny(['xbox','tv'])||caseB):caseB,sc=swB.getCenter(VV()),sr=swB.getSize(VV()).length()/2;
    const inB=boxOfAny(['mb','gpu','aio','ram']),ic=inB?inB.getCenter(VV()):cc,ir=inB?Math.max(inB.getSize(VV()).length()/2,cr*.6):cr;
    const rot=a=>dir.clone().applyAxisAngle(up,a),sideOf=a=>new THREE.Vector3().crossVectors(up,rot(a)).normalize();
    const PER=['monitor','kb','mouse','pad','headset','desk','chair','mount','wifi','tv'];
    const pick=(cands,box,avoid,keep)=>{const bad=keep?PER.filter(k=>!keep.includes(k)&&groups[k]).map(k=>groups[k]):null;let best=cands[0],bs=-1;for(const c of cands){const n=clearPath(c,box,S,avoid,allB,bad);if(n>bs){bs=n;best=c}if(n===5)break}return best};
    const sweep=[],top=[],inner=[],fin=[];
    [0,.6,-.6,1.2,-1.2,Math.PI].forEach(a=>{const v=rot(a),s=sideOf(a);
      [2.7,3.4,2.2,4.5,6].forEach(k=>[.6,1,.15].forEach(h=>sweep.push({name:'Barrido lateral',dur:4.6,p0:sc.clone().addScaledVector(v,sr*k).addScaledVector(s,sr*1.7).addScaledVector(up,sr*(h-.3)),p1:sc.clone().addScaledVector(v,sr*k).addScaledVector(s,-sr*1.5).addScaledVector(up,sr*h),t0:sc.clone(),t1:sc.clone()})));
      [1.5,2.1,2.8].forEach(k=>inner.push({name:'Detalle del interior',dur:4.8,p0:ic.clone().addScaledVector(v,ir*k*1.5).addScaledVector(s,ir*.3).addScaledVector(up,ir*.3),p1:ic.clone().addScaledVector(v,ir*k).addScaledVector(s,-ir*.1).addScaledVector(up,ir*.08),t0:ic.clone(),t1:ic.clone().addScaledVector(up,-ir*.08)}));
      fin.push({name:'Toma final',dur:5,p0:T0.clone().addScaledVector(rot(a*.5),d*.6).addScaledVector(up,-d*.05),p1:P0.clone(),t0:T0.clone(),t1:T0.clone()})});
    [[.35,1],[.35,-1],[-.35,1],[.6,0]].forEach(([f,sg])=>[2.1,2.8].forEach(k=>top.push({name:'Vista cenital',dur:4.6,p0:dc.clone().addScaledVector(dir,dr*f).addScaledVector(right,dr*.8*sg).addScaledVector(up,dr*k),p1:dc.clone().addScaledVector(dir,dr*f).addScaledVector(right,-dr*.8*sg).addScaledVector(up,dr*k),t0:dc.clone(),t1:dc.clone()})));
    const sceneB=new THREE.Box3().setFromCenterAndSize(T0,VV(d*4,d*4,d*4));
    return [
      pick([1.35,1.6,1.15].map(k=>({name:'Plano general',dur:5,p0:T0.clone().addScaledVector(P0.clone().sub(T0),k).addScaledVector(right,d*.2),p1:T0.clone().addScaledVector(P0.clone().sub(T0),k*.68),t0:T0.clone(),t1:T0.clone()})),sceneB),
      pick(sweep,swB,null,groups.desk?['monitor']:['tv']),
      pick(top,deskB),
      pick(inner,inB||caseB,groups.case&&groups.mb?groups.case:null,[]),
      pick(fin,sceneB)]}
  function stopTour(){if(!tour)return;cancelAnimationFrame(tour.raf);controls.enabled=true;fx.classList.remove('on','fade');document.body.classList.remove('touring');tour=null;bT.setAttribute('aria-pressed','false');bT.textContent='Recorrido'}
  function startTour(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    try{focus=null}catch(e){}controls.autoRotate=false;controls.enabled=false;const S=shots();tour={S,i:0,t0:performance.now(),raf:0};
    bT.setAttribute('aria-pressed','true');bT.textContent='Detener recorrido';fx.classList.add('on');document.body.classList.add('touring');
    const label=fx.querySelector('.cine-l');
    const step=()=>{if(!tour)return;const s=tour.S[tour.i],t=Math.min(1,(performance.now()-tour.t0)/1000/s.dur),e=ease(t);
      camera.position.lerpVectors(s.p0,s.p1,e);controls.target.lerpVectors(s.t0,s.t1,e);camera.lookAt(controls.target);
      label.textContent=(tour.i+1)+' / '+tour.S.length+' · '+s.name;
      // fundido a negro al final de cada toma (no en la última)
      fx.classList.toggle('fade',t>.92&&tour.i<tour.S.length-1);
      if(t>=1){tour.i++;tour.t0=performance.now();if(tour.i>=tour.S.length){stopTour();return}}
      tour.raf=requestAnimationFrame(step)};step()}
  bT.onclick=()=>tour?stopTour():startTour();
  renderer.domElement.addEventListener('pointerdown',stopTour);
  // ── foto para compartir: formato (16:9, 1:1, 9:16), toma de cámara y ficha con precio y piezas; se renderiza aparte en alta resolución
  const bC=document.createElement('button');bC.className='tb';bC.id='bShot';bC.textContent='Foto para compartir';bR.parentNode.insertBefore(bC,bR);
  const modal=document.createElement('div');modal.className='shot-modal';modal.hidden=true;
  modal.innerHTML='<div class="shot-card" role="dialog" aria-label="Foto para compartir">'+
    '<div class="shot-opts"><div class="shot-seg" data-k="fmt" role="group" aria-label="Formato"><span>Formato</span><button data-v="wide">Horizontal 16:9</button><button data-v="square">Cuadrada 1:1</button><button data-v="story">Historia 9:16</button></div>'+
    '<div class="shot-seg" data-k="cam" role="group" aria-label="Toma"><span>Toma</span><button data-v="now">Vista actual</button><button data-v="home">General</button><button data-v="side">Lateral</button><button data-v="top">Desde arriba</button><button data-v="in">Interior</button></div>'+
    '<div class="shot-seg" data-k="card" role="group" aria-label="Ficha"><span>Ficha</span><button data-v="on">Con precio y piezas</button><button data-v="off">Solo la foto</button></div></div>'+
    '<div class="shot-prev"><img alt="Vista previa de la foto"><i class="shot-busy">Generando…</i></div>'+
    '<div class="shot-row"><button class="tb shot-dl" hidden>Descargar PNG</button><button class="tb shot-x">Cerrar</button></div><p class="shot-msg">También puedes hacer clic derecho (o mantener presionada la imagen) y elegir «Guardar imagen».</p></div>';
  view.appendChild(modal);
  const opt={fmt:'wide',cam:'home',card:'on'},img=modal.querySelector('img'),busy=modal.querySelector('.shot-busy'),msg=modal.querySelector('.shot-msg');
  const SIZES={wide:[1920,1080],square:[1440,1440],story:[1080,1920]};
  const syncSeg=()=>modal.querySelectorAll('.shot-seg').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(opt[sg.dataset.k]===b.dataset.v))));
  // pose de cámara para cada toma (las de "lateral", "desde arriba" e "interior" vienen del recorrido, que evita obstáculos)
  function pose(k){if(k==='now')return{p:camera.position.clone(),t:controls.target.clone()};if(k==='home')return{p:HOME.pos.clone(),t:HOME.tgt.clone()};
    let S;try{S=shots()}catch(e){return{p:HOME.pos.clone(),t:HOME.tgt.clone()}}const s=S[{side:1,top:2,in:3}[k]],e=k==='in'?1:.5;
    return{p:s.p0.clone().lerp(s.p1,e),t:s.t0.clone().lerp(s.t1,e)}}
  const css=n=>getComputedStyle(document.body).getPropertyValue(n).trim();
  function wrap(c,text,maxW){const w=text.split(' '),L=[];let line='';w.forEach(x=>{const t=line?line+' '+x:x;if(c.measureText(t).width>maxW&&line){L.push(line);line=x}else line=t});if(line)L.push(line);return L}
  function fitText(c,text,maxW){if(c.measureText(text).width<=maxW)return text;let t=text;while(t.length>4&&c.measureText(t+'…').width>maxW)t=t.slice(0,-1);return t+'…'}
  function card(c,W,H){
    const wide=opt.fmt==='wide',x0=wide?W*.62:0,y0=wide?0:H*(opt.fmt==='story'?.6:.5),pw=wide?W-x0:W,ph=H-y0,pad=Math.round(Math.min(W,H)*.045);
    const g=wide?c.createLinearGradient(x0-W*.08,0,W,0):c.createLinearGradient(0,y0-H*.07,0,H);
    g.addColorStop(0,'rgba(10,12,16,0)');g.addColorStop(.18,'rgba(10,12,16,.86)');g.addColorStop(1,'rgba(10,12,16,.94)');c.fillStyle=g;
    if(wide)c.fillRect(x0-W*.08,0,pw+W*.08,H);else c.fillRect(0,y0-H*.07,W,ph+H*.07);
    const disp=(getComputedStyle(document.querySelector('h1')||document.body).fontFamily)||'sans-serif',body=getComputedStyle(document.body).fontFamily||'sans-serif';
    const u=Math.min(W,H)/1080,X=x0+pad+(wide?W*.02:0),maxW=pw-pad*2-(wide?W*.02:0);let y=y0+pad+(wide?H*.06:H*.01);
    const eb=((document.querySelector('.eyebrow')||{}).textContent||'').trim(),title=((document.querySelector('h1')||{}).textContent||'').trim();
    c.textBaseline='top';c.fillStyle=css('--accent')||'#8ab4ff';c.font='600 '+Math.round(20*u)+'px '+body;if(eb){c.fillText(fitText(c,eb.toUpperCase(),maxW),X,y);y+=34*u}
    c.fillStyle='#f4f5f7';c.font='700 '+Math.round(46*u)+'px '+disp;wrap(c,title,maxW).slice(0,3).forEach(l=>{c.fillText(l,X,y);y+=54*u});y+=10*u;
    const tot=((document.getElementById('total')||{}).textContent||'').trim();
    if(tot){c.fillStyle='rgba(255,255,255,.65)';c.font='500 '+Math.round(20*u)+'px '+body;c.fillText('Total con precios publicados',X,y);y+=30*u;
      c.fillStyle=css('--price')||'#5fd39a';c.font='700 '+Math.round(60*u)+'px '+disp;c.fillText(tot,X,y);y+=78*u}
    // piezas principales (las visibles en el modelo)
    let items=[];try{items=PARTS.filter(p=>p.name&&p.on!==false&&!p.cat&&(!groups[p.id]||groups[p.id].visible))}catch(e){}
    if(items.length<3)try{items=PARTS.filter(p=>p.name&&p.on!==false)}catch(e){}
    const room=Math.max(0,Math.floor((H-pad-y-40*u)/(36*u))),cols=!wide&&items.length>room?2:1,cw=(maxW-(cols-1)*24*u)/cols,n=Math.min(items.length,room*cols,wide?9:10);
    c.font='500 '+Math.round(23*u)+'px '+body;items.slice(0,n).forEach((p,i)=>{const cx=X+(cols===2?(i%2)*(cw+24*u):0),cy=y+(cols===2?Math.floor(i/2):i)*36*u;c.fillStyle=css('--accent')||'#8ab4ff';c.fillRect(cx,cy+11*u,7*u,7*u);c.fillStyle='#e6e8ec';c.fillText(fitText(c,p.name,cw-22*u),cx+22*u,cy)});
    c.fillStyle='rgba(255,255,255,.5)';c.font='400 '+Math.round(17*u)+'px '+body;c.textBaseline='bottom';
    c.fillText(fitText(c,'Modelo 3D a escala · captura del '+new Date().toLocaleDateString('es-CO'),maxW),X,H-pad*.8)}
  // render en alta resolución sin tocar la vista: cambia tamaño, dibuja, copia y restaura
  function make(){const [W,H]=SIZES[opt.fmt],pr=renderer.getPixelRatio(),p0=camera.position.clone(),t0=controls.target.clone(),asp=camera.aspect;
    const ps=pose(opt.cam),aspect=W/H,pull=Math.pow(Math.max(1,(16/9)/aspect),.55)*(opt.card==='on'&&opt.fmt!=='wide'?1.12:1)*(opt.cam==='in'&&aspect<1?1.35:1);
    camera.position.copy(ps.t.clone().add(ps.p.clone().sub(ps.t).multiplyScalar(opt.cam==='now'?Math.pow(Math.max(1,(view.clientWidth/view.clientHeight)/aspect),.55):pull)));camera.lookAt(ps.t);
    const off=opt.card==='on'?.18:0,fw=opt.fmt==='wide'?W*(1+2*off):W,fh=opt.fmt==='wide'?H:H*(1+2*off);
    camera.aspect=fw/fh;camera.setViewOffset(fw,fh,opt.fmt==='wide'?W*2*off:0,opt.fmt==='wide'?0:H*2*off,W,H);camera.updateProjectionMatrix();
    renderer.setPixelRatio(1);renderer.setSize(W,H,false);QUAL.setSize(W,H);
    const out=document.createElement('canvas');out.width=W;out.height=H;const c=out.getContext('2d');
    try{(QUAL.render)()}catch(e){renderer.render(scene,camera)}c.drawImage(renderer.domElement,0,0,W,H);
    camera.clearViewOffset();camera.aspect=asp;camera.position.copy(p0);controls.target.copy(t0);camera.lookAt(t0);camera.updateProjectionMatrix();
    renderer.setPixelRatio(pr);resize();
    if(opt.card==='on')card(c,W,H);return out.toDataURL('image/png')}
  function refresh(){busy.hidden=false;img.style.opacity=.35;setTimeout(()=>{try{img.src=make()}catch(e){msg.textContent='No se pudo generar la foto en este equipo.'}busy.hidden=true;img.style.opacity=1;
    const name=((document.querySelector('.eyebrow')||{}).textContent||'pc').split('·')[0].trim().toLowerCase().replace(/[^a-z0-9]+/g,'-')||'pc';
    modal.dataset.name=name+'-'+opt.fmt+'.png';img.className='shot-'+opt.fmt},30)}
  modal.querySelectorAll('.shot-seg button').forEach(b=>b.onclick=()=>{opt[b.closest('.shot-seg').dataset.k]=b.dataset.v;syncSeg();refresh()});
  modal.querySelector('.shot-x').onclick=()=>modal.hidden=true;modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
  bC.onclick=()=>{try{stopTour()}catch(e){}syncSeg();modal.hidden=false;msg.textContent='También puedes hacer clic derecho (o mantener presionada la imagen) y elegir «Guardar imagen».';refresh()};
  // descarga a través del visor de artefactos (si lo permite); si no, queda el clic derecho
  let dl=null;const cl=(()=>{try{return window.parent.claude||window.claude}catch(e){return window.claude}})();
  if(cl&&cl.use)cl.use('downloads').then(d=>{dl=d;if(d)modal.querySelector('.shot-dl').hidden=false}).catch(()=>{});
  modal.querySelector('.shot-dl').onclick=()=>{if(!dl)return;
    fetch(img.src).then(r=>r.blob()).then(b=>dl.save({filename:modal.dataset.name||'pc-3d.png',data:b})).then(()=>{msg.textContent='Imagen guardada.'}).catch(e=>{msg.textContent=e&&e.code==='declined'?'Descarga cancelada.':'No se pudo descargar aquí: usa clic derecho › Guardar imagen.'})};
  addEventListener('keydown',e=>{if(e.key==='Escape')modal.hidden=true});
  // ── consumo eléctrico (solo en las PCs: usa POWER)
  if(typeof POWER==='undefined')return;const pp=document.getElementById('panelPerf');if(!pp)return;
  const P=POWER,others=P.board+P.ram+P.ssd+P.fans,max=P.cpu+(P.gpu||0)+others,game=Math.round(P.cpu*.6+(P.gpu||0)*.85+others*.8),margin=Math.round((1-max/P.psu)*100);
  // la frase va entera en una plantilla (sin HTML ni condiciones adentro) para que se pueda traducir completa
  const estadoPw=margin>=30?'La fuente tiene buen margen':margin>=15?'La fuente alcanza con margen justo':'La fuente queda muy justa',graficaPw=P.gpu?'gráfica '+P.gpu+' W':'sin tarjeta gráfica';
  const frasePw=`${estadoPw}: le sobra un ${margin}% en el peor caso. Procesador ${P.cpu} W y ${graficaPw} (máximos del fabricante); board, RAM, disco y ventiladores ${others} W aprox.`;
  const box=document.createElement('div');box.className='pw';
  box.innerHTML=`<h3 class="ph">Consumo eléctrico y costo de la luz</h3>
   <div class="pw-bars">
    <div><span>Máximo posible</span><b>${max} W</b><i style="--w:${Math.min(100,max/P.psu*100)}%"></i></div>
    <div><span>Jugando (estimado)</span><b>${game} W</b><i style="--w:${Math.min(100,game/P.psu*100)}%"></i></div>
    <div><span>Fuente de poder</span><b>${P.psu} W</b><i style="--w:100%;opacity:.35"></i></div></div>
   <p class="small">${frasePw}</p>
   <div class="pw-in"><label>Horas de juego al día <input type="number" min="0" max="24" step="0.5" value="4" id="pwH"></label>
    <label>Precio del kWh ($) <input type="number" min="0" step="10" value="900" id="pwK"></label></div>
   <p class="pw-out" id="pwOut"></p>
   <p class="small">El precio del kWh es un valor aproximado: cámbialo por el de tu recibo de luz (depende de la ciudad y el estrato). No incluye el monitor.</p>`;
  {const v=pp.querySelector('.verdict');if(v)v.after(box);else pp.prepend(box)}
  const calc=()=>{const h=+document.getElementById('pwH').value||0,k=+document.getElementById('pwK').value||0,kwh=game/1000*h*30,c=Math.round(kwh*k);
    document.getElementById('pwOut').innerHTML=`≈ <b>${kwh.toFixed(1).replace('.',',')} kWh al mes</b> · <b>$${c.toLocaleString('es-CO')}</b> al mes en luz`;
    try{localStorage.setItem('pw-h',h);localStorage.setItem('pw-k',k)}catch(e){}};
  try{const h=localStorage.getItem('pw-h'),k=localStorage.getItem('pw-k');if(h)document.getElementById('pwH').value=h;if(k)document.getElementById('pwK').value=k}catch(e){}
  box.querySelectorAll('input').forEach(i=>i.addEventListener('input',calc));calc()})();

