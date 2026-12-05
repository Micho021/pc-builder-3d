# PC Builder 3D

*[Read in English](README.md)*

### ▶ [Abrir la página en línea](https://micho021.github.io/pc-builder-3d/)

Páginas interactivas que muestran un PC de escritorio pieza por pieza, con **precios reales de tiendas reales**, un **modelo 3D de cada pieza** y lo que de verdad necesita quien compra: compatibilidad, consumo y costo de la luz, rendimiento PassMark, lista de compras, guía de conexiones y primer encendido.

![Demostración de PC Builder 3D](docs/pc-builder-3d.gif)

El video completo (90 s) está en la sección [Releases](../../releases).

## Cómo abrirlo

**En línea:** [micho021.github.io/pc-builder-3d](https://micho021.github.io/pc-builder-3d/), sin instalar nada.

**En tu computador:** abre `index.html`. Es toda la página, en un solo archivo. Para tenerla: botón verde **Code** → **Download ZIP**, descomprime y haz doble clic en `index.html`.

## Qué hay en este repositorio

| | Qué es | ¿Lo necesitas? |
|---|---|---|
| `index.html` | **La página** | **Sí: abre este** |
| `README.md`, `README.es.md` | Este texto | — |
| `docs/` | El GIF de arriba | No |
| `skill/` | Una skill de Claude que arma la página de un PC nuevo de punta a punta: cuestionario, búsqueda en tiendas, revisión de precios, control de calidad, escena 3D y página | Solo si usas Claude |
| `motor/` | El motor que arma la página: datos, biblioteca de piezas 3D, herramientas y pruebas ([cómo funciona](motor/README.md)) | Solo para armar la página de tu propio PC |
| `LICENSE` | Licencia MIT | — |

## El PC de ejemplo

Un PC para Estados Unidos: **PC para jugar en 1080p con monitor y periféricos, US$1.392,18** antes de impuestos y envío, todo nuevo y todo en Newegg (precios consultados el 2 de diciembre de 2026). La página está en inglés.

| Pieza | Precio |
|---|---|
| AMD Ryzen 5 5600 | $136.99 |
| GIGABYTE B550M DS3H | $115.00 |
| Corsair Vengeance LPX 16 GB (2 × 8 GB) DDR4-3200 | $119.00 |
| Kingston NV3 1 TB NVMe | $156.00 |
| GIGABYTE GeForce RTX 5060 WINDFORCE OC 8 GB | $499.99 |
| Corsair CX650 80 PLUS Bronze | $77.99 |
| GameMax Defender Mesh | $62.99 |
| Acer AOpen 24KG1Y X3 23.8" 200 Hz IPS | $94.99 |
| HyperX Alloy Origins Core | $79.95 |
| Logitech G203 LIGHTSYNC (blanco) | $24.99 |
| Audífonos Logitech H111 | $24.29 |

Seis de estas piezas las venden vendedores del Marketplace de Newegg; la página dice cuáles. Los precios cambian cada semana: mira la fecha junto a cada uno antes de comprar. El GIF de demostración se grabó con otro PC armado con el mismo motor.

## Qué hace la página

- Escena 3D (three.js r128): girar, despiece, recorrido cinematográfico, ensamblado paso a paso, flujo de aire, guía de conexiones.
- Niveles de calidad (básica / media / alta) y cuatro estilos (neón, minimalista, plano técnico, vidrio).
- **Funciona en el celular:** diseño propio para pantallas pequeñas, controles táctiles (arrastrar para girar, pellizcar para acercar) y el botón de calidad siempre a la mano para celulares más lentos.
- Revisión de compatibilidad (socket, DDR4/DDR5, largo de la gráfica frente al gabinete, fuente, disipador…), con fuentes.
- Consumo eléctrico y costo de la luz al mes.
- Rendimiento **solo de PassMark** (CPU Mark, Single Thread, G3D Mark).
- Reseñas bajo cada pieza (control de calidad), con enlaces a las reseñas.
- Lista de compras con enlaces, «¿Cabe en tu escritorio?», foto para compartir y guía del primer encendido.
- Varias opciones en una página: un menú para pasar de una a otra y **Comparar opciones** (precios, piezas, PassMark, consumo, existencias, los gabinetes dibujados a escala y las torres completas en 3D, lado a lado y a escala real).
- Modo tienda: una tienda de computadores puede poner su logo, sus colores y su contacto, y sacar la cotización en PDF.
- La interfaz se puede armar en inglés, español o francés (esta página está en inglés).
- «Pregúntale a Claude sobre esta opción»: **no está disponible en este sitio.** Solo aparece cuando la página se abre como artefacto dentro de Claude, y ahí cada pregunta usa la cuenta de Claude de quien pregunta.

## La regla de los datos

**No se inventa ningún dato.** Cada precio, existencia, medida, consumo o puntaje sale de una página citada, con enlace y fecha de consulta. Lo que no se pudo verificar se dice («no encontrado», «aproximado»). Si dos fuentes se contradicen, se muestran las dos. Los modelos 3D se hacen a partir de fotos reales del producto; en el código está de dónde sale cada forma y medida, y lo que no se confirmó con foto queda marcado como aproximado.

## Que Claude te arme uno (skill)

`skill/pc-builder-3d/` es una skill para [Claude Code](https://claude.com/claude-code) (terminal, app de escritorio o VS Code). Para instalarla, pega esto en Claude Code:

> Clona https://github.com/Micho021/pc-builder-3d en la carpeta que prefieras e instala la skill de su carpeta skill/pc-builder-3d como skill personal (~/.claude/skills/pc-builder-3d).

Después pide un PC, por ejemplo: *«Ármame un PC para jugar por unos 4 millones con tiendas de Colombia»*. Claude hace unas preguntas, busca en tiendas reales, revisa cada precio y arma la página 3D con el motor de `motor/`.

**Lo que necesitas:**
- [Claude Code](https://claude.com/claude-code), [Node.js](https://nodejs.org/) y Git.
- Google Chrome, para probar las páginas.
- **[Claude in Chrome](https://claude.com/chrome)** (extensión de Chrome), **muy recomendada**: muchas tiendas bloquean la lectura automática (Newegg, la tienda de este ejemplo, es una de ellas) y Claude solo puede leer sus precios a través de tu navegador. Sin ella, Claude te pedirá capturas de pantalla de esas páginas.

**Para tiendas de computadores:** `skill/pc-builder-3d-store/` es la misma skill, que se llama con `/pc-builder-3d-store` (se instala igual, en `~/.claude/skills/pc-builder-3d-store`, junto a la principal). La tienda carga su catálogo y su marca una vez, elige qué funciones de la página no quiere que vea su cliente (PassMark, costo de la luz, reseñas, «Pregúntale a Claude», habitación, recorrido…) y cotiza solo con sus productos, con su logo, su contacto y la cotización en PDF. El panel de la tienda (`motor/tiendas/panel-tienda.html`) trae las mismas casillas.

### Modelos 3D: rápidos o exactos

La biblioteca de [`motor/componentes/`](motor/componentes/) ya trae más de 90 piezas modeladas a partir de fotos reales: gabinetes, tarjetas madre, procesadores, disipadores, memorias, discos, tarjetas gráficas, fuentes, monitores, teclados, mouse, audífonos, pads y adaptadores WiFi. Cuando Claude te arma un PC, te pregunta cómo hacer las piezas que todavía no están:

- **Rápidos (recomendado):** usa el modelo más parecido de la biblioteca y la página lo marca como «modelo 3D aproximado». Precios, medidas y datos siguen siendo reales y con fuente.
- **Exactos:** modela cada pieza nueva desde cero con sus fotos, y queda en la biblioteca para la próxima vez.

> ⚠️ **Modelar desde cero puede consumir mucho de tu uso de Claude.** Por cada pieza nueva, Claude busca fotos y fichas, la modela en dos versiones (escena y visor de detalle), la compara con las fotos y la prueba. Un PC con 9 piezas nuevas gastó cerca del 7 % del uso semanal de un plan. Elige «exactos» solo si de verdad importa que se vean idénticas a las reales.

## Arma el tuyo

Todo lo necesario está en [`motor/`](motor/README.md): ahí se explica cada carpeta y los comandos (Node.js + bash, sin dependencias).

## Cómo aportar

Los pull requests son bienvenidos: piezas nuevas para la biblioteca 3D, traducciones o PCs para otros países y presupuestos. Por favor respeta la regla de los datos: cada número necesita enlace y fecha.

## Licencia

[MIT](LICENSE). Los nombres de productos y las marcas son de sus dueños. Los precios y las especificaciones se citan de las páginas enlazadas de tiendas y fabricantes; los puntajes PassMark son © PassMark Software.
