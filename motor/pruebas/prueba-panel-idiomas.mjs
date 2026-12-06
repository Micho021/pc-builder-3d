// Prueba del panel de la tienda en cada idioma (6/12/2026): lo abre en inglés, francés y portugués, sube un CSV con columnas
// en ese idioma y precios con centavos, pasa por los 4 pasos y busca textos que hayan quedado en español.
// Uso: node pruebas/prueba-panel-idiomas.mjs [carpeta de capturas]
import fs from 'fs';
import { execFileSync } from 'child_process';
const capt = process.argv[2] || '.piezas-tmp/panel-idiomas'; fs.mkdirSync(capt, { recursive: true });
const tmp = '.piezas-tmp/panel-idiomas-prueba'; fs.mkdirSync(tmp, { recursive: true });
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe', cwd = process.cwd().split('\\').join('/');
const panel = fs.readFileSync('tiendas/panel-tienda.html', 'utf8');
const CSV = {
  en: 'Category;Brand;SKU;Product Name;Price;Stock\nProcessor;AMD;100-100000927BOX;AMD Ryzen 5 5600;$136.99;4\nPower supply;Corsair;CX650;Corsair CX650 80 Plus Bronze;77.99;2\n;;;HDMI cable 2 m;9.50;30\n',
  fr: 'Catégorie;Marque;Référence;Désignation;Prix;Quantité\nProcesseur;AMD;100-100000927BOX;AMD Ryzen 5 5600;129,99 €;4\nAlimentation;Corsair;CX650;Corsair CX650 80 Plus Bronze;74,90;2\n;;;Câble HDMI 2 m;9,50;30\n',
  pt: 'Categoria;Marca;Modelo;Nome;Preço;Estoque\nProcessador;AMD;100-100000927BOX;AMD Ryzen 5 5600;R$ 799,90;4\nFonte;Corsair;CX650;Fonte Corsair CX650 80 Plus Bronze;459,90;2\n;;;Cabo HDMI 2 m;29,90;30\n',
};
// palabras que solo aparecen si algo quedó en español (los nombres de productos del CSV no las tienen)
const ESP = /\b(tienda|catálogo|precio|existencias|cotización|enlace|nombre|marca y modelo|agregar|descargar|siguiente|revisar|listo|falta|productos? con|tipo de pieza|borrar|elegir|vuelve|correo)\b/i;
let fallas = 0;
for (const [lang, csv] of Object.entries(CSV)) {
  const js = `const set=(i,v)=>{const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input'))};set('c0','Demo Store');set('c4','15551234567');
    const f=new File([${JSON.stringify(csv)}],'catalog.csv'),dt=new DataTransfer();dt.items.add(f);const i=document.getElementById('archivo');i.files=dt.files;i.dispatchEvent(new Event('change'));
    await new Promise(r=>setTimeout(r,900));const txt=[];
    for(const n of [1,2,3,4]){document.querySelector('nav.pasos [data-ir="'+n+'"]').click();await new Promise(r=>setTimeout(r,250));txt.push(document.querySelector('section.paso.activo').innerText)}
    const precios=[...document.querySelectorAll('#filas input[data-k=precio]')].map(e=>e.value);
    document.querySelector('nav.pasos [data-ir="3"]').click();await new Promise(r=>setTimeout(r,250));
    const tipos=[...document.querySelectorAll('#filas select')].map(s=>s.options[s.selectedIndex].text);
    const pre=document.createElement('pre');pre.id='res';pre.textContent=JSON.stringify({cab:document.querySelector('header').innerText,pie:document.querySelector('footer').innerText,txt,precios,tipos,lang:document.documentElement.lang});document.body.appendChild(pre);`;
  const inj = `<script>localStorage.clear();localStorage.setItem('panel-tienda-idioma','${lang}');window.confirm=()=>true;</script>`;
  const fin = `<script>addEventListener('load',()=>setTimeout(async()=>{try{${js}}catch(e){document.title='ERROR '+e.message}},300));</script>`;
  fs.writeFileSync(`${tmp}/${lang}.html`, inj + panel.replace('</body>', fin + '</body>'));
  const dom = execFileSync(CHROME, ['--headless=new', '--virtual-time-budget=9000', '--dump-dom', `file:///${cwd}/${tmp}/${lang}.html`], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).toString();
  const m = dom.match(/<pre id="res">([\s\S]*?)<\/pre>/);
  if (!m) { console.log(`FALLA ${lang}: sin resultado`, (dom.match(/<title>([^<]*)/) || [])[1]); fallas++; continue; }
  const R = JSON.parse(m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
  const todo = [R.cab, R.pie, ...R.txt].join('\n');
  // «Tienda» es el nombre de la hoja del Excel (no se traduce); en portugués «catálogo», «revisar» y «falta» son palabras propias
  const propias = lang === 'pt' ? /catálogo|revisar|falta/gi : /$^/;
  const malas = todo.split('\n').filter(l => ESP.test(l.replace(/Demo Store|Fonte Corsair|catalog\.csv|[«“"]\s?Tienda\s?[»”"]/g, '').replace(propias, '')));
  console.log(`${lang}: lang=${R.lang} · precios ${R.precios.join(' / ')} · tipos ${R.tipos.join(' / ')}`);
  if (malas.length) { fallas++; console.log('  posibles textos en español:\n   ' + [...new Set(malas)].slice(0, 15).join('\n   ')); }
  else console.log('  sin textos en español');
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--window-size=1280,900', '--virtual-time-budget=9000', `--screenshot=${cwd}/${capt}/${lang}.png`, `file:///${cwd}/${tmp}/${lang}.html`], { stdio: 'ignore' });
}
console.log(fallas ? `${fallas} idioma(s) con problemas` : 'todo bien · capturas en ' + capt);
