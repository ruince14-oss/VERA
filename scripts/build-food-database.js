/**
 * VERA 2.0 — CANONICAL FOOD DATABASE BUILDER & MANIFEST GENERATOR
 * 
 * Purpose:
 * Generates the offline-first runtime JavaScript food data store (js/nutrition-canonical-data.js)
 * and manifest (data/nutrition/foods/manifest.json) deterministically from the authoritative
 * individual modular JSON batch files in data/nutrition/foods/.
 * 
 * Architectural Contract:
 * - The modular JSON batch files are the SOLE AUTHORITATIVE SOURCE OF TRUTH:
 *     1. seed_protein_foods.json (15 items)
 *     2. seed_carb_fiber_foods.json (15 items)
 *     3. indian_staples_batch1.json (15 items)
 *     4. batch2_staples.json (5 items)
 * - js/nutrition-canonical-data.js is a derived offline-compatible runtime artifact.
 * - Enforces zero duplicate IDs and zero duplicate aliases.
 * - Computes dynamic category and preparation state distributions.
 * - Supports CLI `--check` flag to verify sync without modifying files.
 * 
 * Usage:
 *   node scripts/build-food-database.js          # Rebuilds runtime store & manifest
 *   node scripts/build-food-database.js --check  # Verifies sync without writing
 */

const fs = require('fs');
const path = require('path');


// This pins the release mappings for regression checks. A matching ID alone
// does not establish that its description, preparation or values are correct.
const { records } = require('../data/nutrition/source-review.json');
const activeSources = {};
const withdrawn = [];
for (const [id, ref] of Object.entries(records)) {
    if (ref.status === 'withdrawn') withdrawn.push(id);
    if (ref.status === 'under_review') activeSources[id] = ref.sourceId;
}

const BATCH_SPECS = [
    {
        batchId: "seed_protein_foods",
        name: "Seed High-Protein Foods",
        file: "seed_protein_foods.json",
        varName: "CANONICAL_PROTEIN_FOODS",
        source: "USDA FoodData Central SR Legacy"
    },
    {
        batchId: "seed_carb_fiber_foods",
        name: "Seed Carbohydrate & Fiber Foods",
        file: "seed_carb_fiber_foods.json",
        varName: "CANONICAL_CARB_FIBER_FOODS",
        source: "USDA FoodData Central SR Legacy"
    },
    {
        batchId: "indian_staples_batch1",
        name: "Indian Staples & Muscle-Building Foods (Batch 1)",
        file: "indian_staples_batch1.json",
        varName: "CANONICAL_INDIAN_FOODS",
        source: "USDA FoodData Central SR Legacy"
    },
    {
        batchId: "batch2_staples",
        name: "Proteins, Dairy, Seeds and Oils",
        file: "batch2_staples.json",
        varName: "CANONICAL_BATCH2_FOODS",
        source: "USDA FoodData Central SR Legacy"
    }
];

function buildFoodDatabase(options = {}) {
    const rootDir = path.resolve(__dirname, '..');
    const foodsDir = path.join(rootDir, 'data', 'nutrition', 'foods');
    const manifestPath = path.join(foodsDir, 'manifest.json');
    const runtimeJsPath = path.join(rootDir, 'js', 'nutrition-canonical-data.js');

    // 1. Load and parse all batches
    const batches = [];
    let allFoods = [];
    const seenIds = new Set();
    const seenAliases = new Map();
    const validationErrors = [];

    BATCH_SPECS.forEach(spec => {
        const filePath = path.join(foodsDir, spec.file);
        if (!fs.existsSync(filePath)) {
            throw new Error(`Batch file not found: ${filePath}`);
        }
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        if (!Array.isArray(data)) {
            throw new Error(`Batch file content must be a JSON array: ${filePath}`);
        }

        // Validate each item
        data.forEach((food, idx) => {
            if (!food || typeof food !== 'object') {
                validationErrors.push(`${spec.batchId}[${idx}]: Must be non-null object`);
                return;
            }
            if (!food.id || typeof food.id !== 'string') {
                validationErrors.push(`${spec.batchId}[${idx}]: Missing string ID`);
            } else if (seenIds.has(food.id)) {
                validationErrors.push(`${spec.batchId}[${idx}]: Duplicate food ID: ${food.id}`);
            } else {
                seenIds.add(food.id);
            }

            if (!Array.isArray(food.aliases) || food.aliases.length === 0) {
                validationErrors.push(`${spec.batchId}[${idx}]: Missing or empty aliases`);
            } else {
                food.aliases.forEach(al => {
                    const lower = al.toLowerCase().trim();
                    if (seenAliases.has(lower)) {
                        validationErrors.push(`${spec.batchId}[${idx}]: Duplicate alias '${al}' between ${food.id} and ${seenAliases.get(lower)}`);
                    } else {
                        seenAliases.set(lower, food.id);
                    }
                });
            }

            const ref = records[food.id];
            const prov = food.provenance;
            if (!ref || ref.status !== 'under_review' || ref.name !== food.commonName ||
                ref.sourceId !== prov?.sourceId || ref.sourceId !== food.sourceIdentifier ||
                prov?.evidenceTier !== 'needs_review' ||
                (prov.ndbNumber && Number(prov.ndbNumber) !== Number(ref.usdaNdb))) {
                validationErrors.push(`Unlisted, withdrawn or conflicting source for ${food.id}`);
            }
            if (!food.canonicalName) validationErrors.push(`${spec.batchId}[${idx}]: Missing canonicalName`);
            if (!food.foodCategory) validationErrors.push(`${spec.batchId}[${idx}]: Missing foodCategory`);
            if (!food.preparation) validationErrors.push(`${spec.batchId}[${idx}]: Missing preparation`);
            if (!food.composition || !food.composition.energy || !food.composition.macronutrients) {
                validationErrors.push(`${spec.batchId}[${idx}]: Missing composition structure`);
            }
        });

        batches.push({
            spec,
            foods: data,
            count: data.length
        });
        allFoods = allFoods.concat(data);
    });

    for (const id of Object.keys(activeSources)) {
        if (!seenIds.has(id)) validationErrors.push(`Missing active food: ${id}`);
    }
    if (validationErrors.length > 0) {
        throw new Error(`Food validation errors (${validationErrors.length}):\n${validationErrors.join('\n')}`);
    }

    // 2. Compute aggregations
    const summaryByCategory = {};
    const summaryByPreparationState = {};

    allFoods.forEach(food => {
        const cat = food.foodCategory || 'Unknown';
        summaryByCategory[cat] = (summaryByCategory[cat] || 0) + 1;

        const prep = food.rawVsCooked || 'not_applicable';
        summaryByPreparationState[prep] = (summaryByPreparationState[prep] || 0) + 1;
    });

    // 3. Construct manifest
    const manifest = {
        manifestVersion: "1.2.0",
        catalogVersion: "0.1.1",
        reviewStatus: "needs_review",
        referenceBasis: "per 100 g",
        totalFoods: allFoods.length,
        batches: batches.map(b => ({
            batchId: b.spec.batchId,
            name: b.spec.name,
            file: b.spec.file,
            count: b.count,
            source: b.spec.source
        })),
        summaryByCategory,
        summaryByPreparationState,
        foods: allFoods.map(f => ({
            id: f.id,
            canonicalName: f.canonicalName,
            commonName: f.commonName,
            foodCategory: f.foodCategory,
            preparation: f.preparation,
            rawVsCooked: f.rawVsCooked,
            evidenceTier: f.provenance?.evidenceTier || null,
            derivationMethod: f.provenance?.derivationMethod || null,
            energyKcal: f.composition?.energy?.value,
            proteinG: f.composition?.macronutrients?.protein?.value,
            carbsG: f.composition?.macronutrients?.carbohydrate?.value,
            fatG: f.composition?.macronutrients?.totalFat?.value,
            fiberG: f.composition?.macronutrients?.dietaryFiber ? f.composition.macronutrients.dietaryFiber.value : null
        }))
    };

    // 5. Generate runtime JavaScript bundle (js/nutrition-canonical-data.js)
    const runtimeJsContent = generateRuntimeJs(batches, allFoods);

    if (options.checkOnly) {
        const existingManifest = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath, 'utf8') : '';
        const existingRuntime = fs.existsSync(runtimeJsPath) ? fs.readFileSync(runtimeJsPath, 'utf8') : '';
        const manifestMatches = existingManifest === JSON.stringify(manifest, null, 2) + '\n';
        const runtimeMatches = existingRuntime === runtimeJsContent;

        return {
            isSynced: manifestMatches && runtimeMatches,
            totalFoods: allFoods.length,
            batchCount: batches.length
        };
    }

    // Write manifest
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

    // Write runtime JS
    fs.writeFileSync(runtimeJsPath, runtimeJsContent, 'utf8');

    return {
        success: true,
        totalFoods: allFoods.length,
        batches: batches.map(b => ({ id: b.spec.batchId, count: b.count })),
        summaryByCategory,
        summaryByPreparationState
    };
}

function generateRuntimeJs(batches, allFoods) {
    const proteinJson = JSON.stringify(batches[0].foods, null, 4);
    const carbJson = JSON.stringify(batches[1].foods, null, 4);
    const indianJson = JSON.stringify(batches[2].foods, null, 4);
    const batch2Json = JSON.stringify(batches[3].foods, null, 4);
    const batch3Json = '[]';
    const batch4Json = '[]';
    const batch5Json = '[]';
    const batch6Json = '[]';

    return `/**
 * VERA CANONICAL NUTRITION DATA FOUNDATION — COMPILED RUNTIME STORE
 * 
 * GENERATED ARTIFACT — DO NOT EDIT DIRECTLY!
 * Authoritative Source: data/nutrition/foods/*.json
 * Generator: scripts/build-food-database.js
 * 
 * Architectural Role:
 * Preview data store under review for dietary nutrition composition,
 * containing ${allFoods.length} foods from the preview catalog.
 * 
 * Core Design Principles:
 * 1. MULTI-TIER EVIDENCE GOVERNANCE: Nutrients are strictly classified by evidence tier
 *    (laboratory analytical assays, reproducible yield models, literature transcriptions,
 *    recipe estimates, and provisional estimates).
 * 2. STANDARDIZED REFERENCE BASIS: All canonical composition records are calibrated
 *    strictly to "per 100 g". Serving values are derived deterministically.
 * 3. STRICT SEPARATION OF CONCERNS:
 *    - IDENTITY (Identifiers, canonical name, aliases, food category, botanical taxonomy)
 *    - COMPOSITION (Analytical nutrient values per 100 g reference basis)
 *    - PROVENANCE (Authoritative database, ID, attribution, evidence tier, derivation method)
 *    - INTERPRETATION (Purely descriptive physical notes; ZERO clinical claims).
 * 4. SCIENTIFIC SAFETY FIREWALL: Composition data is NOT clinical recommendation.
 *    No health claims, disease prevention assertions, or personalized guidance.
 * 5. RUNTIME IMMUTABILITY: Data records and store collections are deeply frozen.
 */

(function(global) {
    'use strict';

    // =========================================================================
    // 1. CANONICAL FOOD DATASETS (AUTHORITATIVE SOURCE BATCHES)
    // =========================================================================

    var activeSources = Object.freeze(${JSON.stringify(activeSources, null, 4)});
    var withdrawn = Object.freeze(${JSON.stringify(withdrawn, null, 4)});
    function isWithdrawn(id) {
        return typeof id === 'string' && withdrawn.indexOf(id.trim()) !== -1;
    }

    var CANONICAL_PROTEIN_FOODS = ${proteinJson};

    var CANONICAL_CARB_FIBER_FOODS = ${carbJson};

    var CANONICAL_INDIAN_FOODS = ${indianJson};

    var CANONICAL_BATCH2_FOODS = ${batch2Json};

    var CANONICAL_BATCH3_FOODS = ${batch3Json};

    var CANONICAL_BATCH4_FOODS = ${batch4Json};

    var CANONICAL_BATCH5_FOODS = ${batch5Json};

    var CANONICAL_BATCH6_FOODS = ${batch6Json};

    var CANONICAL_FOODS = CANONICAL_PROTEIN_FOODS
        .concat(CANONICAL_CARB_FIBER_FOODS)
        .concat(CANONICAL_INDIAN_FOODS)
        .concat(CANONICAL_BATCH2_FOODS)
        .concat(CANONICAL_BATCH3_FOODS)
        .concat(CANONICAL_BATCH4_FOODS)
        .concat(CANONICAL_BATCH5_FOODS)
        .concat(CANONICAL_BATCH6_FOODS);

    // =========================================================================
    // 2. CANONICAL VALIDATOR ENGINE
    // =========================================================================

    var PROHIBITED_CLINICAL_TERMS = [
        "treats", "prevent", "prevents", "cure", "cures", "anemia", "deficiency",
        "optimal for", "medically required", "therapeutic", "prescribe", "personalized recommendation"
    ];

    var ALLOWED_RAW_VS_COOKED = ["raw", "dry", "cooked", "not_applicable"];

    var ALLOWED_EVIDENCE_TIERS = [
        "laboratory_verified",
        "literature_transcribed",
        "reproducible_calculation",
        "recipe_estimate",
        "provisional_estimate",
        "needs_review"
    ];

    var ALLOWED_DERIVATION_METHODS = [
        "direct_analytical_assay",
        "transcription",
        "hydration_yield_model",
        "thermal_yield_model",
        "composite_recipe",
        "unreconciled_recipe_estimate"
    ];

    function validateCanonicalNutritionEntity(entity) {
        var errors = [];

        // 1. Must be a non-null object
        if (!entity || typeof entity !== 'object' || Array.isArray(entity)) {
            return { valid: false, errors: ["Entity must be a non-null object"] };
        }

        // 2. ID validation
        if (typeof entity.id !== 'string' || !entity.id.trim()) {
            errors.push("Missing entity ID: 'id' must be a non-empty string");
        } else if (!/^VERA:food:[a-z0-9_]+$/.test(entity.id)) {
            errors.push("Invalid entity ID format: must follow pattern 'VERA:food:<snake_case>'");
        }

        // 3. Canonical name
        if (typeof entity.canonicalName !== 'string' || !entity.canonicalName.trim()) {
            errors.push("Missing canonicalName: must be a non-empty string");
        }

        // 4. Aliases
        if (!Array.isArray(entity.aliases) || entity.aliases.length === 0) {
            errors.push("Missing or invalid aliases: must be a non-empty array of strings");
        } else {
            var aliasSet = new Set();
            for (var a = 0; a < entity.aliases.length; a++) {
                var al = entity.aliases[a];
                if (typeof al !== 'string' || !al.trim()) {
                    errors.push("Alias at index " + a + " must be a non-empty string");
                } else {
                    var lowerAl = al.trim().toLowerCase();
                    if (aliasSet.has(lowerAl)) {
                        errors.push("Duplicate alias within entity: '" + al + "'");
                    }
                    aliasSet.add(lowerAl);
                }
            }
        }

        // 5. Food Category & Preparation
        if (typeof entity.foodCategory !== 'string' || !entity.foodCategory.trim()) {
            errors.push("Missing foodCategory: must be a non-empty string");
        }

        if (typeof entity.preparation !== 'string' || !entity.preparation.trim()) {
            errors.push("Missing preparation: must specify preparation state (e.g. 'cooked, roasted')");
        }

        if (typeof entity.rawVsCooked !== 'string' || !ALLOWED_RAW_VS_COOKED.includes(entity.rawVsCooked)) {
            errors.push("Invalid rawVsCooked state: '" + entity.rawVsCooked + "'. Must be one of: " + ALLOWED_RAW_VS_COOKED.join(', '));
        }

        // 6. Reference basis validation
        if (entity.referenceBasis !== "per 100 g") {
            errors.push("Inconsistent reference basis: must be strictly 'per 100 g', got '" + entity.referenceBasis + "'");
        }

        // 7. Serving information validation
        if (!entity.servingInfo || typeof entity.servingInfo !== 'object') {
            errors.push("Missing servingInfo: must be an object with amount, unit, and description");
        } else {
            if (typeof entity.servingInfo.amount !== 'number' || !isFinite(entity.servingInfo.amount) || entity.servingInfo.amount <= 0) {
                errors.push("Invalid servingInfo.amount: must be a positive finite number in grams");
            }
            if (typeof entity.servingInfo.unit !== 'string' || !entity.servingInfo.unit.trim()) {
                errors.push("Missing servingInfo.unit: must be a non-empty string (e.g. 'g')");
            }
            if (typeof entity.servingInfo.description !== 'string' || !entity.servingInfo.description.trim()) {
                errors.push("Missing servingInfo.description: must describe the physical serving (e.g. '1 large egg')");
            }
        }

        // 8. Composition validation
        if (!entity.composition || typeof entity.composition !== 'object') {
            errors.push("Missing composition: must be an object with energy and macronutrients");
        } else {
            var comp = entity.composition;

            // Energy check
            if (!comp.energy || typeof comp.energy !== 'object') {
                errors.push("Missing energy in composition");
            } else {
                if (typeof comp.energy.value !== 'number' || !isFinite(comp.energy.value) || comp.energy.value < 0) {
                    errors.push("Invalid energy value: must be a non-negative finite number");
                }
                if (comp.energy.unit !== 'kcal') {
                    errors.push("Energy unit must be 'kcal', got '" + comp.energy.unit + "'");
                }
            }

            // Macronutrients check
            if (!comp.macronutrients || typeof comp.macronutrients !== 'object') {
                errors.push("Missing macronutrients in composition");
            } else {
                var macros = comp.macronutrients;
                var requiredMacros = ['protein', 'carbohydrate', 'totalFat'];
                requiredMacros.forEach(function(m) {
                    if (!macros[m] || typeof macros[m] !== 'object') {
                        errors.push("Missing required macronutrient: '" + m + "'");
                    } else {
                        var val = macros[m].value;
                        if (typeof val !== 'number' || !isFinite(val)) {
                            errors.push("Macronutrient '" + m + "' value must be a finite number");
                        } else if (val < 0) {
                            errors.push("Macronutrient '" + m + "' cannot be negative: got " + val);
                        } else if (val > 100) {
                            errors.push("Macronutrient '" + m + "' cannot exceed 100 g per 100 g reference basis: got " + val);
                        }
                        if (macros[m].unit !== 'g') {
                            errors.push("Macronutrient '" + m + "' unit must be 'g', got '" + macros[m].unit + "'");
                        }
                    }
                });

                // Optional but validated dietaryFiber
                if (macros.dietaryFiber !== undefined && macros.dietaryFiber !== null) {
                    if (typeof macros.dietaryFiber.value !== 'number' || !isFinite(macros.dietaryFiber.value) || macros.dietaryFiber.value < 0) {
                        errors.push("Invalid dietaryFiber value: must be a non-negative finite number or null");
                    }
                }
            }

            // Micronutrients check (optional fields must be valid numbers if present)
            if (comp.micronutrients && typeof comp.micronutrients === 'object') {
                Object.keys(comp.micronutrients).forEach(function(k) {
                    var micro = comp.micronutrients[k];
                    if (micro !== null && micro !== undefined) {
                        if (typeof micro !== 'object' || typeof micro.value !== 'number' || !isFinite(micro.value) || micro.value < 0) {
                            errors.push("Invalid micronutrient value for '" + k + "': must be non-negative finite number");
                        }
                    }
                });
            }
        }

        // 9. Source & Provenance validation
        if (typeof entity.source !== 'string' || !entity.source.trim()) {
            errors.push("Missing source: must provide authoritative database name");
        }

        if (!entity.provenance || typeof entity.provenance !== 'object') {
            errors.push("Missing provenance: must be a valid provenance metadata object");
        } else {
            var prov = entity.provenance;
            if (prov.sourceId !== activeSources[entity.id] || entity.sourceIdentifier !== prov.sourceId ||
                prov.evidenceTier !== 'needs_review') {
                errors.push("Source mapping or review state differs from the preview register");
            }
            if (typeof prov.sourceDatabase !== 'string' || !prov.sourceDatabase.trim()) {
                errors.push("Missing provenance.sourceDatabase");
            }
            if (typeof prov.sourceId !== 'string' || !prov.sourceId.trim()) {
                errors.push("Missing provenance.sourceId");
            }
            if (typeof prov.evidenceTier !== 'string' || !ALLOWED_EVIDENCE_TIERS.includes(prov.evidenceTier)) {
                errors.push("Invalid or missing provenance.evidenceTier: must be one of: " + ALLOWED_EVIDENCE_TIERS.join(', '));
            }
            if (typeof prov.derivationMethod !== 'string' || !ALLOWED_DERIVATION_METHODS.includes(prov.derivationMethod)) {
                errors.push("Invalid or missing provenance.derivationMethod: must be one of: " + ALLOWED_DERIVATION_METHODS.join(', '));
            }
        }

        // 10. Scientific Safety Firewall Check (Bar clinical recommendation language)
        var stringified = JSON.stringify(entity).toLowerCase();
        for (var t = 0; t < PROHIBITED_CLINICAL_TERMS.length; t++) {
            var term = PROHIBITED_CLINICAL_TERMS[t];
            if (stringified.includes(term)) {
                errors.push("Safety violation: entity contains prohibited clinical claim term '" + term + "'");
            }
        }

        return {
            valid: errors.length === 0,
            errors: errors
        };
    }

    // =========================================================================
    // 3. TRANSPARENT SERVING COMPOSITION DERIVATION
    // =========================================================================

    function deriveServingValues(entity, customGrams) {
        if (!entity || !entity.composition || !entity.servingInfo || isWithdrawn(entity.id)) return null;
        if (customGrams !== undefined && (!Number.isFinite(customGrams) || customGrams <= 0)) return null;
        var grams = (typeof customGrams === 'number' && isFinite(customGrams) && customGrams > 0)
            ? customGrams
            : entity.servingInfo.amount;
        if (typeof grams !== 'number' || grams <= 0) return null;
        var factor = grams / 100.0;

        var comp = entity.composition;
        var servingComp = {
            referenceServing: (typeof customGrams === 'number' && isFinite(customGrams) && customGrams > 0) ? {
                amount: customGrams,
                unit: "g",
                description: customGrams + " g custom portion"
            } : entity.servingInfo,
            scalingFactor: factor,
            energy: {
                value: Math.round(comp.energy.value * factor * 10) / 10,
                unit: comp.energy.unit
            },
            macronutrients: {
                protein: {
                    value: Math.round(comp.macronutrients.protein.value * factor * 100) / 100,
                    unit: "g"
                },
                carbohydrate: {
                    value: Math.round(comp.macronutrients.carbohydrate.value * factor * 100) / 100,
                    unit: "g"
                },
                totalFat: {
                    value: Math.round(comp.macronutrients.totalFat.value * factor * 100) / 100,
                    unit: "g"
                },
                dietaryFiber: comp.macronutrients.dietaryFiber ? {
                    value: Math.round(comp.macronutrients.dietaryFiber.value * factor * 100) / 100,
                    unit: "g"
                } : null,
                water: comp.macronutrients.water ? {
                    value: Math.round(comp.macronutrients.water.value * factor * 100) / 100,
                    unit: "g"
                } : null
            },
            micronutrients: {}
        };

        if (comp.micronutrients) {
            Object.keys(comp.micronutrients).forEach(function(k) {
                var m = comp.micronutrients[k];
                if (m && typeof m.value === 'number') {
                    servingComp.micronutrients[k] = {
                        value: Math.round(m.value * factor * 100) / 100,
                        unit: m.unit
                    };
                }
            });
        }

        return Object.freeze(servingComp);
    }

    // =========================================================================
    // 4. DEEP FREEZE HELPER (RUNTIME IMMUTABILITY)
    // =========================================================================

    function deepFreeze(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        Object.keys(obj).forEach(function(prop) {
            if (typeof obj[prop] === 'object' && obj[prop] !== null && !Object.isFrozen(obj[prop])) {
                deepFreeze(obj[prop]);
            }
        });
        return Object.freeze(obj);
    }

    // Freeze every entity
    CANONICAL_PROTEIN_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_PROTEIN_FOODS);

    CANONICAL_CARB_FIBER_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_CARB_FIBER_FOODS);

    CANONICAL_INDIAN_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_INDIAN_FOODS);

    CANONICAL_BATCH2_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_BATCH2_FOODS);

    CANONICAL_BATCH3_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_BATCH3_FOODS);

    CANONICAL_BATCH4_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_BATCH4_FOODS);

    CANONICAL_BATCH5_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_BATCH5_FOODS);

    CANONICAL_BATCH6_FOODS.forEach(function(item) {
        deepFreeze(item);
    });
    Object.freeze(CANONICAL_BATCH6_FOODS);

    Object.freeze(CANONICAL_FOODS);

    // =========================================================================
    // 5. CANONICAL NUTRITION DATA STORE API
    // =========================================================================

    var byIdMap = {};
    var aliasIndex = {};

    CANONICAL_FOODS.forEach(function(food) {
        byIdMap[food.id] = food;
        if (Array.isArray(food.aliases)) {
            food.aliases.forEach(function(al) {
                aliasIndex[al.toLowerCase().trim()] = food.id;
            });
        }
    });

    var VERA_CANONICAL_NUTRITION_STORE = Object.freeze({
        domain: "nutrition",
        subDomain: "protein,carbohydrate,fiber,indian_staples,batch2",
        version: "0.1.1",
        isWithdrawn: isWithdrawn,
        referenceStandard: "per 100 g",
        authoritativeSource: "USDA FoodData Central SR Legacy",

        /**
         * Return all canonical food items in the store
         */
        getAllFoods: function() {
            return CANONICAL_FOODS.slice();
        },

        /**
         * Return canonical protein foods
         */
        getProteinFoods: function() {
            return CANONICAL_PROTEIN_FOODS.slice();
        },

        /**
         * Return canonical carbohydrate and fiber foods
         */
        getCarbohydrateFoods: function() {
            return CANONICAL_CARB_FIBER_FOODS.slice();
        },

        /**
         * Return canonical Indian foods
         */
        getIndianFoods: function() {
            return CANONICAL_INDIAN_FOODS.slice();
        },

        /**
         * Return canonical Batch 2 foods
         */
        getBatch2Foods: function() {
            return CANONICAL_BATCH2_FOODS.slice();
        },

        /**
         * Return canonical Batch 3 foods
         */
        getBatch3Foods: function() {
            return CANONICAL_BATCH3_FOODS.slice();
        },

        /**
         * Return canonical Batch 4 foods
         */
        getBatch4Foods: function() {
            return CANONICAL_BATCH4_FOODS.slice();
        },

        /**
         * Return canonical Batch 5 foods
         */
        getBatch5Foods: function() {
            return CANONICAL_BATCH5_FOODS.slice();
        },

        /**
         * Return canonical Batch 6 foods
         */
        getBatch6Foods: function() {
            return CANONICAL_BATCH6_FOODS.slice();
        },

        /**
         * Lookup food by canonical ID or alias
         */
        getFoodById: function(idOrAlias) {
            if (!idOrAlias || typeof idOrAlias !== 'string') return null;
            var clean = idOrAlias.trim();
            if (byIdMap[clean]) return byIdMap[clean];
            var lower = clean.toLowerCase();
            if (aliasIndex[lower] && byIdMap[aliasIndex[lower]]) {
                return byIdMap[aliasIndex[lower]];
            }
            return null;
        },

        /**
         * Filter foods by category
         */
        getFoodsByCategory: function(category) {
            if (!category || typeof category !== 'string') return this.getAllFoods();
            var target = category.trim().toLowerCase();
            return CANONICAL_FOODS.filter(function(food) {
                return food.foodCategory.toLowerCase() === target;
            });
        },

        /**
         * Filter foods by preparation state
         */
        getFoodsByPreparation: function(rawVsCooked) {
            if (!rawVsCooked || typeof rawVsCooked !== 'string') return this.getAllFoods();
            var target = rawVsCooked.trim().toLowerCase();
            return CANONICAL_FOODS.filter(function(food) {
                return (food.rawVsCooked || '').toLowerCase() === target;
            });
        },

        /**
         * Search foods by query across name, aliases, and category
         */
        searchFoods: function(query) {
            if (!query || typeof query !== 'string' || !query.trim()) {
                return this.getAllFoods();
            }
            var q = query.trim().toLowerCase();
            return CANONICAL_FOODS.filter(function(food) {
                if (food.canonicalName.toLowerCase().includes(q)) return true;
                if (food.commonName.toLowerCase().includes(q)) return true;
                if (food.foodCategory.toLowerCase().includes(q)) return true;
                if (food.preparation.toLowerCase().includes(q)) return true;
                if (Array.isArray(food.aliases) && food.aliases.some(function(a) { return a.toLowerCase().includes(q); })) return true;
                return false;
            });
        },

        /**
         * Transparently calculate per-serving values for an entity
         */
        getServingValues: function(entityOrId, customGrams) {
            var entity = (typeof entityOrId === 'string') ? this.getFoodById(entityOrId) : entityOrId;
            return deriveServingValues(entity, customGrams);
        },

        deriveServingValues: function(entityOrId, customGrams) {
            var entity = (typeof entityOrId === 'string') ? this.getFoodById(entityOrId) : entityOrId;
            return deriveServingValues(entity, customGrams);
        },

        /**
         * Calculate customized nutrients for a portion
         */
        calculatePortionNutrients: function(foodId, grams) {
            var food = this.getFoodById(foodId);
            if (!food) return null;
            return deriveServingValues(food, grams);
        },

        /**
         * Run complete internal audit on all stored records or a supplied dataset
         */
        validateStore: function(dataset) {
            var foods = Array.isArray(dataset) ? dataset : CANONICAL_FOODS;
            var report = {
                valid: true,
                entityCount: foods.length,
                errors: [],
                duplicateIds: [],
                duplicateAliases: []
            };

            var seenIds = new Set();
            var seenAliases = new Map();

            foods.forEach(function(food, idx) {
                var entReport = validateCanonicalNutritionEntity(food);
                if (!entReport.valid) {
                    report.valid = false;
                    entReport.errors.forEach(function(err) {
                        report.errors.push("Entity [" + idx + " - " + (food.id || 'unidentified') + "]: " + err);
                    });
                }

                if (seenIds.has(food.id)) {
                    report.valid = false;
                    report.duplicateIds.push(food.id);
                    report.errors.push("Duplicate canonical ID detected: " + food.id);
                }
                seenIds.add(food.id);

                if (Array.isArray(food.aliases)) {
                    food.aliases.forEach(function(al) {
                        var lower = al.toLowerCase().trim();
                        if (seenAliases.has(lower)) {
                            report.valid = false;
                            report.duplicateAliases.push({ alias: al, firstId: seenAliases.get(lower), secondId: food.id });
                            report.errors.push("Cross-entity duplicate alias '" + al + "' between " + seenAliases.get(lower) + " and " + food.id);
                        } else {
                            seenAliases.set(lower, food.id);
                        }
                    });
                }
            });

            return report;
        },

        /**
         * Access the modular nutrient store
         */
        getModularStore: function() {
            var mod = (typeof global !== 'undefined' && global.VERA_MODULAR_NUTRIENT_STORE) ||
                      (typeof window !== 'undefined' && window.VERA_MODULAR_NUTRIENT_STORE);
            if (!mod && typeof require === 'function') {
                try {
                    mod = require('./nutrition-data-loader.js').VERA_MODULAR_NUTRIENT_STORE;
                } catch(e) {}
            }
            return mod || null;
        },

        /**
         * Resolve nutrient record by canonical ID, slug, or name via the modular store
         */
        getNutrient: function(idOrSlug) {
            var mod = this.getModularStore();
            return mod ? mod.getNutrient(idOrSlug) : null;
        },

        /**
         * Return all modular nutrients
         */
        getAllNutrients: function() {
            var mod = this.getModularStore();
            return mod ? mod.getAllNutrients() : [];
        }
    });

    // Resolve modular store if available
    var resolvedModularStore = (typeof global !== 'undefined' && global.VERA_MODULAR_NUTRIENT_STORE) ||
                               (typeof window !== 'undefined' && window.VERA_MODULAR_NUTRIENT_STORE);
    if (!resolvedModularStore && typeof require === 'function') {
        try {
            resolvedModularStore = require('./nutrition-data-loader.js').VERA_MODULAR_NUTRIENT_STORE;
        } catch(e) {}
    }

    // =========================================================================
    // 6. EXPORTS (NODE & BROWSER RUNTIME)
    // =========================================================================

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            CANONICAL_PROTEIN_FOODS: CANONICAL_PROTEIN_FOODS,
            CANONICAL_CARB_FIBER_FOODS: CANONICAL_CARB_FIBER_FOODS,
            CANONICAL_INDIAN_FOODS: CANONICAL_INDIAN_FOODS,
            CANONICAL_BATCH2_FOODS: CANONICAL_BATCH2_FOODS,
            CANONICAL_BATCH3_FOODS: CANONICAL_BATCH3_FOODS,
            CANONICAL_BATCH4_FOODS: CANONICAL_BATCH4_FOODS,
            CANONICAL_BATCH5_FOODS: CANONICAL_BATCH5_FOODS,
            CANONICAL_BATCH6_FOODS: CANONICAL_BATCH6_FOODS,
            CANONICAL_FOODS: CANONICAL_FOODS,
            VERA_CANONICAL_NUTRITION_STORE: VERA_CANONICAL_NUTRITION_STORE,
            VERA_MODULAR_NUTRIENT_STORE: resolvedModularStore,
            ALLOWED_EVIDENCE_TIERS: ALLOWED_EVIDENCE_TIERS,
            ALLOWED_DERIVATION_METHODS: ALLOWED_DERIVATION_METHODS,
            validateCanonicalNutritionEntity: validateCanonicalNutritionEntity,
            deriveServingValues: deriveServingValues
        };
    }

    if (typeof global !== 'undefined') {
        global.CANONICAL_PROTEIN_FOODS = CANONICAL_PROTEIN_FOODS;
        global.CANONICAL_CARB_FIBER_FOODS = CANONICAL_CARB_FIBER_FOODS;
        global.CANONICAL_INDIAN_FOODS = CANONICAL_INDIAN_FOODS;
        global.CANONICAL_BATCH2_FOODS = CANONICAL_BATCH2_FOODS;
        global.CANONICAL_BATCH3_FOODS = CANONICAL_BATCH3_FOODS;
        global.CANONICAL_BATCH4_FOODS = CANONICAL_BATCH4_FOODS;
        global.CANONICAL_BATCH5_FOODS = CANONICAL_BATCH5_FOODS;
        global.CANONICAL_BATCH6_FOODS = CANONICAL_BATCH6_FOODS;
        global.CANONICAL_FOODS = CANONICAL_FOODS;
        global.VERA_CANONICAL_NUTRITION_STORE = VERA_CANONICAL_NUTRITION_STORE;
        if (resolvedModularStore) {
            global.VERA_MODULAR_NUTRIENT_STORE = resolvedModularStore;
        }
        global.validateCanonicalNutritionEntity = validateCanonicalNutritionEntity;
        global.deriveServingValues = deriveServingValues;
    }

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
`;
}

// Self-executing runner if called directly
if (require.main === module) {
    const isCheck = process.argv.includes('--check');
    try {
        const result = buildFoodDatabase({ checkOnly: isCheck });
        if (isCheck) {
            console.log(`Food database sync check: ${result.isSynced ? 'IN SYNC' : 'OUT OF SYNC'} (${result.totalFoods} foods across ${result.batchCount} batches)`);
            process.exit(result.isSynced ? 0 : 1);
        } else {
            console.log(`Food database built successfully: ${result.totalFoods} canonical foods compiled.`);
            console.log('Batches:', result.batches);
            console.log('Categories:', result.summaryByCategory);
            console.log('Preparation States:', result.summaryByPreparationState);
        }
    } catch (err) {
        console.error('Build failed:', err.message);
        process.exit(1);
    }
}

module.exports = {
    buildFoodDatabase
};
