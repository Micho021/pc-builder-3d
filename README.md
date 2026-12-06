# PC Builder 3D

*[Leer en español](README.es.md)*

**A free, open-source tool to plan a desktop PC in 3D with real store prices: for people building their own PC, and for computer stores quoting one for a customer.**

Each build becomes an interactive page with **the PC assembled part by part in 3D**, **real prices with their source and date**, and the checks that matter before paying: compatibility, power use and electricity cost, PassMark performance, shopping list, cabling guide and first boot.

### ▶ [See a live example](https://micho021.github.io/pc-builder-3d/) · [See it as a store quote](https://micho021.github.io/pc-builder-3d/store-demo.html)

![PC Builder 3D demo](docs/pc-builder-3d.gif)

The full video (90 s) is in the [Releases](../../releases) section.

## Two ways to use it

### 🖥️ If you are building your own PC

- **Tell Claude what you want:** what you will use it for, your budget, your country, what you already have (monitor, keyboard…). It asks a few questions and does the rest.
- **Real stores, real prices:** it searches the stores of your country, opens every product page and checks price and stock that day. Nothing is made up; anything not verified says so.
- **See it before you buy:** the exact case, graphics card and monitor in 3D, whether everything is compatible, whether the graphics card fits in the case, and even whether it all fits on your desk.
- **Compare options:** two or three budgets in one page, side by side, with PassMark scores, power cost and the cases to scale.
- **Then buy and build it:** shopping list with links to each store, step-by-step assembly, cabling guide and first boot.

### 🏪 If you have a computer store

**[See what your customer receives](https://micho021.github.io/pc-builder-3d/store-demo.html):** the same example PC as a quote from a fictitious store, with logo, quote number, terms, WhatsApp button and PDF.

- **Quotes your customers can see in 3D**, with your **logo, colors and contact**, an **"Order this quote on WhatsApp"** button (or email) and a **"Download PDF"** button.
- **Only your products:** load your catalog once (the Excel template [`motor/tiendas/plantilla-catalogo.xlsx`](motor/tiendas/plantilla-catalogo.xlsx), your own Excel or CSV, your **WooCommerce or Shopify** store address, or a list of product links). Quotes use only your catalog and stock; if something is missing for a good build, it tells you instead of sending the customer elsewhere.
- **Your terms on every quote:** quote number, validity in days (an expired quote asks for an updated one), payment methods, warranty, assembly and delivery.
- **You decide what customers see:** hide any feature (PassMark, power cost, reviews, "Ask Claude", room view, tour, assembly…). The data is not changed, only hidden.
- **[Store panel](https://micho021.github.io/pc-builder-3d/motor/tiendas/panel-tienda.html):** fill in your details with a live preview, upload your catalog, tick what to hide and download one file with everything. Available in **English, Spanish, French and Portuguese**. It works in your browser; nothing is uploaded. Your catalog stays on your computer.
- Quote with the `/pc-builder-3d-store` command (below).

**For both:** it works on phones (own layout, touch controls, quality button), the page is a single HTML file you can send, host or open offline, and it is free and open source ([MIT](LICENSE)).
## Use it with Claude (skills)

Builds and quotes are made with [Claude Code](https://claude.com/claude-code) (terminal, desktop app or VS Code) and two skills included in `skill/`:

| Skill | Command | For |
|---|---|---|
| `skill/pc-builder-3d/` | `/pc-builder-3d` | **Building your PC:** searches real stores of your country, checks every price and builds the 3D page |
| `skill/pc-builder-3d-store/` | `/pc-builder-3d-store` | **Stores:** loads your catalog and brand, asks which features your customers should not see, and quotes only with your products |

**To install them**, paste this into Claude Code:

> Clone https://github.com/Micho021/pc-builder-3d into a folder of your choice and install the skills in its skill/pc-builder-3d and skill/pc-builder-3d-store folders as personal skills (~/.claude/skills/pc-builder-3d and ~/.claude/skills/pc-builder-3d-store).

**What you need:**
- [Claude Code](https://claude.com/claude-code), [Node.js](https://nodejs.org/) and Git.
- Google Chrome, to test the pages.
- **[Claude in Chrome](https://claude.com/chrome)** (Chrome extension), recommended when searching other stores: many block automatic reading, and Claude can only read their prices through your browser. A store quoting from its own catalog does not need it.

The skills' instructions are in Spanish, but they answer in your language. The page can be built in English, Spanish or French.

### 3D models: quick or exact

The library in [`motor/componentes/`](motor/componentes/) already has more than 90 parts modeled from real photos: cases, motherboards, CPUs, coolers, RAM, SSDs, graphics cards, power supplies, monitors, keyboards, mice, headsets, mouse pads and Wi-Fi adapters. For parts that are not in it yet, Claude asks:

- **Quick (recommended):** uses the closest model in the library, and the page marks it as "approximate 3D model". Prices, sizes and data are still real and sourced.
- **Exact:** models each new part from scratch from its photos, and adds it to the library for next time.

> ⚠️ **Modeling from scratch can use a lot of your Claude usage.** For each new part, Claude looks up photos and specs, models it twice (scene and detail viewer), compares it with the photos and tests it. One PC with 9 new parts used about 7 % of a plan's weekly usage. Once a part is in the library, every later build or quote that uses it is free of that cost.

## What the page includes

- 3D scene (three.js r128): orbit, exploded view, cinematic tour, step-by-step assembly, airflow, cabling guide, a room view with a desk.
- Quality levels (low / medium / high) and four visual styles (neon, minimal, blueprint, glass).
- Compatibility checks with sources, power draw and monthly electricity cost, performance from **PassMark only** (CPU Mark, Single Thread, G3D Mark).
- Reviews under every part, with links.
- Shopping list, "does it fit on your desk?", shareable photo, first-boot guide.
- Several builds in one page: a menu to switch between them and **Compare options** (prices, parts, PassMark, power, stock, and the cases side by side to scale, also in 3D). Useful to offer a customer two or three budgets at once.
- "Ask Claude about this option": only appears when the page is opened as an artifact inside Claude, and each question uses the Claude account of the person asking. It is not available on GitHub Pages.

## The data rule

**No made-up data.** Every price, stock status, size, power figure and score comes from a cited page (or the store's own catalog), with the date it was checked. Anything that could not be verified says so ("not found", "approximate"). When two sources disagree, both are shown. 3D models are built from real product photos; anything not confirmed by a photo is marked as approximate.

## The example on this site

The [live page](https://micho021.github.io/pc-builder-3d/) is a build for the United States made with the general skill (not in store mode): **a 1080p gaming PC with monitor and peripherals, $1,392.18** before tax and shipping, all new, all from Newegg (prices checked on Dec 2, 2026).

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

**To open it on your computer:** green **Code** button → **Download ZIP**, unzip, double-click `index.html`. That is the whole page, in one file.

## What's in this repository

| | What it is |
|---|---|
| `index.html` | The example page |
| `store-demo.html` | The same example as a store quote (fictitious store) |
| `skill/` | The two Claude skills: to build your PC (`pc-builder-3d`) and for stores (`pc-builder-3d-store`) |
| `motor/` | The engine: catalog import, store panel and Excel template (`motor/tiendas/`), 3D parts library, page template, tools and tests ([how it works](motor/README.md)) |
| `docs/` | The GIF and preview image |
| `LICENSE` | MIT license |

## Build your own

Everything needed is in [`motor/`](motor/README.md): it explains each folder and the commands (Node.js + bash, no dependencies). The code comments are mostly in Spanish.

## Contributing

Pull requests are welcome: new parts for the 3D library, translations, catalog formats from other store platforms, or builds for other countries. Please keep the data rule: every number needs a source and a date.

## License

[MIT](LICENSE): free to use, also commercially (for example in a store). Product names and brands belong to their owners. Prices and specs are quoted from the linked store and manufacturer pages; PassMark scores are © PassMark Software.
