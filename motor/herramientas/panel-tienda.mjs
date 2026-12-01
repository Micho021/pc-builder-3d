// Crea tiendas/panel-tienda.html: el panel que se le entrega a una tienda para que prepare sus datos y su catálogo
// (vista previa de su marca, lee su Excel o CSV, revisa lo que falta y descarga un archivo para catalogo-importar.mjs).
// Une plantilla/panel-tienda.html con la lógica común de catalogo-comun.js (la misma que usa el importador).
// Uso: node herramientas/panel-tienda.mjs
import fs from 'fs';
const plantilla = fs.readFileSync('plantilla/panel-tienda.html', 'utf8');
const comun = fs.readFileSync('herramientas/catalogo-comun.js', 'utf8').replace(/^export /gm, '');
if (!plantilla.includes('/*@@comun@@*/')) throw new Error('La plantilla del panel no tiene la marca /*@@comun@@*/');
if (/<\/script/i.test(comun)) throw new Error('catalogo-comun.js no puede contener </script>');
fs.mkdirSync('tiendas', { recursive: true });
fs.writeFileSync('tiendas/panel-tienda.html', plantilla.replace('/*@@comun@@*/', () => comun));
console.log('tiendas/panel-tienda.html');
