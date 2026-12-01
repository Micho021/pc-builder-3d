// Prueba de la biblioteca: cada pieza de componentes/<tipo>/ se pone en la escena de otras opciones (en lugar de la pieza de su
// mismo tipo) y se revisa en Chrome que la escena y el visor de detalle carguen sin errores. También revisa la ficha //@@datos
// (fuentes, fotos que existan, medidas, anclas) y la compatibilidad con el resto de esa escena (zócalo, DDR4/DDR5, tamaño de
// board, radiador): una combinación que no es compatible en la vida real se informa como «no compatible» y no se prueba.
// Uso: node pruebas/prueba-piezas.mjs [tipo|todos=todos] [opciones=1] [filtro]
//   ej.: node pruebas/prueba-piezas.mjs gpu · node pruebas/prueba-piezas.mjs ram 1,2,7 · node pruebas/prueba-piezas.mjs monitor 3 lg-45
import fs from 'fs';
import { execFileSync } from 'child_process';
const TIPOS = ['gabinete', 'board', 'cpu', 'disipador', 'ram', 'ssd', 'gpu', 'fuente', 'wifi', 'monitor', 'teclado', 'mouse', 'audifonos', 'pad'];
const PARTE = { gabinete: 'case', board: 'mb', cpu: 'cpu', ram: 'ram', ssd: 'ssd', gpu: 'gpu', fuente: 'psu', wifi: 'wifi', monitor: 'monitor', teclado: 'kb', mouse: 'mouse', audifonos: 'headset', pad: 'pad' };
const VISOR = { board: 'mb', cpu: 'cpu', ram: 'ram', ssd: 'ssd', gpu: 'gpu', fuente: 'psu', mouse: 'mouse', teclado: 'kb', audifonos: 'headset' };
const PERIF = ['monitor', 'teclado', 'mouse', 'audifonos', 'pad'];
// lo que cada tipo debe definir en su código (lo usan las demás piezas o la escena)
const DEFINE = { gpu: ['gx0', 'gx1', 'gz0', 'gz1'], board: ['X', 'zb', 'cx', 'cy', 'RAM_X', 'M2', 'BX0', 'BX1', 'BY0', 'BY1', 'HOLES'], gabinete: ['CX', 'CY', 'CZ', 'OFF', 'FUENTE', 'F', 'cerrarGabinete'], fuente: ['py0', 'py1', 'px0', 'pz0', 'pz1'] };
const [, , tipoArg = 'todos', opsArg = '1', filtro = ''] = process.argv;
const tipos = tipoArg === 'todos' ? TIPOS : [tipoArg], ops = opsArg.split(',').map(Number);
const cwd = process.cwd().split('\\').join('/'), tmp = cwd + '/.piezas-tmp'; fs.mkdirSync(tmp, { recursive: true });
const huella = fs.existsSync(`${tmp}/huella-base.json`) ? JSON.parse(fs.readFileSync(`${tmp}/huella-base.json`, 'utf8')) : null;
const datos = p => { const m = fs.readFileSync(`componentes/${p}.js`, 'utf8').match(/^\/\/@@datos (.*)$/m); return m ? JSON.parse(m[1]) : null; };
const defs = s => new RegExp('');
function ficha(tipo, p) {
  const txt = fs.readFileSync(`componentes/${p}.js`, 'utf8'), prob = []; let d = null;
  try { d = datos(p); } catch (e) { prob.push('//@@datos no es JSON'); }
  if (!d) { prob.push('sin //@@datos'); return prob; }
  if (d.tipo !== tipo) prob.push(`tipo «${d.tipo}» en la carpeta ${tipo}`);
  if (!d.nombre) prob.push('sin nombre');
  if (!d.fuentes || !d.fuentes.length) prob.push('sin fuentes');
  if (!(d.fotos || []).length && !d.fotosNota) prob.push('sin fotos (ni nota de por qué)');
  // las fotos de referencia no están en el repositorio (son de sus dueños); herramientas/refs-galeria.mjs las descarga desde los enlaces de refs/productos/
  if (['gpu', 'gabinete', 'board', 'fuente', 'ssd', 'ram'].includes(tipo) && !d.medidasMm) prob.push('faltan medidas');
  if (VISOR[tipo] && !d.detalle && !PERIF.includes(tipo)) prob.push('sin detalle para el visor');
  const code = txt.replace(/^\/\/.*$/mg, '');
  for (const v of DEFINE[tipo] || []) if (!new RegExp(`(const|let|function)\\s[^;]*?\\b${v}\\b\\s*[=(]|[,{]\\s*${v}\\s*=`).test(code)) prob.push('no define ' + v);
  return prob;
}
const usosDe = n => fs.readFileSync(`escenas/opcion-${n}.js`, 'utf8').split('\n').map(l => (l.match(/^\/\/@@usa ([\w/-]+)$/) || [])[1]).filter(Boolean);
function compat(tipo, d, n) {   // ¿se puede poner esta pieza en la escena n?
  const u = usosDe(n), of = t => { const x = u.find(z => z.startsWith(t + '/')); return x ? datos(x) : null; };
  const mb = tipo === 'board' ? d : of('board'), cs = tipo === 'gabinete' ? d : of('gabinete');
  if (tipo === 'cpu' && mb && d.zocalo !== mb.zocalo) return `zócalo ${d.zocalo} en board ${mb.zocalo}`;
  if (tipo === 'board') { const c = of('cpu'), r = of('ram'); if (c && c.zocalo !== d.zocalo) return `board ${d.zocalo} con procesador ${c.zocalo}`; if (r && r.memoria !== d.memoria) return `board ${d.memoria} con RAM ${r.memoria}`; }
  if (tipo === 'ram' && mb && d.memoria !== mb.memoria) return `RAM ${d.memoria} en board ${mb.memoria}`;
  if (tipo === 'disipador') { if (mb && d.zocalos && !d.zocalos.includes(mb.zocalo)) return `disipador sin montaje ${mb.zocalo}`; if (d.necesita && /RAD_TECHO/.test(d.necesita) && !(cs && cs.anclas && cs.anclas.RAD_TECHO)) return 'el gabinete no tiene lugar para el radiador'; }
  if (tipo === 'gabinete') { const di = of('disipador'); if (di && di.necesita && /RAD_TECHO/.test(di.necesita) && !(d.anclas && d.anclas.RAD_TECHO)) return 'la refrigeración líquida de esta escena no tiene lugar para su radiador'; }
  if ((tipo === 'board' || tipo === 'gabinete') && cs && cs.boards && mb && !cs.boards.includes(mb.formato)) return `board ${mb.formato} en gabinete para ${cs.boards.join('/')}`;
  if (tipo === 'gpu' && cs && cs.graficaMaxMm && d.medidasMm && d.medidasMm.largo > cs.graficaMaxMm) return `gráfica de ${d.medidasMm.largo} mm en gabinete de ${cs.graficaMaxMm} mm`;
  return null;
}
let malos = 0, total = 0, noComp = 0;
for (const tipo of tipos) {
  if (!fs.existsSync(`componentes/${tipo}`)) continue;
  const piezas = fs.readdirSync(`componentes/${tipo}`).filter(f => f.endsWith('.js')).map(f => `${tipo}/${f.replace(/\.js$/, '')}`).filter(p => p.includes(filtro));
  for (const p of piezas) {
    total++; const prob = ficha(tipo, p), d = datos(p) || {}, res = [];
    const txt = fs.readFileSync(`componentes/${p}.js`, 'utf8'), grupo = (txt.match(/grupo\('(\w+)'\)/) || [])[1] || PARTE[tipo];
    for (const n of ops) {
      const esc = fs.readFileSync(`escenas/opcion-${n}.js`, 'utf8'), L = esc.split('\n'), k = L.findIndex(l => l.startsWith(`//@@usa ${tipo}/`));
      if (k < 0) { res.push(`op${n}: la escena no tiene ${tipo}`); continue; }
      const nc = compat(tipo, d, n); if (nc) { res.push(`op${n}: no compatible (${nc})`); noComp++; continue; }
      L[k] = `//@@usa ${p}`;
      // periféricos: al lugar del que estaba (centro de su grupo en la huella guardada)
      if (PERIF.includes(tipo) && huella && huella[n] && huella[n]['g.' + PARTE[tipo]] && huella[n]['g.' + PARTE[tipo]].caja) {
        const c = huella[n]['g.' + PARTE[tipo]].caja; const i = L.findIndex(l => l === '//@@usa base/perifericos');
        L.splice(i + 1, 0, `ESCRITORIO.${PARTE[tipo]}=[${((c[0] + c[3]) / 2).toFixed(1)},${((c[2] + c[5]) / 2).toFixed(1)}];`);
      }
      const jsonF = `builds/opcion-${n}.json`, json = fs.readFileSync(jsonF, 'utf8');
      try {
        fs.writeFileSync(`escenas/opcion-${n}.js`, L.join('\n'));
        if (VISOR[tipo] && d.detalle) { const D = JSON.parse(json); if (D.detalle) { D.detalle[VISOR[tipo]] = d.detalle; fs.writeFileSync(jsonF, JSON.stringify(D, null, 1) + '\n'); } }
        execFileSync('node', ['herramientas/generar.mjs', String(n), '--salida', `${tmp}/p.html`], { stdio: 'pipe' });
      } catch (e) { res.push(`op${n}: no se arma (${String(e.stderr || e.message).split('\n').find(x => /Error/.test(x)) || 'error'})`); continue; }
      finally { fs.writeFileSync(`escenas/opcion-${n}.js`, esc); fs.writeFileSync(jsonF, json); }
      const vis = VISOR[tipo] ? `try{DET.open('${VISOR[tipo]}')}catch(e){__e.push('visor: '+e.message)}` : '';
      const inj = `<script>window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),33);window.__e=[];addEventListener('error',e=>__e.push(e.message));
addEventListener('load',()=>setTimeout(()=>{let g='';try{const b=new THREE.Box3().setFromObject(groups['${grupo}']),s=b.getSize(new THREE.Vector3());g=b.isEmpty()?'vacío':[s.x,s.y,s.z].map(v=>v.toFixed(0)).join('×')}catch(e){g='sin grupo ${grupo}'}
 ${vis}setTimeout(()=>{const d=document.createElement('pre');d.id='RES';d.textContent=g+' '+JSON.stringify(__e);document.body.appendChild(d)},1500)},2500));</script>`;
      fs.writeFileSync(`${tmp}/q.html`, inj + fs.readFileSync(`${tmp}/p.html`, 'utf8'));
      let out = ''; try { out = execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--virtual-time-budget=8000', '--dump-dom', `file:///${tmp}/q.html`], { encoding: 'utf8', timeout: 180000, maxBuffer: 64 << 20 }); } catch (e) { out = e.stdout || ''; }
      const r = (out.match(/<pre id="RES">([^<]*)/) || [, 'sin resultado'])[1].replace(/&quot;/g, '"');
      res.push(`op${n}: ${/\[\]$/.test(r) && !/vacío|sin grupo/.test(r) ? 'ok' : 'ERROR'} (${r})`);
    }
    const ok = !prob.length && res.every(x => / ok | no compatible|no tiene/.test(x + ' '));
    if (!ok) malos++;
    console.log(`${ok ? 'ok   ' : 'FALLA'} ${p}${prob.length ? '  · ficha: ' + prob.join(', ') : ''}\n      ${res.join('\n      ')}`);
  }
}
console.log(malos ? `${malos} de ${total} piezas con problemas` : `Las ${total} piezas funcionan en las opciones ${ops.join(', ')}${noComp ? ` (${noComp} combinaciones no compatibles en la vida real, no probadas)` : ''}`);
