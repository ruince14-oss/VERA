# Food catalog correction · 27 December 2026

**v0.1.0 is affected. Use v0.1.1 or later.** The public preview cited these USDA FoodData Central records for different foods. VERA has withdrawn the five entries while their identities and composition are reviewed. The values have not been replaced with values for the mismatched foods.

| Withdrawn VERA ID | Cited FDC ID | What that USDA record describes |
| --- | --- | --- |
| `chicken_breast_skinless_boiled` | 171079 | Raw squab (pigeon) |
| `goat_meat_lean_cooked` | 172429 | Cooked split peas |
| `tuna_canned_in_oil_drained` | 173714 | Cooked channel catfish |
| `yogurt_greek_whole_milk_plain` | 170891 | Mixed berry Greek yogurt with 2% fat |
| `egg_white_boiled` | 172184 | Raw egg yolk |

All VERA food IDs above have the prefix `VERA:food:`. The [review register](data/nutrition/source-review.json) records the full IDs, USDA descriptions, edition and archive checksum. The comparison used the [USDA FoodData Central SR Legacy release, April 2018](https://fdc.nal.usda.gov/download-datasets/).

## If you logged a withdrawn food

1. Reload the [hosted preview](https://ruince14-oss.github.io/VERA/) in the same browser profile. Check for the v0.1.1 correction notice on Home. Offline copies do not update automatically.
2. Check the affected dates under **Nutrition → Food Log**. The original names and portions remain visible with a withdrawal notice. They are excluded from meal and daily totals. A subtotal can be incomplete.
3. Use **Download journal** to save a private, unencrypted JSON copy. Do not share this file publicly. This version can export a journal but cannot import it. Check your original notes before adding a replacement. Remove a saved entry only if you no longer need it.

For a local ZIP installation, keep the original folder and browser profile. Back up the application folder and note any important entries before updating. To retain the same file address, extract the new release separately and copy the new application files over the old files at the original path. Reopen the same `index.html` in the original profile. Browser storage for local files varies. Moving the folder or switching to the web demo can make a prior journal inaccessible. The application folder itself does not contain the browser journal.

## What remains uncertain

The 50 active foods are estimates under review. Thirty-two have one or more differences from the cited source values in the initial comparison. Differences can include rounding, modelling or transcription and do not establish which number is correct. The review has not established the correctness of the remaining foods, serving measures or health claims. Reference target percentages were removed from Overview and Food Log. Macro share percentages describe the composition of logged items only.

For a correction, open an issue with a public source, preparation state, unit and record ID. Please use fictional examples and omit personal data.
