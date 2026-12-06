# PC Builder 3D

*[Read in English](README.md)*

**Una herramienta gratuita y de código abierto para planear un PC de escritorio en 3D con precios reales de tiendas: para quienes quieren armar su propio PC y para tiendas de computadores que se lo cotizan a un cliente.**

Cada PC se convierte en una página interactiva con **el equipo armado pieza por pieza en 3D**, **precios reales con su fuente y fecha**, y lo que importa antes de pagar: compatibilidad, consumo y costo de la luz, rendimiento PassMark, lista de compras, guía de conexiones y primer encendido.

### ▶ [Ver un ejemplo en línea](https://micho021.github.io/pc-builder-3d/) · [Verlo como cotización de tienda](https://micho021.github.io/pc-builder-3d/store-demo.html)

![Demostración de PC Builder 3D](docs/pc-builder-3d.gif)

El video completo (90 s) está en la sección [Releases](../../releases).

## Dos formas de usarlo

### 🖥️ Si vas a armar tu propio PC

- **Dile a Claude qué quieres:** para qué lo vas a usar, cuánto quieres gastar, tu país y lo que ya tienes (monitor, teclado…). Te hace unas pocas preguntas y hace el resto.
- **Tiendas reales, precios reales:** busca en las tiendas de tu país, abre la página de cada producto y revisa el precio y las existencias de ese día. Nada se inventa; lo que no se pudo verificar lo dice.
- **Míralo antes de comprar:** el gabinete, la tarjeta gráfica y el monitor exactos en 3D, si todo es compatible, si la gráfica cabe en el gabinete y hasta si todo cabe en tu escritorio.
- **Compara opciones:** dos o tres presupuestos en una sola página, lado a lado, con puntajes PassMark, costo de la luz y los gabinetes a escala.
- **Después, cómpralo y ármalo:** lista de compras con enlaces a cada tienda, ensamblado paso a paso, guía de conexiones y primer encendido.

### 🏪 Si tienes una tienda de computadores

**[Mira lo que recibe tu cliente](https://micho021.github.io/pc-builder-3d/store-demo.html):** el mismo PC de ejemplo como cotización de una tienda ficticia, con logo, número de cotización, condiciones, botón de WhatsApp y PDF (la página está en inglés).

- **Cotizaciones que tu cliente puede ver en 3D**, con tu **logo, tus colores y tu contacto**, un botón **«Pedir esta cotización por WhatsApp»** (o por correo) y otro de **«Descargar PDF»**.
- **Solo tus productos:** cargas tu catálogo una vez (la plantilla de Excel [`motor/tiendas/plantilla-catalogo.xlsx`](motor/tiendas/plantilla-catalogo.xlsx), tu propio Excel o CSV, la dirección de tu tienda **WooCommerce o Shopify**, o una lista de enlaces de productos). Las cotizaciones usan solo tu catálogo y tus existencias; si te falta algo para un buen equipo, te lo dice en vez de mandar al cliente a otra tienda.
- **Tus condiciones en cada cotización:** número de cotización, días de validez (si vence, el botón pide una actualizada), formas de pago, garantía, armado y envío.
- **Tú decides qué ve tu cliente:** oculta cualquier función (PassMark, costo de la luz, reseñas, «Pregúntale a Claude», habitación, recorrido, ensamblado…). Los datos no cambian, solo se ocultan.
- **[Panel de la tienda](https://micho021.github.io/pc-builder-3d/motor/tiendas/panel-tienda.html):** llenas tus datos con vista previa, subes tu catálogo, marcas lo que quieres ocultar y descargas un solo archivo con todo. Está en **español, inglés, francés y portugués**. Funciona en tu navegador; no se sube nada. Tu catálogo se queda en tu computador.
- Se cotiza con el comando `/pc-builder-3d-store` (más abajo).

**Para los dos:** funciona en el celular (diseño propio, controles táctiles y botón de calidad), la página es un solo archivo HTML que puedes enviar, poner en un sitio web o abrir sin internet, y es gratis y de código abierto ([MIT](LICENSE)).
## Úsalo con Claude (skills)

Los PCs y las cotizaciones se hacen con [Claude Code](https://claude.com/claude-code) (terminal, app de escritorio o VS Code) y dos skills incluidas en `skill/`:

| Skill | Comando | Para |
|---|---|---|
| `skill/pc-builder-3d/` | `/pc-builder-3d` | **Armar tu PC:** busca en tiendas reales de tu país, revisa cada precio y arma la página en 3D |
| `skill/pc-builder-3d-store/` | `/pc-builder-3d-store` | **Tiendas:** carga tu catálogo y tu marca, te pregunta qué funciones no quieres que vean tus clientes y cotiza solo con tus productos |

**Para instalarlas**, pega esto en Claude Code:

> Clona https://github.com/Micho021/pc-builder-3d en una carpeta que elijas e instala las skills de sus carpetas skill/pc-builder-3d y skill/pc-builder-3d-store como skills personales (~/.claude/skills/pc-builder-3d y ~/.claude/skills/pc-builder-3d-store).

**Qué necesitas:**
- [Claude Code](https://claude.com/claude-code), [Node.js](https://nodejs.org/) y Git.
- Google Chrome, para probar las páginas.
- **[Claude in Chrome](https://claude.com/chrome)** (extensión de Chrome), recomendada cuando se busca en otras tiendas: muchas bloquean la lectura automática y Claude solo puede leer sus precios a través de tu navegador. Una tienda que cotiza con su propio catálogo no la necesita.

Las instrucciones de las skills están en español, pero responden en tu idioma. La página se puede armar en español, inglés o francés.

### Modelos 3D: rápidos o exactos

La biblioteca de [`motor/componentes/`](motor/componentes/) ya tiene más de 90 piezas modeladas desde fotos reales: gabinetes, boards, procesadores, disipadores, RAM, discos, tarjetas gráficas, fuentes, monitores, teclados, mouse, audífonos, pads y adaptadores Wi-Fi. Para las piezas que todavía no están, Claude pregunta:

- **Rápidos (recomendado):** usa el modelo más parecido de la biblioteca y la página lo marca como «modelo 3D aproximado». Los precios, medidas y datos siguen siendo reales y con fuente.
- **Exactos:** modela cada pieza nueva desde cero con sus fotos y la agrega a la biblioteca para la próxima vez.

> ⚠️ **Modelar desde cero puede gastar bastante de tu uso de Claude.** Por cada pieza nueva, Claude busca fotos y fichas, la modela dos veces (escena y visor de detalle), la compara con las fotos y la prueba. Un PC con 9 piezas nuevas gastó cerca del 7 % del uso semanal de un plan. Cuando una pieza ya está en la biblioteca, los siguientes PCs o cotizaciones que la usan ya no tienen ese costo.

## Qué trae la página

- Escena 3D (three.js r128): girar, despiece, recorrido cinematográfico, ensamblado paso a paso, flujo de aire, guía de conexiones y una vista de habitación con escritorio.
- Niveles de calidad (básica / media / alta) y cuatro estilos visuales (neón, minimalista, plano técnico, vidrio).
- Revisión de compatibilidad con fuentes, consumo y costo mensual de la luz, rendimiento **solo de PassMark** (CPU Mark, Single Thread, G3D Mark).
- Reseñas debajo de cada pieza, con enlaces.
- Lista de compras, «¿Cabe en tu escritorio?», foto para compartir y guía del primer encendido.
- Varias opciones en una sola página: un menú para pasar de una a otra y **Comparar opciones** (precios, piezas, PassMark, consumo, existencias y los gabinetes lado a lado a escala, también en 3D). Sirve para ofrecerle a un cliente dos o tres presupuestos a la vez.
- «Pregúntale a Claude sobre esta opción»: solo aparece cuando la página se abre como artefacto dentro de Claude, y cada pregunta usa la cuenta de Claude de quien la hace. No está disponible en GitHub Pages.

## La regla de los datos

**Ningún dato inventado.** Cada precio, existencia, medida, consumo y puntaje sale de una página citada (o del catálogo de la propia tienda), con la fecha en que se consultó. Lo que no se pudo verificar lo dice («no encontrado», «aproximado»). Si dos fuentes se contradicen, se muestran las dos. Los modelos 3D se hacen con fotos reales del producto; lo que no se pudo confirmar con una foto se marca como aproximado.

## El ejemplo de este sitio

La [página en línea](https://micho021.github.io/pc-builder-3d/) es un PC para Estados Unidos hecho con la skill general (no en modo tienda): **PC para jugar en 1080p con monitor y periféricos, US$1.392,18** antes de impuestos y envío, todo nuevo y todo en Newegg (precios consultados el 2 de diciembre de 2026). La página está en inglés.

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

**Para abrirla en tu computador:** botón verde **Code** → **Download ZIP**, descomprime y haz doble clic en `index.html`. Es toda la página, en un solo archivo.

## Qué hay en este repositorio

| | Qué es |
|---|---|
| `index.html` | La página de ejemplo |
| `store-demo.html` | El mismo ejemplo como cotización de tienda (tienda ficticia) |
| `skill/` | Las dos skills de Claude: para armar tu PC (`pc-builder-3d`) y para tiendas (`pc-builder-3d-store`) |
| `motor/` | El motor: importación de catálogos, panel de la tienda y plantilla de Excel (`motor/tiendas/`), biblioteca de piezas 3D, plantilla de la página, herramientas y pruebas ([cómo funciona](motor/README.md)) |
| `docs/` | El GIF y la imagen de vista previa |
| `LICENSE` | Licencia MIT |

## Arma el tuyo

Todo lo necesario está en [`motor/`](motor/README.md): explica cada carpeta y los comandos (Node.js + bash, sin dependencias). Los comentarios del código están casi todos en español.

## Contribuir

Los pull requests son bienvenidos: piezas nuevas para la biblioteca 3D, traducciones, formatos de catálogo de otras plataformas de tiendas o PCs para otros países. Por favor mantén la regla de los datos: cada número necesita una fuente y una fecha.

## Licencia

[MIT](LICENSE): libre de usar, también con fines comerciales (por ejemplo en una tienda). Los nombres de productos y las marcas pertenecen a sus dueños. Los precios y fichas se citan de las páginas de las tiendas y fabricantes enlazadas; los puntajes PassMark son © PassMark Software.
