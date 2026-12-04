# Guía: modelar una pieza nueva para la biblioteca

Se usa cuando una build pide una pieza que **no está en `componentes/`** (comprobarlo antes con `node herramientas/buscar-pieza.mjs "<nombre de la tienda>" --tipo <tipo>`: si dice VARIANTE, la pieza no está; si dice PROBABLE, comparar las fotos primero). La pieza se busca en internet y se modela desde cero, fiel a sus fotos y a su ficha; no se reemplaza por otra parecida. Al terminar queda en la biblioteca para la próxima build.

Regla de siempre: ninguna medida inventada. Lo que sale de una ficha lleva su fuente; lo que se estima de una foto se marca «aproximado».

---

## 1. Reunir referencias

1. **Ficha con medidas.** Primero la página de la tienda citada en la build (es la que se va a enlazar); si no trae medidas, la del fabricante. Para una gráfica hacen falta: largo × alto × grosor (mm), cantidad de ventiladores, conector de energía, consumo y fuente recomendada.
2. **Fotos.** Todas las de la galería de la tienda (WooCommerce: atributo `data-large_image`) y, si hace falta, las del fabricante. Se guardan en `refs/productos/<tipo>-<marca>-<modelo>/1.png, 2.png…`. Sirven: frente, canto superior, placa trasera, soporte, perspectiva.
3. **Si la tienda bloquea la lectura** (Amazon, Alkosto, Homecenter, Falabella a veces): pedir a la persona las fotos de la página y los datos que falten (medidas, existencias). No seguir con medidas supuestas.
4. **Mirar las fotos juntas** en una hoja (HTML con las imágenes en grilla → captura con Chrome) y anotar lo característico: colores, franjas, logos y textos visibles, forma de la carcasa, qué se ve por arriba (aletas, tubos), placa trasera.

Herramientas: `herramientas/refs-galeria.mjs <carpeta> <url>` (galería de fotos de un producto, con su `fuentes.json`), `curl` para fotos sueltas.

## 2. Forma estándar de una pieza de la biblioteca

Archivo `componentes/<tipo>/<marca-modelo>.js` con este encabezado:

```
//@@pieza <tipo>/<marca-modelo> — la usa la opción N
//@@datos {"tipo":"gpu","nombre":"…","medidasMm":{"largo":…,"alto":…,"grosor":…},"ventiladores":…,"conector":"…","fuentes":["https://…"],"fotos":["refs/productos/…"],"detalle":{…}}
// ══ GPU <nombre>: L × A × G mm (ficha de …). Forma y colores según … (refs/…). Aproximado: …
<código de la escena>
```

- `//@@datos` es JSON en una sola línea: fuentes y fotos obligatorias (deben existir; si la tienda bloquea las fotos, `fotosNota` dice por qué no hay), medidas de la ficha y `detalle` (lo que lee el visor de detalle, ver §4).
- La escena la inserta `herramientas/generar.mjs` donde la escena de la opción dice `//@@usa <tipo>/<marca-modelo>`.
- Tipos (una carpeta cada uno): `gabinete`, `board`, `cpu`, `disipador`, `ram`, `ssd`, `gpu`, `fuente`, `wifi`, `monitor`, `teclado`, `mouse`, `audifonos`, `pad`. Además: `base/` (lo común de todas las escenas), `cables/` (recorridos de una escena, no se compran) y `otros/`.

### Cómo se arma una escena (opciones 1–7)
Una escena es casi solo la lista de piezas, en este orden (cada pieza usa lo que definieron las anteriores):

```
const HOME={…},CAM_MAX=2200,LUZ_IN=[…],ROOTZ=0,RANURAS_GRAFICA=2;   // encuadre y ranuras que tapa la gráfica
//@@usa base/escena-pc          renderizador, luces, materiales M.*, B, Cyl, Inst, Fan, glow, rgbFan, grupo(), bundle, rearWall
//@@usa gabinete/…              define CX, CY, CZ, t, OFF, F, FUENTE (y RAD_TECHO si admite radiador arriba), cerrarGabinete()
//@@usa board/…                 define X, zb, BX0…BY1, HOLES, M.pcb, cx, cy, RAM_X, M2; dibuja el zócalo
//@@usa cpu/…                   usa cx, cy, zb
//@@usa disipador/…             usa cx, cy, zb (la líquida también RAD_TECHO); crea su grupo: grupo('cooler') o grupo('aio')
//@@usa ram/…                   usa RAM_X (ranuras donde van 2 módulos) y zb
//@@usa ssd/…                   usa M2 = [x donde empieza, y del centro] y zb
//@@usa gpu/…                   ranura PCIe x16 (ver abajo); define gx0, gx1, gz0, gz1
//@@usa fuente/…                usa FUENTE = [y del piso, z del centro] y X; define py0, py1, px0, pz0, pz1
(cables de la escena)
cerrarGabinete();               pared trasera con los huecos de board, ventilador, ranuras y fuente
//@@usa wifi/…                  grupo('wifi')
//@@usa base/perifericos        F, texturas, buildPad/buildKeyboardTKL/buildMouse/buildHeadset/buildMonitor, ESCRITORIO, marcar/correr
//@@usa pad|teclado|mouse|audifonos|monitor/…
```

Periféricos: cada uno se dibuja donde estaba en su escena original, entre `marcar('<parte>')` y `correr('<parte>')`. Para ponerlo en otro lugar, la escena escribe antes `ESCRITORIO.<parte>=[x,z]` (centro de la pieza sobre el escritorio) y `correr()` lo traslada con sus cables. La altura del escritorio (`F`) la da el gabinete.

### Ficha (`//@@datos`) según el tipo
| Tipo | Además de nombre, fuentes y fotos |
|---|---|
| gabinete | `medidasMm` (fondo, ancho, alto), `boards` (formatos que admite, si la ficha lo dice), `graficaMaxMm`, `anclas` (OFF, FUENTE, RAD_TECHO, ranuras). Si el lateral es de acero (sin ventana), el código define `PANEL_TEXTO='Tapa lateral'` y `PANEL_INICIAL=false`: el botón se llama así y la página empieza sin la tapa para ver las piezas (primer caso: Thermaltake Versa H17) |
| board | `formato` (ATX, Micro-ATX), `zocalo`, `memoria` (DDR4/DDR5), `ranurasRam`, `medidasMm`, `anclas` (cx, cy, RAM_X, M2), `detalle` |
| cpu | `zocalo`, `traeDisipador`, `detalle` |
| disipador | `clase` (aire/líquida), `zocalos`, medidas (`medidasMm` o `radiadorMm`), `necesita` (p. ej. RAD_TECHO) |
| ram | `memoria`, `modulos`, `medidasMm`, `detalle` |
| ssd | `formato` (M.2 2280), `medidasMm`, `detalle` |
| gpu | `medidasMm` (largo, alto, grosor), `ventiladores`, `conector`, `consumoW`, `fuenteRecomendadaW`, `detalle` |
| fuente | `medidasMm` (ancho 150, alto 86, largo), `detalle` |
| wifi y periféricos | `medidasMm` si la ficha las da; `detalle` para mouse, teclado y audífonos |

`pruebas/prueba-piezas.mjs` usa estos campos para saber si una combinación existe en la vida real (zócalo, DDR4/DDR5, formato de board, radiador, largo de gráfica) antes de probarla.

### Contrato de una gráfica (`gpu/`)

La pieza se ubica sola en la **ranura PCIe x16** de cualquier board de la biblioteca, en coordenadas internas del armado:

| Nombre | Qué es |
|---|---|
| `X` = 186,5 | pared trasera del gabinete (el soporte de la gráfica va ahí) |
| `zb` | cara de la board (la gráfica sale hacia +z) |
| ranura x16 | centrada en y = 40; la PCB de la gráfica queda arriba, en y = 40…41,6 |
| eje x | a lo largo de la gráfica; el extremo del soporte en `gx1 = 178`, el otro en `gx0 = gx1 − largo` |
| eje y | grosor: de `gyB = gyT − grosor` a `gyT = 41,6`; los ventiladores miran hacia −y |
| eje z | alto: de `gz0 = zb` a `gz1 = zb + alto` |

**Debe definir** `gx0`, `gx1`, `gz0` y `gz1`: los usan los cables (cable de energía a `gx1−50, gz1`) y las cotas.
**Puede usar** solo lo que todas las escenas traen: `B(x0,x1,y0,y1,z0,z1,mat,'gpu')`, `Cyl`, `Inst`, `Fan(r,'gpu',pos,'-y',vel)`, `std(color,rugosidad,metal)`, `canvasTex`, `rng`, `V`, `THREE`, `groups.gpu` y los materiales `M.gpuPcb`, `M.gold`, `M.shroud`, `M.shroudGrey`, `M.alu`, `M.copper`, `M.metal`, `M.plastic`, `M.plasticSoft`, `M.screw`. Todo va al grupo `'gpu'`.
Colores nuevos: `std(new THREE.Color('#hex').convertSRGBToLinear(), …)` (three r128 trabaja en lineal).
Textos (logos, «GEFORCE RTX»): `canvasTex` sobre un plano; el armado está reflejado, así que el texto se dibuja en espejo (`g.scale(-1,1)`).

## 3. Modelar la versión simple (escena)

1. Partir de la pieza más parecida de la biblioteca solo como **esqueleto** (estructura del código), nunca por su forma.
2. Poner las medidas de la ficha en las constantes (`gx0`, `gyB`, `gz1`).
3. Repartir los ventiladores según la foto de frente (posiciones medidas sobre la foto, proporcionales al largo).
4. Reproducir lo que se ve en la escena: carcasa y sus colores, franjas, canto superior (lo que se ve por el vidrio), placa trasera, conector de energía, soporte con sus salidas.
5. Escribir en el comentario de la sección de dónde sale cada cosa y qué es aproximado.

## 4. Versión detallada (visor y ensamblado)

La lee `buildGPU(sp)` desde `detalle` (y desde `DSPEC.gpu` de la build): `L`, `H`, `T` (mm), `fans`, `conn` (8, 16 o 0), `brand`, `edge` (texto del canto), `hub` (logo de los ventiladores), `accent` (color de los detalles), `style` (`ventus`, `windforce`, `challenger`, `astral` o `generic`), y opcionales `fanR`, `fanX`, `frente` (color de la carcasa frontal) y `aroVentilador` (color del aro alrededor de cada ventilador). Si la pieza tiene un rasgo que ningún `style` dibuja, se agrega un `style` nuevo en `buildGPU` (plantilla) siguiendo las fotos; las dos versiones deben coincidir entre sí y con las fotos.

## 5. Comprobar

1. **Que funcione en cualquier escena:** `node pruebas/prueba-piezas.mjs <tipo> [opciones]` (o `todos`) pone cada pieza de ese tipo en las escenas de las opciones indicadas (1, 6 y 7 si no se dice) en lugar de la que tenían, y revisa en Chrome que no haya errores (escena y visor), además de la ficha `//@@datos` y de lo que el tipo debe definir. Las combinaciones que no existen en la vida real se informan como «no compatible».
   Si se reorganiza código sin querer cambiar lo que se ve: `node herramientas/huella-escenas.mjs guardar antes.json` antes y `node herramientas/huella-escenas.mjs comparar antes.json` después (mallas, triángulos, colores y posiciones de cada grupo).
2. **Que se parezca a las fotos:** `node herramientas/comparar-fotos.mjs salida.png N:gpu@refs/productos/…/2.png` (escena, desde abajo) y `node herramientas/comparar-detalle.mjs salida.png N:gpu@…` (visor), con la foto que se indique al lado. Para una pieza que todavía no está en ninguna build: armar una versión de prueba de una opción con la pieza (escena y `detalle`), comparar y devolver todo como estaba. Corregir y repetir hasta que colores, ventiladores, franjas y logos coincidan.
3. **Que quepa:** el largo contra el máximo del gabinete (compatibilidad del JSON) y el conector contra la fuente.

## Lo que enseñó la primera prueba (RTX 5070 Ventus 3X, 28/11/2026)
- **Mirar el color de cada zona en la foto de frente antes de modelar.** La primera versión tenía el frente negro con dos franjas plateadas; en la foto el frente es casi todo plateado con un aro negro en cada ventilador. La hoja de comparación lo mostró enseguida.
- **El largo no se valida solo:** `pruebas/prueba-piezas.mjs` revisa que la pieza funcione, no que quepa. Una gráfica de 302 mm no cabe en un gabinete de 275 mm aunque la escena se dibuje.
- **El cable de energía** de las escenas llega a `gx1 − 50`: poner el conector cerca de ahí, o mover el cable si la foto lo muestra en otro lado.
- **Las aspas de los ventiladores** de la escena salen grises con la luz; la forma de `Fan()` es genérica (aproximado).

## 6. Guardar

- Dejar la pieza en `componentes/<tipo>/`, las fotos en `refs/productos/…` y su entrada en `refs/productos/indice.json`.
- En la build: `//@@usa <tipo>/<nombre>` en la escena, `detalle.gpu` igual al `detalle` de la ficha, y en las notas qué es medida real y qué es aproximado.
