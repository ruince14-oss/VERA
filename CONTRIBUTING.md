# Contributing to VERA

Start with a small reproducible case. Useful first contributions include a missing food alias, a source ID correction, a keyboard navigation improvement, or a test for a missing nutrient value.

## Report a problem

Include your browser, the steps to reproduce, the observed result, and what you expected. Use a fictional meal. For a data correction, include the public source URL, record ID, preparation state, reference weight and units. Keep dry and cooked foods distinct. Avoid personal details, clinical histories and private screenshots.

## Submit a change

1. Fork the repository and create a branch. Keep changes focused on one issue.
2. For nutrition changes, edit the source JSON under `data/nutrition/`. Include evidence of redistribution rights. Document the food identity, preparation state and source in the [review register](data/nutrition/source-review.json). Preserve the record of withdrawals. Never change the expected source just to make a failing test pass. Use a missing value for unavailable data. Add a test for the case you changed.
3. Rebuild the relevant bundle, then check your changes with Node.js 22 or newer.

```sh
node scripts/build-food-database.js
node scripts/build-nutrition-loader.js
node scripts/build-food-database.js --check
node scripts/build-nutrition-loader.js --check
node --test tests/*.test.cjs
```

4. Check the sample meal in the README using a clean browser profile. Verify that reloading preserves the sample and that deleting it updates the totals. Check narrow and wide layouts for UI changes.
5. Include regenerated files with the change. In your pull request, describe what changed, what you tested, and any uncertainty about the data.
