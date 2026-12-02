# motor/ — the engine behind the page

*You don't need anything in this folder to see the page: open `index.html` in the main folder.*
*This folder is only for building your own PC page or changing this one. (Versión en español abajo.)*

## Build the page

Requirements: [Node.js](https://nodejs.org/) and bash (on Windows, Git Bash). No `npm install`: there are no dependencies.

```bash
cd motor
./build.sh                                   # builds the page and copies it to ../index.html
node herramientas/generar.mjs 1              # the same page with the Spanish interface (motor/pc-opcion-1.html)
node herramientas/generar.mjs 1 --idioma fr  # French interface
node herramientas/juntar-opciones.mjs 1 2 --titulo "My PCs" --idioma en --salida pcs.html   # several builds in one page, with menu and comparison (table, cases to scale and in 3D)
```

Run every command from inside `motor/`.

## What each folder is

| Folder | What it is | Change it to… |
|---|---|---|
| `builds/` | The PC's data: parts, prices, links, reviews, compatibility, notes | change parts or prices |
| `escenas/` | Which 3D parts the PC uses and where they go | change the 3D scene |
| `componentes/` | The 3D parts library (87 parts), each with sizes, sources and photo links | add or fix a 3D part (see `GUIA-modelar-pieza.md`) |
| `plantilla/` | The page design shared by every PC | change the interface |
| `modulos/` | Shared pieces of code inserted into the page | change a shared feature |
| `datos/` | PassMark scores and case sizes (with sources) | add scores |
| `idiomas/` | Interface translations | add a language |
| `tiendas/` | Store mode: catalog template, store panel (`panel-tienda.html`), a fictional example store | use it as a store |
| `refs/` | Links to the real product photos each 3D part is based on | — |
| `herramientas/` | The tools that build the page, check prices, import store catalogs and translate | — |
| `pruebas/` | Automatic checks run in headless Chrome | — |

---

# motor/ — el motor de la página

*Para ver la página no necesitas nada de esta carpeta: abre `index.html` en la carpeta principal.*
*Esta carpeta solo sirve para armar la página de tu propio PC o cambiar esta.*

## Armar la página

Necesitas [Node.js](https://nodejs.org/) y bash (en Windows, Git Bash). No hace falta `npm install`: no hay dependencias.

```bash
cd motor
./build.sh                                   # arma la página y la copia en ../index.html
node herramientas/generar.mjs 1              # la misma página con la interfaz en español (motor/pc-opcion-1.html)
node herramientas/generar.mjs 1 --idioma fr  # interfaz en francés
node herramientas/juntar-opciones.mjs 1 2 --titulo "Mis PCs" --salida pcs.html   # varias opciones en una página, con menú y comparador (tabla, gabinetes a escala y en 3D)
```

Corre todos los comandos desde dentro de `motor/`.

## Qué es cada carpeta

| Carpeta | Qué es | Se cambia para… |
|---|---|---|
| `builds/` | Los datos del PC: piezas, precios, enlaces, reseñas, compatibilidad, notas | cambiar piezas o precios |
| `escenas/` | Qué piezas 3D usa el PC y dónde van | cambiar la escena 3D |
| `componentes/` | La biblioteca de piezas 3D (87), cada una con medidas, fuentes y enlaces a fotos | agregar o corregir una pieza 3D (ver `GUIA-modelar-pieza.md`) |
| `plantilla/` | El diseño de la página, común a cualquier PC | cambiar la interfaz |
| `modulos/` | Partes de código compartidas que se insertan en la página | cambiar una función común |
| `datos/` | Puntajes PassMark y medidas de gabinetes (con fuentes) | agregar puntajes |
| `idiomas/` | Traducciones de la interfaz | agregar un idioma |
| `tiendas/` | Modo tienda: plantilla de catálogo, panel de la tienda (`panel-tienda.html`), una tienda de ejemplo inventada | usarlo como tienda |
| `refs/` | Enlaces a las fotos reales en que se basa cada pieza 3D | — |
| `herramientas/` | Las herramientas que arman la página, revisan precios, importan catálogos y traducen | — |
| `pruebas/` | Revisiones automáticas en Chrome sin ventana | — |
