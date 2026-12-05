# Escena 3D con la biblioteca de piezas

Todo esto pasa en la carpeta `motor/` del repositorio https://github.com/Micho021/pc-builder-3d (si no está en este computador, clonarlo con `git clone https://github.com/Micho021/pc-builder-3d` y trabajar desde su carpeta `motor/`). El paso a paso completo para modelar una pieza nueva está en su `GUIA-modelar-pieza.md`. Aquí va lo necesario para armar una escena.

## Biblioteca
`componentes/<tipo>/<marca-modelo>.js`. Los tipos son: gabinete, board, cpu, disipador, ram, ssd, gpu, fuente, wifi, monitor, teclado, mouse, audifonos y pad.

Cada pieza tiene:
- `//@@pieza <tipo>/<nombre> — la usan las opciones …`
- `//@@datos {…}`: ficha en JSON de una línea con nombre, medidas, fuentes, fotos, `detalle` para el visor y, según el tipo, zócalo, memoria, formato, anclas, etc.
- el código de la escena, con comentarios que dicen de dónde sale cada forma y medida.

Para saber si una pieza ya está: `node herramientas/buscar-pieza.mjs "<nombre de la tienda>" --tipo <tipo>` (MISMA, PROBABLE, VARIANTE o PARECIDA; ver el paso 4 de la skill). Solo MISMA, o PROBABLE confirmada con las fotos, cuenta como la misma pieza; una VARIANTE se modela aparte (modelos exactos) o se usa como «modelo 3D aproximado» (modelos rápidos). Para ver todo lo que hay, listar las carpetas y leer la línea `//@@datos` de cada pieza.

## Una escena es una lista de piezas
`escenas/opcion-N.js`, en este orden (cada pieza usa lo que definen las anteriores):

```
//@@ escena
const HOME={pos:new THREE.Vector3(…),tgt:new THREE.Vector3(…)},CAM_MAX=2200,LUZ_IN=[-20,60,-40],ROOTZ=0,RANURAS_GRAFICA=2;
//@@usa base/escena-pc
//@@usa gabinete/…        define CX, CY, CZ, OFF, F, FUENTE (RAD_TECHO si admite radiador arriba) y cerrarGabinete()
//@@usa board/…           define X, zb, contorno, cx, cy (zócalo), RAM_X (ranuras), M2
//@@usa cpu/…
//@@usa disipador/…       la refrigeración líquida necesita RAD_TECHO del gabinete
//@@usa ram/…
//@@usa ssd/…
//@@usa gpu/…             o otros/sin-tarjeta-grafica (y RANURAS_GRAFICA=0)
//@@usa fuente/…
(cables: bundle(...) desde la fuente a cada conector; recorrido aproximado)
cerrarGabinete();
//@@usa wifi/…            si hace falta
//@@usa base/perifericos
//@@usa pad/… teclado/… mouse/… audifonos/… monitor/…
(medidas, despiece, centros, foco, orden y conexiones3d: copiar de una escena parecida y ajustar)
```

- **Cotas:** `dline(a,b)` sin texto escribe sola el largo de la línea en mm, y las líneas salen de las medidas de las fichas. No escribir el número a mano, porque al copiar una escena quedaría el de otra pieza. Solo se pone texto para lo que no es una medida.

- `RANURAS_GRAFICA`: cuántas ranuras traseras tapa la gráfica. El grosor de la ficha dividido por 20,32 mm, redondeado hacia arriba.
- **Periféricos:** cada uno aparece donde estaba en su escena original. Para ubicarlo en otro lugar, escribir `ESCRITORIO.<parte>=[x,z]` después de `//@@usa base/perifericos`. Las partes son `kb`, `mouse`, `pad`, `monitor` y `headset`. El valor es el centro de la pieza sobre el escritorio, en coordenadas del mundo: el usuario mira hacia −x y su derecha es +z.
- Partir de la escena de una opción parecida (mismo gabinete o mismo tamaño) ahorra el encuadre, los cables y las partes finales.

## Pieza que no está
1. Fotos y ficha de esa pieza exacta, en la tienda citada o con el fabricante. Guardar las fotos en `refs/productos/<tipo>-<marca>-<modelo>/`.
2. Usar la pieza más parecida solo como esqueleto del código. La forma, los colores y las medidas salen de las fotos y de la ficha.
3. Cumplir el contrato del tipo (qué lee y qué define): ver `GUIA-modelar-pieza.md`.
4. Escribir el `detalle` para el visor. Si ningún estilo del visor dibuja un rasgo de la pieza, se agrega uno en `buildGPU`/`buildMB`/… de `plantilla/pc.html`.
5. Comparar con las fotos (`herramientas/comparar-fotos.mjs` para la escena, `herramientas/comparar-detalle.mjs` para el visor) y corregir hasta que coincidan.
6. Probar con `node pruebas/prueba-piezas.mjs <tipo>`: la pone en otras escenas y revisa errores, la ficha y la compatibilidad.

## Plataformas y casos especiales
- **Intel (LGA1700):** el visor de detalle acepta `intel:true` en `cpu` y en `mb` (zócalo LGA1700), y `laminar:true` en el `detalle` de los procesadores que traen el disipador Intel Laminar RM1 (`disipador/intel-laminar-rm1`). El simulador y el ensamblado leen el zócalo de la ficha (`socket`), no suponen AM4/AM5. Ensayo completo: `node pruebas/prueba-pc-intel.mjs`.
- **Fuente arriba** (ej.: `gabinete/clanm-kaesar-mesh`): el gabinete da `FUENTE` con su posición en coordenadas internas; la fuente y los cables se acomodan solos.
- **Servidor o PC sin periféricos:** la escena no usa `base/perifericos` ni periféricos, y `HOME` se acerca a la torre.
- **Board con la ranura x16 más abajo que en el modelo común:** se dibuja la ranura donde encajan las gráficas de la biblioteca y se anota en la ficha cuánto difiere de la real.
- **Audífonos nuevos:** se modelan de pie (copas a lo largo de z, diadema hacia +y, micrófono como tubo hacia −x); la plantilla los acuesta sola sobre la mesa (`acostarAudifonos()`).
- **Monitores:** la pantalla usa `fondoPantalla(g,w,h,etiqueta)` de `base/escena-pc.js` (fondo propio al estilo de Windows 11), no una imagen bajada.

## Trampas al modelar
- Si los huecos de los ventiladores en una tapa se tocan entre sí o con el borde, three.js no los recorta y el ventilador queda tapado: revisar `fanR`/`fanX` y los radios.
- En el costado de un módulo de RAM, el ancho del dibujo cae sobre la altura del módulo: puede hacer falta girar y voltear la textura (ver `ram/patriot-viper-venom-ddr5-6000-16`).
- En `logo` de los teclados, `d`, `s` y `w` van en unidades de tecla (fila, columna, ancho), no en mm.
- Colores en three r128: usar `convertSRGBToLinear()`.

## Comprobar
- **No correr dos `prueba-piezas` a la vez:** las dos cambian las escenas por turnos y dejan una opción con la pieza equivocada.
- Ver una pieza de la biblioteca sin tocar ninguna opción: `node .piezas-tmp/ver-lib.mjs <tipo/nombre> <grupo> <dx,dy,dz> <salida.png> [k] [opción]`. Varias piezas juntas (aunque `prueba-piezas` las salte por incompatibles): `node .piezas-tmp/ver-varias.mjs …`. Visor de detalle con ficha propia: `node .piezas-tmp/ver-detalle.mjs …` (uso completo en el `CLAUDE.md` del motor).
- Captura en calidad «alta» (con reflejos y sombras de contacto; en Chrome sin ventana el bucle normal es muy lento): `node .piezas-tmp/captura-alta.mjs <página> "<js que mueve la cámara>" <salida.png> [ancho] [alto]` dibuja un solo cuadro.
- `node pruebas/prueba-piezas.mjs <tipo> [opciones]`: que la pieza funcione en otras escenas.
- `node herramientas/huella-escenas.mjs guardar|comparar <archivo>`: para reorganizar código sin cambiar lo que se ve.
- Una captura en Chrome sin ventana (ver «Cómo probar» en `motor/CLAUDE.md`) para mirar el resultado (una o pocas: cada imagen consume bastante).
