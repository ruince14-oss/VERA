const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { records } = require('../data/nutrition/source-review.json');
const api = require('../js/nutrition-canonical-data.js');
const store = api.VERA_CANONICAL_NUTRITION_STORE;
const manifest = require('../data/nutrition/foods/manifest.json');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const retired = {
  chicken_breast_skinless_boiled: '171079',
  goat_meat_lean_cooked: '172429',
  tuna_canned_in_oil_drained: '173714',
  yogurt_greek_whole_milk_plain: '170891',
  egg_white_boiled: '172184'
};

for (const [slug, source] of Object.entries(retired)) {
  test('withdrawn from every food lookup and export — ' + slug, () => {
    const id = 'VERA:food:' + slug;
    assert.equal(records[id].status, 'withdrawn');
    assert.equal(records[id].sourceId, source);
    assert.ok(!store.getFoodById(id));
    assert.ok(!store.getFoodById(records[id].name));
    assert.ok(!store.searchFoods(records[id].name).some(f => f.id === id));
    assert.equal(store.calculatePortionNutrients(id, 100), null);
    assert.ok(!manifest.foods.some(f => f.id === id));
    assert.ok(!html.includes(source), 'no stale portion shortcut in HTML');
    for (const [key, list] of Object.entries(api)) {
      if (Array.isArray(list)) assert.ok(!list.some(f => f.id === id || f.provenance?.sourceId === source), key);
    }
    const old = {...store.getAllFoods()[0], id};
    assert.equal(api.deriveServingValues(old, 100), null);
    assert.equal(store.isWithdrawn(id), true);
  });
}

test('active preview matches the source review register', () => {
  const active = store.getAllFoods();
  assert.deepEqual(active.map(x => x.id).sort(), Object.keys(records).filter(id => records[id].status === 'under_review').sort());
  assert.equal(manifest.totalFoods, active.length);
  assert.equal(active.length, 50);
  for (const f of active) {
    const ref = records[f.id];
    assert.equal(ref.name, f.commonName);
    assert.equal(f.provenance.sourceId, ref.sourceId);
    assert.equal(f.sourceIdentifier, ref.sourceId);
    assert.equal(f.provenance.evidenceTier, 'needs_review');
    if (f.provenance.ndbNumber) assert.equal(Number(f.provenance.ndbNumber), Number(ref.usdaNdb));
  }
});

test('a swapped numeric source is invalid, even when both IDs exist', () => {
  const [first, second] = store.getAllFoods();
  const swapped = {...first, sourceIdentifier: second.sourceIdentifier,
    provenance: {...first.provenance, sourceId: second.sourceIdentifier}};
  assert.equal(store.validateStore([swapped]).valid, false);
});

test('portion API distinguishes omitted grams from invalid grams', () => {
  const food = store.getFoodById('VERA:food:rice_white_cooked');
  assert.equal(store.deriveServingValues(food).referenceServing.amount, 158);
  for (const g of [0, -1, null, Infinity, NaN, '150']) assert.equal(store.deriveServingValues(food, g), null);
  assert.equal(store.deriveServingValues(food, 150).energy.value, 195);
  assert.equal(store.deriveServingValues('VERA:food:egg_whole_hard_boiled', 50).energy.value, 77.5);
});

test('developer example excludes withdrawn food and exposes review status', () => {
  const query = q => spawnSync(process.execPath, [path.join(root, 'examples/portion.cjs'), q, '150'], {encoding:'utf8'});
  const old = query('egg white');
  assert.equal(old.status, 1);
  assert.equal(old.stdout, '');
  const rice = query('chawal');
  assert.equal(rice.status, 0);
  for (const line of rice.stdout.trim().split('\n')) assert.equal(JSON.parse(line).reviewStatus, 'needs_review');
});
