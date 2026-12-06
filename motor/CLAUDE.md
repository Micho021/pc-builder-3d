# Instrucciones para Claude: el motor de PC Builder 3D

Esta carpeta (`motor/`) arma páginas HTML de un PC con su modelo 3D (three.js **r128**: no actualizarlo), compatibilidad, consumo, PassMark, reseñas y lista de compras. La skill `pc-builder-3d` (carpeta `skill/` del repositorio) la usa como motor. **Todos los comandos se corren desde `motor/`.** Habla con la persona en su idioma; el código y los comentarios están en español.

## Regla de datos (la más importante)
- **No inventes ningún dato.** Cada precio, existencia, medida, consumo o puntaje sale de una página citada, con enlace y fecha de consulta. Lo que no se pudo verificar se dice («no encontrado», «aproximado»), nunca se rellena.
- Si dos fuentes se contradicen, se muestran las dos.
- Rendimiento: solo puntajes de **PassMark** (CPU Mark, Single Thread, G3D Mark), no fps de juegos.
- **Modelos 3D fieles a fotos reales:** antes de modelar una pieza se buscan fotos de referencia (oficiales o de la tienda) y se anota en la ficha de dónde salen la forma y las medidas. Lo que no se confirme con foto se marca como aproximado.
- Control de calidad: cada pieza lleva `q` = `{tipo:'ok'|'info'|'alerta', texto, fuentes:[[nombre,url],…]}` con reseñas y relación precio-rendimiento (ver `skill/pc-builder-3d/references/control-de-calidad.md`).

## Cómo se arma una página
`node herramientas/generar.mjs N [--idioma en|fr] [--tienda <carpeta>] [--salida archivo.html]` junta:
- `plantilla/pc.html`: todo lo común (interfaz, estilos, calidad, recorrido, foto, compatibilidad, lista de compras, conexiones, visor de detalle y ensamblado, flujo de aire).
- `escenas/opcion-N.js`: la escena 3D, casi solo la lista de `//@@usa tipo/pieza` de la biblioteca más unas pocas líneas propias (despiece, centros de etiquetas, foco del gabinete, zonas de conexiones).
- `builds/opcion-N.json`: los datos (los escribe en la página `herramientas/datos-lib.mjs`).
- Cada `/*@@modulo nombre@@*/` se reemplaza por `modulos/nombre.js`. Partes condicionales: `/*@@si pago*/ … /*@@fin*/` (solo si el JSON tiene `pago`).

`./build.sh` arma la opción 1 en inglés y la copia como `../index.html` (la página publicada del repositorio), y la misma opción con la tienda ficticia `tiendas/example-store/` como `../store-demo.html` (demostración del modo tienda).

**Varias opciones en una sola página** (siempre que se entrega más de una): `node herramientas/juntar-opciones.mjs N1 N2 … --titulo "…" [--sub "…"] [--idioma en] [--tienda <carpeta>] --salida archivo.html` (menú con el total de cada una y «Comparar opciones»: tabla, gabinetes a escala y en 3D). Nombre corto en el menú: `"menu":{"titulo","sub"}` en el JSON.

**PC nuevo:** elegir un número libre N, copiar `builds/opcion-1.json` y `escenas/opcion-1.js` como base, cambiar piezas, datos y la lista de `//@@usa`, y correr `node herramientas/generar.mjs N`. La página queda en `pc-opcion-N.html`.
- Otro país u otra moneda: en el JSON, `moneda`, `"formato":{"locale":"en-US","decimal":".","paisNombre":"…","idiomaRespuesta":"…","textoPrecios":"…"}` y `"luz":{"precioKwh":…,"paso":…,"nota":"… (con su fuente)"}`.
- «Probar con otra pieza» solo se ofrece con `moneda` COP y arma su catálogo con las opciones 1–7 que existan.

## Dónde se cambia cada cosa
- Precios, piezas, textos, compatibilidad, conexiones, notas, etiquetas: `builds/opcion-N.json`. PassMark: `datos/passmark.json`. Medidas de gabinetes: `datos/gabinetes.json`.
- Algo común a todas las páginas: `modulos/` si ya es un módulo; si no, `plantilla/pc.html`.
- La escena 3D de un PC: `escenas/opcion-N.js`.
- Piezas 3D: `componentes/<tipo>/` (gabinete, board, cpu, disipador, ram, ssd, gpu, fuente, wifi, monitor, teclado, mouse, audifonos, pad…). Cada pieza tiene su ficha `//@@datos` (medidas, fuentes, fotos, detalle del visor, anclas) y cumple un contrato: el gabinete da `OFF`, `F`, `FUENTE`, `RAD_TECHO` y `cerrarGabinete()`; la board da `cx`, `cy`, `RAM_X` y `M2`; la fuente da `py0/px0/pz0`; los periféricos se mueven con `ESCRITORIO`. Lo común: `componentes/base/`.
- **Antes de modelar, buscar en la biblioteca:** `node herramientas/buscar-pieza.mjs "<nombre de la tienda>" [--tipo gpu]` dice MISMA, PROBABLE (confirmar con las fotos), VARIANTE (otra versión, capacidad o color: no es la misma) o PARECIDA. Modelar desde cero gasta mucho uso de Claude.
- **Pieza que no está en la biblioteca:** seguir `GUIA-modelar-pieza.md` (contratos, fotos y ficha, modelar desde cero, comparar con `herramientas/comparar-fotos.mjs` / `herramientas/comparar-detalle.mjs`, probar con `node pruebas/prueba-piezas.mjs <tipo> [opciones]`).
- Funciones comunes de la página en `modulos/`: `habitacion.js` (escritorio, piso y paredes; botón «Habitación» en Explorar), `superficies.js` (grano y brillo de los materiales; nada en «básica»), `realismo.js` + `hdri-estudio.js` (reflejos de estudio y sombras de contacto, solo en «alta»).
- Las fotos de referencia no vienen en el repositorio (son de sus dueños): `refs/productos/*/fuentes.json` o `urls.txt` tienen los enlaces y `node herramientas/refs-galeria.mjs <carpeta> <url>` baja la galería de un producto.
- Traducciones: `node herramientas/idioma.mjs extraer | pendientes <código> | unir <código>` (textos en `idiomas/`). Al agregar textos a la plantilla o a un módulo, escribir frases completas (plantilla de JS con `${…}`), no armadas con `+`.

## Precios y tiendas
- `node herramientas/precios-revisar.mjs [opciones]` vuelve a leer la página citada de cada pieza (precio schema.org y existencias) y deja un informe en `refs/`; `node herramientas/precios-aplicar.mjs <informe>` aplica solo lo que se pudo leer. Hay tiendas que bloquean la lectura automática: esas piezas quedan con su fecha vieja.
- Comparar precios entre tiendas importadas: `node herramientas/comparar-tiendas.mjs` (solo compara tiendas de la misma moneda: un «ahorro» entre países no es real).
- Modo tienda (comando de la skill: `/pc-builder-3d-store`, en `skill/pc-builder-3d-store/`): `node herramientas/catalogo-importar.mjs --tienda "Nombre" <xlsx|csv|url>` → `tiendas/<tienda>/` (privado, fuera de git; lee WooCommerce y Shopify); `node herramientas/generar.mjs N --tienda <tienda> [--cotizacion número] [--ocultar clave,clave]` pone su logo, color, contacto (WhatsApp/correo) y la cotización en PDF.
  - **Funciones ocultas:** la tienda elige qué no ve su cliente con `"Funciones ocultas": "passmark, consumo"` en `perfil.json` o con `--ocultar`; claves en `FUNCIONES_TIENDA` de `datos-lib.mjs`. Se ocultan con estilos (los datos no cambian) y «Pregúntale a Claude» no recibe lo oculto.
  - Panel para la tienda: `tiendas/panel-tienda.html` (lo genera `herramientas/panel-tienda.mjs`; en español, inglés, francés y portugués; reconoce columnas en esos idiomas y precios con centavos). Lo guardado sigue con los nombres de campo en español.
  - Tiendas ficticias: `tiendas/tienda-de-ejemplo/` (español, COP) y `tiendas/example-store/` (inglés, USD). Nunca se usan como la tienda de una persona real.

## Trampas conocidas
- Con `core.autocrlf=true`, git o Python en Windows pueden reescribir archivos con CRLF y los scripts dejan de encontrar sus marcas. Escribir con Node (`fs`) y no usar `git stash`/`git checkout -- .` para comparar; para antes/después, copiar los archivos y usar `node herramientas/datos-comparar.mjs antes despues`.
- Los colores de three r128 son lineales: en modelos nuevos usar `convertSRGBToLinear()`.
- **No correr dos `prueba-piezas` a la vez:** las dos cambian las escenas por turnos y dejan una opción con la pieza equivocada.
- Scripts largos: escribirlos en un archivo `.mjs`, no con `node -e` (comillas y `\` se rompen).

## Cómo probar
Chrome sin ventana: `chrome --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --virtual-time-budget=9000 --screenshot=… página.html`. Para capturar el 3D, inyectar antes de la página `requestAnimationFrame` con `setTimeout(33)` y `preserveDrawingBuffer:true`. Chrome headless no baja de 500 px de ancho: para celular, usar un iframe de 390 px. Pruebas en `pruebas/`: `prueba-piezas`, `prueba-accesible <página>`, `prueba-contraste`, `prueba-seguridad`, `prueba-panel`, `prueba-panel-idiomas`, `prueba-tienda`, `prueba-dibujo` (cuántas veces se dibuja la escena quieta). Pocas capturas por cambio: cada imagen consume bastante uso de Claude.

Nota: la skill nació en un proyecto con más opciones de PC; si menciona algún archivo que no está en este repositorio, manda lo que dice este archivo.
