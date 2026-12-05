# La página

Se arma con la carpeta `motor/` del repositorio https://github.com/Micho021/pc-builder-3d (si no está en este computador, clonarlo con `git clone https://github.com/Micho021/pc-builder-3d` y trabajar desde su carpeta `motor/`) (three.js r128: no actualizarlo).

## Archivos de una opción
- `builds/opcion-N.json`: todos los datos. Usar como modelo `builds/opcion-1.json`. Campos: `titulo`, `eyebrow`, `h1`, `preciosConsultados`, `totalTexto`, `pago` (si la tienda cobra distinto según la forma de pago), `grupos`, `piezas` (id, name, store, price, pt, d, url, st), `etiquetas`, `consumo` (vatios por pieza, con fuente en las notas), `compatibilidad`, `conexiones`, `detalle` (lo que dibuja el visor; copiar el `detalle` de la ficha de cada pieza), `rendimiento` (qué procesador y gráfica buscar en `datos/passmark.json`), `primerEncendido` y `notas`.
- `escenas/opcion-N.js`: la escena (ver escena-3d.md).
- **El número N es solo interno.** Es el primer número libre en `builds/` (para no pisar opciones que ya existen) y nunca se muestra: ni en `eyebrow`, ni en `titulo`, `h1` o `menu`. Quien pide un PC no sabe de las otras opciones guardadas en la carpeta, así que «Opción 17» lo confunde. Si el `eyebrow` del modelo empieza con «Opción N ·», al copiarlo se quita ese número. Si se entregan varias opciones juntas, se llaman por su nombre corto (`menu.titulo`) o, si hace falta numerarlas, «Opción 1, 2, 3…» según el orden de la entrega, no según el número del archivo.
- PassMark nuevo: agregarlo a `datos/passmark.json`, con su enlace.
- Control de calidad (paso 3b): cada pieza puede llevar `"q": {"tipo":"ok|info|alerta","texto":"…","fuentes":[["nombre","url"]]}`; la plantilla lo dibuja debajo de la pieza. Ver [control-de-calidad.md](control-de-calidad.md).

## Generar y probar
1. `node herramientas/generar.mjs N` → `pc-opcion-N.html` (plantilla + escena + datos).
2. El primer encendido sale de `primerEncendido` del JSON (placa, tecla de arranque `boot`, perfil de la RAM `prof`, tipo de gráfica `gpu`: nvidia/amd/arc/igpu, y frecuencia del monitor `hz`). No hay que tocar la plantilla.
3. Probar en Chrome sin ventana: ver «Cómo probar» en `motor/CLAUDE.md`. Revisar que no haya errores, que la escena se vea bien, que el visor de detalle abra cada pieza y que funcionen el ensamblado y las conexiones.
4. **Una sola opción:** se entrega como su propia página (`pc-opcion-N.html`). Antes de publicarla, comprobar que funcione sola.
5. **Varias opciones (2 o más) van juntas en un solo artefacto**, con menú arriba y «Comparar opciones» (tabla de precios, piezas, PassMark, consumo y existencias; gabinetes a escala; y «Ver los gabinetes en 3D», las torres completas lado a lado a escala real):
   ```
   node herramientas/juntar-opciones.mjs 15 16 17 --titulo "PCs para jugar en 1080p" [--sub "Colombia · precios del 2 dic 2026"] [--idioma en] [--tienda <carpeta>] --salida pc-varias.html
   ```
   - Cada opción se arma primero como siempre (JSON + escena); la herramienta las genera con el mismo idioma y tienda y las junta.
   - En cada `builds/opcion-N.json` poner `"menu":{"titulo":"Económica","sub":"lo justo para jugar"}`: es el nombre corto del menú y del comparador (sin él usa el `h1`, que suele ser largo).
   - El gabinete necesita `medidasMm` (`{"ancho":…,"fondo":…,"alto":…,"fuente":"…"}`, de la ficha) para salir en el dibujo a escala y en el 3D; la herramienta avisa si falta.
   - Probar: abrir la página, cambiar de opción en el menú, abrir «Comparar opciones» y «Ver los gabinetes en 3D» (tarda unos segundos por opción la primera vez). Con varias opciones se publica **un solo artefacto**, no uno por opción.
   - `./build.sh` solo arma la página del ejemplo (`../index.html`): no tiene que ver con esto.

**Ensayo antes de entregar:** abrir la página en Chrome sin ventana y revisar que no haya errores; `node pruebas/prueba-accesible.mjs pc-opcion-N.html` y, si hay piezas nuevas, `node pruebas/prueba-piezas.mjs <tipo> N`. Si falla, el problema está en el motor y hay que arreglarlo antes de seguir.

## Lo que la persona quiere en la página (mantener)
- Panel de consumo y costo de la luz.
- Puntajes PassMark.
- Recorrido cinematográfico y ensamblado (automático, con flechas, tocando piezas y cinematográfico).
- Foto para compartir.
- Compatibilidad, con «¿Cabe en tu escritorio?».
- Lista de compras.
- Guía de conexiones.
- Primer encendido.
- Flujo de aire.
- «Probar con otra pieza».
- «Pregúntale a Claude».
- Niveles de calidad (básica, media y alta, con diferencias grandes). Calidad va siempre visible en la barra principal.
- Realismo (5/12/2026): superficies con grano y brillo irregular (`modulos/superficies.js`, media y alta) y, solo en alta, reflejos de un estudio fotográfico real y sombras de contacto en rincones y uniones (`modulos/realismo.js`). Viene solo con la plantilla: no hay que hacer nada por opción.
- «Habitación» (Explorar → Ver): escritorio de madera, cuarto con ventana y sol. Se acomoda sola a la escena de cada opción (usa la caja de las piezas y `HOME`); no hay que configurarla. Si una escena nueva no define `floor` a la altura del escritorio, el escritorio queda a y = 0. Afuera de la ventana se ve blanco con un resplandor hacia arriba, como en una foto de interior (lo pidió la persona en vez de un cielo dibujado). Se recuerda en el navegador (`HAB.poner(true|false)`).
- Periféricos naturales: los audífonos se acuestan solos sobre la mesa (diadema apoyada, micrófono recogido, cable desde la copa) y los monitores muestran un fondo al estilo de Windows 11 (`fondoPantalla()`, dibujo propio). Al modelar unos audífonos nuevos, hacerlos de pie como los demás (copas a lo largo de z, diadema hacia +y, micrófono como tubo hacia −x): la plantilla los acuesta.
- Después de cambiar algo que se vea en la escena, volver a tomar las vistas previas (`node previas-capturar.mjs N`).
- Estilos: neón, minimalista, plano técnico y vidrio.
- Interfaz simple: Calidad, Etiquetas, Despiece, Explorar ▾, Centrar vista; 3 pestañas; tarjetas que se expanden.
- Las etiquetas 3D no se agrandan al pasar el mouse.
- Botones «Cerrar» bien visibles.
- En modo tienda, la tienda puede ocultar cualquiera de estas funciones (ver «Funciones ocultas» en [modo-tienda.md](modo-tienda.md)); en una página normal van todas.

## Idioma de la página
La página sale en el idioma que se eligió en el cuestionario. Hay dos partes:
1. **Los textos de la build** (título, descripciones, notas, compatibilidad, conexiones, primer encendido, nombre en PassMark): se escriben directamente en ese idioma en `builds/opcion-N.json`. Los nombres de productos y tiendas no se traducen.
2. **La interfaz** (botones, pestañas, paneles, visor, ensamblado, chat, PDF): la traduce Claude en la sesión, una sola vez por idioma, y queda guardada.
   ```
   node herramientas/idioma.mjs extraer              # textos actuales de la interfaz → idiomas/cadenas-es.json (+ contexto-es.json)
   node herramientas/idioma.mjs pendientes <código>  # idiomas/<código>-pendientes.json con lo que falta (si ya existe idiomas/<código>.json, solo lo nuevo)
   (Claude llena las traducciones de ese archivo)
   node herramientas/idioma.mjs unir <código>        # las revisa y las agrega a idiomas/<código>.json
   node herramientas/generar.mjs N --idioma <código> [--tienda …]
   node herramientas/idioma-revisar.mjs <página.html> N   # abre la página en Chrome y lista lo que siga en español y no sea dato del JSON
   ```
   Reglas al traducir:
   - Mirar en `contexto-es.json` dónde va cada texto. Muchos son pedazos de una frase que se arma con datos («Paso ${…} de ${…} · », « cm de ancho»): la traducción debe encajar al unirse.
   - Conservar tal cual las `${…}` y las `{n}`/`{fecha}`, y los espacios del principio y del final.
   - No traducir nombres de productos, marcas, tiendas ni programas, ni siglas (BIOS, USB, RGB, PassMark, CPU Mark).
   - Las fechas de la cotización salen solas en el formato del idioma.
   - Al terminar, correr `herramientas/idioma-revisar.mjs` y mirar una captura.
- Idiomas listos: francés (`idiomas/fr.json`, 28/11/2026) e inglés (`idiomas/en.json`, 1/12/2026, opción 14). Español es el original.
- Página en inglés: en `formato` poner `"locale":"en-US"` (las fechas salen «Dec 1, 2026», porque 1/12/2026 se leería como 12 de enero) e `"idiomaRespuesta":"inglés (English)"` para que «Pregúntale a Claude» responda en inglés. En `st` escribir la fecha como «checked Dec 1, 2026» (el aviso de antigüedad de precios la entiende).

## País distinto de Colombia
La plantilla escribe números en formato colombiano y trae la luz a 900 COP/kWh. Para otro país, el JSON lleva:
- `"pais"`, `"moneda"` (p. ej. MX, MXN) e `"idioma"` (p. ej. es-MX);
- `"formato":{"locale":"es-MX","decimal":".","paisNombre":"México","textoPrecios":"Precios en pesos mexicanos (MXN), con coma de miles."}`;
- `"luz":{"precioKwh":1.369,"paso":0.01,"nota":"…tarifa, fecha y fuente…"}` (buscar la tarifa del país; nunca de memoria).
Con una moneda distinta de COP no aparece «Probar con otra pieza» (su catálogo está en COP): decírselo a la persona. Primer caso: opción 12, México (30/11/2026).

## Publicar
- **Artefacto nuevo:** preguntar antes. Después, herramienta Artifact con `file_path` en la página generada. Si se usa «Pregúntale a Claude», declarar las capacidades `sample` y `downloads`.
- **Artefacto que ya existe:** republicar sin preguntar después de un cambio pedido.
