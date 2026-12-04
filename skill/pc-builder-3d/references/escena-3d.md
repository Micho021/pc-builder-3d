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

## Comprobar
- `node pruebas/prueba-piezas.mjs <tipo> [opciones]`: que la pieza funcione en otras escenas.
- `node herramientas/huella-escenas.mjs guardar|comparar <archivo>`: para reorganizar código sin cambiar lo que se ve.
- Una captura en Chrome sin ventana (ver «Cómo probar» en `motor/CLAUDE.md`) para mirar el resultado (una o pocas: cada imagen consume bastante).
