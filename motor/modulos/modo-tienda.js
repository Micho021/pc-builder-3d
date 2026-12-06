// ══ MODO TIENDA: la página con la marca de una tienda (logo, nombre, color y contacto) y su cotización en PDF.
//    Los datos los pone generar.mjs --tienda <tienda> desde tiendas/<tienda>/perfil.json; sin eso, TIENDA queda null y no pasa nada.
const TIENDA=null;
const IDIOMA='es';   // generar.mjs --idioma lo cambia; sirve para las fechas y para el atributo lang de la página
try{document.documentElement.lang=IDIOMA}catch(e){}
(()=>{if(!TIENDA)return;const T=TIENDA,aside=document.querySelector('aside');if(!aside)return;
  const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fechaTxt=iso=>{if(!iso)return'';const [y,m,d]=iso.split('-').map(Number);return new Date(Date.UTC(y,m-1,d)).toLocaleDateString(IDIOMA,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})};
  // mismo formato que el resto de la página (fmt de la plantilla; en otro país datos-lib cambia es-CO por su locale y conserva los centavos)
  const money=n=>typeof fmt==='function'?fmt(Math.round(n*100)/100):'$'+Math.round(n).toLocaleString('es-CO');
  // color de la marca y un texto que se lea encima (negro o blanco, el de más contraste)
  const hex=/^#?[0-9a-f]{6}$/i.test(T.color||'')?('#'+T.color.replace('#','')):'#2f62c9';
  const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  const sobre=(1.05/(lum(hex)+.05))>((lum(hex)+.05)/.05)?'#ffffff':'#111111';
  const st=document.createElement('style');st.textContent=`
.tienda-bar{display:flex;align-items:center;gap:12px;padding:10px 12px;margin:0 0 12px;border-radius:12px;background:${hex};color:${sobre}}
.tienda-bar img{max-height:40px;max-width:120px;object-fit:contain;background:#fff;border-radius:8px;padding:3px}
.tienda-bar b{display:block;font-family:var(--display);font-size:16px;line-height:1.2}.tienda-bar small{opacity:.85;font-size:12px}
.tienda-cot{border:1.5px solid ${hex};border-radius:12px;padding:10px 12px;margin:10px 0}
.tienda-cot p{margin:0 0 6px;font-size:13px}.tienda-cot .tienda-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.tienda-cot .tienda-pri{background:${hex};color:${sobre};border-color:${hex};font-weight:700}
.tienda-cot .tienda-msg{font-size:12px;color:var(--muted);margin:6px 0 0}
.tienda-cot{border-width:2px;padding:14px;box-shadow:0 6px 22px rgba(0,0,0,.12)}
.tienda-cot .tc-cab{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap}
.tienda-cot .tc-num{font-size:12px;color:var(--muted);letter-spacing:.02em}.tienda-cot .tc-num b{display:block;font-size:15px;color:var(--fg);letter-spacing:0}
.tienda-cot .tc-chip{font-size:12px;font-weight:700;padding:4px 9px;border-radius:999px;background:color-mix(in srgb,${hex} 16%,transparent);border:1px solid ${hex};white-space:nowrap}
.tienda-cot .tc-chip.vencida{background:rgba(220,60,60,.14);border-color:#d64545;color:#d64545}
.tienda-cot .tc-total{margin:12px 0 4px;font-size:13px;color:var(--muted)}.tienda-cot .tc-total b{display:block;font-family:var(--display);font-size:30px;line-height:1.1;color:var(--price)}
.tienda-cot ul{list-style:none;margin:10px 0 0;padding:10px 0 0;border-top:1px solid var(--line,rgba(128,128,128,.25));display:grid;gap:6px}
.tienda-cot li{font-size:13px;display:grid;grid-template-columns:18px 1fr;gap:6px;align-items:start}.tienda-cot li i{font-style:normal;color:${hex};font-weight:800}
.tienda-cot li span b{font-weight:700}
.tienda-cot .tienda-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.tienda-cot .tienda-btns .tienda-pri{grid-column:1/-1;font-size:15px;padding:12px}
.tienda-cot .tc-aviso{font-size:13px;margin:10px 0 0;padding:8px 10px;border-radius:8px;background:rgba(220,60,60,.12);border:1px solid #d64545}
.tienda-movil{display:none}
@media (max-width:760px){.tienda-movil{position:fixed;left:8px;right:8px;bottom:8px;z-index:25;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 8px 8px 14px;border-radius:14px;background:${hex};color:${sobre};box-shadow:0 8px 24px rgba(0,0,0,.35)}
 .tienda-movil small{display:block;font-size:11px;opacity:.85}.tienda-movil b{font-size:17px}
 .tienda-movil button{border:0;border-radius:10px;padding:10px 14px;font-weight:800;background:${sobre};color:${hex};font-size:14px}
 body.tienda-con-barra{padding-bottom:76px}}`;document.head.appendChild(st);
  // funciones que la tienda no quiere mostrar (perfil.json «Funciones ocultas» o generar.mjs --ocultar). Se ocultan con estilos, sin borrar nada,
  // para que el resto del código siga encontrando sus elementos; «Pregúntale a Claude» tampoco recibe esos datos (ver preguntale-a-claude-chat.js).
  const OC=new Set(T.ocultar||[]);
  if(OC.size){const Q={passmark:'#panelPerf>:not(.pw)',consumo:'#panelPerf>.pw',resenas:'.rev','pregunta-claude':'.ask',
      compatibilidad:'#panelComp>:not(#bootGuide):not(.desk)',encendido:'#bootGuide',escritorio:'.desk','lista-compras':'.buy-box',
      habitacion:'#bRoom',medidas:'#bDims','flujo-aire':'#bAir',conexiones:'#bConn',recorrido:'#bTour',ensamblado:'#bAsm,#detAsm,#asmMode',detalle:'#bDet',foto:'#bShot',rgb:'#bRgb,#rgbColor'};
    const sel=[...OC].map(k=>Q[k]).filter(Boolean);
    if(OC.has('passmark')&&OC.has('consumo'))sel.push('#tabPerf');
    if(OC.has('compatibilidad')&&OC.has('encendido')&&OC.has('escritorio'))sel.push('#tabComp');
    const so=document.createElement('style');so.id='tienda-ocultar';so.textContent=sel.join(',')+'{display:none!important}';document.head.appendChild(so);
    // en «Explorar», un grupo que se quedó sin botones visibles no muestra su título
    const vacias=()=>document.querySelectorAll('.xp-menu section').forEach(s=>{if(![...s.querySelectorAll('.xp-row>*')].some(e=>getComputedStyle(e).display!=='none'))s.hidden=true});
    document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#bExplore'))setTimeout(vacias,0)},true);
    addEventListener('load',()=>setTimeout(()=>{vacias();if(OC.has('habitacion')&&typeof HAB!=='undefined'&&HAB.activa)HAB.poner(false,false)},900))}
  document.title=(T.nombre?T.nombre+' · ':'')+document.title;
  // barra con la marca
  const bar=document.createElement('div');bar.className='tienda-bar';
  bar.innerHTML=(T.logo?`<img src="${esc(T.logo)}" alt="${esc(T.nombre)}">`:'')+`<div><b>${esc(T.nombre)}</b><small>${esc([T.ciudad,T.pais].filter(Boolean).join(', '))}</small></div>`;
  aside.insertBefore(bar,aside.firstChild);
  // piezas que cuentan (las mismas reglas que la lista de compras: periféricos encendidos)
  const items=()=>PARTS.filter(p=>p.name&&p.price>0&&p.on!==false&&p.cat!=='hide'&&(p.cat!=='per'||typeof enabled==='undefined'||enabled[p.id]!==false));
  const total=()=>items().reduce((a,p)=>a+p.price,0);
  const titulo=(document.querySelector('aside h1')||{}).textContent||'Computador';
  const C=T.cotizacion||{};
  // caja de la cotización
  const box=document.createElement('section');box.className='tienda-cot';box.setAttribute('aria-label','Cotización');
  // días que le quedan a la cotización (por fecha local del cliente); vencida = pedir una actualizada
  const diasQuedan=(()=>{if(!C.validaHasta)return null;const [y,m,d]=C.validaHasta.split('-').map(Number),h=new Date();return Math.round((Date.UTC(y,m-1,d)-Date.UTC(h.getFullYear(),h.getMonth(),h.getDate()))/864e5)})();
  const vencida=diasQuedan!==null&&diasQuedan<0;
  const chip=diasQuedan===null?'':vencida?`<span class="tc-chip vencida">Venció el ${esc(fechaTxt(C.validaHasta))}</span>`:diasQuedan===0?'<span class="tc-chip">Válida solo hoy</span>':diasQuedan===1?'<span class="tc-chip">Válida hasta mañana</span>':`<span class="tc-chip">Válida ${diasQuedan} días más</span>`;
  const cond=[[T.formasPago,`<b>Formas de pago:</b> ${esc(T.formasPago)}`],[T.garantia,`<b>Garantía:</b> ${esc(T.garantia)}`],[T.armado,`<b>Armado y envío:</b> ${esc(T.armado)}`],
    [C.validaHasta&&!vencida,`<b>Precios válidos hasta el ${esc(fechaTxt(C.validaHasta))}</b>`]].filter(x=>x[0]).map(x=>`<li><i aria-hidden="true">✓</i><span>${x[1]}</span></li>`).join('');
  box.innerHTML=`<div class="tc-cab"><div class="tc-num">Cotización · ${esc(fechaTxt(C.fecha))}<b>${esc(C.numero)}</b></div>${chip}</div>`+
    `<p class="tc-total">Total de esta cotización<b class="tc-valor">${money(total())}</b></p>`+
    (vencida?`<p class="tc-aviso">Esta cotización ya venció: los precios pueden haber cambiado. Pídele a ${esc(T.nombre||'la tienda')} una actualizada.</p>`:'')+
    (cond?`<ul>${cond}</ul>`:'')+
    `<div class="tienda-btns">${T.whatsapp?`<button class="tb tienda-pri" id="tdWa">${vencida?'Pedir la cotización actualizada por WhatsApp':'Pedir esta cotización por WhatsApp'}</button>`:''}${T.correo?'<button class="tb'+(T.whatsapp?'':' tienda-pri')+'" id="tdMail">Escribir por correo</button>':''}<button class="tb" id="tdPdf">Descargar PDF</button></div><p class="tienda-msg" aria-live="polite"></p>`;
  const subs=document.getElementById('subs');(subs&&subs.parentNode===aside?subs:bar).insertAdjacentElement('afterend',box);
  const msg=box.querySelector('.tienda-msg');
  const texto=()=>vencida?`Hola, quiero una versión actualizada de la cotización ${C.numero||''} (${titulo.trim()}).`:`Hola, quiero pedir la cotización ${C.numero||''} (${titulo.trim()}): total ${money(total())}.`;
  // en el celular: barra fija abajo con el total y el botón para pedirla
  const movil=document.createElement('div');movil.className='tienda-movil';
  movil.innerHTML=`<div><small>${esc(T.nombre||'')}</small><b class="tc-valor">${money(total())}</b></div><button type="button">${T.whatsapp?'Pedir por WhatsApp':'Ver cotización'}</button>`;
  document.body.appendChild(movil);document.body.classList.add('tienda-con-barra');
  movil.querySelector('button').onclick=()=>{const b=box.querySelector('#tdWa');if(b)b.click();else box.scrollIntoView({behavior:'smooth',block:'center'})};
  // el total cambia si se apagan periféricos o se elige otra forma de pago: se actualiza después de cada clic o cambio
  const refrescar=()=>setTimeout(()=>{const t=money(total());document.querySelectorAll('.tc-valor').forEach(e=>{if(e.textContent!==t)e.textContent=t})},60);
  document.addEventListener('click',refrescar,true);document.addEventListener('change',refrescar,true);
  const abrir=u=>{const w=window.open(u,'_blank','noopener');if(!w)location.href=u};
  const bWa=box.querySelector('#tdWa');if(bWa)bWa.onclick=()=>abrir('https://wa.me/'+T.whatsapp+'?text='+encodeURIComponent(texto()));
  const bMa=box.querySelector('#tdMail');if(bMa)bMa.onclick=()=>abrir('mailto:'+T.correo+'?subject='+encodeURIComponent('Cotización '+(C.numero||''))+'&body='+encodeURIComponent(texto()));

  // ── PDF (A4, Helvetica con codificación WinAnsi, imágenes JPEG): sin librerías
  const WIN={'€':128,'‚':130,'„':132,'…':133,'ˆ':136,'‰':137,'‹':139,'‘':145,'’':146,'“':147,'”':148,'•':149,'–':150,'—':151,'˜':152,'™':153,'›':155};
  const enc=s=>{let o='';for(const ch of String(s).replace(/″/g,'"').replace(/≈/g,'~').replace(/[  ]/g,' ')){let c=ch.charCodeAt(0);if(WIN[ch])c=WIN[ch];else if(c>255||(c>=128&&c<160))c=63;
    const b=String.fromCharCode(c);o+=b==='('||b===')'||b==='\\'?'\\'+b:b}return o};
  const mctx=document.createElement('canvas').getContext('2d');
  const ancho=(s,pt,bold)=>{mctx.font=(bold?'bold ':'')+pt+'px Helvetica, Arial, sans-serif';return mctx.measureText(String(s)).width};
  const partir=(s,pt,max,bold)=>{const out=[];let cur='';for(const w of String(s).split(' ')){const t=cur?cur+' '+w:w;if(ancho(t,pt,bold)>max&&cur){out.push(cur);cur=w}else cur=t}if(cur)out.push(cur);return out};
  const rgb=h=>[1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(' ');
  const jpeg=(src,w,h,fondo)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=fondo||'#fff';g.fillRect(0,0,w,h);g.drawImage(src,0,0,w,h);
    const b=atob(c.toDataURL('image/jpeg',.88).split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return {w,h,u}};
  const cargar=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();if(!/^data:/.test(src))i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
  function captura(){const bg=scene.background;try{scene.background=new THREE.Color(0xe9edf2).convertSRGBToLinear();renderer.render(scene,camera);const c=renderer.domElement,k=Math.min(1,1400/c.width);const s=document.createElement('canvas');s.width=Math.round(c.width*k);s.height=Math.round(c.height*k);
      s.getContext('2d').drawImage(c,0,0,s.width,s.height);return jpeg(s,s.width,s.height,'#ffffff')}catch(e){return null}finally{scene.background=bg;try{renderer.render(scene,camera)}catch(e){}}}
  async function pdf(){
    const W=595,H=842,M=40,pages=[];let ops=[],y=0;
    const nueva=()=>{ops=[];pages.push(ops);y=H-M};
    const txt=(s,x,yy,pt,bold,col='#111111',der=false)=>{const w=der?ancho(s,pt,bold):0;ops.push(`BT /${bold?'F2':'F1'} ${pt} Tf ${rgb(col)} rg ${(x-w).toFixed(1)} ${yy.toFixed(1)} Td (${enc(s)}) Tj ET`)};
    const rect=(x,yy,w,h,col)=>ops.push(`${rgb(col)} rg ${x} ${yy.toFixed(1)} ${w} ${h.toFixed(1)} re f`);
    const linea=(yy)=>ops.push(`0.8 0.8 0.8 RG 0.5 w ${M} ${yy.toFixed(1)} m ${W-M} ${yy.toFixed(1)} l S`);
    const espacio=h=>{if(y-h<48)nueva()};   // el pie va en y = 22–34
    const imgs=[];const logoImg=await cargar(T.logo);let logo=null;
    if(logoImg){const k=Math.min(110/logoImg.width,44/logoImg.height,1);try{logo=jpeg(logoImg,Math.max(1,Math.round(logoImg.width*k*3)),Math.max(1,Math.round(logoImg.height*k*3)));logo.pw=logoImg.width*k;logo.ph=logoImg.height*k;imgs.push(logo)}catch(e){logo=null}}
    const foto=captura();if(foto)imgs.push(foto);
    nueva();
    // encabezado con el color de la marca
    rect(0,H-90,W,90,hex);let tx=M;
    if(logo){rect(M-4,H-45-logo.ph/2-4,logo.pw+8,logo.ph+8,'#ffffff');ops.push(`q ${logo.pw.toFixed(1)} 0 0 ${logo.ph.toFixed(1)} ${M} ${(H-45-logo.ph/2).toFixed(1)} cm /Im0 Do Q`);tx=M+logo.pw+18}
    txt(T.nombre||'',tx,H-42,18,true,sobre);
    txt([T.ciudad,T.pais].filter(Boolean).join(', '),tx,H-58,9,false,sobre);
    txt([T.whatsapp?'WhatsApp +'+T.whatsapp:'',T.correo,T.web].filter(Boolean).join('   ·   '),tx,H-72,9,false,sobre);
    y=H-120;txt('Cotización '+(C.numero||''),M,y,15,true);txt('Fecha: '+fechaTxt(C.fecha),W-M,y,9,false,'#444444',true);y-=14;
    if(C.validaHasta){txt('Válida hasta el '+fechaTxt(C.validaHasta),W-M,y,9,true,'#444444',true)}
    for(const l of partir(titulo.trim(),11,W-2*M-170)){txt(l,M,y,11,false,'#333333');y-=14}
    y-=6;
    if(foto){const w=W-2*M,h=Math.min(200,w*foto.h/foto.w),w2=h*foto.w/foto.h;y-=h;ops.push(`q ${w2.toFixed(1)} 0 0 ${h.toFixed(1)} ${(M+(w-w2)/2).toFixed(1)} ${y.toFixed(1)} cm /Im${logo?1:0} Do Q`);y-=8;txt('Vista del equipo en 3D (modelo de referencia).',M,y,8,false,'#666666');y-=18}
    // tabla
    const fila=(a,b,bold,fondo)=>{const L=partir(a,10,W-2*M-120,bold),h=L.length*13+6;espacio(h);if(fondo)rect(M,y-h+9,W-2*M,h,fondo);L.forEach((l,i)=>txt(l,M+6,y-i*13,10,bold));if(b)txt(b,W-M-6,y,10,bold,'#111111',true);y-=h;linea(y+8)};
    fila('Producto','Precio',true,'#eeeeee');
    const lista=items(),grupo=c=>lista.filter(p=>c==='per'?p.cat==='per':p.cat!=='per');
    for(const [c,t] of [['pc','Computador'],['per','Periféricos']]){const g=grupo(c);if(!g.length)continue;espacio(20);txt(t,M,y,9,true,hex);y-=14;g.forEach(p=>fila(p.name,money(p.price)))}
    y-=4;fila('Total',money(total()),true,'#eeeeee');
    if(lista.some(p=>p.pt&&p.pt!==p.price))txt('Hay precios distintos según la forma de pago: este total corresponde a la forma de pago elegida en la página.',M,(y-=4,y),8,false,'#555555'),y-=14;
    // condiciones
    y-=10;const notas=[T.formasPago&&('Formas de pago: '+T.formasPago),T.garantia&&('Garantía: '+T.garantia),T.armado&&('Armado y envío: '+T.armado),
      C.validaHasta&&('Precios válidos hasta el '+fechaTxt(C.validaHasta)+', según '+(T.nombre||'la tienda')+'.'),
      T.catalogoActualizado&&('Precios y existencias del catálogo de '+(T.nombre||'la tienda')+' actualizado el '+fechaTxt(T.catalogoActualizado)+'.')].filter(Boolean);
    // condiciones en un recuadro con borde del color de la marca
    {const L=notas.flatMap(n=>partir(n,9,W-2*M-24));if(L.length){const h=L.length*13+30;espacio(h);
      ops.push(`${rgb(hex)} RG 1.2 w ${M} ${(y-h+12).toFixed(1)} ${W-2*M} ${h.toFixed(1)} re S`);txt('Condiciones',M+12,y-4,10,true,hex);y-=20;
      for(const l of L){txt(l,M+12,y,9,false,'#333333');y-=13}y-=12}}
    // pie de cada hoja: contacto de la tienda y número de página
    const pie=[T.nombre,T.whatsapp?'WhatsApp +'+T.whatsapp:'',T.correo].filter(Boolean).join('   ·   ');
    pages.forEach((p,i)=>{ops=p;ops.push(`0.85 0.85 0.85 RG 0.5 w ${M} 34 m ${W-M} 34 l S`);txt(pie,M,22,8,false,'#666666');txt(`Página ${i+1} de ${pages.length}`,W-M,22,8,false,'#666666',true)});
    // armar el archivo
    const parts=[],offs=[];let len=0;const add=x=>{const u=typeof x==='string'?Uint8Array.from(x,ch=>ch.charCodeAt(0)&255):x;parts.push(u);len+=u.length};
    const obj=(n,body,stream)=>{offs[n]=len;if(stream){add(`${n} 0 obj\n${body}\nstream\n`);add(stream);add('\nendstream\nendobj\n')}else add(`${n} 0 obj\n${body}\nendobj\n`)};
    add('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
    const nImg=imgs.length,firstPage=5+nImg,kids=pages.map((_,i)=>`${firstPage+i*2} 0 R`).join(' ');
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`);
    obj(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');obj(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    imgs.forEach((im,i)=>obj(5+i,`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.u.length} >>`,im.u));
    const xo=imgs.map((_,i)=>`/Im${i} ${5+i} 0 R`).join(' ');
    pages.forEach((p,i)=>{const n=firstPage+i*2,cs=p.join('\n');obj(n,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << ${xo} >> >> /Contents ${n+1} 0 R >>`);
      obj(n+1,`<< /Length ${cs.length} >>`,Uint8Array.from(cs,ch=>ch.charCodeAt(0)&255))});
    const nObj=firstPage+pages.length*2,xref=len;let x=`xref\n0 ${nObj}\n0000000000 65535 f \n`;for(let i=1;i<nObj;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
    add(x+`trailer\n<< /Size ${nObj} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return new Blob(parts,{type:'application/pdf'});
  }
  // descarga: por el visor de artefactos si lo permite; si no, enlace directo
  let dl=null;const cl=(()=>{try{return window.parent.claude||window.claude}catch(e){return window.claude}})();
  if(cl&&cl.use)cl.use('downloads').then(d=>{dl=d}).catch(()=>{});
  const nombre=()=>('cotizacion-'+(C.numero||'pc')).replace(/[^\w.-]+/g,'-')+'.pdf';
  box.querySelector('#tdPdf').onclick=async()=>{msg.textContent='Preparando el PDF…';
    try{const b=await pdf();window.__ultimoPDF=b;
      if(dl){await dl.save({filename:nombre(),data:b});msg.textContent='Cotización guardada.';return}
      const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=nombre();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msg.textContent='Cotización descargada.'}
    catch(e){msg.textContent=e&&e.code==='declined'?'Descarga cancelada.':'No se pudo crear el PDF aquí.'}};
  window.__cotizacionPDF=pdf;   // para las pruebas
})();
