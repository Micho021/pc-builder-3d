// ══ ORDEN DE LA INTERFAZ: 4 botones a la vista y el resto en «Explorar»; 3 pestañas; tarjetas que se expanden al tocarlas; aviso de uso que se va solo
(()=>{const view=document.getElementById('view'),tb=document.querySelector('.toolbar'),bR=document.getElementById('bReset');
  // ── barra del modelo
  if(view&&tb&&bR){
    const G=[['Ver',['bPanel','bRoom','bDims','bAir','bConn','bTv']],['Recorridos',['bTour','bAsm','bDet']],['Compartir',['bShot']],['Ajustes',['bRgb','rgbColor']]];
    const xb=document.createElement('button');xb.className='tb xp-btn';xb.id='bExplore';xb.type='button';xb.setAttribute('aria-expanded','false');xb.setAttribute('aria-controls','xpMenu');xb.innerHTML='Explorar <span aria-hidden="true">▾</span>';
    tb.insertBefore(xb,bR);
    const menu=document.createElement('div');menu.className='xp-menu';menu.id='xpMenu';menu.hidden=true;menu.setAttribute('role','group');menu.setAttribute('aria-label','Más opciones del modelo');view.appendChild(menu);
    const secs=G.map(([n])=>{const s=document.createElement('section');s.innerHTML='<h4>'+n+'</h4><div class="xp-row"></div>';menu.appendChild(s);return s});
    function collect(){G.forEach(([n,ids],i)=>{const row=secs[i].querySelector('.xp-row');ids.forEach(id=>{const b=document.getElementById(id);if(b&&!row.contains(b))row.appendChild(b)});secs[i].hidden=!row.children.length})}
    collect();setTimeout(collect,0);setTimeout(collect,600);
    // el orden visible: Calidad, Etiquetas, Despiece, Explorar, Centrar vista (la calidad va primero: en un celular es lo primero que se cambia)
    ['bQual','bLabels','bExplode'].forEach(id=>{const b=document.getElementById(id);if(b)tb.insertBefore(b,xb)});
    const open=v=>{menu.hidden=!v;xb.setAttribute('aria-expanded',String(v));xb.setAttribute('aria-pressed',String(v))};
    xb.onclick=e=>{e.stopPropagation();collect();open(menu.hidden)};
    // acciones que abren algo cierran el menú; los interruptores (vidrio, medidas, calidad…) lo dejan abierto
    menu.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&['bTour','bAsm','bDet','bShot','bConn'].includes(b.id))open(false)});
    document.addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==xb&&!xb.contains(e.target))open(false)});
    addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){open(false);xb.focus()}})}
  // ── pestañas: los periféricos pasan a «Piezas» (debajo del computador)
  const tPer=document.getElementById('tabPer'),pPer=document.getElementById('panelPer'),pParts=document.getElementById('panelParts');
  if(tPer&&pPer&&pParts){pPer.id='perSection';pPer.removeAttribute('role');pPer.classList.remove('tpanel');pPer.hidden=false;pPer.classList.add('per-sec');
    const dummy=document.createElement('div');dummy.id='panelPer';dummy.hidden=true;document.body.appendChild(dummy);   // el cambio de pestañas lo sigue buscando
    const h=document.createElement('h3');h.className='per-h';h.textContent='Periféricos';pPer.prepend(h);pParts.appendChild(pPer);tPer.hidden=true}
  // ── aviso de uso: aparece la primera vez y se va solo
  const hint=document.querySelector('.hint');if(hint){let seen=false;try{seen=localStorage.getItem('hint-seen')==='1'}catch(e){}
    if(seen)hint.classList.add('gone');else{setTimeout(()=>hint.classList.add('gone'),7000);try{localStorage.setItem('hint-seen','1')}catch(e){}}
    view&&view.addEventListener('pointerdown',()=>hint.classList.add('gone'),{once:true})}
})();
