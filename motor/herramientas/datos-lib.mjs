// Escribe en el texto de una página los datos de su JSON (builds/opcion-N.json). Lo usa generar.mjs (datos-aplicar.mjs, ya sin uso, quedó en historial/).
// El JSON es la fuente: lo que diga ahí reemplaza lo que traiga la página o la plantilla.
import fs from 'fs';
import path from 'path';

// ── seguridad: los textos de las tiendas (nombres, descripciones, existencias, perfil del modo tienda) entran a la página.
// Se les quitan < y > (se cambian por ‹ ›) para que no puedan meter HTML ni código, y los enlaces deben ser http(s).
// Excepción: «notas» y «pie», que los escribe Claude y llevan <b> a propósito.
export const sinHtml = t => typeof t === 'string' ? t.replace(/</g, '‹').replace(/>/g, '›') : t;
export function limpiar(o, saltar = []) {
  if (typeof o === 'string') return sinHtml(o);
  if (Array.isArray(o)) return o.map(x => limpiar(x));
  if (o && typeof o === 'object') { const r = {}; for (const k in o) r[k] = saltar.includes(k) ? o[k] : limpiar(o[k]); return r; }
  return o;
}
export function revisarEnlaces(o, donde = '') {
  if (Array.isArray(o)) return o.forEach((x, i) => revisarEnlaces(x, donde + '[' + i + ']'));
  if (!o || typeof o !== 'object') return;
  for (const k in o) {
    const v = o[k], aqui = donde + '.' + k;
    if (['url', 'u', 'src', 'web'].includes(k) && typeof v === 'string' && v && !/^https?:\/\//i.test(v)) throw new Error('Enlace no válido en ' + aqui + ': ' + v.slice(0, 80));
    if (k === 'src' && Array.isArray(v)) v.forEach((x, i) => { if (typeof x === 'string' && /^\s*(javascript|data|vbscript|file):/i.test(x)) throw new Error('Enlace no válido en ' + aqui + '[' + i + ']: ' + x.slice(0, 80)); });
    revisarEnlaces(v, aqui);
  }
}
// JSON que va dentro de un <script>: sin «<» para que un texto con «</script>» no pueda cerrar el script
const js = o => JSON.stringify(o).replace(/</g, '\\u003c');

export const leerBuild = N => JSON.parse(fs.readFileSync(`builds/opcion-${N}.json`, 'utf8'));

// Catálogo para «cambiar una pieza»: todas las piezas de las opciones 1–7 con los datos que ya están en cada JSON
// (socket, tipo de RAM, largo de la gráfica, consumo, PassMark, largo máximo de gráfica del gabinete). Nada nuevo: solo se reúne.
export function catalogo(propia) {   // propia: número de la opción que se arma, si está fuera de 1–8 (sus piezas también entran)
  const PM = JSON.parse(fs.readFileSync('datos/passmark.json', 'utf8')), GAB = JSON.parse(fs.readFileSync('datos/gabinetes.json', 'utf8'));
  const out = [], vistos = new Set();
  const ops = [1, 2, 3, 4, 5, 6, 7, 8]; if (propia && !ops.includes(+propia)) ops.push(+propia);
  for (const n of ops) {
    if (!fs.existsSync(`builds/opcion-${n}.json`)) continue;   // en el repositorio público puede no estar
    const D = leerBuild(n), d = D.detalle || {}, C = D.consumo || {}, R = D.rendimiento || {};
    const texto = JSON.stringify(D);
    for (const p of D.piezas) {
      if (!p.name || !p.price) continue;
      const a = {};
      if (p.id === 'cpu') { a.am5 = !!(d.cpu && d.cpu.am5); a.socket = d.cpu && d.cpu.intel ? 'LGA1700' : a.am5 ? 'AM5' : 'AM4'; a.disipador = !!(d.cpu && (d.cpu.wraith || d.cpu.laminar)); a.w = C.cpu; const c = PM.cpu[R.cpu]; if (c) { a.cpuMark = c.m; a.single = c.s; }
        a.igpu = /gráficos integrados/i.test(p.name) ? true : /sin video integrado|no tiene gráficos integrados/i.test(texto) ? false : null;
        if (R.gpu === 'igpu' && PM.gpu.igpu) a.igpuG3D = PM.gpu.igpu.v; }
      if (p.id === 'mb' && d.mb) { a.am5 = !!d.mb.am5; a.socket = d.mb.intel ? 'LGA1700' : a.am5 ? 'AM5' : 'AM4';
        // memoria de la board: AMD AM5 = DDR5 y AM4 = DDR4; en Intel hay de las dos, así que se lee del nombre o la descripción
        { const t = p.name + ' ' + (p.d || ''); a.ddr5 = d.mb.ddr5 != null ? !!d.mb.ddr5 : !d.mb.intel ? a.am5 : /DDR5/i.test(t) && !/DDR4/i.test(t) ? true : /DDR4/i.test(t) && !/DDR5/i.test(t) ? false : null; } a.formato = d.mb.H >= 300 ? 'ATX' : 'Micro-ATX'; }
      if (p.id === 'ram') a.ddr5 = !!(d.ram && d.ram.ddr5);
      if (p.id === 'gpu') { if (d.gpu) a.largo = d.gpu.L; a.w = C.gpu; const g = PM.gpu[R.gpu]; if (g) a.g3d = g.v; }
      if (p.id === 'psu') a.w = C.psu;
      if (p.id === 'case') { // largo máximo de gráfica: de la revisión de compatibilidad que habla de la gráfica (cita su ficha)
        for (const c of D.compatibilidad || []) { if (!/gráfica/i.test(c.t + c.d)) continue; const m = c.d.match(/admite (?:gráficas de )?hasta (\d+) mm/); if (m) { a.gpuMax = +m[1]; break; } }
        if (GAB[p.name]) a.boards = GAB[p.name].boards; }
      const k = p.id + '|' + p.name + '|' + p.store; if (vistos.has(k)) continue; vistos.add(k);
      out.push({ id: p.id, op: n, name: p.name, store: p.store, price: p.price, ...(p.pt ? { pt: p.pt } : {}), a });
    }
  }
  return out;
}

// Modo tienda: datos de la tienda (tiendas/<tienda>/perfil.json, de la hoja «Tienda» de la plantilla) para ponerle su marca a la página.
// El logo, si es un archivo de la carpeta de la tienda, se incrusta en la página. La cotización lleva número, fecha y vigencia.
// Funciones de la página que una tienda puede ocultar (perfil.json «Funciones ocultas» o generar.mjs --ocultar): las aplica modulos/modo-tienda.js
export const FUNCIONES_TIENDA = ['passmark', 'consumo', 'resenas', 'pregunta-claude', 'compatibilidad', 'encendido', 'escritorio', 'lista-compras',
  'habitacion', 'medidas', 'flujo-aire', 'conexiones', 'recorrido', 'ensamblado', 'detalle', 'foto', 'rgb'];
export function funcionesOcultas(v) {
  const L = (Array.isArray(v) ? v : String(v || '').split(/[,;\n]/)).map(x => String(x).trim().toLowerCase()).filter(Boolean);
  const mal = L.filter(x => !FUNCIONES_TIENDA.includes(x));
  if (mal.length) throw new Error(`Funciones desconocidas para ocultar: ${mal.join(', ')}. Valen: ${FUNCIONES_TIENDA.join(', ')}`);
  return [...new Set(L)];
}
export function tiendaDe(slug, numero, ocultarExtra) {
  const dir = `tiendas/${slug}`, P = JSON.parse(fs.readFileSync(`${dir}/perfil.json`, 'utf8'));
  const v = (...ks) => { for (const k of ks) for (const [a, b] of Object.entries(P)) if (a.toLowerCase().startsWith(k) && b !== '' && b !== null) return String(b).trim(); return ''; };
  let logo = v('logo');
  // seguridad: el logo es un enlace https, una imagen incrustada o un archivo de imagen DENTRO de la carpeta de la tienda
  // (antes se aceptaba cualquier ruta del computador y se incrustaba en la página)
  if (logo && /^data:/.test(logo) && !/^data:image\/(png|jpeg|webp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/.test(logo)) throw new Error('El logo incrustado no es una imagen válida');
  if (logo && /^http:/.test(logo)) throw new Error('El logo debe estar en https');
  if (logo && !/^https:|^data:/.test(logo)) { const base = path.resolve(dir), f = path.resolve(dir, path.basename(logo));
    if (!f.startsWith(base + path.sep)) throw new Error('El logo debe estar en la carpeta de la tienda');
    if (!fs.existsSync(f)) throw new Error('No encontré el logo ' + path.basename(logo) + ' en ' + dir + ' (ponlo en la carpeta de la tienda)');
    const ext = f.split('.').pop().toLowerCase(), tipo = { svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' }[ext];
    if (!tipo) throw new Error('El logo debe ser PNG, JPG, WEBP o SVG');
    logo = `data:${tipo};base64,${fs.readFileSync(f).toString('base64')}`; }
  const hoy = new Date(), iso = d => d.toISOString().slice(0, 10), dias = parseInt(v('validez')) || 0;
  const hasta = dias ? new Date(hoy.getTime() + dias * 864e5) : null;
  let cat = null; try { cat = JSON.parse(fs.readFileSync(`${dir}/catalogo.json`, 'utf8')).actualizado; } catch (e) { }
  const color = v('color'), correo = v('correo'), web = v('página', 'pagina', 'web');
  if (color && !/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(color)) throw new Error('El color principal debe ser como #0f766e');
  if (correo && !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(correo)) throw new Error('El correo de la tienda no es válido');
  if (web && !/^https?:\/\/[^\s<>"']+$/i.test(web)) throw new Error('La página web de la tienda debe empezar por https://');
  return limpiar({ nombre: v('nombre') || P.tienda, ciudad: v('ciudad'), pais: v('país', 'pais'), moneda: v('moneda'), web, whatsapp: v('whatsapp').replace(/[^\d]/g, ''),
    correo, logo, color, formasPago: v('formas'), cambiaConTarjeta: v('¿el precio', 'el precio'), garantia: v('garant'), armado: v('armado'),
    ocultar: funcionesOcultas([...funcionesOcultas(P.ocultar ?? P['Funciones ocultas']), ...funcionesOcultas(ocultarExtra)]),
    catalogoActualizado: cat, cotizacion: { numero: numero || `${slug.slice(0, 3).toUpperCase()}-${iso(hoy).replace(/-/g, '')}-${String(hoy.getHours()).padStart(2, '0')}${String(hoy.getMinutes()).padStart(2, '0')}`, fecha: iso(hoy), validaHasta: hasta ? iso(hasta) : '' } });
}

export function aplicar(s, D, N, tr = t => t) {   // tr: traducción de los textos que escribe esta función (generar.mjs --idioma)
  revisarEnlaces(D); D = limpiar(D, ['notas', 'pie']);   // seguridad (ver arriba)
  const PM = JSON.parse(fs.readFileSync('datos/passmark.json', 'utf8'));
  // fechas: día/mes/año; en inglés de EE. UU. «Dec 1, 2026» (12/1/2026 se confundiría con el 12 de enero)
  const fecha = iso => { const [y, m, d] = iso.split('-'); return D.formato && D.formato.locale === 'en-US' ? new Date(+y, +m - 1, +d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : `${d}/${m}/${y}`; };
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // reemplaza lo que hay entre a y b (a partir de "desde"), exigiendo que exista
  function entre(a, b, nuevo, desde = 0) {
    const i = s.indexOf(a, desde); if (i < 0) throw new Error('No encontré ' + a);
    const j = s.indexOf(b, i + a.length); if (j < 0) throw new Error('No encontré ' + b + ' después de ' + a);
    s = s.slice(0, i + a.length) + nuevo + s.slice(j);
  }
  function regla(re, nuevo) { if (!re.test(s)) throw new Error('No encontré ' + re); s = s.replace(re, () => nuevo); }

  // ── cabecera del panel
  entre('<title>', '</title>', esc(D.titulo));
  entre('<div class="eyebrow">', '</div>', esc(D.eyebrow));
  entre('<h1>', '</h1>', esc(D.h1), s.indexOf('<aside>'));
  entre('<div class="total"><span>', '</span>', D.totalTexto.replace('{fecha}', () => fecha(D.preciosConsultados)));
  if (D.pago) entre('<p class="small">', '</p>', D.pago.nota, s.indexOf('<div class="pay"'));

  // ── rendimiento (PassMark): mismo texto que generaba patch-bench.mjs, con los puntajes del catálogo común
  if (D.rendimiento) {
    const R = D.rendimiento, c = PM.cpu[R.cpu], g = PM.gpu[R.gpu], C = Object.values(PM.cpu), G = Object.values(PM.gpu);
    if (!c || !g) throw new Error('PassMark: falta ' + (!c ? R.cpu : R.gpu) + ' en datos/passmark.json');
    const f = n => n.toLocaleString((D.formato && D.formato.locale) || 'es-CO');
    const bars = (list, key, cur) => { const max = Math.max(...list.map(x => x[key]));
      return '<ul class="pm-bars">' + list.slice().sort((a, b) => b[key] - a[key]).map(x => `<li class="${x === cur ? 'cur' : ''}"><span>${tr(x.n)}${x === cur ? ' <em>' + tr('esta opción') + '</em>' : ''}</span><b>${f(x[key])}</b><i style="--w:${(x[key] / max * 100).toFixed(1)}%"></i></li>`).join('') + '</ul>'; };
    // textos con tr(): se traducen con idiomas/<código>.json antes de poner los números ({n}, {fecha})
    const html = `<p class="small">${tr('Puntajes de')} <b>PassMark PerformanceTest</b>${tr(', el mismo programa para todas las piezas: más alto es mejor. Cada número es el promedio de miles de equipos reales, no de este PC exacto; el tuyo puede quedar un poco arriba o abajo. Se comparan con las piezas de las 7 opciones.')}</p>
<div class="pm-sum"><div><span>${tr('Procesador ·')} ${c.n}</span><b>${f(c.m)}</b><small>${tr('CPU Mark (todos los núcleos)')}</small></div><div><span>${tr('Gráfica ·')} ${R.nombreGpu}</span><b>${f(g.v)}</b><small>G3D Mark</small></div></div>
<h3 class="ph">${tr('Procesador · todos los núcleos (CPU Mark)')}</h3>${bars(C, 'm', c)}
<p class="small">${tr('Mide trabajo pesado que usa todos los núcleos: renderizar, comprimir, editar video. Promedio de {n} equipos.').replace('{n}', f(c.k))} <a href="${c.u}" target="_blank" rel="noopener">${tr('Ficha de PassMark ↗')}</a></p>
<h3 class="ph">${tr('Procesador · un núcleo (Single Thread)')}</h3>${bars(C, 's', c)}
<p class="small">${tr('Mide la velocidad de un solo núcleo: es la que más se nota al abrir programas, navegar y en la mayoría de los juegos.')}</p>
<h3 class="ph">${tr('Tarjeta gráfica · 3D (G3D Mark)')}</h3>${bars(G, 'v', g)}
<p class="small">${tr('Mide el rendimiento en gráficos 3D, la parte que más pesa en los juegos.')} ${R.nota ? R.nota + ' ' : ''}<a href="${g.u}" target="_blank" rel="noopener">${tr('Ficha de PassMark ↗')}</a></p>
<p class="small">${tr('Consultado el {fecha} en cpubenchmark.net y videocardbenchmark.net. Los promedios cambian a medida que la gente sube resultados.').replace('{fecha}', fecha(PM.consultado))}</p>
`;
    const a = '<div class="tpanel" id="panelPerf"', i = s.indexOf(a); if (i < 0) throw new Error('No encontré panelPerf');
    entre('>\n', '<div class="verdict" hidden></div>', html, i);
  }

  // ── notas y pie del panel (el texto de las notas es HTML: puede llevar <b> y enlaces)
  {
    const re = /<div class="note">\s*<h2>[\s\S]*?<\/h2>\s*<ul>[\s\S]*?<\/ul>\s*<\/div>/g, nota = n => `<div class="note">\n      <h2>${n.titulo}</h2>\n      <ul>\n${n.puntos.map(p => `        <li>${p}</li>`).join('\n')}\n      </ul>\n    </div>`;
    if (s.includes('<!--@notas-->')) s = s.replace('<!--@notas-->', () => D.notas.map(nota).join('\n    '));   // plantilla
    else {
      const viejas = [...s.matchAll(re)];
      if (viejas.length > D.notas.length) throw new Error(`La página tiene ${viejas.length} notas y el JSON ${D.notas.length}`);
      // notas de más en el JSON (p. ej. «Control de calidad»): se agregan después de la última de la página
      if (viejas.length < D.notas.length && viejas.length) { const u = viejas[viejas.length - 1], fin = u.index + u[0].length;
        s = s.slice(0, fin) + D.notas.slice(viejas.length).map(n => '\n    ' + nota(n)).join('') + s.slice(fin); }
      let k = 0;
      s = s.replace(re, old => { const n = D.notas[k++];
        // mismo número de puntos: se cambian solo los textos y se conserva el formato que ya tenía la nota
        if ((old.match(/<li>/g) || []).length === n.puntos.length) { let j = 0;
          return old.replace(/<h2>[\s\S]*?<\/h2>/, () => `<h2>${n.titulo}</h2>`).replace(/<li>[\s\S]*?<\/li>/g, () => `<li>${n.puntos[j++]}</li>`); }
        return nota(n); });
    }
    const ult = [...s.matchAll(re)].pop(); if (!ult) throw new Error('No hay notas');
    entre('<p class="small">', '</p>', D.pie, ult.index + ult[0].length);
  }

  // ── piezas y totales
  {
    const a = s.indexOf('const PARTS=['), b = s.indexOf('\n];', a); if (a < 0 || b < 0) throw new Error('No encontré PARTS');
    s = s.slice(0, a) + 'const PARTS=[\n' + D.piezas.map(p => ' ' + js(p) + ',').join('\n') + s.slice(b);
    const P = D.periféricos, off = P && P.apagadosAlInicio;
    if (off) regla(/enabled\[p\.id\]=[^}]*\}\);(   \/\/ el WiFi arranca apagado para ahorrar)?/, 'enabled[p.id]=' + (off.length ? off.map(id => `p.id!=='${id}'`).join('&&') : 'true') + '});' + (off.includes('wifi') ? '   // el WiFi arranca apagado para ahorrar' : ''));
    if (P) s = s.replace(/'per-on[^']*'/g, () => `'${P.claveGuardado}'`);
    if (D.grupos) regla(/cat==='pc'\?'[^']+':'[^']+'/, `cat==='pc'?'${D.grupos.pc}':'${D.grupos.per}'`);
  }
  // catálogo de piezas para «cambiar una pieza» (solo en la plantilla de las opciones 1–7)
  // en modo tienda no se ofrecen piezas de otras tiendas: el catálogo queda vacío y «Probar con otra pieza» no aparece
  // el catálogo sale de las opciones 1–7 (precios en COP): una build en otra moneda no lo usa (no se mezclan monedas)
  if (s.includes('const CATALOGO=[];') && !D.tienda && (!D.moneda || D.moneda === 'COP')) s = s.replace('const CATALOGO=[];', () => 'const CATALOGO=' + js(catalogo(D.opcion)) + ';');
  if (D.tienda) { if (!s.includes('const TIENDA=null;')) throw new Error('La página no tiene el módulo modo-tienda'); s = s.replace('const TIENDA=null;', () => 'const TIENDA=' + js(D.tienda) + ';'); }
  // nombres cortos de las etiquetas 3D
  if (D.etiquetas) regla(/const short=\{.*\};/, 'const short=' + js(D.etiquetas) + ';');

  // ── opción 10 (escritorio): PCs que se pueden elegir. Piezas, precios y periféricos salen de builds/opcion-K.json (no se copian a mano)
  if (D.pcsElegibles) {
    const E = D.pcsElegibles, PCS = {}, PER = {};
    const sinCat = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
    for (const [k, c] of Object.entries(E.pcs)) {
      const B = leerBuild(k);
      const parts = B.piezas.filter(p => !p.cat).map(p => sinCat({ n: p.name, s: p.store, p: p.price, u: p.url, st: p.st, pt: p.pt }, ['n', 's', 'p', 'u', 'st', 'pt']));
      PCS[k] = { t: c.t, store: c.store, cs: c.cs, gpu: c.gpu, caseName: c.caseName, parts, total: parts.reduce((a, q) => a + q.p, 0) };
      PER[k] = { look: c.look };
      for (const id of E.periféricos) { const p = B.piezas.find(q => q.id === id);
        // una opción sin pad (p. ej. la 8): el renglón queda en $0 y la página no lo dibuja; url y pt en null para no heredar los de otra PC
        if (!p && id === 'pad') { PER[k][id] = { name: 'Sin pad: esta opción no lo incluye', store: '—', price: 0, d: 'El mouse va directo sobre el escritorio', url: null, st: 'Puedes agregar uno aparte', pt: null, ausente: true }; continue; }
        if (!p) throw new Error(`La opción ${k} no tiene el periférico ${id}`);
        PER[k][id] = sinCat(p, ['name', 'store', 'price', 'd', 'url', 'st', 'pt']); }
    }
    regla(/const PER=\{.*\};\n/, 'const PER=' + js(PER) + ';\n');
    regla(/const PIDS=\[.*\];\n/, 'const PIDS=' + js(E.periféricos) + ';\n');
    regla(/const PCS=\{.*\};\n/, 'const PCS=' + js(PCS) + ';\n');
    regla(/let pcK='\d'/, `let pcK='${E.inicial}'`);
  }

  // ── consumo, compatibilidad, conexiones y piezas del visor de detalle (solo las opciones que los tienen)
  if (D.consumo) regla(/const POWER=\{[^;\n]*\};/, 'const POWER=' + js(D.consumo) + ';');
  if (D.compatibilidad) regla(/const COMPAT=\[.*\];?\n/, 'const COMPAT=' + js(D.compatibilidad) + ';\n');
  if (D.conexiones) regla(/const CONN=\{.*?\},CONN_H=/, 'const CONN=' + js(D.conexiones) + ',CONN_H=');
  if (D.detalle) regla(/const DSPEC=\{.*\};?\n/, 'const DSPEC=' + js(D.detalle) + ';\n');
  regla(/const BOOT_OPT=\d+;/, `const BOOT_OPT=${N};`);

  // ── primer encendido: los pasos salen de «primerEncendido» del JSON (placa, tecla de arranque, perfil de la RAM, gráfica, frecuencia)
  if (D.primerEncendido) { if (!s.includes('const PRIMER_ENCENDIDO=null;')) throw new Error('La página no tiene el lugar del primer encendido'); s = s.replace('const PRIMER_ENCENDIDO=null;', () => 'const PRIMER_ENCENDIDO=' + js(D.primerEncendido).replace(/</g, '\\u003c') + ';'); }

  // ── formato de números del país (builds fuera de Colombia): «formato»: {"locale":"es-MX","decimal":"."}
  //    la plantilla escribe los números con es-CO y la coma decimal a mano; aquí se cambian por los del país
  if (D.formato) {
    const L = D.formato.locale; if (!/^[a-z]{2}-[A-Z]{2}$/.test(L || '')) throw new Error('formato.locale debe ser como es-MX');
    s = s.split("toLocaleString('es-CO'").join(`toLocaleString('${L}'`).split("toLocaleDateString('es-CO'").join(`toLocaleDateString('${L}'`);
    if (D.formato.decimal === '.') s = s.split("replace('.',',')").join("replace(',','.')");   // decimales con punto
    // «Pregúntale a Claude»: país de la persona y cómo se escriben los precios
    if (D.formato.paisNombre) s = s.replace('persona no técnica de Colombia', () => 'persona no técnica de ' + D.formato.paisNombre);
    if (D.formato.textoPrecios) s = s.replace('Precios en pesos colombianos con punto de miles.', () => D.formato.textoPrecios);
    // idioma de las respuestas de «Pregúntale a Claude» (p. ej. "inglés (English)" en una página en inglés)
    if (D.formato.idiomaRespuesta) s = s.replace('Responde en español claro', () => 'Responde en ' + D.formato.idiomaRespuesta + ' claro');
  }
  // ── precio de la luz del país: «luz»: {"precioKwh":1.369,"paso":0.01,"nota":"…"} (la nota es texto propio, con su fuente)
  if (D.luz) {
    const k = Number(D.luz.precioKwh); if (!(k > 0)) throw new Error('luz.precioKwh debe ser un número');
    regla(/step="10" value="900" id="pwK"/, `step="${Number(D.luz.paso) || 1}" value="${k}" id="pwK"`);
    regla(/El precio del kWh es un valor aproximado: cámbialo por el de tu recibo de luz \(depende de la ciudad y el estrato\)\./, esc(D.luz.nota));
    s = s.split("'pw-k'").join(`'pw-k-${D.moneda || 'x'}'`);   // no hereda el precio guardado de una página en otra moneda
  }
  return s;
}
