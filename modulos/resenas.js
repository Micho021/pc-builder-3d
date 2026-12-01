// ══ RESEÑAS (control de calidad de la skill): «q» = {tipo:'ok'|'info'|'alerta', texto, fuentes:[[nombre,url],…]} — reseñas y relación precio-rendimiento, siempre con fuente
function revisionHTML(q){if(!q||!q.texto)return '';const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const f=(q.fuentes||[]).map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join(' · ');
  return `<p class="rev rev-${q.tipo||'info'}"><b>${q.tipo==='alerta'?'Ojo:':q.tipo==='ok'?'Reseñas:':'Para tener en cuenta:'}</b> ${q.texto}${f?' · '+f:''}</p>`}
