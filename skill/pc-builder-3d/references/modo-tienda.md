# Modo tienda

Para empresas o tiendas de computadores que quieren mostrarle a su cliente cómo quedaría el equipo que le cotizan (idea de la persona, 28/11/2026). La tienda carga su catálogo una vez y desde ahí cada cotización sale personalizada con sus productos, precios y contacto.

## 1. Cargar el catálogo (la primera vez)
Preguntarle a la tienda cómo le queda más fácil enviarlo. Cualquiera sirve:

| Lo que tiene la tienda | Qué hacer |
|---|---|
| **Lo más fácil (recomendado)** | Entregarle `tiendas/panel-tienda.html` del proyecto: lo abre con doble clic, sin instalar nada ni internet. Llena sus datos viendo al instante cómo quedan su barra, su caja de cotización y su PDF; arrastra su Excel o CSV (reconoce columnas con otros nombres); corrige en una tabla lo que falta (tipo, precio, existencias, marca y modelo); y descarga un archivo `.json` que se importa igual que los demás. Sus datos quedan solo en su navegador hasta que descarga el archivo. |
| Nada armado, o quiere hacerlo bien | Entregarle `tiendas/plantilla-catalogo.xlsx` del proyecto. Trae instrucciones, la hoja «Tienda» (nombre, contacto, logo, validez, formas de pago) y la hoja «Catálogo» con la lista desplegable de tipos. |
| Su propio Excel o CSV | Usarlo tal cual. El importador reconoce columnas con otros nombres («Valor», «PVP», «Stock», «Referencia», «Descripción»…). |
| Tienda en línea (WooCommerce o Shopify) | Solo el enlace de la página principal: se lee su catálogo público (nombre, precio, existencias, enlace, foto, categoría). |
| Enlaces de productos sueltos | Un `.txt` con un enlace por línea, o pasarlos directamente: se lee cada página (schema.org). |
| PDF o fotos de su lista de precios | Transcribirlos a la plantilla, mostrárselos a la tienda y que confirme antes de importar. |

Importar, en la carpeta del proyecto:
```
node herramientas/catalogo-importar.mjs --tienda "Nombre de la tienda" <archivo del panel .json | archivo.xlsx | archivo.csv | enlaces.txt | https://…> [más fuentes] [--max-paginas N]
```
Deja `tiendas/<tienda>/catalogo.json` (y `perfil.json` si vino la hoja «Tienda»). Estos archivos son privados de la tienda: están fuera de git y no se publican ni se comparten con nadie más.

El informe dice:
- cuántos productos sirven para armar un PC, por tipo;
- cuáles ya tienen modelo 3D en la biblioteca y cuáles habría que modelar si se usan;
- qué datos faltan (precio, existencias, enlace o marca y modelo);
- a qué productos se les adivinó el tipo por el nombre, para confirmarlos.

## 2. Pedir solo lo que falta
Con el informe, pedirle a la tienda únicamente lo necesario:
- productos sin precio o sin existencias;
- marca y modelo exactos de los que no tienen enlace (para buscar la ficha y las fotos en la página del fabricante);
- confirmar el tipo de los que se adivinaron;
- los datos de la hoja «Tienda» si no vinieron: logo, WhatsApp o correo, validez de la cotización y formas de pago.

No rellenar nada: lo que la tienda no dé queda «no indicado por la tienda».

## 3. Cotizar a un cliente
- Hacer el cuestionario normal (uso, presupuesto, qué ya tiene), sin la pregunta de tiendas.
- Elegir piezas **solo del catálogo de esa tienda** y con existencias. No compararla con otras tiendas ni enlazar a ellas.
- La fuente de cada dato es la tienda: «catálogo de <tienda>, recibido el <fecha>» o la página de su producto, con fecha de consulta.
- Compatibilidad, consumo, PassMark y 3D como siempre. Los productos sin modelo 3D se modelan desde cero con sus fotos y su ficha (escena-3d.md), y quedan en la biblioteca para las próximas cotizaciones.

## 4. Mantenerlo al día
Cuando la tienda cambie precios o existencias, basta con volver a importar su archivo o su enlace: `catalogo.json` se reemplaza con la fecha nueva. Antes de cada cotización, si el catálogo tiene más de unos días, preguntar si hay uno más reciente o volver a leer la tienda en línea.

## 5. Generar la página con su marca
```
node herramientas/generar.mjs N --tienda <carpeta de tiendas/> [--cotizacion número] [--salida archivo.html]
```
Toma los datos de `tiendas/<tienda>/perfil.json`. El logo, si es un archivo de esa carpeta, queda incrustado en la página. La página trae:
- una barra con el logo, el nombre y la ciudad de la tienda, en su color (el texto encima se elige solo, negro o blanco, para que se lea);
- una caja con el número de cotización, la fecha, «válida hasta» (fecha + los días de vigencia que dio la tienda), las formas de pago, la garantía y el armado;
- los botones «Pedir esta cotización por WhatsApp» y «Escribir por correo», con el mensaje ya escrito (número, nombre del equipo y total);
- «Descargar cotización (PDF)»: una hoja A4 con el encabezado de la tienda, una foto del equipo en 3D, la tabla de precios (computador y periféricos encendidos, con la forma de pago elegida), el total y las condiciones. Se arma en la misma página, sin librerías.

«Probar con otra pieza» no aparece en modo tienda, porque solo mostraría piezas de otras tiendas. Sin `--tienda`, la página queda como siempre.

### Funciones ocultas (5/12/2026)
La tienda puede apagar las funciones de la página que no quiera mostrarle a su cliente. Se guardan en su `perfil.json` como `"Funciones ocultas": "passmark, consumo"` (el panel de la tienda trae casillas para esto; la plantilla de Excel tiene la fila «Funciones ocultas») o se pasan para una sola cotización con `herramientas/generar.mjs … --ocultar clave,clave` (se suman). Claves: `passmark`, `consumo`, `resenas`, `pregunta-claude`, `compatibilidad`, `encendido`, `escritorio`, `lista-compras`, `habitacion`, `medidas`, `flujo-aire`, `conexiones`, `recorrido`, `ensamblado`, `detalle`, `foto`, `rgb` (`FUNCIONES_TIENDA` en `herramientas/datos-lib.mjs`; una clave desconocida detiene la generación y dice cuáles valen).
- `modulos/modo-tienda.js` las oculta con estilos (no borra nada); si se ocultan PassMark y consumo desaparece la pestaña «Rendimiento», y si se ocultan compatibilidad, primer encendido y escritorio, la de «Compatibilidad». En «Explorar» no quedan títulos de grupos vacíos.
- «Pregúntale a Claude» no recibe los datos ocultos ni abre pestañas ocultas.
- Aunque la tienda oculte la compatibilidad, se revisa igual antes de cotizar. La cotización, el contacto y el PDF no se pueden ocultar.
- El comando `/pc-builder-3d-store` (skill `pc-builder-3d-store`) hace este flujo de punta a punta: tienda, funciones ocultas con la herramienta de preguntas, cotización y página.

Probar: `node pruebas/prueba-tienda.mjs <página.html> <salida.pdf> [captura.png]` abre la página en Chrome, saca el PDF y una captura. Mirar los dos antes de entregar.

El número de cotización, si no se da, se arma con las 3 primeras letras de la tienda, la fecha y la hora (ej.: `TIE-20261128-1423`). Si la tienda tiene su propia numeración, usar `--cotizacion`.

## Su marca: cuidado
Solo con lo que entregue la propia tienda (logo, colores, contacto). Nunca se arma una página con la marca de una empresa sin que esa empresa sea quien la pide. Para probar el motor hay una tienda ficticia: `tiendas/tienda-de-ejemplo/` (logo inventado, correo `example.com`, WhatsApp de ceros). Es solo para pruebas: no se le menciona ni se le ofrece a una tienda real, ni se usa como su tienda.

## Estado
Hecho y probado (28/11/2026): plantilla, importador (Excel, CSV, tienda en línea WooCommerce/Shopify, enlaces), informe de lo que falta, página con la marca, contacto y cotización en PDF.

## Seguridad (30/11/2026)
El catálogo y el perfil los pone la tienda, así que se tratan como datos de afuera: `herramientas/datos-lib.mjs` les quita < y > a los textos, rechaza enlaces que no sean http(s), colores que no sean como #0f766e y correos raros, y solo acepta un logo que sea un enlace https, una imagen incrustada o un archivo de imagen (PNG, JPG, WEBP, SVG) **dentro de la carpeta de la tienda**. Si algo se rechaza, la página no se genera y el error dice qué arreglar: pedírselo a la tienda, no saltarse la revisión. Prueba: `node pruebas/prueba-seguridad.mjs`.

## Lo que ve el cliente (30/11/2026)
La caja de la cotización muestra el número, un aviso de cuántos días le quedan («Válida 5 días más»; si ya venció, lo dice y el botón pide una versión actualizada), el total (se actualiza si el cliente apaga periféricos o cambia la forma de pago), las condiciones con ✓ y los botones (WhatsApp grande; correo y PDF debajo). En el celular hay una barra fija abajo con el total y «Pedir por WhatsApp». El PDF trae las condiciones en un recuadro y un pie con el contacto y «Página N de M».

Pruebas: `node pruebas/prueba-panel.mjs` (panel de punta a punta: datos, Excel, correcciones, descarga e importación) y `node pruebas/prueba-tienda.mjs` (página y PDF).
