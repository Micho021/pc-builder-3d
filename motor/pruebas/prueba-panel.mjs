// Prueba de punta a punta del panel de la tienda (tiendas/panel-tienda.html) en Chrome sin ventana:
// llena los datos, sube un Excel con hoja «Tienda» y catálogo, corrige un producto, descarga el archivo
// y lo importa con catalogo-importar.mjs. Deja una captura de cada paso en la carpeta indicada.
// Uso: node pruebas/prueba-panel.mjs [carpeta de capturas]
import fs from 'fs';
import { execFileSync } from 'child_process';
import { escribirXlsx } from '../herramientas/xlsx-lib.mjs';
const capt = process.argv[2] || '.piezas-tmp/panel'; fs.mkdirSync(capt, { recursive: true });
const tmp = '.piezas-tmp/panel-prueba'; fs.mkdirSync(tmp, { recursive: true });
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe', cwd = process.cwd().split('\\').join('/');
// Excel de prueba: hoja «Tienda» y catálogo con columnas de otros nombres, un producto sin precio y uno sin tipo
escribirXlsx(`${tmp}/catalogo.xlsx`, [
  { nombre: 'Tienda', filas: [['Campo', 'Valor'], ['Nombre de la tienda', 'Prueba Computo <b>SAS</b>'], ['Ciudad', 'Cali'], ['País', 'Colombia'], ['WhatsApp', '+57 300 123 4567'], ['Formas de pago', 'efectivo y transferencia']] },
  { nombre: 'Productos', filas: [['Categoría', 'Referencia', 'Descripción', 'PVP', 'Stock'],
    ['Procesador', '100-100000927BOX', 'AMD Ryzen 5 5600', 590000, 4], ['', 'CX650', 'Fuente Corsair CX650 80 Plus Bronze', '219.000', 2],
    ['Tarjeta gráfica', 'DUAL-RTX3050-O6G', 'ASUS Dual RTX 3050 6GB', '', 1], ['', '', 'Cable HDMI 2 m', 15000, 30]] }]);
const xlsx64 = fs.readFileSync(`${tmp}/catalogo.xlsx`).toString('base64');
const panel = fs.readFileSync('tiendas/panel-tienda.html', 'utf8');
const paso = (n, js) => {
  const inj = `<script>localStorage.clear();localStorage.setItem('panel-tienda-idioma','es');URL.createObjectURL=b=>{window.__blob=b;return 'about:blank'};HTMLAnchorElement.prototype.click=function(){window.__bajado=this.download};window.confirm=()=>true;</script>`;
  const fin = `<script>addEventListener('load',()=>setTimeout(async()=>{try{${js}}catch(e){document.title='ERROR '+e.message}},300));</script>`;
  fs.writeFileSync(`${tmp}/p${n}.html`, inj + panel.replace('</body>', fin + '</body>'));
  const dom = execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--window-size=1280,1000', '--virtual-time-budget=8000', `--screenshot=${capt}/paso${n}.png`, `file:///${cwd}/${tmp}/p${n}.html`], { stdio: ['ignore', 'pipe', 'ignore'] });
  return execFileSync(CHROME, ['--headless=new', '--virtual-time-budget=8000', '--dump-dom', `file:///${cwd}/${tmp}/p${n}.html`], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).toString();
};
const espera = 'await new Promise(r=>setTimeout(r,700));';
const subir = `const b=Uint8Array.from(atob('${xlsx64}'),c=>c.charCodeAt(0)),f=new File([b],'catalogo.xlsx'),dt=new DataTransfer();dt.items.add(f);const i=document.getElementById('archivo');i.files=dt.files;i.dispatchEvent(new Event('change'));${espera}`;
const llenar = `const set=(t,v)=>{const l=[...document.querySelectorAll('#campos label')].find(x=>x.textContent.startsWith(t));const e=l.querySelector('input,select');e.value=v;e.dispatchEvent(new Event('input'))};set('Color principal','#b5179e');set('Validez','8');set('Garantía','1 año');`;
// paso 1: datos y vista previa
paso(1, llenar + subir + `document.querySelector('[data-ir="1"]').click();`);
// paso 3: revisión con filtros; se corrige el precio de la RTX 3050 y se confirma el tipo de la fuente
const corregir = `for(let k=0;k<40&&document.querySelectorAll('#filas input[data-k=precio]').length<4;k++)await new Promise(r=>setTimeout(r,100));const pr=[...document.querySelectorAll('#filas input[data-k=precio]')].find(e=>!e.value);pr.value='899000';pr.dispatchEvent(new Event('input',{bubbles:true}));
  const s=[...document.querySelectorAll('#filas tr')].find(t=>t.textContent.includes('')&&t.querySelector('input[data-k=nombre]').value.startsWith('Fuente')).querySelector('select');s.value='fuente';s.dispatchEvent(new Event('input',{bubbles:true}));${espera}`;
const dom3 = paso(3, llenar + subir + corregir + `document.querySelector('[data-ir="3"]').click();${espera}document.body.insertAdjacentHTML('beforeend','<pre id=res>'+document.getElementById('resumen').textContent+'</pre>')`);
console.log('resumen del paso 3:', (dom3.match(/<pre id="res">([^<]*)/) || [])[1] || (dom3.match(/<title>([^<]*)/) || [])[1]);
// paso 4: descarga
const dom4 = paso(4, llenar + subir + corregir + `document.querySelector('[data-ir="4"]').click();${espera}document.getElementById('descargar').click();const t=await window.__blob.text();document.body.insertAdjacentHTML('beforeend','<pre id=res></pre>');document.getElementById('res').textContent=t;document.title='archivo '+window.__bajado`);
const crudo = (dom4.match(/<pre id="res">([\s\S]*?)<\/pre>/) || [])[1];
if (!crudo) { console.log('FALLA: no se descargó el archivo', (dom4.match(/<title>([^<]*)/) || [])[1]); process.exit(1); }
const txt = crudo.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
fs.writeFileSync(`${tmp}/archivo.json`, txt); const J = JSON.parse(txt);
console.log('archivo descargado:', J.productos.length, 'productos ·', Object.keys(J.perfil).join(', '));
// importar con el importador de siempre
console.log(execFileSync('node', ['herramientas/catalogo-importar.mjs', '--tienda', 'ZZ Prueba Panel', `${tmp}/archivo.json`]).toString().trim().split('\n').slice(-6).join('\n'));
const P = JSON.parse(fs.readFileSync('tiendas/zz-prueba-panel/perfil.json', 'utf8')), C = JSON.parse(fs.readFileSync('tiendas/zz-prueba-panel/catalogo.json', 'utf8'));
const ok = (c, t) => console.log((c ? 'ok    ' : 'FALLA ') + t);
ok(P['Nombre de la tienda'] === 'Prueba Computo <b>SAS</b>', 'el nombre llega tal cual (se limpia al generar la página)');
ok(P.WhatsApp === '573001234567', 'WhatsApp solo con números');
ok(P['Color principal'] === '#b5179e', 'color elegido en el panel');
ok(C.productos.length === 4, '4 productos importados');
ok(C.productos.find(p => /3050/.test(p.nombre)).precio === 899000, 'precio corregido en el panel');
ok(C.productos.find(p => /CX650/.test(p.nombre)).tipoPieza === 'fuente' && !C.productos.find(p => /CX650/.test(p.nombre)).tipoAdivinado, 'tipo confirmado en el panel');
fs.rmSync('tiendas/zz-prueba-panel', { recursive: true });
console.log('capturas en ' + capt);
