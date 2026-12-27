// Try: node examples/portion.cjs chawal 150
const { VERA_CANONICAL_NUTRITION_STORE: store } = require('../js/nutrition-canonical-data.js');
const [, , query, rawGrams] = process.argv;
const grams = Number(rawGrams);
if (!query?.trim() || !Number.isFinite(grams) || grams <= 0 || grams > 10000) {
  console.error('Usage: node examples/portion.cjs "food name" grams (0 < grams <= 10000)');
  process.exit(1);
}
const results = store.searchFoods(query);
if (!results.length) {
  console.error('No matching foods in this preview.');
  process.exit(1);
}
for (const food of results) {
  const portion = store.deriveServingValues(food, grams);
  console.log(JSON.stringify({
    food: food.commonName, state: food.rawVsCooked, grams,
    kcal: portion.energy.value, proteinGrams: portion.macronutrients.protein.value,
    source: food.provenance.sourceDatabase, sourceId: food.provenance.sourceId,
    method: food.provenance.derivationMethod, reviewStatus: food.provenance.evidenceTier
  }));
}
