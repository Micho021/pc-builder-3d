# PC Builder 3D

*[Leer en español](README.es.md)*

### ▶ [Open the live page](https://micho021.github.io/pc-builder-3d/)

Interactive pages that show a desktop PC build part by part, with **real prices from real stores**, a **3D model of every part**, and the checks a buyer actually needs: compatibility, power use and electricity cost, PassMark performance, shopping list, cabling guide and first boot.

![PC Builder 3D demo](docs/pc-builder-3d.gif)

The full video (90 s) is in the [Releases](../../releases) section.

## How to open it

**Online:** [micho021.github.io/pc-builder-3d](https://micho021.github.io/pc-builder-3d/), nothing to install.

**On your computer:** open `index.html`. That's the whole page, in one file. To get it: green **Code** button → **Download ZIP**, unzip, double-click `index.html`.

## What's in this repository

| | What it is | Do you need it? |
|---|---|---|
| `index.html` | **The page** | **Yes: open this** |
| `README.md`, `README.es.md` | This text | — |
| `docs/` | The GIF above | No |
| `skill/` | A Claude skill that builds a new PC page end to end: questionnaire, store search, price checks, quality control, 3D scene and page | Only if you use Claude |
| `motor/` | The engine that builds the page: data, 3D parts library, tools, tests ([how it works](motor/README.md)) | Only to build your own PC page |
| `LICENSE` | MIT license | — |

## The example PC

A build for the United States: **a 1080p gaming PC with monitor and peripherals, $1,392.18** before tax and shipping, all new, all from Newegg (prices checked on Dec 2, 2026).

| Part | Price |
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
| Logitech G203 LIGHTSYNC (white) | $24.99 |
| Logitech H111 headset | $24.29 |

Six of these are sold by Newegg Marketplace sellers; the page says which ones. Prices change every week: check the date next to each one before buying. The demo GIF was recorded with another build made with the same engine.

## What the page does

- 3D scene (three.js r128): orbit, exploded view, cinematic tour, step-by-step assembly, airflow, cabling guide.
- Quality levels (low / medium / high) and four visual styles (neon, minimal, blueprint, glass).
- **Works on phones:** its own mobile layout, touch controls (drag to rotate, pinch to zoom) and the quality button always at hand for slower phones.
- Compatibility checks (socket, DDR4/DDR5, GPU length vs. case, PSU, cooler…), with sources.
- Power draw and monthly electricity cost.
- Performance from **PassMark only** (CPU Mark, Single Thread, G3D Mark).
- Reviews under every part (quality check), with links to the reviews.
- Shopping list with links, "does it fit on your desk?", shareable photo, first-boot guide.
- Several builds in one page: a menu to switch between them and **Compare options** (prices, parts, PassMark, power, stock, the cases drawn to scale, and the complete towers in 3D side by side at real scale).
- Store mode: a computer store can add its logo, colors and contact, and export a quote as PDF.
- The interface can be built in English, Spanish or French (this page is in English).
- "Ask Claude about this option": **not available on this site.** It only appears when the page is opened as an artifact inside Claude, and then each question uses the Claude account of the person asking.

## The data rule

**No made-up data.** Every price, stock status, size, power figure and score comes from a cited page, with a link and the date it was checked. Anything that could not be verified says so ("not found", "approximate"). When two sources disagree, both are shown. 3D models are built from real product photos; the source of each shape and size is written in the code, and anything not confirmed by a photo is marked as approximate.

## Let Claude build one for you (skill)

`skill/pc-builder-3d/` is a skill for [Claude Code](https://claude.com/claude-code) (terminal, desktop app or VS Code). To install it, paste this into Claude Code:

> Clone https://github.com/Micho021/pc-builder-3d into a folder of your choice and install the skill in its skill/pc-builder-3d folder as a personal skill (~/.claude/skills/pc-builder-3d).

Then ask for a PC, for example: *"Build me a gaming PC for about $1,000 with stores in the United States"*. Claude asks a few questions, searches real stores, checks every price, and builds the 3D page with the engine in `motor/`.

**What you need:**
- [Claude Code](https://claude.com/claude-code), [Node.js](https://nodejs.org/) and Git.
- Google Chrome, to test the pages.
- **[Claude in Chrome](https://claude.com/chrome)** (Chrome extension), **strongly recommended**: many stores block automatic reading (Newegg, the store in this example, is one of them), and Claude can only read their prices through your browser. Without it, Claude will ask you for screenshots of those pages.

**For computer stores:** `skill/pc-builder-3d-store/` is the same skill, started as `/pc-builder-3d-store` (install it the same way, in `~/.claude/skills/pc-builder-3d-store`, next to the main one). The store loads its catalog and brand once, picks which page features its customers should not see (PassMark, power cost, reviews, "Ask Claude", room view, tour…), and quotes PCs only with its own products, with its logo, contact and a PDF quote. The store panel (`motor/tiendas/panel-tienda.html`) has the same checkboxes.

The skill's instructions are in Spanish, but it answers in your language.

### 3D models: quick or exact

The library in [`motor/componentes/`](motor/componentes/) already has more than 90 parts modeled from real photos: cases, motherboards, CPUs, coolers, RAM, SSDs, graphics cards, power supplies, monitors, keyboards, mice, headsets, mouse pads and Wi-Fi adapters. When Claude builds a PC for you, it asks how to handle the parts that are not in it yet:

- **Quick (recommended):** uses the closest model in the library, and the page marks it as "approximate 3D model". Prices, sizes and data are still real and sourced.
- **Exact:** models each new part from scratch from its photos, and adds it to the library for next time.

> ⚠️ **Modeling from scratch can use a lot of your Claude usage.** For each new part, Claude looks up photos and specs, models it twice (scene and detail viewer), compares it with the photos and tests it. One PC with 9 new parts used about 7 % of a plan's weekly usage. Choose "exact" only if it really matters that the parts look identical to the real ones.

## Build your own

Everything needed is in [`motor/`](motor/README.md): it explains each folder and the commands (Node.js + bash, no dependencies). The code comments are mostly in Spanish.

## Contributing

Pull requests are welcome, for example new parts for the 3D library, translations, or builds for other countries and budgets. Please keep the data rule: every number needs a link and a date.

## License

[MIT](LICENSE). Product names and brands belong to their owners. Prices and specs are quoted from the linked store and manufacturer pages; PassMark scores are © PassMark Software.
