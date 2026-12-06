# PC Builder 3D

*[Leer en español](README.es.md)*

**A free, open-source tool for computer stores: send every customer a quote they can see in 3D.**

Instead of a plain list of parts and prices, your customer gets an interactive page with **their PC built part by part in 3D**, your **logo, colors and contact**, an **"Order this quote on WhatsApp"** button (or email) and a **"Download PDF"** button with the quote ready to print or send. The page also answers the questions customers usually call about: does everything fit together, how much electricity it uses, how fast it is, what each part is for.

### ▶ [See a live example](https://micho021.github.io/pc-builder-3d/)

![PC Builder 3D demo](docs/pc-builder-3d.gif)

The full video (90 s) is in the [Releases](../../releases) section.

## Why a store would use it

- **Sell with confidence:** the customer sees the exact case, graphics card, RAM and monitor they are buying, assembled in 3D, before paying. Fewer "that's not what I expected" returns.
- **Your brand on every quote:** logo, main color, WhatsApp, email, quote number, validity in days, payment methods, warranty, and assembly and delivery terms.
- **Answers before the customer asks:** compatibility check (socket, DDR4/DDR5, graphics card length vs. case, power supply, cooler), power use and monthly electricity cost, PassMark performance, a cabling guide and first-boot guide.
- **Only your products:** quotes are built with your catalog and your stock. If a part is missing for a good build, it tells you ("you have no 650 W power supply in stock") instead of sending the customer to another store.
- **You decide what customers see:** hide any feature you don't want to show (PassMark, power cost, reviews, "Ask Claude", room view, camera tour, assembly, measurements, shareable photo…). The data is not changed, only hidden.
- **Works on phones**, where most customers will open the link: its own mobile layout, touch controls and a quality button for slower phones.
- **Free and open source** ([MIT](LICENSE)): no subscription, no fees per quote. The page is a single HTML file you can send, host on your own website or open offline.

## How it works for a store

1. **Load your catalog once.** Any of these works:
   - the Excel template [`motor/tiendas/plantilla-catalogo.xlsx`](motor/tiendas/plantilla-catalogo.xlsx) (a sheet for your store details and one for your products);
   - your own Excel or CSV, with the columns you already have;
   - the address of your online store, if it runs on **WooCommerce or Shopify** (its public catalog is read automatically);
   - a list of product links.
   
   Or use the **[store panel](https://micho021.github.io/pc-builder-3d/motor/tiendas/panel-tienda.html)**: fill in your details with a live preview, upload your Excel or CSV, fix anything missing, tick the features you want to hide, and download one file with everything. Nothing is uploaded anywhere: the panel works in your browser.
2. **Quote a PC.** With Claude (below), type `/pc-builder-3d-store` and describe the customer: what they will use it for, their budget, what they already have. Claude picks parts **only from your catalog**, checks compatibility, and builds the 3D page with your brand.
3. **Send it.** Share the page or its PDF. The customer opens it, explores the PC and taps "Order this quote on WhatsApp" (or writes to you by email). If the quote has expired, the button asks you for an updated one.

Your catalog and store details stay on your computer: the engine keeps them out of git.

## Use it with Claude (skills)

The quotes are made with [Claude Code](https://claude.com/claude-code) (terminal, desktop app or VS Code) and two skills included in `skill/`:

| Skill | Command | For |
|---|---|---|
| `skill/pc-builder-3d-store/` | `/pc-builder-3d-store` | **Stores:** loads your catalog and brand, asks which features your customers should not see, and quotes only with your products |
| `skill/pc-builder-3d/` | `/pc-builder-3d` | Anyone: builds a PC page searching real stores of a country, with prices checked one by one |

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
- **Exact:** models each new part from scratch from its photos, and adds it to the library for the next quotes.

> ⚠️ **Modeling from scratch can use a lot of your Claude usage.** For each new part, Claude looks up photos and specs, models it twice (scene and detail viewer), compares it with the photos and tests it. One PC with 9 new parts used about 7 % of a plan's weekly usage. Once a part is in the library, every later quote that uses it is free of that cost.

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
| `skill/` | The two Claude skills: for stores (`pc-builder-3d-store`) and general (`pc-builder-3d`) |
| `motor/` | The engine: catalog import, store panel and Excel template (`motor/tiendas/`), 3D parts library, page template, tools and tests ([how it works](motor/README.md)) |
| `docs/` | The GIF and preview image |
| `LICENSE` | MIT license |

## Build your own

Everything needed is in [`motor/`](motor/README.md): it explains each folder and the commands (Node.js + bash, no dependencies). The code comments are mostly in Spanish.

## Contributing

Pull requests are welcome: new parts for the 3D library, translations, catalog formats from other store platforms, or builds for other countries. Please keep the data rule: every number needs a source and a date.

## License

[MIT](LICENSE): free to use, also commercially, in your store. Product names and brands belong to their owners. Prices and specs are quoted from the linked store and manufacturer pages; PassMark scores are © PassMark Software.
