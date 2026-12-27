// Exercise the release's embedded journal methods without local browser data.
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
const { VERA_CANONICAL_NUTRITION_STORE: store } = require('../js/nutrition-canonical-data.js');
const { records } = require('../data/nutrition/source-review.json');
const date = '2026-12-01';
const key = 'VERA_PREVIEW_FOOD_LOG_V1';
const rice = 'VERA:food:rice_white_cooked';
const ids = Object.keys(records).filter(id => records[id].status === 'withdrawn');
const legacy = ids.map((foodId, i) => ({
  foodId, id: 'old' + i, foodName: records[foodId].name, grams: 75 + i,
  mealSlot: 'midday', date, proteinG: 8, carbsG: 5, fatG: 2, fiberG: 1, energyKcal: 70,
  nutrients: {micronutrients: {iron: {unit: 'mg', value: 999}}}
}));

function journal(entries) {
  let raw = JSON.stringify(entries);
  const warning = {hidden: true, querySelector: () => null};
  const fixture = { warning, fail: false, read: () => raw };
  const methods = ['saveFoodLog','loadFoodLog','recordFoodItem','updateFoodItemGrams',
    'updateFoodItemQuantity','removeFoodItem','calculateDailyTotals'];
  const code = methods.map(name => {
    const start = html.indexOf('            ' + name + ': function(');
    assert.ok(start > 0, name);
    const end = html.indexOf('\n            },', start);
    return html.slice(start, end) + '\n},';
  }).join('\n');
  const app = vm.runInNewContext('({' + code + '})', {
    window: {VERA_CANONICAL_NUTRITION_STORE: store},
    document: {getElementById: id => id === 'journal-save-warning' ? warning : null},
    localStorage: {
      getItem(k) {assert.equal(k,key); return raw;},
      setItem(k,v) {assert.equal(k,key); if (fixture.fail) throw Error('quota'); raw = v;}
    }
  });
  Object.assign(app, {getTodayDateString: () => date, selectedFoodLogDate: date, renderFoodLog() {}});
  app.loadFoodLog();
  fixture.app = app;
  return fixture;
}

test('v0.1.0 journal remains readable, excluded from totals and unchanged on load', () => {
  const {app, read} = journal(legacy);
  assert.equal(app.foodLogEntries.length, 5);
  for (const e of legacy) {
    assert.equal(app.recordFoodItem(e.foodId, 100, 'morning'), null);
    assert.equal(app.updateFoodItemQuantity(e.id, 5, 'g'), null);
    assert.equal(app.updateFoodItemGrams(e.id, 2), null);
  }
  assert.equal(read(), JSON.stringify(legacy));
  const empty = app.calculateDailyTotals();
  assert.equal(empty.excludedEntries, 5);
  assert.equal(empty.totalEntries, 0);
  assert.equal(empty.macros.energyKcal, 0);
  assert.equal(Object.keys(empty.micronutrients).length, 0);
  app.recordFoodItem(rice, 150, 'midday');
  app.loadFoodLog();
  const result = app.calculateDailyTotals();
  assert.equal(result.totalEntries, 1);
  assert.equal(result.macros.energyKcal, 195);
  assert.equal(result.micronutrients.iron.reportingCount, 1);
  assert.equal(result.excludedEntries, 5);
  assert.equal(app.calculateDailyTotals('2026-12-02').excludedEntries, 0);
  assert.equal(app.foodLogEntries[0].grams, 75);
  assert.ok(app.removeFoodItem('old0'));
  assert.equal(app.calculateDailyTotals().excludedEntries, 4);
});

test('failed add, edit and removal show temporary state until a successful save', () => {
  const f = journal([]);
  f.fail = true;
  const item = f.app.recordFoodItem(rice, 150, 'morning');
  assert.equal(f.warning.hidden, false);
  assert.equal(f.read(), '[]');
  f.fail = false;
  assert.ok(f.app.saveFoodLog());
  assert.ok(f.warning.hidden);
  f.fail = true;
  f.app.updateFoodItemGrams(item.id, 200);
  assert.equal(f.warning.hidden, false);
  f.app.removeFoodItem(item.id);
  assert.equal(f.warning.hidden, false);
  assert.equal(JSON.parse(f.read())[0].grams, 150);
  f.fail = false;
  f.app.storageSaveBlocked = true;
  assert.equal(f.app.saveFoodLog(), false);
  assert.equal(JSON.parse(f.read()).length, 1);
});

test('withdrawn shortcuts, unsupported targets and assay badges stay out of the UI', () => {
  assert.doesNotMatch(html, /% of target|Meets AI Guideline|% RDA \(Adult Ref\)|LABORATORY VERIFIED|Verified Authoritative Composition|Explore 55 foods|RDA Ref|AMDR Ref|Zero fabricated or estimated numerical values|Audited Entities/);
  for (const id of ids) assert.ok(!html.includes(id));
  assert.ok(html.includes('v0.1.1'));
});
