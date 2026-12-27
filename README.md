# VERA

> **27 December 2026 · Preview v0.1.1** — Five foods were withdrawn after source mismatches. Saved entries remain visible and are excluded from totals. [Read the correction and update instructions](CORRECTIONS.md).

**An offline nutrition journal and evidence explorer.** Search for `chawal` and VERA shows dry and cooked rice separately. Choose a portion, see how it changes a meal, and inspect where the numbers came from.

[Try VERA](https://ruince14-oss.github.io/VERA/) · [Download the source ZIP](https://github.com/ruince14-oss/VERA/archive/refs/heads/main.zip) · [Report a problem](https://github.com/ruince14-oss/VERA/issues/new)

![VERA home screen with links to the food log and evidence matrix](docs/preview.jpg)

## Try a sample meal

1. Open **Try the food log** and select **Quick Add**.
2. Search for `chawal`, select **White Rice (Cooked, Steamed)**, and confirm the portion.
3. Reload the page and return to **Nutrition → Food Log**. The entry should still be there if browser storage is available. Use the × beside the sample to remove it.
4. Under **Evidence**, explore the matrix and inspect the source and outcome behind a claim.

For offline use, extract the ZIP and open **index.html** with the **js** folder beside it. No account, API key, installation, or server is required. If local file storage is restricted, run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and open <http://127.0.0.1:8000>.

## What the preview covers

- 50 food records under review with English names and selected aliases including rajma, chawal, and kabuli chana. Quantities scale from 100 g. Some values are calculated.
- 32 nutrient records. Nine have an internal review label, 20 are provisional and 3 are unpopulated.
- A local evidence browser with ten topic areas. The collection is a research preview and can contain errors and incomplete records. Check the cited sources. Do not use it for diagnosis, treatment, or individual dietary decisions.

**Privacy** — The app uses browser local storage for meals. The journal is unencrypted, accessible to other users of that profile, and can be lost when you clear browser data. Storage varies by browser, address, and file location. The hosted demo loads files from GitHub Pages. Use fictional examples on shared devices and keep personal information out of GitHub issues.

## Reuse the food lookup

With Node.js 22 or newer, run these commands from the repository root. No package installation is needed.

```sh
node examples/portion.cjs chawal 150
node examples/portion.cjs "kabuli chana" 75
```

Each match prints one JSON line with the preparation state, portion, energy, protein, source ID and calculation method. The review status is `needs_review` for all active items. In your own project you can query the same store directly.

```js
const { VERA_CANONICAL_NUTRITION_STORE: foods } = require('./js/nutrition-canonical-data.js');
const rice = foods.searchFoods('chawal').find(food => food.rawVsCooked === 'cooked');
console.log(foods.deriveServingValues(rice, 150).energy);
```

## Development

Edit the JSON in `data/nutrition/`. The two build scripts turn those files into offline JavaScript bundles. The browser interface lives in `index.html`, and evidence modules live under `js/scientific/`.

```sh
node scripts/build-food-database.js --check
node scripts/build-nutrition-loader.js --check
node --test tests/*.test.cjs
```

[Contributing](CONTRIBUTING.md) covers rebuilding, testing, and suggesting corrections. See [data sources](DATA.md) for scope and attribution. Original code is available under the [MIT License](LICENSE).
