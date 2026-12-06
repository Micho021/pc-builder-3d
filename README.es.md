# PC Builder 3D

*[Read in English](README.md)*

**Una herramienta gratuita y de código abierto para tiendas de computadores: mándale a cada cliente una cotización que puede ver en 3D.**

En vez de una lista de piezas y precios, tu cliente recibe una página interactiva con **su PC armado pieza por pieza en 3D**, tu **logo, tus colores y tu contacto**, un botón **«Pedir esta cotización por WhatsApp»** (o por correo) y otro de **«Descargar PDF»** con la cotización lista para imprimir o enviar. La página también responde lo que los clientes suelen llamar a preguntar: si todo es compatible, cuánta luz gasta, qué tan rápido es, para qué sirve cada pieza.

### ▶ [Ver un ejemplo en línea](https://micho021.github.io/pc-builder-3d/)

![Demostración de PC Builder 3D](docs/pc-builder-3d.gif)

El video completo (90 s) está en la sección [Releases](../../releases).

## Por qué le sirve a una tienda

- **Vender con confianza:** el cliente ve el gabinete, la tarjeta gráfica, la RAM y el monitor exactos que va a comprar, armados en 3D, antes de pagar. Menos devoluciones de «no era lo que esperaba».
- **Tu marca en cada cotización:** logo, color principal, WhatsApp, correo, número de cotización, días de validez, formas de pago, garantía, armado y envío.
- **Responde antes de que el cliente pregunte:** revisión de compatibilidad (zócalo, DDR4/DDR5, largo de la gráfica frente al gabinete, fuente, disipador), consumo y costo mensual de la luz, rendimiento PassMark, guía de conexiones y del primer encendido.
- **Solo tus productos:** las cotizaciones se arman con tu catálogo y tus existencias. Si te falta algo para un buen equipo, te lo dice («no tienes ninguna fuente de 650 W con existencias») en vez de mandar al cliente a otra tienda.
- **Tú decides qué ve tu cliente:** oculta las funciones que no quieras mostrar (PassMark, costo de la luz, reseñas, «Pregúntale a Claude», habitación, recorrido de cámara, ensamblado, medidas, foto para compartir…). Los datos no cambian, solo se ocultan.
- **Funciona en el celular**, donde la mayoría de clientes abrirá el enlace: diseño propio para celular, controles táctiles y un botón de calidad para teléfonos más lentos.
- **Gratis y de código abierto** ([MIT](LICENSE)): sin suscripción ni cobro por cotización. La página es un solo archivo HTML que puedes enviar, poner en tu sitio web o abrir sin internet.

## Cómo funciona para una tienda

1. **Carga tu catálogo una vez.** Sirve cualquiera de estas:
   - la plantilla de Excel [`motor/tiendas/plantilla-catalogo.xlsx`](motor/tiendas/plantilla-catalogo.xlsx) (una hoja con los datos de tu tienda y otra con tus productos);
   - tu propio Excel o CSV, con las columnas que ya tengas;
   - la dirección de tu tienda en línea, si usa **WooCommerce o Shopify** (su catálogo público se lee solo);
   - una lista de enlaces de productos.
   
   O usa el **[panel de la tienda](https://micho021.github.io/pc-builder-3d/motor/tiendas/panel-tienda.html)**: llenas tus datos con vista previa, subes tu Excel o CSV, corriges lo que falte, marcas las funciones que quieres ocultar y descargas un solo archivo con todo. No se sube nada a ninguna parte: el panel funciona en tu navegador.
2. **Cotiza un PC.** Con Claude (más abajo), escribe `/pc-builder-3d-store` y describe al cliente: para qué lo va a usar, cuánto quiere gastar, qué ya tiene. Claude elige piezas **solo de tu catálogo**, revisa la compatibilidad y arma la página en 3D con tu marca.
3. **Envíala.** Comparte la página o su PDF. El cliente la abre, explora el PC y toca «Pedir esta cotización por WhatsApp» (o te escribe por correo). Si la cotización ya venció, el botón pide una actualizada.

Tu catálogo y los datos de tu tienda se quedan en tu computador: el motor los deja fuera de git.

## Úsalo con Claude (skills)

Las cotizaciones se hacen con [Claude Code](https://claude.com/claude-code) (terminal, app de escritorio o VS Code) y dos skills incluidas en `skill/`:

| Skill | Comando | Para |
|---|---|---|
| `skill/pc-builder-3d-store/` | `/pc-builder-3d-store` | **Tiendas:** carga tu catálogo y tu marca, te pregunta qué funciones no quieres que vean tus clientes y cotiza solo con tus productos |
| `skill/pc-builder-3d/` | `/pc-builder-3d` | Cualquier persona: arma la página de un PC buscando en tiendas reales de un país, con cada precio revisado |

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
- **Exactos:** modela cada pieza nueva desde cero con sus fotos y la agrega a la biblioteca para las próximas cotizaciones.

> ⚠️ **Modelar desde cero puede gastar bastante de tu uso de Claude.** Por cada pieza nueva, Claude busca fotos y fichas, la modela dos veces (escena y visor de detalle), la compara con las fotos y la prueba. Un PC con 9 piezas nuevas gastó cerca del 7 % del uso semanal de un plan. Cuando una pieza ya está en la biblioteca, las siguientes cotizaciones que la usan ya no tienen ese costo.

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
| `skill/` | Las dos skills de Claude: para tiendas (`pc-builder-3d-store`) y general (`pc-builder-3d`) |
| `motor/` | El motor: importación de catálogos, panel de la tienda y plantilla de Excel (`motor/tiendas/`), biblioteca de piezas 3D, plantilla de la página, herramientas y pruebas ([cómo funciona](motor/README.md)) |
| `docs/` | El GIF y la imagen de vista previa |
| `LICENSE` | Licencia MIT |

## Arma el tuyo

Todo lo necesario está en [`motor/`](motor/README.md): explica cada carpeta y los comandos (Node.js + bash, sin dependencias). Los comentarios del código están casi todos en español.

## Contribuir

Los pull requests son bienvenidos: piezas nuevas para la biblioteca 3D, traducciones, formatos de catálogo de otras plataformas de tiendas o PCs para otros países. Por favor mantén la regla de los datos: cada número necesita una fuente y una fecha.

## Licencia

[MIT](LICENSE): libre de usar, también con fines comerciales, en tu tienda. Los nombres de productos y las marcas pertenecen a sus dueños. Los precios y fichas se citan de las páginas de las tiendas y fabricantes enlazadas; los puntajes PassMark son © PassMark Software.
