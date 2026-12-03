// Aplica a los JSON el informe de precios-revisar.mjs: solo las piezas cuya página se pudo leer.
//   · precio: el de la página (por unidad × cantidad en «2 × …»); se corrige el mismo número dentro de la descripción
//   · existencias: el texto de la página de hoy; si la tienda dice «agotado», se dice así
//   · cada pieza revisada lleva «consultado el D mes AAAA» (lo lee el indicador de antigüedad de cada precio)
//   · el total de la opción aclara si todas o solo algunas piezas se revisaron ese día
// Uso: node herramientas/precios-aplicar.mjs refs/precios-revision-2026-11-27.json
import fs from 'fs';
const R = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const [y, m, d] = R.consultado.split('-'), MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'][+m - 1];
const marca = `consultado el ${+d} ${MES} ${y}`, fechaCorta = `${d}/${m}/${y}`;
const f = n => '$' + n.toLocaleString('es-CO');
const cambios = [], porOpcion = {};
for (const x of R.filas) {
  const file = `builds/opcion-${x.opcion}.json`, D = porOpcion[x.opcion] || (porOpcion[x.opcion] = JSON.parse(fs.readFileSync(file, 'utf8')));
  const p = D.piezas.find(q => q.id === x.id && q.url === x.pagina); if (!p) continue;
  D._total = (D._total || 0) + 1;
  if (x.hoy.error) continue;
  // dos precios distintos en la misma página: no se aplica nada (se revisa a mano, con el carrito si hace falta)
  if (x.hoy.dudoso) { cambios.push(`SIN APLICAR · opción ${x.opcion} · ${p.name}: ${x.hoy.dudoso}`); continue; }
  D._ok = (D._ok || 0) + 1;
  const nuevo = x.hoy.precioTotal || x.hoy.precio;
  if (nuevo && nuevo !== p.price) {
    const q = x.hoy.cantidad || 1, viejoU = p.price / q;
    if (q > 1 && p.d.includes(f(viejoU))) p.d = p.d.split(f(viejoU)).join(f(x.hoy.precio));
    cambios.push(`opción ${x.opcion} · ${p.name}: ${f(p.price)} → ${f(nuevo)}`);
    p.price = nuevo;
  }
  // existencias de hoy: reemplazan la primera frase si era de existencias; «agotado» se dice claro
  const st = (p.st || '').replace(/ · consultado el \d+ \w+ \d{4}$/, ''), partes = st.split(' · ');
  const esExist = s => /disponible|existencias|agotad|entrega inmediata|preventa|reserva/i.test(s);
  let hoyTxt = x.hoy.existencias;
  if (!hoyTxt && x.hoy.disponible === 'no') hoyTxt = 'Agotado según la tienda (schema.org: sin existencias)';   // sin texto de existencias pero la página dice agotado: no dejar el texto viejo con fecha nueva
  if (hoyTxt && /agotad/i.test(hoyTxt)) hoyTxt = 'Agotado según la tienda' + (/whatsapp/i.test(hoyTxt) ? ' (dice: confirmar precio y existencias por WhatsApp)' : '');
  if (hoyTxt) { if (esExist(partes[0]) && !/preventa/i.test(partes[0])) partes[0] = hoyTxt; else partes.unshift(hoyTxt); }
  p.st = partes.filter(Boolean).join(' · ') + ' · ' + marca;
}
// nota de la opción 3 que compara con la gráfica de la opción 2
{ const D3 = porOpcion[3], D2 = porOpcion[2]; const g2 = D2 && D2.piezas.find(p => p.id === 'gpu');
  if (D3 && g2) D3.notas.forEach(n => n.puntos = n.puntos.map(t => t.replace(/Así se ahorran \$[\d.]+ frente a la opción 2\./, `Así se ahorran ${f(g2.price)} frente a la opción 2.`))); }
for (const [n, D] of Object.entries(porOpcion)) {
  if (D._ok) { const todos = D._ok === D._total;
    if (todos) { D.preciosConsultados = R.consultado; if (!D.totalTexto.includes('{fecha}') || /algunos revisados|lista de precios/.test(D.totalTexto)) D.totalTexto = 'Total con precios y existencias revisados el {fecha}'; }   // un texto propio con {fecha} (otra moneda, envío…) se conserva
    else if (!D.totalTexto.includes('revisad')) D.totalTexto += ` · algunos revisados el ${fechaCorta}`; }
  delete D._ok; delete D._total;
  fs.writeFileSync(`builds/opcion-${n}.json`, JSON.stringify(D, null, 1) + '\n');
}
console.log(cambios.length ? 'Precios cambiados:\n  ' + cambios.join('\n  ') : 'Sin cambios de precio');
