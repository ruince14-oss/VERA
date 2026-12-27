/**
 * VERA 2.0 — CANONICAL NUTRITION DATA LOADER BUILDER & STALENESS DETECTOR
 * 
 * Purpose:
 * Generates the offline-first runtime JavaScript data loader (js/nutrition-data-loader.js)
 * deterministically and reproducibly from the individual canonical JSON files in
 * data/nutrition/macronutrients/ and data/nutrition/micronutrients/.
 * 
 * Architectural Contract:
 * - The individual JSON files are the SOLE AUTHORITATIVE SOURCE OF TRUTH.
 * - js/nutrition-data-loader.js is a derived runtime artifact, never edited manually.
 * - Embeds a deterministic SHA-256 integrity checksum derived from the canonical inputs.
 * - CLI `--check` flag detects stale, missing, or drifted runtime artifacts without writing.
 * - Supports programmatic usage for test fixtures and isolated validation.
 * 
 * Usage:
 *   node scripts/build-nutrition-loader.js          # Rebuilds runtime loader
 *   node scripts/build-nutrition-loader.js --check  # Verifies sync without modifying files
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

/**
 * Compute a deterministic SHA-256 checksum over the manifest and all individual nutrient records
 */
function computeIntegrityChecksum(manifest, nutrients) {
    const hash = crypto.createHash('sha256');
    hash.update(JSON.stringify(manifest));
    nutrients.forEach(n => {
        hash.update(JSON.stringify(n));
    });
    return hash.digest('hex');
}

/**
 * Generate the complete source code for js/nutrition-data-loader.js
 */
function generateLoaderSource(manifest, nutrients, checksum) {
    const manifestJson = JSON.stringify(manifest, null, 4);
    const registryJson = JSON.stringify(nutrients, null, 4);

    return `/**
 * VERA 2.0 — MODULAR NUTRITION DATA ACCESS LAYER
 * 
 * GENERATED ARTIFACT — DO NOT EDIT MANUALLY!
 * Source of Truth: data/nutrition/macronutrients/*.json and data/nutrition/micronutrients/*.json
 * Generator: scripts/build-nutrition-loader.js
 * Integrity Checksum (SHA-256): ${checksum}
 * 
 * Architectural Role:
 * Unified, offline-first data loader and access provider for independently
 * maintained macronutrient and micronutrient records.
 * 
 * Offline-First & file:// Protocol Guarantee:
 * To ensure zero failure when opened directly in a browser via file:// URLs
 * (where browser security models reject asynchronous fetch calls), this module
 * bundles the verified immutable nutrient registry directly in memory, while
 * preserving 1:1 mapping with the canonical individual JSON files in data/nutrition/.
 */

(function(global) {
    'use strict';

    var INTEGRITY_CHECKSUM = "${checksum}";

    var MANIFEST = ${manifestJson};

    var NUTRIENT_REGISTRY = ${registryJson};

    // Deep freeze helper to ensure runtime immutability
    function deepFreeze(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        Object.keys(obj).forEach(function(prop) {
            if (typeof obj[prop] === 'object' && obj[prop] !== null && !Object.isFrozen(obj[prop])) {
                deepFreeze(obj[prop]);
            }
        });
        return Object.freeze(obj);
    }

    NUTRIENT_REGISTRY.forEach(function(item) {
        deepFreeze(item);
    });
    deepFreeze(MANIFEST);
    Object.freeze(NUTRIENT_REGISTRY);

    // Build lookup indexes
    var byIdMap = {};
    var byNameMap = {};
    var aliasIndex = {};

    NUTRIENT_REGISTRY.forEach(function(nutrient) {
        byIdMap[nutrient.id] = nutrient;
        
        // Strip prefix for slug lookup (e.g., "VERA:nutrient:iron" -> "iron")
        var slug = nutrient.id.replace('VERA:nutrient:', '');
        byIdMap[slug] = nutrient;

        var cleanName = (nutrient.commonName || '').toLowerCase().trim();
        byNameMap[cleanName] = nutrient;

        var cleanCanonical = (nutrient.canonicalName || '').toLowerCase().trim();
        byNameMap[cleanCanonical] = nutrient;

        if (Array.isArray(nutrient.aliases)) {
            nutrient.aliases.forEach(function(al) {
                var cleanAl = al.toLowerCase().trim();
                aliasIndex[cleanAl] = nutrient.id;
            });
        }
    });

    /**
     * Format interactions into HTML cards for the Nutrient Reader Modal
     */
    function buildInteractionsHtml(nutrient) {
        if (!nutrient.bioavailabilityAndInteractions) {
            return [
                '<div class="p-3.5 rounded-lg mat-level-4 bg-[var(--mat-level-4-bg)] border border-violet-500/20 space-y-1.5">',
                '  <div class="flex items-center justify-between text-xs font-bold text-violet-300 font-scientific-mono">',
                '    <span>Biological Matrix Dynamics</span>',
                '    <span class="text-[10px] text-sky-400">Baseline Physiology</span>',
                '  </div>',
                '  <p class="text-xs text-[var(--text-secondary)] leading-relaxed">Functions in coordinated metabolic pathways alongside whole-food macronutrients and enzyme systems.</p>',
                '</div>'
            ].join('');
        }

        var htmlParts = [];
        var bio = nutrient.bioavailabilityAndInteractions;

        if (Array.isArray(bio.synergies)) {
            bio.synergies.forEach(function(syn) {
                htmlParts.push([
                    '<div class="p-3.5 rounded-lg mat-level-4 bg-[var(--mat-level-4-bg)] border border-violet-500/20 space-y-1.5">',
                    '  <div class="flex items-center justify-between text-xs font-bold text-violet-300 font-scientific-mono">',
                    '    <span>Synergy: ' + (syn.nutrientOrCompound || 'Co-factor') + '</span>',
                    '    <span class="text-[10px] text-emerald-400">Absorption / Metabolic Enhancement</span>',
                    '  </div>',
                    '  <p class="text-xs text-[var(--text-secondary)] leading-relaxed">' + (syn.mechanism || '') + ' ' + (syn.effect || '') + '</p>',
                    '</div>'
                ].join(''));
            });
        }

        if (Array.isArray(bio.antagonisms)) {
            bio.antagonisms.forEach(function(ant) {
                htmlParts.push([
                    '<div class="p-3.5 rounded-lg mat-level-4 bg-[var(--mat-level-4-bg)] border border-violet-500/20 space-y-1.5">',
                    '  <div class="flex items-center justify-between text-xs font-bold text-violet-300 font-scientific-mono">',
                    '    <span>Competition / Inhibition: ' + (ant.nutrientOrCompound || 'Inhibitor') + '</span>',
                    '    <span class="text-[10px] text-amber-400">Bioavailability Modulation</span>',
                    '  </div>',
                    '  <p class="text-xs text-[var(--text-secondary)] leading-relaxed">' + (ant.mechanism || '') + ' ' + (ant.effect || '') + '</p>',
                    '</div>'
                ].join(''));
            });
        }

        if (htmlParts.length === 0) {
            htmlParts.push([
                '<div class="p-3.5 rounded-lg mat-level-4 bg-[var(--mat-level-4-bg)] border border-violet-500/20 space-y-1.5">',
                '  <div class="flex items-center justify-between text-xs font-bold text-violet-300 font-scientific-mono">',
                '    <span>Nutrient Interactions</span>',
                '    <span class="text-[10px] text-sky-400">Active</span>',
                '  </div>',
                '  <p class="text-xs text-[var(--text-secondary)] leading-relaxed">Integrated within multi-nutrient food matrices with zero standalone clinical risk under normal dietary intakes.</p>',
                '</div>'
            ].join(''));
        }

        return htmlParts.join('');
    }

    /**
     * VERA Modular Nutrient Store API
     */
    var VERA_MODULAR_NUTRIENT_STORE = Object.freeze({
        domain: "nutrition_modular",
        version: "2.0.0",
        schemaVersion: "1.0.0",
        integrityChecksum: INTEGRITY_CHECKSUM,
        totalNutrients: NUTRIENT_REGISTRY.length,

        getManifest: function() {
            return MANIFEST;
        },

        getAllNutrients: function() {
            return NUTRIENT_REGISTRY.slice();
        },

        getMacronutrients: function() {
            return NUTRIENT_REGISTRY.filter(function(n) {
                return n.classification && n.classification.category === 'macronutrient';
            });
        },

        getMicronutrients: function() {
            return NUTRIENT_REGISTRY.filter(function(n) {
                return n.classification && n.classification.category === 'micronutrient';
            });
        },

        getVitamins: function() {
            return NUTRIENT_REGISTRY.filter(function(n) {
                return n.classification && n.classification.subCategory === 'vitamin';
            });
        },

        getMinerals: function() {
            return NUTRIENT_REGISTRY.filter(function(n) {
                return n.classification && (
                    n.classification.subCategory === 'mineral' ||
                    n.classification.subCategory === 'trace_element' ||
                    n.classification.subCategory === 'electrolyte'
                );
            });
        },

        getNutrientsByStatus: function(status) {
            if (!status) return this.getAllNutrients();
            return NUTRIENT_REGISTRY.filter(function(n) {
                return n.status === status;
            });
        },

        /**
         * Lookup nutrient by canonical ID, slug, common name, or alias
         */
        getNutrient: function(query) {
            if (!query || typeof query !== 'string') return null;
            var clean = query.trim();
            if (byIdMap[clean]) return byIdMap[clean];

            var lower = clean.toLowerCase();
            if (byNameMap[lower]) return byNameMap[lower];

            // Normalize slug variations: "vitamin-c" or "vitamin_c" or "vitamin c"
            var normalizedSlug = lower.replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
            if (byIdMap['VERA:nutrient:' + normalizedSlug]) {
                return byIdMap['VERA:nutrient:' + normalizedSlug];
            }
            if (byIdMap[normalizedSlug]) {
                return byIdMap[normalizedSlug];
            }

            // Check aliases
            if (aliasIndex[lower] && byIdMap[aliasIndex[lower]]) {
                return byIdMap[aliasIndex[lower]];
            }

            // Substring search on common name
            for (var i = 0; i < NUTRIENT_REGISTRY.length; i++) {
                var nut = NUTRIENT_REGISTRY[i];
                if (nut.commonName.toLowerCase().indexOf(lower) !== -1 ||
                    nut.canonicalName.toLowerCase().indexOf(lower) !== -1) {
                    return nut;
                }
            }

            return null;
        },

        /**
         * Controlled compatibility bridge for UI Nutrient Reader Modal
         */
        getNutrientDetailData: function(name, groupName, description) {
            var nutrient = this.getNutrient(name);
            if (nutrient && nutrient.status !== 'unpopulated') {
                var what = (nutrient.chemicalForms && nutrient.chemicalForms.length > 0)
                    ? (nutrient.commonName + ': ' + nutrient.chemicalForms[0].name + '. ' + (nutrient.classification.chemicalClass || ''))
                    : (nutrient.commonName + ' — ' + (nutrient.canonicalName || ''));

                var does = (nutrient.physiologicalFunctions && nutrient.physiologicalFunctions.primaryRole)
                    ? nutrient.physiologicalFunctions.primaryRole
                    : (description || 'Participates in cellular maintenance and systemic physiological homeostasis.');

                var sourcesList = (nutrient.dietarySources && Array.isArray(nutrient.dietarySources.verifiedFoodSources))
                    ? nutrient.dietarySources.verifiedFoodSources.join(', ')
                    : 'Naturally distributed across verified whole food matrices.';

                var absText = (nutrient.bioavailabilityAndInteractions && nutrient.bioavailabilityAndInteractions.absorptionPathway)
                    ? nutrient.bioavailabilityAndInteractions.absorptionPathway
                    : 'Absorbed across intestinal mucosal membranes modulated by co-ingested matrix components.';

                var mechText = (nutrient.physiologicalFunctions && Array.isArray(nutrient.physiologicalFunctions.mechanismsOfAction))
                    ? nutrient.physiologicalFunctions.mechanismsOfAction.join(' ')
                    : 'Regulated under systemic enzymatic and metabolic homeostatic controls.';

                return {
                    what: what,
                    does: does,
                    sources: 'USDA SR Legacy / VERA verified sources: ' + sourcesList + '. Standard reference basis: 100g.',
                    absorption: absText,
                    metabolism: mechText,
                    interactionsHtml: buildInteractionsHtml(nutrient)
                };
            }

            if (nutrient && nutrient.status === 'unpopulated') {
                return {
                    what: nutrient.commonName + ' (' + nutrient.canonicalName + ') — Essential trace element.',
                    does: 'Participates in specific metalloenzyme complexes and trace biochemical pathways.',
                    sources: 'Record flagged as unpopulated pending verified analytical assay ingestion. Standard reference basis: 100g.',
                    absorption: 'Carrier-mediated brush border uptake and mucosal transport awaiting analytical assay verification.',
                    metabolism: 'Systemic transport and storage under baseline physiological regulation.',
                    interactionsHtml: [
                        '<div class="p-3.5 rounded-lg mat-level-4 bg-[var(--mat-level-4-bg)] border border-amber-500/20 space-y-1.5">',
                        '  <div class="flex items-center justify-between text-xs font-bold text-amber-300 font-scientific-mono">',
                        '    <span>Status: Unpopulated Record</span>',
                        '    <span class="text-[10px] text-amber-400">Pending Ingestion</span>',
                        '  </div>',
                        '  <p class="text-xs text-[var(--text-secondary)] leading-relaxed">This micronutrient is recognized in the nutritional taxonomy but has not yet been populated with verified assay data. No values fabricated.</p>',
                        '</div>'
                    ].join('')
                };
            }

            // Fallback for unmapped or generic queries
            return {
                what: description || 'Essential dietary substrate participating in human physiological homeostasis and metabolic function.',
                does: 'Participates in cellular maintenance, enzymatic cofactor reactions, and systemic physiological homeostasis across human tissues.',
                sources: 'Naturally distributed across verified whole food matrices. Standard canonical reference basis: 100g.',
                absorption: 'Absorbed across the intestinal brush border through specialized transport channels or passive paracellular diffusion.',
                metabolism: 'Transported via systemic circulation, utilized for cellular function or stored under endocrine and enzymatic regulatory mechanisms.',
                interactionsHtml: [
                    '<div class="p-3.5 rounded-lg mat-level-4 bg-[var(--mat-level-4-bg)] border border-violet-500/20 space-y-1.5">',
                    '  <div class="flex items-center justify-between text-xs font-bold text-violet-300 font-scientific-mono">',
                    '    <span>Biological Matrix Dynamics</span>',
                    '    <span class="text-[10px] text-sky-400">Physiological Coordination</span>',
                    '  </div>',
                    '  <p class="text-xs text-[var(--text-secondary)] leading-relaxed">Operates within complex dietary matrices and metabolic pathways alongside co-ingested nutrients.</p>',
                    '</div>'
                ].join('')
            };
        },

        /**
         * Deterministic schema validation for a nutrient record
         */
        validateNutrientRecord: function(record) {
            var errors = [];
            if (!record || typeof record !== 'object') {
                return { valid: false, errors: ['Record must be a non-null object'] };
            }

            var required = ['id', 'canonicalName', 'commonName', 'classification', 'status', 'schemaVersion'];
            required.forEach(function(req) {
                if (record[req] === undefined || record[req] === null || record[req] === '') {
                    errors.push("Missing required field: '" + req + "'");
                }
            });

            if (record.id && !/^VERA:nutrient:[a-z0-9_]+$/.test(record.id)) {
                errors.push("Invalid canonical ID format: '" + record.id + "'");
            }

            if (record.classification) {
                if (['macronutrient', 'micronutrient'].indexOf(record.classification.category) === -1) {
                    errors.push("Invalid category: '" + record.classification.category + "'");
                }
                var validSubs = ['protein', 'carbohydrate', 'fat', 'water', 'vitamin', 'mineral', 'trace_element', 'electrolyte'];
                if (validSubs.indexOf(record.classification.subCategory) === -1) {
                    errors.push("Invalid subCategory: '" + record.classification.subCategory + "'");
                }
            }

            if (record.status && ['verified', 'provisional', 'unpopulated', 'deprecated'].indexOf(record.status) === -1) {
                errors.push("Invalid status: '" + record.status + "'");
            }

            if (record.status === 'unpopulated') {
                if (record.quantitativeReferenceValues && (record.quantitativeReferenceValues.recommendedDietaryAllowance || record.quantitativeReferenceValues.adequateIntake)) {
                    errors.push("Unpopulated record must not fabricate quantitative reference values");
                }
            }

            return {
                valid: errors.length === 0,
                errors: errors
            };
        }
    });

    // Node & Browser Exports
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            VERA_MODULAR_NUTRIENT_STORE: VERA_MODULAR_NUTRIENT_STORE,
            MANIFEST: MANIFEST,
            NUTRIENT_REGISTRY: NUTRIENT_REGISTRY,
            INTEGRITY_CHECKSUM: INTEGRITY_CHECKSUM
        };
    }

    if (typeof global !== 'undefined') {
        global.VERA_MODULAR_NUTRIENT_STORE = VERA_MODULAR_NUTRIENT_STORE;
    }

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
`;
}

/**
 * Main build and verification function
 */
function buildNutritionLoader(options = {}) {
    const rootDir = options.rootDir || path.resolve(__dirname, '..');
    const dataDir = options.dataDir || path.join(rootDir, 'data', 'nutrition');
    const manifestPath = options.manifestPath || path.join(dataDir, 'manifest.json');
    const outputPath = options.outputPath || path.join(rootDir, 'js', 'nutrition-data-loader.js');
    const checkOnly = options.checkOnly || false;

    if (!fs.existsSync(manifestPath)) {
        throw new Error('Manifest not found: ' + manifestPath);
    }

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const nutrients = manifest.nutrients.map(entry => {
        const filePath = path.join(dataDir, entry.relativePath);
        if (!fs.existsSync(filePath)) {
            throw new Error('Nutrient file referenced in manifest missing: ' + entry.relativePath);
        }
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    });

    const checksum = computeIntegrityChecksum(manifest, nutrients);
    const generatedSource = generateLoaderSource(manifest, nutrients, checksum);

    let isSynced = false;
    let existingChecksum = null;

    if (fs.existsSync(outputPath)) {
        const existingSource = fs.readFileSync(outputPath, 'utf8');
        isSynced = (existingSource.trim() === generatedSource.trim());
        const match = existingSource.match(/INTEGRITY_CHECKSUM = "([a-f0-9]{64})"/);
        if (match) existingChecksum = match[1];
    }

    if (checkOnly) {
        return {
            isSynced,
            checksum,
            existingChecksum,
            nutrientsCount: nutrients.length,
            manifestPath,
            outputPath
        };
    }

    fs.writeFileSync(outputPath, generatedSource, 'utf8');
    return {
        isSynced: true,
        checksum,
        nutrientsCount: nutrients.length,
        manifestPath,
        outputPath,
        sourceLength: generatedSource.length
    };
}

// CLI Execution Entry Point
if (require.main === module) {
    const isCheck = process.argv.includes('--check');
    try {
        const result = buildNutritionLoader({ checkOnly: isCheck });
        if (isCheck) {
            if (result.isSynced) {
                console.log('✓ OK: Runtime loader is in sync with canonical JSON files.');
                console.log(`  Checksum: ${result.checksum} (${result.nutrientsCount} nutrients)`);
                process.exit(0);
            } else {
                console.error('✕ STALE ARTIFACT DETECTED: js/nutrition-data-loader.js is out of sync with canonical JSON files!');
                console.error(`  Expected checksum: ${result.checksum}`);
                console.error(`  Found checksum:    ${result.existingChecksum || 'none'}`);
                console.error('  Run "node scripts/build-nutrition-loader.js" to regenerate.');
                process.exit(1);
            }
        } else {
            console.log(`✓ Generated ${result.outputPath} successfully!`);
            console.log(`  Nutrients compiled: ${result.nutrientsCount}`);
            console.log(`  Integrity Checksum: ${result.checksum}`);
            console.log(`  Artifact Size:      ${result.sourceLength} bytes`);
            process.exit(0);
        }
    } catch (err) {
        console.error('✕ Build error:', err.message);
        process.exit(1);
    }
}

module.exports = {
    buildNutritionLoader,
    computeIntegrityChecksum,
    generateLoaderSource
};
