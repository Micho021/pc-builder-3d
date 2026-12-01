// ══ ETIQUETAS QUE NO SE TAPAN: se ubican de la más cercana a la más lejana (la pieza elegida primero); si una choca con otra
//    ya ubicada, se corre una fila arriba o abajo; si tampoco cabe, se oculta hasta que la cámara la deje ver
function placeAll(items){const W=view.clientWidth,H=view.clientHeight,hechos=[];
  const L=items.map(([el,p,sel])=>{tmp.copy(p).project(camera);return{el,sel,x:(tmp.x*.5+.5)*W,y:(-tmp.y*.5+.5)*H,z:tmp.z}})
    .sort((a,b)=>(b.sel-a.sel)||(a.z-b.z));
  for(const o of L){const el=o.el;
    if(o.z>1||!labelsOn&&!o.sel){el.style.display='none';continue}
    if(el.style.display==='none'||!el._w||el._t!==el.textContent){el.style.display='';el._w=el.offsetWidth||80;el._h=el.offsetHeight||20;el._t=el.textContent}
    const w=el._w+6,h=el._h+4;let dy=null;
    for(const d of [0,-h,h]){const r={x0:o.x-w/2,x1:o.x+w/2,y0:o.y+d-h/2,y1:o.y+d+h/2};if(!hechos.some(q=>r.x0<q.x1&&r.x1>q.x0&&r.y0<q.y1&&r.y1>q.y0)){dy=d;hechos.push(r);break}}
    if(dy===null&&!o.sel){el.style.display='none';continue}
    el.style.display='';el.style.transform=`translate(${o.x}px,${o.y+(dy||0)}px) translate(-50%,-50%)`}}
