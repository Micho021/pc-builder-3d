# PC Builder 3D

*[Leer en español](README.es.md)*

Interactive pages that show a desktop PC build part by part, with **real prices from real stores**, a **3D model of every part**, and the checks a buyer actually needs: compatibility, power use and electricity cost, PassMark performance, shopping list, cabling guide and first boot.

![PC Builder 3D demo](docs/pc-builder-3d.gif)

The full video (90 s) is in the [Releases](../../releases) section.

## What's in it

An example build for the United States: **a 1080p gaming PC with monitor and peripherals, $1,358.16** before tax and shipping, all new, all from Newegg (prices checked on Dec 1, 2026). Open `index.html` (or `pc-opcion-1.html`).

| Part | Price |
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
| Logitech G203 LIGHTSYNC (white) | $24.99 |
| Logitech H111 headset | $24.29 |

Six of these are sold by Newegg Marketplace sellers; the page says which ones. The demo GIF was recorded with another build made with the same engine.

### Features

- 3D scene with three.js (r128): orbit, exploded view, cinematic tour, assembly step by step, airflow, cabling guide.
- Quality levels (low / medium / high) and four visual styles (neon, minimal, blueprint, glass).
- Compatibility checks (socket, DDR4/DDR5, GPU length vs. case, PSU, cooler…), with sources.
- Power draw and monthly electricity cost.
- Performance from **PassMark only** (CPU Mark, Single Thread, G3D Mark).
- Shopping list with links, "does it fit on your desk?", shareable photo.
- Reviews line under every part (quality check), with links to the reviews.
- Store mode: a computer store can show its own logo, colors and contact, and export a quote as PDF (`tiendas/`).
- Interface translations (`idiomas/`): English and French.
- "Ask Claude about this option": only appears when the page runs as a Claude artifact; elsewhere it stays hidden.

## The data rule

**No made-up data.** Every price, stock status, size, power figure and score comes from a cited page, with a link and the date it was checked. Anything that could not be verified says so ("not found", "approximate"). When two sources disagree, both are shown. 3D models are built from real product photos; the source of each shape and size is written in the code, and anything not confirmed by a photo is marked as approximate.

Prices change every week: check the date next to each one before buying.

## How to build

Requirements: [Node.js](https://nodejs.org/) (developed with v26) and bash (on Windows, Git Bash). No `npm install` needed: there are no dependencies. three.js r128 loads from a CDN.

```bash
./build.sh                        # rebuilds pc-opcion-1.html (English interface)
node generar.mjs 1                # the same page with the Spanish interface
node generar.mjs 1 --idioma fr    # French interface
```

Open `index.html` in a browser. Since everything is static HTML, it also works on GitHub Pages.

### Where things live

| Path | What it is |
|---|---|
| `builds/opcion-N.json` | Data for each build: parts, prices, sources, reviews, compatibility, connections, notes |
| `plantilla/pc.html` | Everything shared by every build page (interface, quality, tour, compatibility, shopping list…) |
| `escenas/opcion-N.js` | The 3D scene of each build (mostly a list of library parts) |
| `componentes/<type>/` | The 3D parts library: case, board, cpu, cooler, ram, ssd, gpu, psu, monitor, keyboard, mouse, headset, pad. Each part has a data block with sizes, sources and photo links |
| `modulos/` | Shared code inserted into the pages |
| `datos/passmark.json` | PassMark scores (with source) |
| `refs/productos/` | Links to the reference photos used for each 3D part (the photos themselves belong to their owners and are not included; `refs-galeria.mjs` downloads them) |
| `idiomas/` | Interface translations (`idioma.mjs`) |
| `tiendas/` | Store mode: catalog template, store panel, a fictional example store |
| `pruebas/` | Tests run in headless Chrome |
| `skill/pc-builder-3d/` | A Claude skill that builds a new PC end to end: questionnaire, store search, price checks, quality control, 3D scene and page |
| `GUIA-modelar-pieza.md` | How to model a new part from photos |

The code comments and docs are mostly in Spanish.

### Other tools

- `node precios-revisar.mjs` re-reads every cited product page and writes a report; `node precios-aplicar.mjs <report>` applies what could be read.
- `node catalogo-importar.mjs --tienda "Name" <file.xlsx|csv>` imports a store catalog.
- `node pruebas/prueba-piezas.mjs <type>` puts every library part of a type into the scene and checks it.

## Contributing

Pull requests are welcome, for example new parts for the 3D library, translations, or builds for other countries and budgets. Please keep the data rule: every number needs a link and a date.

## License

[MIT](LICENSE). Product names and brands belong to their owners. Prices and specs are quoted from the linked store and manufacturer pages; PassMark scores are © PassMark Software.
