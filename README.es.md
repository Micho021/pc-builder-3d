# PC Builder 3D

*[Read in English](README.md)*

Páginas interactivas que muestran un PC de escritorio pieza por pieza, con **precios reales de tiendas reales**, un **modelo 3D de cada pieza** y lo que de verdad necesita quien compra: compatibilidad, consumo y costo de la luz, rendimiento PassMark, lista de compras, guía de conexiones y primer encendido.

![Demostración de PC Builder 3D](docs/pc-builder-3d.gif)

El video completo (90 s) está en la sección [Releases](../../releases).

## Qué trae

Un PC de ejemplo para Estados Unidos: **PC para jugar en 1080p con monitor y periféricos, US$1.358,16** antes de impuestos y envío, todo nuevo y todo en Newegg (precios consultados el 1 de diciembre de 2026). La página está en inglés; ábrela con `index.html` (o `pc-opcion-1.html`).

| Pieza | Precio |
|---|---|
| AMD Ryzen 5 5600 | $135.99 |
| GIGABYTE B550M DS3H | $87.99 |
| Corsair Vengeance LPX 16 GB (2 × 8 GB) DDR4-3200 | $119.00 |
| Kingston NV3 1 TB NVMe | $155.99 |
| GIGABYTE GeForce RTX 5060 WINDFORCE OC 8 GB | $499.99 |
| Corsair CX650 80 PLUS Bronze | $77.99 |
| GameMax Defender Mesh | $60.99 |
| Acer AOpen 24KG1Y X3 23.8" 200 Hz IPS | $90.99 |
| HyperX Alloy Origins Core | $79.95 |
| Logitech G203 LIGHTSYNC (blanco) | $24.99 |
| Audífonos Logitech H111 | $24.29 |

Seis de estas piezas las venden vendedores del Marketplace de Newegg; la página dice cuáles. El GIF de demostración se grabó con otro PC armado con el mismo motor.

### Funciones

- Escena 3D con three.js (r128): girar, despiece, recorrido cinematográfico, ensamblado paso a paso, flujo de aire, guía de conexiones.
- Niveles de calidad (básica / media / alta) y cuatro estilos (neón, minimalista, plano técnico, vidrio).
- Revisión de compatibilidad (socket, DDR4/DDR5, largo de la gráfica frente al gabinete, fuente, disipador…), con fuentes.
- Consumo eléctrico y costo de la luz al mes.
- Rendimiento **solo de PassMark** (CPU Mark, Single Thread, G3D Mark).
- Lista de compras con enlaces, «¿Cabe en tu escritorio?» y foto para compartir.
- Línea de reseñas bajo cada pieza (control de calidad), con enlaces a las reseñas.
- Modo tienda: una tienda de computadores puede mostrar su logo, sus colores y su contacto, y sacar la cotización en PDF (`tiendas/`).
- Interfaz traducida (`idiomas/`): inglés y francés.
- «Pregúntale a Claude sobre esta opción»: solo aparece cuando la página corre como artefacto de Claude; en otros sitios queda oculto.

## La regla de los datos

**No se inventa ningún dato.** Cada precio, existencia, medida, consumo o puntaje sale de una página citada, con enlace y fecha de consulta. Lo que no se pudo verificar se dice («no encontrado», «aproximado»). Si dos fuentes se contradicen, se muestran las dos. Los modelos 3D se hacen a partir de fotos reales del producto; en el código está de dónde sale cada forma y medida, y lo que no se confirmó con foto queda marcado como aproximado.

Los precios cambian cada semana: mira la fecha junto a cada uno antes de comprar.

## Cómo se arma

Necesitas [Node.js](https://nodejs.org/) (se hizo con la v26) y bash (en Windows, Git Bash). No hace falta `npm install`: no hay dependencias. three.js r128 se carga desde un CDN.

```bash
./build.sh                        # vuelve a armar pc-opcion-1.html (interfaz en inglés)
node generar.mjs 1                # la misma página con la interfaz en español
node generar.mjs 1 --idioma fr    # interfaz en francés
```

Abre `index.html` en el navegador. Como todo es HTML estático, también sirve en GitHub Pages.

### Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `builds/opcion-N.json` | Datos de cada PC: piezas, precios, fuentes, reseñas, compatibilidad, conexiones, notas |
| `plantilla/pc.html` | Todo lo común de las páginas (interfaz, calidad, recorrido, compatibilidad, lista de compras…) |
| `escenas/opcion-N.js` | La escena 3D de cada PC (casi solo la lista de piezas de la biblioteca) |
| `componentes/<tipo>/` | La biblioteca de piezas 3D: gabinete, board, cpu, disipador, ram, ssd, gpu, fuente, monitor, teclado, mouse, audífonos, pad. Cada pieza tiene una ficha con medidas, fuentes y enlaces a fotos |
| `modulos/` | Código compartido que se inserta en las páginas |
| `datos/passmark.json` | Puntajes PassMark (con fuente) |
| `refs/productos/` | Enlaces a las fotos de referencia de cada pieza 3D (las fotos son de sus dueños y no se incluyen; `refs-galeria.mjs` las descarga) |
| `idiomas/` | Traducciones de la interfaz (`idioma.mjs`) |
| `tiendas/` | Modo tienda: plantilla de catálogo, panel de la tienda y una tienda de ejemplo ficticia |
| `pruebas/` | Pruebas que corren en Chrome sin ventana |
| `skill/pc-builder-3d/` | Una skill de Claude que arma un PC nuevo de punta a punta: cuestionario, búsqueda en tiendas, revisión de precios, control de calidad, escena 3D y página |
| `GUIA-modelar-pieza.md` | Cómo modelar una pieza nueva a partir de fotos |

### Otras herramientas

- `node precios-revisar.mjs` vuelve a leer la página citada de cada producto y deja un informe; `node precios-aplicar.mjs <informe>` aplica lo que se pudo leer.
- `node catalogo-importar.mjs --tienda "Nombre" <archivo.xlsx|csv>` importa el catálogo de una tienda.
- `node pruebas/prueba-piezas.mjs <tipo>` pone cada pieza de la biblioteca de ese tipo en la escena y la revisa.

## Cómo aportar

Los pull requests son bienvenidos: piezas nuevas para la biblioteca 3D, traducciones o PCs para otros países y presupuestos. Por favor respeta la regla de los datos: cada número necesita enlace y fecha.

## Licencia

[MIT](LICENSE). Los nombres de productos y las marcas son de sus dueños. Los precios y las especificaciones se citan de las páginas enlazadas de tiendas y fabricantes; los puntajes PassMark son © PassMark Software.
