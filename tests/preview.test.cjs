const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { VERA_CANONICAL_NUTRITION_STORE: store } = require('../js/nutrition-canonical-data.js');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const foods = store.getAllFoods();

test('all script paths resolve locally', () => {
  const scripts = [...html.matchAll(/<script\s+src="([^"]+)"/g)];
  assert.ok(scripts.length > 0);
  for (const [, src] of scripts) {
    assert.match(src, /^js\//);
    assert.ok(fs.statSync(path.join(root, src.split('?')[0])).isFile());
  }
});

test('unique food identifiers and traceable preview records', () => {
  assert.ok(store.validateStore().valid);
  assert.ok(foods.length > 0);
  assert.equal(new Set(foods.map(x => x.id)).size, foods.length);
  for (const food of foods) {
    assert.equal(food.provenance.sourceDatabase, 'USDA FoodData Central');
    assert.match(food.provenance.sourceId, /^\d+$/);
    assert.ok(food.provenance.derivationMethod);
  }
});

test('chawal and rajma each retain separate dry and cooked records', () => {
  for (const query of ['chawal', 'rajma']) {
    const states = new Set(store.searchFoods(query).map(f => f.rawVsCooked));
    assert.ok(states.has('dry') && states.has('cooked'));
  }
});

test('half portions scale energy and protein without changing the original', () => {
  const egg = store.getFoodById('VERA:food:egg_whole_hard_boiled');
  const portion = store.deriveServingValues(egg, 50);
  assert.equal(portion.energy.value, 77.5);
  assert.equal(portion.macronutrients.protein.value, 6.29);
  assert.equal(egg.composition.energy.value, 155);
});

test('nutrient status counts match the source manifest', () => {
  const manifest = require('../data/nutrition/manifest.json');
  const counts = {};
  for (const n of store.getAllNutrients()) counts[n.status] = (counts[n.status] || 0) + 1;
  assert.deepEqual(counts, manifest.countsByStatus);
});

test('unrecognized searches return no matches', () => {
  assert.deepEqual(store.searchFoods('xyz-no-such-food'), []);
});
