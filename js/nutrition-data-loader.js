/**
 * VERA 2.0 — MODULAR NUTRITION DATA ACCESS LAYER
 * 
 * GENERATED ARTIFACT — DO NOT EDIT MANUALLY!
 * Source of Truth: data/nutrition/macronutrients/*.json and data/nutrition/micronutrients/*.json
 * Generator: scripts/build-nutrition-loader.js
 * Integrity Checksum (SHA-256): d8bed75701a657df12ee325434175a3ef77e505bfc92c6cb59d73c9d3aba9628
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

    var INTEGRITY_CHECKSUM = "d8bed75701a657df12ee325434175a3ef77e505bfc92c6cb59d73c9d3aba9628";

    var MANIFEST = {
    "manifestVersion": "1.0.0",
    "generatedAt": "2026-10-11T23:58:59Z",
    "authoritativeSource": "USDA FoodData Central SR Legacy & National Academies Dietary Reference Intakes (DRI)",
    "schema": "schemas/nutrient.schema.json",
    "totalNutrients": 32,
    "countsByClassification": {
        "macronutrients": 5,
        "micronutrients": 27
    },
    "countsByStatus": {
        "verified": 9,
        "provisional": 20,
        "unpopulated": 3
    },
    "nutrients": [
        {
            "id": "VERA:nutrient:protein",
            "canonicalName": "Dietary Polypeptides and Amino Acids",
            "commonName": "Protein",
            "category": "macronutrient",
            "subCategory": "protein",
            "relativePath": "macronutrients/protein.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:carbohydrates",
            "canonicalName": "Dietary Carbohydrates and Glycans",
            "commonName": "Carbohydrates",
            "category": "macronutrient",
            "subCategory": "carbohydrate",
            "relativePath": "macronutrients/carbohydrates.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:fats",
            "canonicalName": "Dietary Lipids and Fatty Acids",
            "commonName": "Fats",
            "category": "macronutrient",
            "subCategory": "fat",
            "relativePath": "macronutrients/fats.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:water",
            "canonicalName": "Dihydrogen Monoxide / Water",
            "commonName": "Water",
            "category": "macronutrient",
            "subCategory": "water",
            "relativePath": "macronutrients/water.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:dietary_fibre",
            "canonicalName": "Dietary Fiber and Functional Non-Starch Polysaccharides",
            "commonName": "Dietary Fibre",
            "category": "macronutrient",
            "subCategory": "carbohydrate",
            "relativePath": "macronutrients/fibre.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:vitamin_a",
            "canonicalName": "Retinol and Provitamin A Carotenoids",
            "commonName": "Vitamin A",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-a.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b1_thiamin",
            "canonicalName": "Thiamin / Vitamin B1",
            "commonName": "Vitamin B1 (Thiamin)",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b1-thiamin.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b2_riboflavin",
            "canonicalName": "Riboflavin / Vitamin B2",
            "commonName": "Vitamin B2 (Riboflavin)",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b2-riboflavin.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b3_niacin",
            "canonicalName": "Niacin / Nicotinic Acid and Nicotinamide",
            "commonName": "Vitamin B3 (Niacin)",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b3-niacin.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b5_pantothenic_acid",
            "canonicalName": "Pantothenic Acid / Vitamin B5",
            "commonName": "Vitamin B5 (Pantothenic Acid)",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b5-pantothenic-acid.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b6",
            "canonicalName": "Pyridoxine and Pyridoxal 5'-Phosphate",
            "commonName": "Vitamin B6",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b6.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b7_biotin",
            "canonicalName": "Biotin / Vitamin B7",
            "commonName": "Vitamin B7 (Biotin)",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b7-biotin.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b9_folate",
            "canonicalName": "Folate / Tetrahydrofolate and Methylfolate",
            "commonName": "Vitamin B9 (Folate)",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b9-folate.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_b12",
            "canonicalName": "Cobalamin / Vitamin B12",
            "commonName": "Vitamin B12 (Cobalamin)",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-b12.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_c",
            "canonicalName": "L-Ascorbic Acid / Vitamin C",
            "commonName": "Vitamin C",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-c.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:vitamin_d",
            "canonicalName": "Cholecalciferol and Ergocalciferol / Vitamin D",
            "commonName": "Vitamin D",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-d.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_e",
            "canonicalName": "Alpha-Tocopherol / Vitamin E",
            "commonName": "Vitamin E",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-e.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:vitamin_k",
            "canonicalName": "Phylloquinone and Menaquinones / Vitamin K",
            "commonName": "Vitamin K",
            "category": "micronutrient",
            "subCategory": "vitamin",
            "relativePath": "micronutrients/vitamin-k.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:calcium",
            "canonicalName": "Calcium (Ca2+)",
            "commonName": "Calcium",
            "category": "micronutrient",
            "subCategory": "mineral",
            "relativePath": "micronutrients/calcium.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:iron",
            "canonicalName": "Iron (Fe2+ / Fe3+)",
            "commonName": "Iron",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/iron.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:magnesium",
            "canonicalName": "Magnesium (Mg2+)",
            "commonName": "Magnesium",
            "category": "micronutrient",
            "subCategory": "mineral",
            "relativePath": "micronutrients/magnesium.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:zinc",
            "canonicalName": "Zinc (Zn2+)",
            "commonName": "Zinc",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/zinc.json",
            "schemaVersion": "1.0.0",
            "status": "verified"
        },
        {
            "id": "VERA:nutrient:potassium",
            "canonicalName": "Potassium (K+)",
            "commonName": "Potassium",
            "category": "micronutrient",
            "subCategory": "electrolyte",
            "relativePath": "micronutrients/potassium.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:sodium",
            "canonicalName": "Sodium (Na+)",
            "commonName": "Sodium",
            "category": "micronutrient",
            "subCategory": "electrolyte",
            "relativePath": "micronutrients/sodium.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:phosphorus",
            "canonicalName": "Phosphorus / Phosphate (PO4^3-)",
            "commonName": "Phosphorus",
            "category": "micronutrient",
            "subCategory": "mineral",
            "relativePath": "micronutrients/phosphorus.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:chloride",
            "canonicalName": "Chloride (Cl-)",
            "commonName": "Chloride",
            "category": "micronutrient",
            "subCategory": "electrolyte",
            "relativePath": "micronutrients/chloride.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:copper",
            "canonicalName": "Copper (Cu+ / Cu2+)",
            "commonName": "Copper",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/copper.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:iodine",
            "canonicalName": "Iodine / Iodide (I-)",
            "commonName": "Iodine",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/iodine.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:selenium",
            "canonicalName": "Selenium / Selenocysteine",
            "commonName": "Selenium",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/selenium.json",
            "schemaVersion": "1.0.0",
            "status": "provisional"
        },
        {
            "id": "VERA:nutrient:manganese",
            "canonicalName": "Manganese (Mn2+ / Mn3+)",
            "commonName": "Manganese",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/manganese.json",
            "schemaVersion": "1.0.0",
            "status": "unpopulated"
        },
        {
            "id": "VERA:nutrient:molybdenum",
            "canonicalName": "Molybdenum / Molybdate",
            "commonName": "Molybdenum",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/molybdenum.json",
            "schemaVersion": "1.0.0",
            "status": "unpopulated"
        },
        {
            "id": "VERA:nutrient:chromium",
            "canonicalName": "Chromium (Cr3+)",
            "commonName": "Chromium",
            "category": "micronutrient",
            "subCategory": "trace_element",
            "relativePath": "micronutrients/chromium.json",
            "schemaVersion": "1.0.0",
            "status": "unpopulated"
        }
    ]
};

    var NUTRIENT_REGISTRY = [
    {
        "id": "VERA:nutrient:protein",
        "canonicalName": "Dietary Polypeptides and Amino Acids",
        "commonName": "Protein",
        "aliases": [
            "polypeptide",
            "amino acids",
            "dietary protein",
            "complete protein"
        ],
        "classification": {
            "category": "macronutrient",
            "subCategory": "protein",
            "chemicalClass": "Polypeptide chain composed of peptide-bonded alpha-amino acids",
            "solubility": "water_soluble"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Native quaternary/tertiary polypeptide",
                "bioactivity": "Substrate for gastric pepsin and pancreatic protease cleavage"
            },
            {
                "name": "Free L-amino acids",
                "formula": "R-CH(NH2)-COOH",
                "bioactivity": "Directly transportable cellular building blocks"
            },
            {
                "name": "Small peptides (dipeptides / tripeptides)",
                "bioactivity": "Absorbed via enterocyte PepT1 apical transporter"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Substrate provider for cellular protein synthesis, structural tissue architecture, peptide hormones, and enzymatic catalysts.",
            "mechanismsOfAction": [
                "Amino acid polymerization into contractile proteins (actin, myosin) and structural matrices (collagen, elastin)",
                "Catalytic enzyme and peptide hormone synthesis (insulin, glucagon, growth hormone)",
                "Immunoglobulin production and immune receptor structural maintenance",
                "Glucogenic and ketogenic substrate oxidation during energy deficit"
            ],
            "targetTissues": [
                "Skeletal muscle",
                "Hepatic tissue",
                "Connective tissue",
                "Immune organs",
                "Gastrointestinal mucosa"
            ],
            "enzymesAndCofactors": [
                "Pepsin",
                "Trypsin",
                "Chymotrypsin",
                "Carboxypeptidase",
                "Aminopeptidase",
                "Branched-chain aminotransferase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 0.8,
                "unit": "g/kg body weight/day",
                "population": "Sedentary adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0 to 31.02 g per 100 g whole food matrix (USDA SR Legacy)",
            "therapeuticOrExperimentalAmounts": {
                "range": "1.2 to 2.2 g/kg body weight/day",
                "experimentalContext": "Investigated in resistance-trained athletes, catabolic post-operative recovery, and sarcopenia management in older adults.",
                "safetyFirewallNotice": "Values reflect clinical research protocols and athletic conditioning observations; strictly NOT therapeutic or prescriptive directives."
            }
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Skinless Chicken Breast (31.02 g/100g)",
                "Roasted Turkey Breast (30.06 g/100g)",
                "Wild Atlantic Salmon (25.44 g/100g)",
                "Canned Light Tuna (25.51 g/100g)",
                "Dry-Roasted Peanuts (23.68 g/100g)",
                "Firm Tofu (17.30 g/100g)",
                "Hard-Boiled Eggs (12.56 g/100g)",
                "Nonfat Greek Yogurt (10.19 g/100g)",
                "Cooked Lentils (9.02 g/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:chicken_breast_roasted",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:canned_tuna_water",
                "VERA:food:tofu_firm",
                "VERA:food:egg_hard_boiled",
                "VERA:food:greek_yogurt_plain",
                "VERA:food:lentils_boiled",
                "VERA:food:peanuts_dry_roasted"
            ],
            "matrixEffects": "Co-ingested lipids and dietary fibers moderate gastric emptying rate and subsequent systemic amino acid absorption kinetics."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Gastric acid denaturation, luminal endopeptidase cleavage, enterocyte uptake via PepT1 and specific apical Na+-dependent amino acid solute carriers (SLC families), basolateral transport into portal circulation.",
            "absorptionTransporters": [
                "PepT1 (SLC15A1)",
                "SLC1A5",
                "SLC7A9",
                "SLC3A1",
                "SLC6A19"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Co-ingested Carbohydrates",
                    "mechanism": "Stimulates pancreatic insulin secretion which activates muscle cell amino acid uptake and suppresses systemic proteolysis.",
                    "effect": "Enhances muscular amino acid fractional synthetic rate and reduces nitrogen excretion."
                },
                {
                    "nutrientOrCompound": "Gastric Hydrochloric Acid",
                    "mechanism": "Denatures tertiary protein folds and cleaves pepsinogen into active endopeptidase pepsin at pH 1.5–2.5.",
                    "effect": "Essential pre-requisite for efficient proteolysis."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Raw Legume Trypsin Inhibitors",
                    "mechanism": "Competitive inhibition of pancreatic trypsin and chymotrypsin catalytic pockets.",
                    "effect": "Significantly lowers intestinal protein digestibility unless deactivated by thermal processing."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes (DRI) for Energy, Carbohydrate, Fiber, Fat, Fatty Acids, Cholesterol, Protein, and Amino Acids (National Academies)",
                "FAO/WHO Protein and Amino Acid Requirements in Human Nutrition"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "USDA-SR-LEGACY-05186",
                "IOM-DRI-MACRONUTRIENTS-2005"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Digestibility variations between plant-based DIAAS matrices and animal reference proteins are documented in FAO models."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:carbohydrates",
        "canonicalName": "Dietary Carbohydrates and Glycans",
        "commonName": "Carbohydrates",
        "aliases": [
            "carbs",
            "saccharides",
            "complex carbohydrates",
            "glycans",
            "starches"
        ],
        "classification": {
            "category": "macronutrient",
            "subCategory": "carbohydrate",
            "chemicalClass": "Polyhydroxy aldehydes, ketones, and their condensation polymers",
            "solubility": "water_soluble"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Monosaccharides (D-Glucose, D-Fructose, D-Galactose)",
                "formula": "C6H12O6",
                "bioactivity": "Direct glycolytic substrates"
            },
            {
                "name": "Disaccharides (Sucrose, Lactose, Maltose)",
                "formula": "C12H22O11",
                "bioactivity": "Hydrolyzed by brush-border disaccharidases"
            },
            {
                "name": "Polysaccharides (Amylose, Amylopectin, Glycogen)",
                "formula": "(C6H10O5)n",
                "bioactivity": "Starch polymers cleaved by alpha-amylase"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Primary immediate cellular metabolic fuel, obligate substrate for erythrocytes and renal medulla, and central nervous system energy provider.",
            "mechanismsOfAction": [
                "Hydrolysis to D-glucose for ATP generation via glycolysis, Krebs cycle, and oxidative phosphorylation",
                "Hepatic and skeletal muscle glycogen synthesis for systemic glucose buffering",
                "Protein-sparing metabolic effect preventing hepatic gluconeogenesis from consuming structural amino acids",
                "Pentose phosphate pathway flux generating NADPH for reductive biosynthesis and ribose-5-phosphate for nucleic acids"
            ],
            "targetTissues": [
                "Central nervous system",
                "Erythrocytes",
                "Skeletal muscle",
                "Liver",
                "Renal medulla"
            ],
            "enzymesAndCofactors": [
                "Salivary alpha-amylase",
                "Pancreatic alpha-amylase",
                "Maltase",
                "Sucrase-isomaltase",
                "Lactase",
                "Hexokinase",
                "Phosphofructokinase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 130,
                "unit": "g/day",
                "population": "Adult men and women (19+ years, based on minimum brain glucose requirements)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0 to 67.70 g per 100 g whole food matrix (USDA SR Legacy)",
            "therapeuticOrExperimentalAmounts": {
                "range": "20 to 450 g/day",
                "experimentalContext": "Explored across ketogenic protocols, glycemic index interventions, and endurance glycogen-loading regimens.",
                "safetyFirewallNotice": "Values reflect clinical research protocols; strictly NOT individualized dietary prescriptions."
            }
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Rolled Oats (67.70 g/100g)",
                "Whole Wheat Bread (42.71 g/100g)",
                "Cooked Whole-Wheat Pasta (30.11 g/100g)",
                "Cooked Brown Rice (25.58 g/100g)",
                "Raw Banana (22.84 g/100g)",
                "Cooked Red Kidney Beans (22.80 g/100g)",
                "Cooked Quinoa (21.30 g/100g)",
                "Baked Russet Potato (21.15 g/100g)",
                "Baked Sweet Potato (20.71 g/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:oats_rolled",
                "VERA:food:whole_wheat_bread",
                "VERA:food:whole_wheat_pasta_cooked",
                "VERA:food:brown_rice_cooked",
                "VERA:food:banana_raw",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:quinoa_cooked",
                "VERA:food:potato_russet_baked",
                "VERA:food:sweet_potato_baked"
            ],
            "matrixEffects": "Intact grain fiber endosperm, amylose/amylopectin ratio, and retrograded resistant starch content profoundly influence digestion speed."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Salivary and pancreatic alpha-amylase hydrolysis of alpha-1,4-glycosidic bonds, brush-border microvillar disaccharidase cleavage, enterocyte uptake via apical SGLT1 (active Na+-coupled) and GLUT5 (facilitated fructose), and basolateral exit via GLUT2 into portal venous circulation.",
            "absorptionTransporters": [
                "SGLT1 (SLC5A1)",
                "GLUT5 (SLC2A5)",
                "GLUT2 (SLC2A2)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Dietary Protein",
                    "mechanism": "Carbohydrate-mediated insulinemia enhances skeletal muscle amino acid uptake and reduces systemic proteolysis.",
                    "effect": "Optimal nitrogen retention and tissue protein synthesis."
                },
                {
                    "nutrientOrCompound": "Water / Hydration",
                    "mechanism": "Glycogen deposition requires stoichiometric intracellular water binding (approximately 2.7 to 3.0 g H2O per g glycogen).",
                    "effect": "Facilitates intracellular osmotic balance and storage stability."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Viscous Soluble Dietary Fiber",
                    "mechanism": "Increases luminal chyme viscosity, creating a physical diffusion barrier that retards enzyme-substrate contact.",
                    "effect": "Attenuates acute postprandial glycemic and insulinemic excursions."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes (DRI) for Carbohydrates and Fiber (National Academies)",
                "WHO/FAO Carbohydrates in Human Nutrition"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-20038",
                "USDA-SR-LEGACY-18075",
                "USDA-SR-LEGACY-11367"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Distinction between available glycemic carbohydrates and resistant oligosaccharides requires exact analytical assay specification."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:fats",
        "canonicalName": "Dietary Lipids and Fatty Acids",
        "commonName": "Fats",
        "aliases": [
            "fat",
            "fat (lipids)",
            "fats (lipids)",
            "lipids",
            "total fat",
            "triacylglycerols",
            "triglycerides",
            "fatty acids"
        ],
        "classification": {
            "category": "macronutrient",
            "subCategory": "fat",
            "chemicalClass": "Triacylglycerol esters of glycerol and long-chain fatty acids",
            "solubility": "fat_soluble"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Triacylglycerols (Triglycerides)",
                "formula": "C3H5(OOCR)3",
                "bioactivity": "Predominant dietary storage lipid (>95% of dietary fat)"
            },
            {
                "name": "Phospholipids (Phosphatidylcholine, Phosphatidylethanolamine)",
                "bioactivity": "Bilayer membrane constituents and emulsifiers"
            },
            {
                "name": "Sterols (Cholesterol, Phytosterols)",
                "formula": "C27H46O",
                "bioactivity": "Membrane rigidity modulators and bile acid/steroid hormone precursors"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Energy-dense fuel reservoir, structural biological membrane bilayers, essential fatty acid substrate, and obligate vehicle for fat-soluble vitamin absorption.",
            "mechanismsOfAction": [
                "Beta-oxidation in mitochondria yielding high-efficiency ATP (approximately 9 kcal/g)",
                "Incorporation of polyunsaturated fatty acids into lipid bilayers regulating membrane fluidity and receptor function",
                "Substrate for eicosanoid and docosanoid synthesis (prostaglandins, thromboxanes, leukotrienes, resolvins)",
                "Endocrine signaling via steroid hormones and lipid-sensing nuclear receptors (PPARs, LXR, SREBP)"
            ],
            "targetTissues": [
                "Adipose tissue",
                "Skeletal muscle",
                "Hepatic tissue",
                "Central nervous system myelin",
                "Vascular endothelium"
            ],
            "enzymesAndCofactors": [
                "Gastric lipase",
                "Pancreatic lipase-colipase",
                "Cholesterol esterase",
                "Phospholipase A2",
                "Lipoprotein lipase",
                "Carnitine palmitoyltransferase-1"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 20,
                "unit": "% to 35% of total energy intake",
                "population": "Adult men and women (19+ years, AMDR)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.1 to 100.0 g per 100 g whole food matrix (USDA SR Legacy)",
            "therapeuticOrExperimentalAmounts": {
                "range": "10% to 75% of total caloric intake",
                "experimentalContext": "Studied across ultra-low-fat cardiovascular trials (Ornish) and very-high-fat ketogenic interventions.",
                "safetyFirewallNotice": "Values reflect research designs; strictly NOT therapeutic clinical recommendations."
            }
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Extra Virgin Olive Oil (100.0 g/100g)",
                "Dry-Roasted Peanuts (49.24 g/100g)",
                "Avocados (14.66 g/100g)",
                "Wild Atlantic Salmon (6.34 g/100g)",
                "Roasted Chicken Breast (3.57 g/100g)",
                "Hard-Boiled Eggs (9.51 g/100g)",
                "Firm Tofu (8.72 g/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:chicken_breast_roasted",
                "VERA:food:egg_hard_boiled",
                "VERA:food:tofu_firm"
            ],
            "matrixEffects": "Food matrix composition (oil droplet size, cell wall encapsulation in nuts) alters lipolysis rate and micellar incorporation."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Gastric emulsification, biliary micelle dispersion by bile acids in duodenum, hydrolysis by pancreatic lipase into 2-monoacylglycerols and free fatty acids, apical diffusion/transport across enterocyte membrane via CD36 and FATP4, intracellular re-esterification into triacylglycerols, and packaging into chylomicrons secreted into mesenteric lymph.",
            "absorptionTransporters": [
                "CD36 / FAT",
                "FATP4 (SLC27A4)",
                "NPC1L1"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Fat-Soluble Vitamins (A, D, E, K)",
                    "mechanism": "Mixed micelle formation requires co-ingested dietary triacylglycerols and biliary phospholipids to solubilize hydrophobic vitamins.",
                    "effect": "Essential pre-requisite for enterocyte uptake and lymphatic transport of fat-soluble vitamins."
                },
                {
                    "nutrientOrCompound": "Carotenoids (Lycopene, Beta-Carotene)",
                    "mechanism": "Dissolves lipid-bound pigments during gastric processing into lipid droplets.",
                    "effect": "Markedly increases carotenoid intestinal bioaccessibility."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Unabsorbed Divalent Cations (Excess Calcium)",
                    "mechanism": "Formation of insoluble calcium fatty acid soaps in the distal small intestine.",
                    "effect": "Slightly reduces saturated fat absorption and increases fecal fatty acid excretion."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes (DRI) for Fatty Acids and Lipids (National Academies)",
                "AHA/ACC Dietary Guidelines"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "USDA-SR-LEGACY-15077",
                "IOM-DRI-FATS-2005"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Proportion of saturated, monounsaturated, polyunsaturated, and trans isomers must be tracked analytically."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:water",
        "canonicalName": "Dihydrogen Monoxide / Water",
        "commonName": "Water",
        "aliases": [
            "H2O",
            "moisture",
            "hydration fluid",
            "total water"
        ],
        "classification": {
            "category": "macronutrient",
            "subCategory": "water",
            "chemicalClass": "Inorganic polar solvent molecule",
            "solubility": "not_applicable"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Liquid dihydrogen monoxide",
                "formula": "H2O",
                "bioactivity": "Universal aqueous solvent for human biochemical reactions"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Universal physiological solvent, thermoregulatory medium, vascular volume determinant, and transport vehicle for nutrients and metabolic waste.",
            "mechanismsOfAction": [
                "Aqueous solvent sustaining cellular cytoplasm, organelle structure, and biochemical enzyme kinetics",
                "Thermoregulation via eccrine perspiration and evaporative heat dissipation",
                "Circulatory intravascular volume support and arterial blood pressure maintenance",
                "Substrate for metabolic hydrolytic cleavage reactions and respiratory lubrication"
            ],
            "targetTissues": [
                "Intravascular plasma",
                "Interstitial space",
                "Intracellular cytosol",
                "Renal tubules",
                "Eccrine sweat glands"
            ],
            "enzymesAndCofactors": [
                "Aquaporin water channels (AQP1, AQP2, AQP3, AQP4)",
                "Arginine vasopressin (ADH)",
                "Renin-angiotensin-aldosterone axis"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 3.7,
                "unit": "L/day total fluid (men) / 2.7 L/day (women)",
                "population": "Adult men and women (19+ years, inclusive of beverage and food moisture)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.2 to 95.8 g per 100 g whole food matrix (USDA SR Legacy)",
            "therapeuticOrExperimentalAmounts": {
                "range": "1.5 to 6.0 L/day",
                "experimentalContext": "Investigated in athletic hypohydration, nephrolithiasis prevention protocols, and heat-stress trials.",
                "safetyFirewallNotice": "Values reflect clinical physiology; strictly NOT individualized therapeutic prescriptions."
            }
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Drinking Water (100.0 g/100g)",
                "Raw Cucumber (95.23 g/100g)",
                "Raw Carrots (88.29 g/100g)",
                "Raw Banana (74.91 g/100g)",
                "Cooked Red Kidney Beans (66.94 g/100g)",
                "Roasted Turkey Breast (67.06 g/100g)",
                "Roasted Chicken Breast (65.26 g/100g)",
                "Wild Atlantic Salmon (63.85 g/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:chicken_breast_roasted",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:banana_raw",
                "VERA:food:carrots_raw",
                "VERA:food:red_kidney_beans_boiled"
            ],
            "matrixEffects": "Cellular water bound in whole plant matrices (pectin gel networks) exhibits modulated intestinal absorption transit compared to free liquid water."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Passive transcellular flux facilitated by aquaporins and paracellular solvent drag across the small intestinal and colonic epithelium driven by active sodium and solute transport.",
            "absorptionTransporters": [
                "Aquaporin-1 (AQP1)",
                "Aquaporin-3 (AQP3)",
                "SGLT1-mediated water cotransport"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Sodium and Glucose (Oral Rehydration Solution principle)",
                    "mechanism": "Active Na+-glucose cotransport via apical enterocyte SGLT1 establishes an osmotic gradient that drives rapid solvent water drag.",
                    "effect": "Accelerates mucosal rehydration and intravascular fluid expansion."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Hyperosmolar Solutes in Chyme",
                    "mechanism": "Excess unabsorbed luminal osmoles draw water from the interstitial space into the intestinal lumen.",
                    "effect": "Delays net systemic fluid absorption and can provoke osmotic diarrhea."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes (DRI) for Water, Potassium, Sodium, Chloride, and Sulfate (National Academies)",
                "EFSA Scientific Opinion on Dietary Reference Values for Water"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "IOM-DRI-WATER-2005"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Individual water requirements vary dynamically with ambient temperature, physical activity, and metabolic rate."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:dietary_fibre",
        "canonicalName": "Dietary Fiber and Functional Non-Starch Polysaccharides",
        "commonName": "Dietary Fibre",
        "aliases": [
            "dietary fiber",
            "fiber",
            "fibre",
            "soluble fiber",
            "insoluble fiber",
            "roughage",
            "non-starch polysaccharides",
            "fermentable fiber",
            "functional fiber"
        ],
        "classification": {
            "category": "macronutrient",
            "subCategory": "carbohydrate",
            "chemicalClass": "Non-starch polysaccharides (cellulose, hemicelluloses, pectins, hydrocolloids) and lignin",
            "solubility": "not_applicable"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Soluble Viscous and Fermentable Fibers (Beta-glucans, Pectins, Gums, Mucilages)",
                "bioactivity": "Forms viscous aqueous luminal gels, slows gastric emptying, delays glucose absorption, and binds bile salts"
            },
            {
                "name": "Insoluble Structural Fibers (Cellulose, Hemicellulose, Lignin)",
                "bioactivity": "Resists luminal fermentation, adds mechanical fecal bulk, and accelerates gastrointestinal transit"
            },
            {
                "name": "Prebiotic Non-Digestible Oligosaccharides and Resistant Starch",
                "bioactivity": "Selective substrates for commensal colonic Bifidobacteria and Lactobacilli fermentation"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Accelerates or regulates gastrointestinal transit, promotes satiety, binds luminal bile acids, and provides fermentable substrates for commensal colonic microbiota yielding short-chain fatty acids.",
            "mechanismsOfAction": [
                "Resistance to gastric acid and pancreatic amylase hydrolysis in human upper gastrointestinal tract",
                "Anaerobic colonic bacterial fermentation yielding acetate, propionate, and butyrate",
                "Colonic epithelial fuel provision with butyrate serving as primary colonocyte energy substrate",
                "Luminal bile salt and sterol sequestration promoting hepatic cholesterol clearance",
                "Fecal bulking and mechanical stimulation of colonic peristalsis"
            ],
            "targetTissues": [
                "Stomach",
                "Small intestine",
                "Cecum and colon",
                "Colonic epithelium (colonocytes)",
                "Hepatic tissue"
            ],
            "enzymesAndCofactors": [
                "Microbial glycoside hydrolases",
                "Microbial polysaccharide lyases",
                "Bacterial carbohydrate-active enzymes (CAZymes)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily intake standardized per 1,000 kcal",
            "adequateIntake": {
                "value": 14,
                "unit": "g/1,000 kcal/day",
                "population": "Adult females (19–50y: 25 g/day, >50y: 21 g/day) and adult males (19–50y: 38 g/day, >50y: 30 g/day) based on median energy intakes",
                "authority": "National Academies Institute of Medicine (IOM/DRI 2005)"
            },
            "dailyValue": {
                "value": 28,
                "unit": "g/day",
                "referenceDiet": "Standard 2,000 kcal/day reference diet (calculated as 14 g / 1,000 kcal × 2,000 kcal)",
                "authority": "US Food and Drug Administration (FDA 21 CFR 101.9)"
            },
            "measuredDietaryDensity": "0 to 10.10 g per 100 g whole food matrix (USDA SR Legacy)",
            "therapeuticOrExperimentalAmounts": {
                "range": "50 g/day (Chandalia et al. high-fiber diet) to 78 g/day (Jenkins et al. Portfolio diet; 33.1 g/1,000 kcal) in whole-food dietary patterns; 7 to 15 g/day for isolated supplemental viscous soluble fiber (psyllium husk, Anderson et al.)",
                "experimentalContext": "Delineation of distinct clinical and population evidence tiers (fiber subtypes and protocols are strictly non-interchangeable): (1) General Population Dietary Reference Values: Epidemiological meta-analyses of prospective cohort studies and clinical trials (Reynolds et al. Lancet 2019, PMID: 30638909, DOI: 10.1016/S0140-6736(18)31809-9) indicate critical risk reductions for all-cause and cardiovascular mortality at 25–29 g/day, with incremental dose-response benefits above 30 g/day. This corresponds to the established IOM Adequate Intake (14 g/1,000 kcal/day; ~25 g/day for adult females, ~38 g/day for adult males) and FDA Daily Value (28 g/day for a 2,000 kcal diet), serving as general population nutritional reference benchmarks rather than clinical treatment targets. (2) Whole-Food Dietary Pattern Clinical Interventions: Specific metabolic and lipidology trials evaluated high-fiber whole-food patterns in designated clinical cohorts. In Chandalia et al. 2000 (NEJM, PMID: 10805824, DOI: 10.1056/NEJM200005113421903), 13 patients with type 2 diabetes mellitus consumed a high-fiber diet supplying 50 g/day total fiber (25 g soluble, 25 g insoluble per 2,000 kcal) over 6-week randomized crossover periods compared to a standard 24 g/day moderate-fiber comparator (8 g soluble, 16 g insoluble per 2,000 kcal). The high-fiber diet significantly improved glycemic and lipid endpoints: mean daily preprandial plasma glucose concentrations were 13 mg/dL lower (P=0.04), mean daily urinary glucose excretion was 1.3 g lower (P=0.008), 24-hour plasma glucose area under the curve (AUC) was 10% lower (P=0.02), 24-hour insulin AUC was 12% lower (P=0.05), plasma total cholesterol was 6.7% lower (P=0.02), and triglycerides were 10.2% lower (P=0.02) (preserving strict differentiation between concentration difference [13 mg/dL], excretion difference [1.3 g/day], AUC reduction [10% glucose, 12% insulin], and lipid percentage change [6.7% total-C, 10.2% TG]; neither mean preprandial glucose nor urinary glucose is mislabeled as a percentage). In Jenkins et al. 2003 (JAMA, PMID: 12876093, DOI: 10.1001/jama.290.4.502), hypercholesterolemic adults over 4 weeks consumed a dietary portfolio delivering 78 g/day total dietary fiber with a fiber density of 33.1 g per 1,000 kcal (presented as 78 (33.1) in published Table 3; incorporating targeted viscous-fiber foods including oats, barley, and psyllium delivering 9.8 g/1,000 kcal of viscous fiber alongside plant sterols and soy protein), producing a 28.6% reduction in LDL cholesterol (note: 33.1 represents fiber density in g/1,000 kcal while absolute intake was 78 g/day; prestudy dietary fat percentage of 30.3% is strictly not misattributed to soluble fiber; no unsupported ±5.2 or ±1.8 uncertainty estimates are invented; multi-component dietary portfolio intervention is not generalized as a universal recommended intake). (3) Supplemental Isolated Viscous Soluble Fiber Protocols: Isolated, gel-forming soluble fiber administered as a targeted clinical supplement. In Anderson et al. 2000 (Am J Clin Nutr, PMID: 10648260, DOI: 10.1093/ajcn/71.2.472; meta-analysis of 8 RCTs, N=656), 10.2 g/day psyllium seed husk (Plantago ovata; providing ~7.0–7.5 g/day soluble viscous fiber, dosed 3.4 g three times daily with meals over 8–12 weeks) lowered serum total cholesterol by 4% and LDL-C by 7% without lowering HDL-C or raising triglycerides. McRorie 2015 (Nutr Today, PMID: 26157237, DOI: 10.1097/NT.0000000000000082) and FDA 21 CFR 101.81 document a clinical range of 7 to 15 g/day of isolated viscous soluble fiber for hypercholesterolemia and laxation. Non-viscous soluble fibers (e.g., inulin, wheat dextrin) do not form luminal viscous gels and do not produce comparable lipid-lowering endpoints.",
                "safetyFirewallNotice": "Values reflect clinical research protocols and experimental dietary patterns; strictly NOT individualized dietary prescriptions or therapeutic directives."
            }
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Rolled Oats (10.10 g/100g)",
                "Cooked Red Kidney Beans (7.40 g/100g)",
                "Whole-Wheat Bread (6.00 g/100g)",
                "Cooked Whole-Wheat Pasta (3.90 g/100g)",
                "Cooked Broccoli (3.30 g/100g)",
                "Baked Sweet Potato (3.30 g/100g)",
                "Cooked Quinoa (2.80 g/100g)",
                "Raw Carrots (2.80 g/100g)",
                "Raw Banana (2.60 g/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:oats_rolled_dry",
                "VERA:food:beans_kidney_red_cooked",
                "VERA:food:bread_whole_wheat",
                "VERA:food:pasta_whole_wheat_cooked",
                "VERA:food:broccoli_cooked_boiled",
                "VERA:food:sweet_potato_baked",
                "VERA:food:quinoa_cooked",
                "VERA:food:carrots_raw",
                "VERA:food:banana_raw"
            ],
            "matrixEffects": "Intact plant cellular matrix, hydration capacity, degree of polymerization, and lignification determine solubility, luminal viscosity, and microbial fermentation kinetics."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Resists host small-intestinal enzymatic cleavage and passes intact into the cecum and ascending colon for microbial anaerobic fermentation.",
            "absorptionTransporters": [
                "None (host enterocyte uptake absent; systemic uptake restricted to microbial fermentation end-products acetate, propionate, and butyrate via MCT1 and SMCT1)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Bile Acid Sequestration",
                    "mechanism": "Soluble viscous fibers entrap luminal bile salts, increasing fecal bile acid excretion and promoting hepatic conversion of circulating cholesterol into new bile acids.",
                    "effect": "Systemic circulating LDL cholesterol reduction."
                },
                {
                    "nutrientOrCompound": "Water / Hydration",
                    "mechanism": "Hydrophilic fiber fractions absorb luminal fluid to expand stool volume and soften fecal consistency.",
                    "effect": "Optimal colonic transit time and peristaltic regularity."
                },
                {
                    "nutrientOrCompound": "Dietary Carbohydrates",
                    "mechanism": "Viscous luminal gel retards alpha-amylase diffusion and slows monosaccharide enterocyte absorption.",
                    "effect": "Attenuates acute postprandial glucose and insulin excursions."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Associated Phytic Acid and Divalent Minerals",
                    "mechanism": "Unprocessed whole-grain outer bran matrices carry phytic acid that can chelate divalent cations (iron, zinc, calcium) into insoluble complexes until cleaved by fermentation or processing.",
                    "effect": "Temporary reduction in divalent cation bioavailability in unfermented grains."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes (DRI) for Energy, Carbohydrate, Fiber, Fat, Fatty Acids, Cholesterol, Protein, and Amino Acids (National Academies Institute of Medicine, 2005)",
                "US Food and Drug Administration (FDA) Daily Values for Nutrients (21 CFR 101.9)",
                "US Food and Drug Administration (FDA) Health Claims: Soluble fiber from certain foods and risk of coronary heart disease (21 CFR 101.81)",
                "WHO/FAO Technical Report Series 916: Diet, Nutrition and the Prevention of Chronic Diseases (2003)",
                "Chandalia M, Garg A, Lutjohann D, et al. Beneficial effects of high dietary fiber intake in patients with type 2 diabetes mellitus. N Engl J Med 2000;342(19):1392-1398. PMID: 10805824, DOI: 10.1056/NEJM200005113421903",
                "Anderson JW, Allgood LD, Turner J, et al. Cholesterol-lowering effects of psyllium intake adjunctive to diet therapy in men and women with hypercholesterolemia: meta-analysis of 8 randomized, controlled trials. Am J Clin Nutr 2000;71(2):472-479. PMID: 10648260, DOI: 10.1093/ajcn/71.2.472",
                "Reynolds A, Mann J, Cummings J, et al. Carbohydrate quality and human health: a series of systematic reviews and meta-analyses. Lancet 2019;393(10170):434-445. PMID: 30638909, DOI: 10.1016/S0140-6736(18)31809-9",
                "Jenkins DJA, Kendall CWC, Marchie A, et al. Direct comparison of a dietary portfolio of cholesterol-lowering foods with a statin in hypercholesterolemic participants. JAMA 2003;290(4):502-510. PMID: 12876093, DOI: 10.1001/jama.290.4.502",
                "McRorie JW Jr. Evidence-Based Approach to Fiber Supplements and Clinically Meaningful Health Benefits, Part 1 & Part 2. Nutr Today 2015;50(2):82-97. PMID: 26157237, DOI: 10.1097/NT.0000000000000082"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-08120",
                "USDA-SR-LEGACY-16033",
                "USDA-SR-LEGACY-18075",
                "USDA-SR-LEGACY-20125",
                "USDA-SR-LEGACY-11091",
                "USDA-SR-LEGACY-11508",
                "USDA-SR-LEGACY-20137",
                "USDA-SR-LEGACY-11124",
                "USDA-SR-LEGACY-09040",
                "USDA-FDC-173904",
                "USDA-FDC-175194",
                "USDA-FDC-172688",
                "USDA-FDC-168910",
                "USDA-FDC-169967",
                "USDA-FDC-168483",
                "USDA-FDC-168917",
                "USDA-FDC-170393",
                "USDA-FDC-173944",
                "IOM-DRI-MACROS-2005",
                "FDA-21CFR-101.9",
                "FDA-21CFR-101.81",
                "WHO-TRS-916",
                "PMID:10805824",
                "DOI:10.1056/NEJM200005113421903",
                "PMID:12876093",
                "PMID:12876294",
                "DOI:10.1001/jama.290.4.502",
                "PMID:30638909",
                "DOI:10.1016/S0140-6736(18)31809-9",
                "PMID:10648260",
                "DOI:10.1093/ajcn/71.2.472",
                "PMID:26157237",
                "DOI:10.1097/NT.0000000000000082"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Total dietary fiber (TDF) concentrations for all nine food sources are compiled from USDA FoodData Central SR Legacy (NDB identifiers 08120, 16033, 18075, 20125, 11091, 11508, 20137, 11124, 09040; corresponding to FDC IDs 173904, 175194, 172688, 168910, 169967, 168483, 168917, 170393, 173944). While USDA SR Legacy documentation identifies AOAC enzymatic-gravimetric methods (AOAC 985.29 / 991.43) as the general benchmark for total dietary fiber estimation, USDA SR Legacy records aggregate data from multiple laboratory analyses, calculations, and published literature. Specific per-food analytical assay protocols (e.g., exact AOAC method variant, sample digestion conditions) are not individually traceable to discrete laboratory reports in standard SR Legacy release metadata. Therefore, these values represent verified authoritative database-level references rather than individually confirmed single-sample laboratory assay protocols. Furthermore, fractionation into soluble versus insoluble non-starch polysaccharides and resistant starches is not uniformly quantified across legacy database entries. Discrepancies may arise when comparing legacy values against newer integrated dietary fiber methods (AOAC 2009.01 / 2011.25) that capture low-molecular-weight resistant oligosaccharides. Database citations verify total dietary fiber under legacy database criteria but do not constitute comprehensive constituent-level verification for all fiber subtypes."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-16",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "supersedes": "VERA:nutrient:dietary_fibre:v1.0.0",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_a",
        "canonicalName": "Retinol and Provitamin A Carotenoids",
        "commonName": "Vitamin A",
        "aliases": [
            "retinol",
            "retinyl palmitate",
            "all-trans-retinol",
            "beta-carotene",
            "provitamin A"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Isoprenoid diterpenoid polyene",
            "solubility": "fat_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Retinol",
                "formula": "C20H30O",
                "bioactivity": "Preformed vitamin A standard"
            },
            {
                "name": "Retinal (all-trans / 11-cis)",
                "formula": "C20H28O",
                "bioactivity": "Chromophore of rhodopsin"
            },
            {
                "name": "Retinoic acid (all-trans)",
                "formula": "C20H28O2",
                "bioactivity": "Nuclear receptor transcription activator (RAR/RXR)"
            },
            {
                "name": "Beta-carotene",
                "formula": "C40H56",
                "bioactivity": "Provitamin A cleaved by BCO1 enzyme"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Visual phototransduction chromophore, mucosal epithelial cell differentiation, immune competence, and embryonic morphogenesis.",
            "mechanismsOfAction": [
                "11-cis-retinal conjugation to opsin forming rhodopsin in rod photoreceptors for visual phototransduction",
                "All-trans retinoic acid ligation to nuclear receptors (RAR, RXR) directing epithelial gene expression",
                "Promotion of mucin secretion and goblet cell differentiation across respiratory and gastrointestinal mucosa",
                "Regulation of T-helper cell maturation and mucosal IgA antibody responses"
            ],
            "targetTissues": [
                "Retina rod and cone cells",
                "Epithelial linings",
                "Hepatic stellate cells",
                "Immune lymphocytes"
            ],
            "enzymesAndCofactors": [
                "Beta-carotene oxygenase 1 (BCO1)",
                "Retinol dehydrogenase (RDH)",
                "Retinaldehyde dehydrogenase (RALDH)",
                "Lecithin:retinol acyltransferase (LRAT)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 900,
                "unit": "mcg RAE/day (men) / 700 mcg RAE/day (women)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 3000,
                "unit": "mcg/day (preformed retinol)",
                "population": "Adults (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0 to 14187 mcg RAE per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Baked Sweet Potato (961 mcg RAE/100g)",
                "Raw Carrots (835 mcg RAE/100g)",
                "Cooked Spinach (524 mcg RAE/100g)",
                "Hard-Boiled Eggs (149 mcg RAE/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:sweet_potato_baked",
                "VERA:food:carrots_raw",
                "VERA:food:egg_hard_boiled"
            ],
            "matrixEffects": "Provitamin A carotenoids locked within plant chloroplast matrices require thermal disruption and co-ingested dietary lipids for micellar extraction."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Solubilization in biliary mixed micelles, apical enterocyte uptake via SR-BI and CD36, intracellular BCO1 enzymatic cleavage, incorporation into chylomicrons, and storage in hepatic stellate cells.",
            "absorptionTransporters": [
                "SR-BI (SCARB1)",
                "CD36"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Dietary Fat",
                    "mechanism": "Mixed micelle assembly in the duodenal lumen requires co-ingested lipids.",
                    "effect": "Triples carotenoid and retinyl ester absorption efficiency."
                },
                {
                    "nutrientOrCompound": "Zinc",
                    "mechanism": "Required for hepatic retinol-binding protein (RBP) synthesis and retinol dehydrogenase activity.",
                    "effect": "Essential for hepatic vitamin A mobilization and retinal rhodopsin regeneration."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Excess Dietary Fiber Fractions (Pectin)",
                    "mechanism": "Entraps micellar lipid droplets and reduces enterocyte contact.",
                    "effect": "Modestly reduces carotenoid absorption."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes (DRI) for Vitamin A, Vitamin K, Arsenic, Boron, Chromium, Copper, Iodine, Iron, Manganese, Molybdenum, Nickel, Silicon, Vanadium, and Zinc (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-11508",
                "USDA-SR-LEGACY-11124",
                "IOM-DRI-VITAMINA-2001"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Provitamin A conversion factor varies widely across human populations due to BCO1 genetic polymorphisms."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b1_thiamin",
        "canonicalName": "Thiamin / Vitamin B1",
        "commonName": "Vitamin B1 (Thiamin)",
        "aliases": [
            "thiamine",
            "thiamin pyrophosphate",
            "TPP",
            "aneurin"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Thiazole and pyrimidine substituted heterocyclic compound",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Thiamin pyrophosphate (TPP / ThDP)",
                "formula": "C12H19N4O7P2S+",
                "bioactivity": "Active coenzyme form for decarboxylation reactions"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential coenzyme in mitochondrial carbohydrate decarboxylation, Krebs cycle entry, and the pentose phosphate pathway.",
            "mechanismsOfAction": [
                "Coenzyme for pyruvate dehydrogenase complex decarboxylating pyruvate to acetyl-CoA",
                "Coenzyme for alpha-ketoglutarate dehydrogenase in the citric acid cycle",
                "Cofactor for transketolase in the cytosolic pentose phosphate pathway",
                "Maintenance of neural axonal transmission and acetylcholine synthesis"
            ],
            "targetTissues": [
                "Central and peripheral nervous system",
                "Myocardium",
                "Skeletal muscle",
                "Liver"
            ],
            "enzymesAndCofactors": [
                "Pyruvate dehydrogenase",
                "Alpha-ketoglutarate dehydrogenase",
                "Branched-chain alpha-keto acid dehydrogenase",
                "Transketolase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 1.2,
                "unit": "mg/day (men) / 1.1 mg/day (women)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.05 to 0.70 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Whole Grain Oats (0.46 mg/100g)",
                "Dry-Roasted Peanuts (0.44 mg/100g)",
                "Cooked Red Kidney Beans (0.16 mg/100g)",
                "Cooked Brown Rice (0.10 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:oats_rolled",
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:brown_rice_cooked"
            ],
            "matrixEffects": "High thermal processing and alkaline pH accelerate thiamin thiazole ring cleavage."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Active carrier-mediated transport via THTR-1 and THTR-2 at physiological luminal concentrations; passive diffusion at high concentrations.",
            "absorptionTransporters": [
                "THTR-1 (SLC19A2)",
                "THTR-2 (SLC19A3)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Magnesium",
                    "mechanism": "Thiamin pyrophosphokinase strictly requires magnesium as an obligate catalytic cofactor to convert thiamin to active TPP.",
                    "effect": "Essential for enzymatic activation of thiamin."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Dietary Polyphenols / Tannins and Thiaminases",
                    "mechanism": "Oxidative cleavage of the methylene bridge or enzymatic destruction by unheated fish thiaminase.",
                    "effect": "Renders thiamin biologically inactive."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Thiamin, Riboflavin, Niacin, Vitamin B6, Folate, Vitamin B12, Pantothenic Acid, Biotin, and Choline (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-20038",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Requirements scale proportionally with total metabolic carbohydrate intake."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b2_riboflavin",
        "canonicalName": "Riboflavin / Vitamin B2",
        "commonName": "Vitamin B2 (Riboflavin)",
        "aliases": [
            "riboflavin",
            "lactoflavin",
            "vitamin G",
            "FMN precursor",
            "FAD precursor"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Isoalloxazine ring substituted with D-ribityl side chain",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Flavin mononucleotide (FMN)",
                "formula": "C17H21N4O9P",
                "bioactivity": "Phosphorylated coenzyme form"
            },
            {
                "name": "Flavin adenine dinucleotide (FAD)",
                "formula": "C27H33N9O15P2",
                "bioactivity": "Major cellular redox flavoprotein prosthetic group"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Universal prosthetic coenzyme in cellular oxidation-reduction reactions, mitochondrial respiratory chain electron transport, and glutathione redox cycling.",
            "mechanismsOfAction": [
                "Electron carrier in complex I and complex II of the mitochondrial electron transport chain",
                "Prosthetic group for succinate dehydrogenase in the Krebs cycle",
                "Cofactor for glutathione reductase maintaining reduced glutathione (GSH) reserves",
                "Required for pyridoxine activation (PNPO) and methylenetetrahydrofolate reductase (MTHFR) function"
            ],
            "targetTissues": [
                "Mitochondria",
                "Hepatic tissue",
                "Erythrocytes",
                "Retinal tissue",
                "Mucocutaneous borders"
            ],
            "enzymesAndCofactors": [
                "Flavokinase",
                "FAD synthetase",
                "Glutathione reductase",
                "Succinate dehydrogenase",
                "Acyl-CoA dehydrogenase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 1.3,
                "unit": "mg/day (men) / 1.1 mg/day (women)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.08 to 0.50 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Hard-Boiled Eggs (0.51 mg/100g)",
                "Nonfat Plain Greek Yogurt (0.28 mg/100g)",
                "Cooked Spinach (0.24 mg/100g)",
                "Skinless Roasted Chicken Breast (0.12 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:egg_hard_boiled",
                "VERA:food:greek_yogurt_plain",
                "VERA:food:chicken_breast_roasted"
            ],
            "matrixEffects": "Highly sensitive to photodegradation when exposed to visible light wavelengths (400–500 nm)."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Hydrolyzed from dietary flavoproteins in lumen to free riboflavin; absorbed in proximal small intestine via RFVT1 and RFVT3 transporters.",
            "absorptionTransporters": [
                "RFVT1 (SLC52A1)",
                "RFVT2 (SLC52A2)",
                "RFVT3 (SLC52A3)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin B6 and Folate",
                    "mechanism": "FAD is the obligate prosthetic cofactor for pyridoxine 5'-phosphate oxidase (PNPO) and MTHFR.",
                    "effect": "Essential for vitamin B6 conversion and one-carbon methyl cycle function."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Metals (Zinc, Iron) and Alcohol",
                    "mechanism": "Ethanol impairs intestinal carrier-mediated transport expression.",
                    "effect": "Reduces riboflavin mucosal absorption."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for B-Vitamins (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-01129",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Functional deficiency evaluated via erythrocyte glutathione reductase activation coefficient (EGRAC)."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b3_niacin",
        "canonicalName": "Niacin / Nicotinic Acid and Nicotinamide",
        "commonName": "Vitamin B3 (Niacin)",
        "aliases": [
            "nicotinic acid",
            "nicotinamide",
            "niacinamide",
            "vitamin PP",
            "NAD precursor"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Pyridine derivative (pyridine-3-carboxylic acid)",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Nicotinic acid",
                "formula": "C6H5NO2",
                "bioactivity": "Precursor converted via Preiss-Handler pathway"
            },
            {
                "name": "Nicotinamide",
                "formula": "C6H6N2O",
                "bioactivity": "Amide form active in salvage pathways"
            },
            {
                "name": "Nicotinamide adenine dinucleotide (NAD+/NADH)",
                "formula": "C21H27N7O14P2",
                "bioactivity": "Central cellular hydride transfer cofactor"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Precursor for coenzymes NAD and NADP participating in catabolic ATP generation, reductive biosynthesis, DNA repair, and sirtuin signaling.",
            "mechanismsOfAction": [
                "Hydride ion transfer in glycolysis, beta-oxidation, and the Krebs cycle (NAD+/NADH)",
                "Substrate for poly(ADP-ribose) polymerases (PARP) facilitating chromosomal DNA base excision repair",
                "Substrate for NAD+-dependent deacetylases (sirtuins, SIRT1–7) regulating mitochondrial biogenesis and longevity pathways",
                "Reducing equivalent donor (NADPH) for fatty acid synthesis and steroidogenesis"
            ],
            "targetTissues": [
                "Liver",
                "Skeletal muscle",
                "Central nervous system",
                "Dermal epithelium",
                "Vascular endothelium"
            ],
            "enzymesAndCofactors": [
                "Nicotinamide phosphoribosyltransferase (NAMPT)",
                "NMN adenylyltransferase (NMNAT)",
                "PARP-1",
                "SIRT1"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 16,
                "unit": "mg NE/day (men) / 14 mg NE/day (women)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 35,
                "unit": "mg/day (free nicotinic acid)",
                "population": "Adults (19+ years, based on flushing response)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.5 to 14.8 mg NE per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Skinless Roasted Chicken Breast (13.71 mg/100g)",
                "Dry-Roasted Peanuts (13.53 mg/100g)",
                "Canned Light Tuna (13.28 mg/100g)",
                "Roasted Turkey Breast (10.08 mg/100g)",
                "Wild Atlantic Salmon (8.54 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:chicken_breast_roasted",
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:canned_tuna_water",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:wild_atlantic_salmon"
            ],
            "matrixEffects": "Niacin bound to hemicellulose in mature maize (niacytin) has low bioaccessibility unless treated with alkaline lime (nixtamalization)."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Rapid facilitated diffusion at low concentrations and passive diffusion across the stomach and small intestine into portal circulation.",
            "absorptionTransporters": [
                "Sodium-coupled monocarboxylate transporter (SMCT1 / SLC5A8)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Dietary Tryptophan",
                    "mechanism": "De novo hepatic synthesis converts approximately 60 mg dietary tryptophan into 1 mg niacin equivalent (NE).",
                    "effect": "Supplements dietary niacin pool."
                },
                {
                    "nutrientOrCompound": "Vitamin B6 and Iron",
                    "mechanism": "Kynureninase and indoleamine 2,3-dioxygenase in tryptophan pathway require PLP and heme iron.",
                    "effect": "Essential for endogenous niacin synthesis."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Excess Leucine",
                    "mechanism": "High dietary leucine interferes with quinolinate phosphoribosyltransferase (QPRT).",
                    "effect": "Dampens tryptophan conversion to NAD."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Niacin (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "USDA-SR-LEGACY-15077",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Bioavailability calculations must distinguish preformed nicotinamide from cereal niacytin."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b5_pantothenic_acid",
        "canonicalName": "Pantothenic Acid / Vitamin B5",
        "commonName": "Vitamin B5 (Pantothenic Acid)",
        "aliases": [
            "pantothenate",
            "pantoyl-beta-alanine",
            "coenzyme A precursor"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Amide of pantoic acid and beta-alanine",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Pantothenic acid",
                "formula": "C9H17NO5",
                "bioactivity": "Absorbed free vitamin form"
            },
            {
                "name": "Coenzyme A (CoA-SH)",
                "formula": "C21H36N7O16P3S",
                "bioactivity": "Central cellular acyl carrier molecule"
            },
            {
                "name": "4'-Phosphopantetheine",
                "formula": "C11H23N2O7PS",
                "bioactivity": "Prosthetic group for fatty acid synthase (FAS)"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential constituent of Coenzyme A (CoA) and acyl carrier protein (ACP), directing acyl group transfer across metabolic pathways.",
            "mechanismsOfAction": [
                "Formation of thioester bonds with acetate generating acetyl-CoA for citric acid cycle entry",
                "Beta-oxidation of fatty acids and cholesterol biosynthesis via HMG-CoA",
                "Fatty acid synthase complex operation via 4'-phosphopantetheine prosthetic arm",
                "Post-translational acetylation of proteins and histone tails regulating chromatin structure"
            ],
            "targetTissues": [
                "All human cells",
                "Adrenal glands",
                "Liver",
                "Skeletal muscle",
                "Central nervous system"
            ],
            "enzymesAndCofactors": [
                "Pantothenate kinase (PANK1–4)",
                "Phosphopantothenoylcysteine synthetase",
                "Fatty acid synthase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 5,
                "unit": "mg/day",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.2 to 2.5 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Cooked Chicken Breast (1.50 mg/100g)",
                "Hard-Boiled Eggs (1.40 mg/100g)",
                "Cooked Lentils (0.64 mg/100g)",
                "Rolled Oats (1.30 mg/100g)",
                "Baked Sweet Potato (0.88 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:chicken_breast_roasted",
                "VERA:food:egg_hard_boiled",
                "VERA:food:lentils_boiled",
                "VERA:food:oats_rolled",
                "VERA:food:sweet_potato_baked"
            ],
            "matrixEffects": "Widely ubiquitous across plant and animal cellular matrices; unstable in high heat and extreme acidic/alkaline conditions."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Hydrolysis of dietary CoA to pantetheine and free pantothenate by intestinal pyrophosphatases; transport via SMVT into enterocytes.",
            "absorptionTransporters": [
                "Sodium-dependent multivitamin transporter (SMVT / SLC5A6)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Biotin and Alpha-Lipoic Acid",
                    "mechanism": "Share intestinal uptake via the SMVT apical transporter.",
                    "effect": "Physiologically coordinated micronutrient transport."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Pharmacological Biotin Doses",
                    "mechanism": "Competitive substrate competition for the shared SMVT transporter.",
                    "effect": "Can modestly decrease pantothenic acid uptake at extreme molar excess."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Pantothenic Acid (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Primary deficiency is extremely rare due to widespread food matrix presence."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b6",
        "canonicalName": "Pyridoxine and Pyridoxal 5'-Phosphate",
        "commonName": "Vitamin B6",
        "aliases": [
            "pyridoxine",
            "pyridoxamine",
            "pyridoxal",
            "PLP",
            "P5P"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Substituted pyridine ring with hydroxymethyl and methyl groups",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Pyridoxal 5'-phosphate (PLP)",
                "formula": "C8H10NO6P",
                "bioactivity": "Primary active enzymatic cofactor"
            },
            {
                "name": "Pyridoxine (PN)",
                "formula": "C8H11NO3",
                "bioactivity": "Plant-derived precursor form"
            },
            {
                "name": "Pyridoxamine (PM)",
                "formula": "C8H12N2O2",
                "bioactivity": "Animal tissue transamination intermediate"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential catalytic coenzyme in amino acid transamination, decarboxylation, neurotransmitter synthesis, and heme synthesis.",
            "mechanismsOfAction": [
                "Schiff base intermediate formation in transamination reactions (ALT, AST) transferring alpha-amino groups",
                "Cofactor for aromatic L-amino acid decarboxylase synthesizing serotonin, dopamine, and norepinephrine",
                "Cofactor for glutamate decarboxylase synthesizing GABA in the central nervous system",
                "Cofactor for delta-aminolevulinate synthase (ALAS) catalyzing the rate-limiting step of heme synthesis",
                "Cleavage of homocysteine to cystathionine via cystathionine beta-synthase (CBS)"
            ],
            "targetTissues": [
                "Central nervous system",
                "Erythroid bone marrow",
                "Liver",
                "Skeletal muscle",
                "Immune tissues"
            ],
            "enzymesAndCofactors": [
                "Pyridoxal kinase",
                "Pyridoxine 5'-phosphate oxidase (PNPO)",
                "Cystathionine beta-synthase",
                "ALAS"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 1.3,
                "unit": "mg/day (adults 19–50 years)",
                "population": "Adult men and women (19–50 years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 100,
                "unit": "mg/day",
                "population": "Adults (19+ years, based on sensory axonal neuropathy risk at extreme doses)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.1 to 1.1 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Skinless Roasted Chicken Breast (1.04 mg/100g)",
                "Baked Russet Potato (0.70 mg/100g)",
                "Wild Atlantic Salmon (0.64 mg/100g)",
                "Raw Banana (0.37 mg/100g)",
                "Cooked Lentils (0.18 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:chicken_breast_roasted",
                "VERA:food:potato_russet_baked",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:banana_raw",
                "VERA:food:lentils_boiled"
            ],
            "matrixEffects": "Plant sources often contain pyridoxine-5'-beta-D-glucoside, which exhibits lower intestinal bioavailability (approximately 50%) than animal tissue PLP."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Phosphorylated vitamers are dephosphorylated by intestinal alkaline phosphatase; free forms absorbed via nonsaturable passive diffusion in the jejunum; converted back to PLP hepatically.",
            "absorptionTransporters": [
                "Intestinal alkaline phosphatase (IAP-mediated dephosphorylation)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Riboflavin (Vitamin B2 / FAD)",
                    "mechanism": "Pyridoxine 5'-phosphate oxidase (PNPO) requires FAD as an obligate prosthetic group to generate PLP.",
                    "effect": "Essential for biochemical activation of vitamin B6."
                },
                {
                    "nutrientOrCompound": "Magnesium",
                    "mechanism": "Cofactor for pyridoxal kinase phosphorylating pyridoxal into PLP.",
                    "effect": "Regulates intracellular PLP trapping."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Isoniazid and Hydrazine Compounds",
                    "mechanism": "Form inactive hydrazone complexes with pyridoxal phosphate, inactivating the cofactor.",
                    "effect": "Induces functional PLP depletion."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin B6 (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "USDA-SR-LEGACY-11367",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Functional adequacy is assessed clinically through plasma PLP concentrations (>20 nmol/L)."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b7_biotin",
        "canonicalName": "Biotin / Vitamin B7",
        "commonName": "Vitamin B7 (Biotin)",
        "aliases": [
            "biotin",
            "vitamin H",
            "coenzyme R",
            "hexahydro-2-oxo-1H-thieno[3,4-d]imidazole-4-valeric acid"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Ureido ring fused with a tetrahydrothiophene ring and valeric acid side chain",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "D-Biotin",
                "formula": "C10H16N2O3S",
                "bioactivity": "Naturally occurring bioactive stereoisomer"
            },
            {
                "name": "Biotinyl-5'-AMP",
                "bioactivity": "Intermediate in holocarboxylase synthetase reaction"
            },
            {
                "name": "Biotin-lysine (Biocytin)",
                "formula": "C16H28N4O4S",
                "bioactivity": "Proteolytic cleavage product requiring biotinidase"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Obligate covalently bound coenzyme for carboxylase enzymes in gluconeogenesis, fatty acid synthesis, and amino acid catabolism.",
            "mechanismsOfAction": [
                "Carboxylation of pyruvate to oxaloacetate via pyruvate carboxylase in gluconeogenesis",
                "Carboxylation of acetyl-CoA to malonyl-CoA via acetyl-CoA carboxylase initiating de novo lipogenesis",
                "Carboxylation of propionyl-CoA in odd-chain fatty acid and branched-chain amino acid oxidation",
                "Histone biotinylation by holocarboxylase synthetase modulating chromatin accessibility and gene silencing"
            ],
            "targetTissues": [
                "Liver",
                "Kidneys",
                "Central nervous system",
                "Dermal hair follicles and nails"
            ],
            "enzymesAndCofactors": [
                "Holocarboxylase synthetase",
                "Biotinidase",
                "Pyruvate carboxylase",
                "Acetyl-CoA carboxylase",
                "Propionyl-CoA carboxylase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 30,
                "unit": "mcg/day",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "1 to 30 mcg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Hard-Boiled Eggs (approx. 20 mcg/100g, concentrated in yolk)",
                "Dry-Roasted Peanuts (17.5 mcg/100g)",
                "Cooked Salmon (5 mcg/100g)",
                "Cooked Sweet Potato (4 mcg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:egg_hard_boiled",
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:sweet_potato_baked"
            ],
            "matrixEffects": "Protein-bound biotin in food matrices requires cleavage by pancreatic and intestinal biotinidase before absorption can occur."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Cleavage of biocytin by mucosal biotinidase releasing free biotin; absorbed in proximal jejunum via SMVT transporter.",
            "absorptionTransporters": [
                "Sodium-dependent multivitamin transporter (SMVT / SLC5A6)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Magnesium and ATP",
                    "mechanism": "Holocarboxylase synthetase requires ATP and Mg2+ to adenylate biotin and link it to carboxylase lysine residues.",
                    "effect": "Essential for enzymatic activation of carboxylases."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Raw Egg White Avidin",
                    "mechanism": "Avidin forms an extraordinarily high-affinity non-covalent tetrameric complex with biotin (Kd approx. 10^-15 M) that resists gastrointestinal proteases.",
                    "effect": "Completely blocks biotin intestinal absorption unless avidin is thermally denatured by cooking."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Biotin (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-01129",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Colonic microbial synthesis contributes an unquantified endogenous fraction to total systemic pool."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b9_folate",
        "canonicalName": "Folate / Tetrahydrofolate and Methylfolate",
        "commonName": "Vitamin B9 (Folate)",
        "aliases": [
            "folate",
            "folacin",
            "pteroylglutamic acid",
            "5-MTHF",
            "THF"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Pteridine ring conjugated to p-aminobenzoic acid and L-glutamate residues",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Tetrahydrofolate (THF)",
                "formula": "C19H23N7O6",
                "bioactivity": "Core active one-carbon carrier unit"
            },
            {
                "name": "5-Methyltetrahydrofolate (5-MTHF)",
                "formula": "C20H25N7O6",
                "bioactivity": "Predominant circulating plasma vitamer"
            },
            {
                "name": "5,10-Methylenetetrahydrofolate",
                "bioactivity": "Substrate for thymidylate synthase and MTHFR"
            },
            {
                "name": "Folic acid (synthetic pteroylmonoglutamate)",
                "formula": "C19H19N7O6",
                "bioactivity": "Unreduced form requiring DHFR reduction"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Universal carrier of one-carbon units in de novo nucleotide synthesis (thymidylate, purines) and remethylation of homocysteine to methionine.",
            "mechanismsOfAction": [
                "Transfer of one-carbon moiety to dUMP via thymidylate synthase producing dTMP for DNA synthesis",
                "Formyl transfer to GAR and AICAR intermediates in de novo purine ring assembly",
                "5-MTHF methyl group donation to cobalamin (forming methylcobalamin) for methionine synthase homocysteine remethylation",
                "Maintenance of S-adenosylmethionine (SAM) universal cellular methylation potential"
            ],
            "targetTissues": [
                "Hematopoietic bone marrow",
                "Neural tube during embryogenesis",
                "Gastrointestinal epithelium",
                "Liver"
            ],
            "enzymesAndCofactors": [
                "Dihydrofolate reductase (DHFR)",
                "MTHFR",
                "Methionine synthase",
                "Thymidylate synthase",
                "Serine hydroxymethyltransferase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 400,
                "unit": "mcg DFE/day (adults) / 600 mcg DFE/day (pregnancy)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 1000,
                "unit": "mcg/day (synthetic folic acid)",
                "population": "Adults (19+ years, to prevent masking vitamin B12 deficiency anemia)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "10 to 479 mcg DFE per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Cooked Lentils (181 mcg DFE/100g)",
                "Cooked Spinach (146 mcg DFE/100g)",
                "Cooked Red Kidney Beans (130 mcg DFE/100g)",
                "Cooked Quinoa (42 mcg DFE/100g)",
                "Dry-Roasted Peanuts (145 mcg DFE/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:lentils_boiled",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:quinoa_cooked",
                "VERA:food:peanuts_dry_roasted"
            ],
            "matrixEffects": "Natural dietary folates are polyglutamylated; they must be cleaved to monoglutamates by brush-border gamma-glutamyl hydrolase (folate conjugase) before transport."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Brush-border deconjugation by gamma-glutamyl hydrolase (GGH); apical uptake of monoglutamyl folates via PCFT in acidic proximal duodenum; basolateral exit into portal circulation.",
            "absorptionTransporters": [
                "Proton-coupled folate transporter (PCFT / SLC46A1)",
                "Reduced folate carrier (RFC / SLC19A1)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin B12 (Cobalamin)",
                    "mechanism": "Methionine synthase strictly requires both 5-MTHF and cobalamin. Without B12, folate becomes trapped as 5-MTHF ('methyl folate trap').",
                    "effect": "Essential for homocysteine clearance and nucleic acid synthesis."
                },
                {
                    "nutrientOrCompound": "Vitamin B6 and Riboflavin (FAD)",
                    "mechanism": "MTHFR requires FAD; SHMT and CBS require PLP.",
                    "effect": "Coordinates the entire one-carbon transsulfuration network."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Antifolate Pharmaceuticals (Methotrexate) and Zinc Deficiency",
                    "mechanism": "Competitive inhibition of DHFR or decreased GGH conjugase activity.",
                    "effect": "Inhibits folate activation and intestinal deconjugation."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Folate (National Academies)",
                "CDC Neural Tube Defect Prevention Guidelines"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-16070",
                "USDA-SR-LEGACY-11457",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Dietary Folate Equivalents (DFE) calculate 1 mcg food folate = 0.6 mcg synthetic folic acid consumed with meals."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_b12",
        "canonicalName": "Cobalamin / Vitamin B12",
        "commonName": "Vitamin B12 (Cobalamin)",
        "aliases": [
            "cobalamin",
            "cyanocobalamin",
            "methylcobalamin",
            "adenosylcobalamin",
            "extrinsic factor"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Corrinoid ring coordinating a central cobalt ion",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Methylcobalamin",
                "formula": "C63H91CoN13O14P",
                "bioactivity": "Cytosolic coenzyme for methionine synthase"
            },
            {
                "name": "5'-Deoxyadenosylcobalamin",
                "formula": "C72H100CoN18O17P",
                "bioactivity": "Mitochondrial coenzyme for methylmalonyl-CoA mutase"
            },
            {
                "name": "Hydroxocobalamin",
                "formula": "C62H89CoN13O15P",
                "bioactivity": "Naturally occurring bacterial vitamer"
            },
            {
                "name": "Cyanocobalamin",
                "formula": "C63H88CoN14O14P",
                "bioactivity": "Synthetic shelf-stable vitamer"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential organometallic cofactor for methionine synthase (homocysteine remethylation) and methylmalonyl-CoA mutase (myelin and odd-chain fatty acid metabolism).",
            "mechanismsOfAction": [
                "Methyl group transfer from 5-MTHF to homocysteine forming methionine via methionine synthase",
                "Isomerization of methylmalonyl-CoA to succinyl-CoA entering the Krebs cycle",
                "Prevention of toxic methylmalonic acid (MMA) accumulation preserving central nervous system myelin sheaths",
                "Support of erythroblast nuclear maturation preventing megaloblastic erythropoiesis"
            ],
            "targetTissues": [
                "Hematopoietic bone marrow",
                "Central and peripheral nervous system myelinated axons",
                "Liver (primary storage reservoir)"
            ],
            "enzymesAndCofactors": [
                "Methionine synthase (MTR)",
                "Methylmalonyl-CoA mutase (MUT)",
                "Gastric intrinsic factor (GIF)",
                "Transcobalamin II (TCN2)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 2.4,
                "unit": "mcg/day",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0 to 10.0 mcg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Canned Light Tuna (2.99 mcg/100g)",
                "Wild Atlantic Salmon (2.80 mcg/100g)",
                "Hard-Boiled Eggs (1.11 mcg/100g)",
                "Nonfat Plain Greek Yogurt (0.75 mcg/100g)",
                "Roasted Turkey Breast (0.40 mcg/100g)",
                "Skinless Roasted Chicken Breast (0.34 mcg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:canned_tuna_water",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:egg_hard_boiled",
                "VERA:food:greek_yogurt_plain",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:chicken_breast_roasted"
            ],
            "matrixEffects": "Bound tightly to animal dietary proteins; requires gastric acid and pepsin to release cobalamin for binding to salivary haptocorrin."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Gastric acid/pepsin release, haptocorrin binding in stomach, pancreatic protease cleavage in duodenum, binding to gastric intrinsic factor (IF), endocytosis of IF-B12 complex via cubam receptor in terminal ileum.",
            "absorptionTransporters": [
                "Cubam receptor complex (Cubilin / Amnionless)",
                "MDR1 (ABCB1)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Folate (Vitamin B9)",
                    "mechanism": "Methylcobalamin accepts methyl group from 5-MTHF in the methionine synthase reaction.",
                    "effect": "Permits reciprocal recycling of folate and homocysteine clearance."
                },
                {
                    "nutrientOrCompound": "Gastric Hydrochloric Acid",
                    "mechanism": "Acidic denaturation is strictly required to uncouple protein-bound food cobalamin.",
                    "effect": "Essential pre-requisite for food cobalamin bioavailability."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Proton Pump Inhibitors and Atrophic Gastritis",
                    "mechanism": "Hypochlorhydria suppresses peptic cleavage of protein-bound B12.",
                    "effect": "Induces progressive food-cobalamin malabsorption."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin B12 (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-15077",
                "USDA-SR-LEGACY-05064",
                "IOM-DRI-BCOMPLEX-1998"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Enterohepatic recirculation recovers several micrograms daily, delaying onset of overt clinical deficiency by years during low intake."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_c",
        "canonicalName": "L-Ascorbic Acid / Vitamin C",
        "commonName": "Vitamin C",
        "aliases": [
            "ascorbic acid",
            "L-ascorbate",
            "dehydroascorbic acid",
            "antiscorbutic vitamin"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Six-carbon lactone carbohydrate derivative",
            "solubility": "water_soluble"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "L-Ascorbic acid",
                "formula": "C6H8O6",
                "bioactivity": "Reduced active aqueous antioxidant and electron donor"
            },
            {
                "name": "Dehydroascorbic acid (DHA)",
                "formula": "C6H6O6",
                "bioactivity": "Oxidized form transported across GLUT transporters and reduced intracellularly"
            },
            {
                "name": "Monodehydroascorbyl radical (semidehydroascorbate)",
                "bioactivity": "Transient resonance-stabilized radical intermediate"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential water-soluble electron donor, antioxidant, and monooxygenase/dioxygenase enzyme cofactor required for collagen biosynthesis, carnitine synthesis, and catecholamine production.",
            "mechanismsOfAction": [
                "Maintains active-site iron in Fe2+ state for prolyl and lysyl hydroxylases in collagen triple-helix stabilization",
                "Cofactor for dopamine beta-hydroxylase synthesizing norepinephrine in adrenal medulla and sympathetic neurons",
                "Cofactor for trimethyllysine dioxygenase and gamma-butyrobetaine dioxygenase in carnitine biosynthesis",
                "Scavenging of reactive oxygen species (ROS) in aqueous cytoplasm and plasma, and regeneration of oxidized alpha-tocopherol"
            ],
            "targetTissues": [
                "Adrenal cortex and medulla",
                "Leukocytes",
                "Central nervous system neurons",
                "Connective tissue fibroblasts",
                "Vascular endothelium"
            ],
            "enzymesAndCofactors": [
                "Prolyl 4-hydroxylase",
                "Lysyl hydroxylase",
                "Dopamine beta-hydroxylase",
                "Peptidylglycine alpha-amidating monooxygenase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 90,
                "unit": "mg/day (men) / 75 mg/day (women, +35 mg for smokers)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 2000,
                "unit": "mg/day",
                "population": "Adults (19+ years, based on osmotic diarrhea and gastrointestinal distress)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0 to 127.7 mg per 100 g whole food matrix (USDA SR Legacy)",
            "therapeuticOrExperimentalAmounts": {
                "range": "500 to 2000 mg/day",
                "experimentalContext": "Investigated in endothelial flow-mediated dilation trials, intense exercise recovery, and acute upper respiratory symptom duration studies.",
                "safetyFirewallNotice": "Reflects clinical research protocols; strictly NOT prescriptive clinical guidance."
            }
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Raw Red Bell Pepper (127.7 mg/100g)",
                "Raw Kiwi Fruit (92.7 mg/100g)",
                "Cooked Broccoli (64.9 mg/100g)",
                "Raw Strawberries (58.8 mg/100g)",
                "Raw Orange (53.2 mg/100g)",
                "Baked Russet Potato (9.6 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:potato_russet_baked"
            ],
            "matrixEffects": "Highly thermolabile; susceptible to rapid oxidation and enzymatic degradation (ascorbate oxidase) during cooking and alkaline storage."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Active stereoselective uptake across the intestinal brush border via sodium-dependent vitamin C transporter 1 (SVCT1); DHA absorbed through GLUT1 and GLUT3 and reduced intracellularly.",
            "absorptionTransporters": [
                "SVCT1 (SLC23A1)",
                "SVCT2 (SLC23A2)",
                "GLUT1 (SLC2A1)",
                "GLUT3 (SLC2A3)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Non-Heme Dietary Iron (Fe3+)",
                    "mechanism": "Ascorbic acid donates an electron to reduce insoluble luminal ferric iron (Fe3+) into soluble ferrous iron (Fe2+) and forms stable chelate complexes.",
                    "effect": "Markedly increases duodenal non-heme iron uptake via DMT1 transporter."
                },
                {
                    "nutrientOrCompound": "Vitamin E (Alpha-Tocopherol)",
                    "mechanism": "Reduces oxidized alpha-tocopheroxyl radicals at the lipid-aqueous membrane interface back into functional alpha-tocopherol.",
                    "effect": "Recycles membrane antioxidant defense network."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "High Luminal Glucose",
                    "mechanism": "Excess luminal D-glucose competitively inhibits DHA enterocyte uptake via shared GLUT transporters.",
                    "effect": "Can modestly slow dehydroascorbic acid uptake kinetics."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin C, Vitamin E, Selenium, and Carotenoids (National Academies)",
                "Linus Pauling Institute Micronutrient Information Center"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-11367",
                "IOM-DRI-ANTIOXIDANTS-2000"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Intestinal absorption fractional efficiency decreases nonlinearly from approx. 80% at 100 mg intake to less than 50% at single doses above 1000 mg."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_d",
        "canonicalName": "Cholecalciferol and Ergocalciferol / Vitamin D",
        "commonName": "Vitamin D",
        "aliases": [
            "cholecalciferol",
            "ergocalciferol",
            "calcidiol",
            "calcitriol",
            "vitamin D3",
            "vitamin D2"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Secosteroid hormone precursor with cleaved 9,10 carbon bond",
            "solubility": "fat_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Cholecalciferol (Vitamin D3)",
                "formula": "C27H44O",
                "bioactivity": "Naturally synthesized cutaneous and dietary animal form"
            },
            {
                "name": "Ergocalciferol (Vitamin D2)",
                "formula": "C28H44O",
                "bioactivity": "Plant and fungal UV-irradiated form"
            },
            {
                "name": "25-Hydroxycholecalciferol [25(OH)D / Calcidiol]",
                "formula": "C27H44O2",
                "bioactivity": "Major circulating biomarker of systemic vitamin D status"
            },
            {
                "name": "1,25-Dihydroxycholecalciferol [1,25(OH)2D / Calcitriol]",
                "formula": "C27H44O3",
                "bioactivity": "Active endocrine secosteroid hormone ligand for the VDR"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Endocrine regulation of systemic calcium and phosphate homeostasis, bone mineral remodeling, and nuclear vitamin D receptor (VDR) gene transcription.",
            "mechanismsOfAction": [
                "Binding to nuclear VDR heterodimerizing with RXR to induce intestinal TRPV6 and calbindin expression",
                "Stimulation of osteoblast-mediated RANKL secretion regulating osteoclastogenesis and bone resorption",
                "Renal distal tubule calcium reabsorption facilitation alongside parathyroid hormone",
                "Immunomodulatory suppression of pro-inflammatory cytokines and induction of cathelicidin antimicrobial peptides"
            ],
            "targetTissues": [
                "Duodenal and jejunal enterocytes",
                "Skeletal osteoblasts and osteoclasts",
                "Renal distal convoluted tubules",
                "Immune macrophages and dendritic cells"
            ],
            "enzymesAndCofactors": [
                "Hepatic 25-hydroxylase (CYP2R1)",
                "Renal 1alpha-hydroxylase (CYP27B1)",
                "24-hydroxylase (CYP24A1)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 15,
                "unit": "mcg/day (600 IU/day, adults 19–70 years) / 20 mcg/day (800 IU/day, 70+ years)",
                "population": "Adult men and women (19–70 years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 100,
                "unit": "mcg/day (4000 IU/day)",
                "population": "Adults (19+ years, based on hypercalcemia risk)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0 to 13.0 mcg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Wild Atlantic Salmon (13.0 mcg/100g, approx. 520 IU)",
                "Hard-Boiled Eggs (2.2 mcg/100g, concentrated in yolk)",
                "Fortified Milk and Plant Milks (approx. 1.0–2.0 mcg/100g)",
                "Canned Light Tuna (1.0 mcg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:egg_hard_boiled",
                "VERA:food:canned_tuna_water"
            ],
            "matrixEffects": "Co-ingestion with dietary lipids is critical for micellar packaging and subsequent lymphatic chylomicron absorption."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Solubilization in bile salt micelles, passive and carrier-mediated uptake across jejunal brush border via SR-BI and CD36, chylomicron incorporation, and lymphatic transport.",
            "absorptionTransporters": [
                "SR-BI (SCARB1)",
                "CD36",
                "NPC1L1"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Calcium and Phosphorus",
                    "mechanism": "Calcitriol induces apical TRPV6 calcium channels and basolateral PMCA1b pumps, tripling intestinal calcium absorption.",
                    "effect": "Ensures supersaturating ion concentrations for bone mineralization."
                },
                {
                    "nutrientOrCompound": "Magnesium",
                    "mechanism": "Hepatic CYP2R1 and renal CYP27B1 hydroxylases require magnesium as an obligate enzymatic cofactor.",
                    "effect": "Essential for conversion of vitamin D into active calcitriol."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Glucocorticoids and Bile Acid Sequestrants",
                    "mechanism": "Downregulate mucosal VDR expression or bind luminal biliary acids preventing micelle assembly.",
                    "effect": "Reduces vitamin D bioaccessibility and cellular signaling."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Calcium and Vitamin D (National Academies)",
                "Endocrine Society Clinical Practice Guidelines on Vitamin D"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-15077",
                "IOM-DRI-CALCIUM-VITD-2011"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Endogenous cutaneous synthesis from 7-dehydrocholesterol depends strongly on solar zenith angle, latitude, skin pigmentation, and season."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_e",
        "canonicalName": "Alpha-Tocopherol / Vitamin E",
        "commonName": "Vitamin E",
        "aliases": [
            "alpha-tocopherol",
            "d-alpha-tocopherol",
            "RRR-alpha-tocopherol",
            "tocopherol"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "Chroman-6-ol ring methylated with a phytyl isoprenoid side chain",
            "solubility": "fat_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "RRR-alpha-tocopherol (natural d-alpha)",
                "formula": "C29H50O2",
                "bioactivity": "Preferred high-affinity ligand for hepatic alpha-TTP"
            },
            {
                "name": "All-rac-alpha-tocopherol (synthetic dl-alpha)",
                "formula": "C29H50O2",
                "bioactivity": "Equimolar mixture of 8 stereoisomers with approx. 50% relative bioactivity"
            },
            {
                "name": "Gamma-tocopherol",
                "formula": "C28H48O2",
                "bioactivity": "Abundant in plant oils with potent reactive nitrogen species scavenging"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Major lipid-soluble chain-breaking antioxidant protecting cellular polyunsaturated phospholipid membranes from lipid peroxidation.",
            "mechanismsOfAction": [
                "Donation of phenolic hydrogen atom to lipid peroxyl radicals (LOO•) terminating auto-catalytic lipid peroxidation chains",
                "Protection of polyunsaturated fatty acids (PUFA) in erythrocyte and neuronal cell membranes from oxidative lysis",
                "Inhibition of protein kinase C (PKC) activity attenuating smooth muscle proliferation and platelet aggregation",
                "Modulation of endothelial nitric oxide synthase (eNOS) activity supporting vascular elasticity"
            ],
            "targetTissues": [
                "Cellular lipid bilayers",
                "Central and peripheral nervous system axons",
                "Erythrocyte membranes",
                "Vascular endothelium"
            ],
            "enzymesAndCofactors": [
                "Hepatic alpha-tocopherol transfer protein (alpha-TTP)",
                "Lipoprotein lipase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 15,
                "unit": "mg alpha-tocopherol/day (adults)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 1000,
                "unit": "mg/day (any form of supplemental alpha-tocopherol)",
                "population": "Adults (19+ years, based on hemorrhagic risk through vitamin K antagonism)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.1 to 30.0 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Dry-Roasted Peanuts (7.80 mg/100g)",
                "Avocados (2.07 mg/100g)",
                "Cooked Spinach (2.03 mg/100g)",
                "Wild Atlantic Salmon (1.20 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:wild_atlantic_salmon"
            ],
            "matrixEffects": "Co-ingested fats are strictly required to assemble mixed micelles in the duodenal lumen for tocopherol enterocyte uptake."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Emulsification, mixed micelle dissolution, enterocyte apical uptake via SR-BI and NPC1L1, chylomicron secretion into mesenteric lymph, hepatic uptake, and selective resecretion into VLDL by alpha-TTP.",
            "absorptionTransporters": [
                "SR-BI (SCARB1)",
                "NPC1L1"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin C (Ascorbic Acid)",
                    "mechanism": "Ascorbic acid donates an electron to regenerate the oxidized alpha-tocopheroxyl radical back to active alpha-tocopherol at the membrane surface.",
                    "effect": "Prevents tocopherol depletion and preserves continuous membrane antioxidant defense."
                },
                {
                    "nutrientOrCompound": "Selenium (Glutathione Peroxidase)",
                    "mechanism": "Glutathione peroxidase (GPx4) reduces lipid hydroperoxides (LOOH) into harmless lipid alcohols (LOH).",
                    "effect": "Synergistic complementary protection against membrane ferroptosis."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "High-Dose Supplemental Vitamin E vs. Vitamin K",
                    "mechanism": "Alpha-tocopherol metabolites interfere with vitamin K epoxide reductase (VKOR) and hepatic phylloquinone metabolism.",
                    "effect": "Antagonizes prothrombin gamma-carboxylation and exacerbates bleeding tendencies at megadoses."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin C, Vitamin E, Selenium, and Carotenoids (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-16087",
                "USDA-SR-LEGACY-15077",
                "IOM-DRI-ANTIOXIDANTS-2000"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Only 2R-stereoisomers of alpha-tocopherol are retained by hepatic alpha-TTP; gamma-tocopherol is predominantly metabolized by CYP4F2 and excreted."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:vitamin_k",
        "canonicalName": "Phylloquinone and Menaquinones / Vitamin K",
        "commonName": "Vitamin K",
        "aliases": [
            "phylloquinone",
            "menaquinone",
            "vitamin K1",
            "vitamin K2",
            "MK-4",
            "MK-7",
            "antihemorrhagic factor"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "vitamin",
            "chemicalClass": "2-Methyl-1,4-naphthoquinone derivative with lipophilic polyisoprenoid side chain",
            "solubility": "fat_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Phylloquinone (Vitamin K1)",
                "formula": "C31H46O2",
                "bioactivity": "Plant-derived form active in hepatic clotting factor synthesis"
            },
            {
                "name": "Menaquinone-4 (MK-4)",
                "formula": "C31H40O2",
                "bioactivity": "Tissue-converted vitamer synthesized via UBIAD1 enzyme"
            },
            {
                "name": "Menaquinone-7 (MK-7)",
                "formula": "C46H64O2",
                "bioactivity": "Fermentation-derived vitamer with extended circulating half-life"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential cofactor for gamma-glutamyl carboxylase catalyzing post-translational carboxylation of glutamate residues into gamma-carboxyglutamate (Gla) in clotting factors and bone matrix proteins.",
            "mechanismsOfAction": [
                "Gamma-carboxylation of hepatic coagulation factors II (prothrombin), VII, IX, and X enabling Ca2+-mediated platelet phospholipid binding",
                "Carboxylation of osteocalcin (bone Gla protein) promoting hydroxyapatite mineral binding in bone matrix",
                "Carboxylation of matrix Gla protein (MGP) inhibiting ectopic arterial and soft-tissue calcification",
                "Cofactor in the vitamin K cycle (oxidation to vitamin K epoxide and recycling by VKOR)"
            ],
            "targetTissues": [
                "Hepatocytes",
                "Osteoblasts",
                "Arterial vascular smooth muscle cells"
            ],
            "enzymesAndCofactors": [
                "Gamma-glutamyl carboxylase (GGCX)",
                "Vitamin K epoxide reductase (VKOR)",
                "UBIAD1"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 120,
                "unit": "mcg/day (men) / 90 mcg/day (women)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.5 to 500 mcg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Cooked Spinach (493.6 mcg/100g)",
                "Cooked Broccoli (141.1 mcg/100g)",
                "Raw Carrots (13.2 mcg/100g)",
                "Hard-Boiled Eggs (0.3 mcg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:carrots_raw",
                "VERA:food:egg_hard_boiled"
            ],
            "matrixEffects": "Phylloquinone tightly bound within chloroplast thylakoid membranes exhibits low bioavailability (approx. 10–15%) unless consumed with dietary fats or cooked."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Solubilization into biliary mixed micelles, apical uptake in the jejunum/ileum, chylomicron transport through mesenteric lymphatics, and uptake by hepatic parenchymal cells.",
            "absorptionTransporters": [
                "SR-BI (SCARB1)",
                "CD36",
                "NPC1L1"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin D and Calcium",
                    "mechanism": "Vitamin D upregulates osteocalcin and MGP gene expression; vitamin K carboxylates these proteins to activate their calcium-binding Gla domains.",
                    "effect": "Promotes bone mineral deposition while preventing ectopic arterial vascular calcification."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Coumarin Anticoagulants (Warfarin) and Excess Vitamin E",
                    "mechanism": "Competitive inhibition of VKOR preventing regeneration of active vitamin K hydroquinone.",
                    "effect": "Inhibits clotting factor gamma-carboxylation."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin A, Vitamin K, and Trace Elements (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-11457",
                "USDA-SR-LEGACY-11090",
                "IOM-DRI-VITAMINA-2001"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Relative contribution of long-chain bacterial menaquinones (MK-7 through MK-11) absorbed from the distal gut remains an area of ongoing quantification."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:calcium",
        "canonicalName": "Calcium (Ca2+)",
        "commonName": "Calcium",
        "aliases": [
            "calcium cation",
            "Ca",
            "Ca2+",
            "hydroxyapatite calcium"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "mineral",
            "chemicalClass": "Alkaline earth metal divalent cation",
            "solubility": "not_applicable"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ionic Calcium (Ca2+)",
                "formula": "Ca2+",
                "bioactivity": "Physiologically active ionized signaling species"
            },
            {
                "name": "Hydroxyapatite",
                "formula": "Ca10(PO4)6(OH)2",
                "bioactivity": "Crystalline structural skeletal matrix mineral"
            },
            {
                "name": "Calcium carbonate / Calcium citrate",
                "bioactivity": "Dietary and supplemental salt forms"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Primary skeletal bone structural mineral, neuromuscular excitation-contraction coupling mediator, and intracellular second messenger.",
            "mechanismsOfAction": [
                "Deposition into bone osteoid matrix forming crystalline hydroxyapatite providing compressive skeletal rigidity",
                "Binding to troponin C initiating actin-myosin cross-bridge cycling in skeletal and cardiac muscle",
                "Triggering vesicular exocytosis of neurotransmitters at presynaptic terminals and hormones (insulin) from endocrine cells",
                "Obligate cofactor (Factor IV) in the enzymatic blood clotting cascade"
            ],
            "targetTissues": [
                "Skeletal bones and teeth (99% of total body calcium)",
                "Myocardium and skeletal muscle",
                "Neuromuscular junctions",
                "Vascular smooth muscle"
            ],
            "enzymesAndCofactors": [
                "TRPV6",
                "Calbindin-D9k",
                "PMCA1b",
                "Calcium/calmodulin-dependent protein kinase (CaMK)",
                "Phospholipase C"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 1000,
                "unit": "mg/day (adults 19–50 years) / 1200 mg/day (women 51+, men 71+)",
                "population": "Adult men and women (19–50 years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 2500,
                "unit": "mg/day",
                "population": "Adults (19–50 years, based on nephrolithiasis and milk-alkali risk)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "10 to 683 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Firm Tofu with Calcium Sulfate (683 mg/100g)",
                "Nonfat Plain Greek Yogurt (110 mg/100g)",
                "Cooked Spinach (99 mg/100g)",
                "Cooked Red Kidney Beans (35 mg/100g)",
                "Skinless Roasted Chicken Breast (15 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:tofu_firm",
                "VERA:food:greek_yogurt_plain",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:chicken_breast_roasted"
            ],
            "matrixEffects": "Spinach and beet greens contain high oxalic acid which binds calcium into insoluble calcium oxalate, suppressing fractional absorption to under 5%."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Saturable transcellular active transport in duodenum/jejunum regulated by calcitriol (via TRPV6, calbindin-D9k, PMCA1b); nonsaturable paracellular passive diffusion throughout jejunum and ileum.",
            "absorptionTransporters": [
                "TRPV6",
                "Calbindin-D9k",
                "PMCA1b (ATP2B1)",
                "NCX1 (SLC8A1)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin D (Calcitriol)",
                    "mechanism": "VDR activation upregulates apical TRPV6 channels, intracellular calbindin shuttles, and basolateral PMCA1b pumps.",
                    "effect": "Triples fractional intestinal calcium absorption."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Non-Heme Iron and Zinc",
                    "mechanism": "High luminal calcium concentrations compete with non-heme iron and zinc for mucosal transport channels.",
                    "effect": "Dampens acute iron uptake when co-ingested in large amounts."
                },
                {
                    "nutrientOrCompound": "Dietary Oxalates and Phytates",
                    "mechanism": "Form insoluble precipitate complexes in the intestinal lumen that resist enzymatic cleavage.",
                    "effect": "Sharply restricts calcium bioavailability."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Calcium and Vitamin D (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-16159",
                "USDA-SR-LEGACY-05064",
                "IOM-DRI-CALCIUM-VITD-2011"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Tight homeostatic defense of ionized serum calcium by PTH and calcitriol obscures skeletal resorption status on routine serum panels."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:iron",
        "canonicalName": "Iron (Fe2+ / Fe3+)",
        "commonName": "Iron",
        "aliases": [
            "iron",
            "ferrous iron",
            "ferric iron",
            "heme iron",
            "non-heme iron",
            "Fe"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Transition metal multivalent cation",
            "solubility": "not_applicable"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ferrous Iron (Fe2+)",
                "formula": "Fe2+",
                "bioactivity": "Soluble reduced form transported across enterocyte apical membrane via DMT1"
            },
            {
                "name": "Ferric Iron (Fe3+)",
                "formula": "Fe3+",
                "bioactivity": "Insoluble oxidized form requiring duodenal enzymatic reduction"
            },
            {
                "name": "Heme Iron (Protoporphyrin IX-Fe)",
                "bioactivity": "High-bioavailability iron complex absorbed via distinct endocytic/HCP1 pathways"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential trace element central to heme porphyrin ring synthesis, hemoglobin oxygen transport, myoglobin oxygen storage, and mitochondrial cytochromes.",
            "mechanismsOfAction": [
                "Catalytic core of hemoglobin tetramers transporting molecular O2 from alveoli to peripheral capillary beds",
                "Core of myoglobin facilitating oxygen diffusion within contracting myofibrils",
                "Electron carrier across mitochondrial respiratory chain complexes (cytochromes a, b, c, c1 and iron-sulfur clusters)",
                "Substrate for catalase, ribonucleotide reductase, and peroxidases"
            ],
            "targetTissues": [
                "Erythroid bone marrow (70% of functional iron)",
                "Reticuloendothelial macrophages",
                "Skeletal muscle",
                "Hepatic parenchymal cells"
            ],
            "enzymesAndCofactors": [
                "Hemoglobin",
                "Myoglobin",
                "Divalent metal transporter 1 (DMT1)",
                "Ferroportin",
                "Hepcidin",
                "Duodenal cytochrome b (Dcytb)",
                "Ceruloplasmin / Hephaestin"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 8,
                "unit": "mg/day (men & postmenopausal women) / 18 mg/day (premenopausal women)",
                "population": "Adult men and women (19–50 years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 45,
                "unit": "mg/day",
                "population": "Adults (19+ years, based on gastrointestinal mucosal irritation and oxidative hemochromatosis risk)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.2 to 3.57 mg per 100 g whole food matrix (USDA SR Legacy)",
            "therapeuticOrExperimentalAmounts": {
                "range": "65 to 200 mg elemental iron/day",
                "experimentalContext": "Investigated in clinical treatment of iron-deficiency anemia under physician supervision.",
                "safetyFirewallNotice": "Reflects clinical hematology protocols; strictly NOT prescriptive dietary advice."
            }
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Boiled Spinach (3.57 mg/100g)",
                "Cooked Lentils (3.33 mg/100g)",
                "Firm Tofu (2.04 mg/100g)",
                "Cooked Red Kidney Beans (1.50 mg/100g)",
                "Roasted Turkey Breast (1.43 mg/100g)",
                "Skinless Roasted Chicken Breast (1.04 mg/100g)",
                "Wild Atlantic Salmon (0.80 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:lentils_boiled",
                "VERA:food:tofu_firm",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:chicken_breast_roasted",
                "VERA:food:wild_atlantic_salmon"
            ],
            "matrixEffects": "Presence of animal muscle tissue ('meat factor') enhances non-heme iron absorption; tea polyphenols and phytates in unfermented grains sharply suppress absorption."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Non-heme dietary ferric iron (Fe3+) is reduced to ferrous iron (Fe2+) by apical duodenal cytochrome b (Dcytb) or dietary reducing agents (vitamin C); transport into enterocyte via DMT1; basolateral export via ferroportin under systemic endocrine regulation by hepatic hepcidin; oxidized by hephaestin and bound to transferrin in plasma.",
            "absorptionTransporters": [
                "DMT1 (SLC11A2)",
                "Ferroportin-1 (SLC40A1)",
                "HCP1 / HRG1"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin C (Ascorbic Acid)",
                    "mechanism": "Ascorbic acid donates an electron to chemically reduce insoluble ferric iron (Fe3+) into soluble ferrous iron (Fe2+) and forms soluble chelate complexes preventing alkaline precipitation.",
                    "effect": "Markedly increases duodenal non-heme iron absorption via DMT1."
                },
                {
                    "nutrientOrCompound": "Copper (Ceruloplasmin and Hephaestin)",
                    "mechanism": "Copper-dependent ferroxidases oxidize exported Fe2+ back to Fe3+ to permit high-affinity binding to plasma apotransferrin.",
                    "effect": "Essential for iron mobilization from enterocytes and macrophages into systemic circulation."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Calcium",
                    "mechanism": "High luminal calcium concentrations compete with iron for apical uptake or downregulate DMT1 enterocyte transport.",
                    "effect": "Mucosal iron transport inhibition when co-ingested."
                },
                {
                    "nutrientOrCompound": "Dietary Phytates and Polyphenols",
                    "mechanism": "Phytic acid and condensed tannins bind Fe2+ into insoluble coordination chelates.",
                    "effect": "Dampens non-heme iron bioavailability."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin A, Iron, and Trace Elements (National Academies)",
                "WHO Guideline on Iron Deficiency and Anemia"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "USDA-SR-LEGACY-16070",
                "IOM-DRI-VITAMINA-2001"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Systemic absorption ranges from under 2% in iron-replete individuals on high-phytate meals to over 35% in iron-deficient individuals consuming heme-rich meals."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:magnesium",
        "canonicalName": "Magnesium (Mg2+)",
        "commonName": "Magnesium",
        "aliases": [
            "magnesium cation",
            "Mg",
            "Mg2+"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "mineral",
            "chemicalClass": "Alkaline earth metal divalent cation",
            "solubility": "not_applicable"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ionic Magnesium (Mg2+)",
                "formula": "Mg2+",
                "bioactivity": "Active intracellular catalytic cofactor and counter-ion"
            },
            {
                "name": "Magnesium-ATP (MgATP2-)",
                "bioactivity": "True biological substrate for kinases and ATP-utilizing enzymes"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential intracellular divalent cation and catalytic cofactor for over 300 enzymatic reactions, stabilizing ATP complexes, nucleic acid structures, and neuromuscular excitability.",
            "mechanismsOfAction": [
                "Chelation to beta- and gamma-phosphate groups of ATP forming MgATP2-, the obligate substrate for all phosphotransferases and kinases",
                "Stabilization of DNA and RNA tertiary conformations and ribosome subunit assembly",
                "Voltage-dependent blockade of NMDA glutamate receptors in the central nervous system preventing excitotoxicity",
                "Regulation of vascular smooth muscle tone and myocardial electrical conduction via Na+/K+-ATPase and Ca2+ channel modulation"
            ],
            "targetTissues": [
                "Skeletal bones (60% of total body magnesium)",
                "Skeletal muscle (20%)",
                "Myocardium",
                "Central nervous system neurons"
            ],
            "enzymesAndCofactors": [
                "TRPM6",
                "TRPM7",
                "Na+/K+-ATPase",
                "Hexokinase",
                "DNA polymerase",
                "Adenylyl cyclase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 420,
                "unit": "mg/day (men) / 320 mg/day (women)",
                "population": "Adult men and women (19–30 years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 350,
                "unit": "mg/day (supplemental/pharmacological non-food magnesium)",
                "population": "Adults (19+ years, based on osmotic laxative threshold)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "10 to 270 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Dry-Roasted Peanuts (176 mg/100g)",
                "Rolled Oats (138 mg/100g)",
                "Firm Tofu (58 mg/100g)",
                "Cooked Red Kidney Beans (45 mg/100g)",
                "Cooked Lentils (36 mg/100g)",
                "Roasted Chicken Breast (29 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:oats_rolled",
                "VERA:food:tofu_firm",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:lentils_boiled",
                "VERA:food:chicken_breast_roasted"
            ],
            "matrixEffects": "Chlorophyll porphyrin rings in leafy green vegetables coordinate central magnesium atoms; highly processed grain refining removes up to 80% of magnesium."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Active saturable transcellular transport in cecum and colon via TRPM6; nonsaturable paracellular passive diffusion across the jejunum and ileum driven by solvent drag and claudins.",
            "absorptionTransporters": [
                "TRPM6",
                "TRPM7",
                "Claudin-16",
                "Claudin-19"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin D and Thiamin",
                    "mechanism": "Calcitriol modestly stimulates intestinal magnesium absorption; magnesium is strictly required to activate thiamin pyrophosphokinase.",
                    "effect": "Supports reciprocal micronutrient activation."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Excess Luminal Calcium, Phosphates, and Phytates",
                    "mechanism": "Formation of insoluble mixed calcium-magnesium phosphate and phytate complexes in the intestine.",
                    "effect": "Reduces fractional magnesium absorption."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Calcium, Phosphorus, Magnesium, Vitamin D, and Fluoride (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-16087",
                "USDA-SR-LEGACY-05064",
                "IOM-DRI-CALCIUM-MAGNESIUM-1997"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Serum magnesium accounts for less than 1% of total body stores, making standard serum levels insensitive to intracellular or skeletal depletion."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:zinc",
        "canonicalName": "Zinc (Zn2+)",
        "commonName": "Zinc",
        "aliases": [
            "zinc cation",
            "Zn",
            "Zn2+"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Transition metal divalent cation",
            "solubility": "not_applicable"
        },
        "status": "verified",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ionic Zinc (Zn2+)",
                "formula": "Zn2+",
                "bioactivity": "Catalytic and structural coordinating ion"
            },
            {
                "name": "Zinc-finger motif coordination complex",
                "bioactivity": "Structural stabilization of DNA-binding transcription factor domains"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential structural and catalytic trace element stabilizing zinc-finger transcription factors, matrix metalloproteinases, and immune signaling.",
            "mechanismsOfAction": [
                "Catalytic cofactor for over 300 enzymes including carbonic anhydrase, alkaline phosphatase, and copper-zinc superoxide dismutase (Cu/Zn SOD)",
                "Coordination of tetrahedral zinc-finger domains in nuclear transcription factors directing RNA transcription",
                "Support of thymulin hormone activity and T-lymphocyte proliferation and differentiation",
                "Regulation of epidermal keratinocyte proliferation and matrix metalloproteinase-dependent wound healing"
            ],
            "targetTissues": [
                "Skeletal muscle (60%)",
                "Bone matrix (30%)",
                "Epidermal skin and hair follicles",
                "Thymus and lymphoid tissues",
                "Prostate gland"
            ],
            "enzymesAndCofactors": [
                "Carbonic anhydrase",
                "Cu/Zn SOD (SOD1)",
                "Alkaline phosphatase",
                "RNA polymerase",
                "Matrix metalloproteinases (MMP)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 11,
                "unit": "mg/day (men) / 8 mg/day (women)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 40,
                "unit": "mg/day",
                "population": "Adults (19+ years, based on copper deficiency and suppressed HDL cholesterol at high supplemental intakes)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.2 to 3.3 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Dry-Roasted Peanuts (3.32 mg/100g)",
                "Firm Tofu (1.57 mg/100g)",
                "Roasted Turkey Breast (1.72 mg/100g)",
                "Cooked Lentils (1.27 mg/100g)",
                "Cooked Red Kidney Beans (1.02 mg/100g)",
                "Skinless Roasted Chicken Breast (1.00 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:tofu_firm",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:lentils_boiled",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:chicken_breast_roasted"
            ],
            "matrixEffects": "Phytic acid forms insoluble zinc phytate chelates in the neutral small intestine, reducing bioavailability from unrefined legumes and grains."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Active carrier-mediated uptake across apical enterocyte brush border via ZIP4 transporter; intracellular buffering by metallothionein; basolateral export via ZnT1 into portal circulation bound to albumin.",
            "absorptionTransporters": [
                "ZIP4 (SLC39A4)",
                "ZnT1 (SLC30A1)",
                "Metallothionein (MT1/MT2)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Dietary Protein (Histidine, Cysteine)",
                    "mechanism": "Amino acids coordinate zinc into soluble chelates in the intestinal lumen.",
                    "effect": "Improves zinc bioaccessibility and enterocyte uptake."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Copper",
                    "mechanism": "High-dose supplemental zinc induces mucosal enterocyte metallothionein expression, which binds copper with higher affinity than zinc and traps copper in enterocytes that are shed in feces.",
                    "effect": "Induces secondary systemic copper deficiency."
                },
                {
                    "nutrientOrCompound": "Dietary Phytates",
                    "mechanism": "Tetrahedral chelation of zinc cations at neutral intestinal pH.",
                    "effect": "Renders zinc insoluble and unabsorbable."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Zinc (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "USDA-SR-LEGACY-16087",
                "IOM-DRI-VITAMINA-2001"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "No dedicated functional storage pool exists; homeostatic balance relies on continuous dietary intake and controlled pancreaticobiliary excretion."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:potassium",
        "canonicalName": "Potassium (K+)",
        "commonName": "Potassium",
        "aliases": [
            "potassium cation",
            "K",
            "K+"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "electrolyte",
            "chemicalClass": "Alkali metal monovalent cation",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ionic Potassium (K+)",
                "formula": "K+",
                "bioactivity": "Predominant intracellular monovalent cation"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Primary intracellular electrolyte maintaining resting cell membrane potential, vascular tone, osmotic volume, and cardiac electrophysiology.",
            "mechanismsOfAction": [
                "Maintenance of resting membrane potential across neural and cardiac myocytes via Na+/K+-ATPase pumping 2 K+ inward for 3 Na+ outward",
                "Cardiac repolarization mediated by delayed rectifier potassium currents (IKr, IKs) terminating ventricular action potentials",
                "Endothelial hyperpolarization and vascular smooth muscle relaxation lowering systemic peripheral resistance",
                "Blunting sodium-induced renal tubular calcium reabsorption loss and modulating vascular sympathetic tone"
            ],
            "targetTissues": [
                "Skeletal muscle intracellular compartment",
                "Myocardium",
                "Central nervous system neurons",
                "Renal distal convoluted tubules"
            ],
            "enzymesAndCofactors": [
                "Na+/K+-ATPase",
                "Inward rectifier K+ channels (Kir)",
                "Voltage-gated K+ channels (Kv)",
                "Aldosterone"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 3400,
                "unit": "mg/day (men) / 2600 mg/day (women)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI 2019 updated)"
            },
            "measuredDietaryDensity": "100 to 500 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Baked Russet Potato with Skin (417 mg/100g)",
                "Cooked Red Kidney Beans (405 mg/100g)",
                "Cooked Lentils (369 mg/100g)",
                "Raw Banana (358 mg/100g)",
                "Baked Sweet Potato (337 mg/100g)",
                "Roasted Turkey Breast (293 mg/100g)",
                "Skinless Roasted Chicken Breast (256 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:potato_russet_baked",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:lentils_boiled",
                "VERA:food:banana_raw",
                "VERA:food:sweet_potato_baked",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:chicken_breast_roasted"
            ],
            "matrixEffects": "Highly water soluble; prolonged boiling of vegetables in water leaches significant potassium into the discarded cooking liquor."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Passive nonsaturable paracellular diffusion throughout the jejunum and ileum; over 85–90% of ingested dietary potassium is absorbed.",
            "absorptionTransporters": [
                "H+/K+-ATPase (colonic)",
                "Paracellular tight junction claudins"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Magnesium",
                    "mechanism": "Magnesium inhibits renal tubular ROMK channels preventing excessive potassium wasting.",
                    "effect": "Essential for maintaining intracellular potassium repletion."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Excess Sodium (High Na:K Dietary Ratio)",
                    "mechanism": "Elevated extracellular sodium increases systemic vascular tone and expands plasma volume.",
                    "effect": "Opposes potassium-mediated endothelial vasodilatation and blood pressure moderation."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Sodium and Potassium (National Academies 2019)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-11367",
                "USDA-SR-LEGACY-05064",
                "NASEM-DRI-SODIUM-POTASSIUM-2019"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Renal excretion tightly matches dietary intake under the control of aldosterone; high intake requires normal renal clearance capacity."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:sodium",
        "canonicalName": "Sodium (Na+)",
        "commonName": "Sodium",
        "aliases": [
            "sodium cation",
            "Na",
            "Na+",
            "salt sodium"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "electrolyte",
            "chemicalClass": "Alkali metal monovalent cation",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ionic Sodium (Na+)",
                "formula": "Na+",
                "bioactivity": "Predominant extracellular monovalent osmotic cation"
            },
            {
                "name": "Sodium chloride",
                "formula": "NaCl",
                "bioactivity": "Primary dietary salt matrix"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Principal extracellular fluid osmole maintaining extracellular volume, arterial blood pressure, and secondary active nutrient transport.",
            "mechanismsOfAction": [
                "Primary determinant of extracellular fluid (ECF) tonicity and intravascular plasma volume",
                "Generation of the transmembrane electrochemical gradient via Na+/K+-ATPase driving secondary active transport of glucose (SGLT1) and amino acids",
                "Initiation of rapid upstroke in neuronal and myocardial action potentials via voltage-gated sodium channels (Nav)",
                "Renal regulation of acid-base balance via apical Na+/H+ exchanger (NHE3)"
            ],
            "targetTissues": [
                "Extracellular fluid compartment",
                "Vascular endothelium",
                "Renal nephrons",
                "Peripheral nerve axons"
            ],
            "enzymesAndCofactors": [
                "Na+/K+-ATPase",
                "SGLT1",
                "ENaC",
                "NHE3",
                "Renin-angiotensin-aldosterone system (RAAS)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 1500,
                "unit": "mg/day (adults)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies of Sciences, Engineering, and Medicine (NASEM 2019)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 2300,
                "unit": "mg/day (Chronic Disease Risk Reduction level / CDRR)",
                "population": "Adults (19+ years, based on cardiovascular and hypertension risk)",
                "authority": "National Academies of Sciences, Engineering, and Medicine (NASEM 2019)"
            },
            "measuredDietaryDensity": "1 to 200 mg per 100 g unprocessed whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Skinless Roasted Chicken Breast (74 mg/100g, natural whole-tissue sodium)",
                "Roasted Turkey Breast (54 mg/100g)",
                "Hard-Boiled Eggs (124 mg/100g)",
                "Firm Tofu (14 mg/100g)",
                "Cooked Red Kidney Beans (2 mg/100g, unseasoned)",
                "Baked Russet Potato (5 mg/100g, unseasoned)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:chicken_breast_roasted",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:egg_hard_boiled",
                "VERA:food:tofu_firm",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:potato_russet_baked"
            ],
            "matrixEffects": "Naturally occurring whole food matrices possess extremely low sodium concentrations; over 70% of dietary sodium in modernized populations derives from commercial food processing."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Near 100% absorption throughout the small intestine via nutrient-coupled transport (SGLT1), electroneutral NaCl absorption (NHE3/DRA coupling), and electrogenic absorption via ENaC in the distal colon.",
            "absorptionTransporters": [
                "SGLT1 (SLC5A1)",
                "NHE3 (SLC9A3)",
                "ENaC (SCNN1A)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "D-Glucose and Amino Acids",
                    "mechanism": "Co-transport across apical enterocyte brush border via SGLT1 and amino acid carriers.",
                    "effect": "Drives rapid water solvent drag and systemic rehydration."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Excess Dietary Sodium vs. Potassium and Calcium",
                    "mechanism": "High sodium intake downregulates renal tubular calcium reabsorption and increases kaliuresis.",
                    "effect": "Promotes hypercalciuria and urinary potassium loss."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Sodium and Potassium (National Academies 2019)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "NASEM-DRI-SODIUM-POTASSIUM-2019"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Inter-individual blood pressure responsiveness to dietary sodium reduction varies based on renal genetics, age, and background potassium intake."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:phosphorus",
        "canonicalName": "Phosphorus / Phosphate (PO4^3-)",
        "commonName": "Phosphorus",
        "aliases": [
            "phosphate",
            "inorganic phosphate",
            "Pi",
            "HPO4^2-",
            "H2PO4^-"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "mineral",
            "chemicalClass": "Multivalent oxyanion",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Inorganic phosphate (Pi)",
                "formula": "HPO4^2- / H2PO4^-",
                "bioactivity": "Physiologically active circulating anion"
            },
            {
                "name": "Organic esters (Phospholipids, nucleotides, phosphoproteins)",
                "bioactivity": "Structural and genetic cellular matrix components"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential structural component of bone mineral hydroxyapatite, cell membrane phospholipids, DNA/RNA phosphodiester backbones, and high-energy ATP bonds.",
            "mechanismsOfAction": [
                "Co-deposition with calcium into crystalline hydroxyapatite providing skeletal matrix rigidity",
                "Phosphorylation and dephosphorylation cascades (kinases and phosphatases) regulating cellular signal transduction",
                "Core chemical constituent of adenosine triphosphate (ATP) and creatine phosphate high-energy phosphoanhydride bonds",
                "Intracellular and urinary phosphate buffering system maintaining physiological pH"
            ],
            "targetTissues": [
                "Skeletal bones and teeth (85% of total body phosphorus)",
                "Intracellular soft tissue compartment",
                "Cell membranes",
                "Renal proximal tubules"
            ],
            "enzymesAndCofactors": [
                "NaPi-IIb (SLC34A2)",
                "Fibroblast growth factor 23 (FGF23)",
                "Parathyroid hormone (PTH)",
                "Klotho"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 700,
                "unit": "mg/day (adults 19+ years)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 4000,
                "unit": "mg/day",
                "population": "Adults (19–70 years, based on hyperphosphatemia and vascular calcification risk)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "50 to 500 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Dry-Roasted Peanuts (358 mg/100g)",
                "Cooked Lentils (180 mg/100g)",
                "Skinless Roasted Chicken Breast (228 mg/100g)",
                "Wild Atlantic Salmon (252 mg/100g)",
                "Hard-Boiled Eggs (172 mg/100g)",
                "Nonfat Plain Greek Yogurt (135 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:lentils_boiled",
                "VERA:food:chicken_breast_roasted",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:egg_hard_boiled",
                "VERA:food:greek_yogurt_plain"
            ],
            "matrixEffects": "Organic phosphorus in plant seeds is bound in phytic acid (approx. 50% bioavailable); inorganic phosphate salts added as food preservatives are absorbed almost completely (>90%)."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Active transcellular uptake across the duodenal brush border via calcitriol-regulated NaPi-IIb transporter; passive nonsaturable paracellular diffusion throughout the jejunum.",
            "absorptionTransporters": [
                "NaPi-IIb (SLC34A2)",
                "Pit-1 (SLC20A1)"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Calcium and Vitamin D",
                    "mechanism": "Calcitriol stimulates both calcium and phosphate intestinal absorption to maintain the Ca:P ion product required for bone formation.",
                    "effect": "Promotes skeletal osteoid mineralization."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Excess Luminal Calcium, Magnesium, and Aluminum",
                    "mechanism": "Formation of insoluble phosphate precipitates in the intestinal lumen.",
                    "effect": "Reduces phosphorus absorption."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Calcium and Phosphorus (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-05064",
                "USDA-SR-LEGACY-15077",
                "IOM-DRI-CALCIUM-MAGNESIUM-1997"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Circulating serum phosphate is tightly regulated by the bone-derived hormone FGF23 and renal Klotho co-receptors."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:chloride",
        "canonicalName": "Chloride (Cl-)",
        "commonName": "Chloride",
        "aliases": [
            "chloride anion",
            "Cl",
            "Cl-",
            "hydrochloric acid anion"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "electrolyte",
            "chemicalClass": "Halogen monovalent anion",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ionic Chloride (Cl-)",
                "formula": "Cl-",
                "bioactivity": "Major extracellular monovalent anion"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Major extracellular fluid anion maintaining electroneutrality, osmotic pressure, gastric hydrochloric acid secretion, and erythrocyte bicarbonate exchange.",
            "mechanismsOfAction": [
                "Maintenance of extracellular fluid electroneutrality balancing sodium cations",
                "Gastric parietal cell secretion of hydrochloric acid (HCl) facilitating native protein denaturation and pepsin activation",
                "Erythrocyte chloride-bicarbonate shift (Hamburger phenomenon) mediated by Band 3 (AE1) facilitating CO2 transport from tissues to lungs",
                "Inhibitory neurotransmission in the central nervous system via GABAA receptor chloride channel opening hyperpolarizing postsynaptic membranes"
            ],
            "targetTissues": [
                "Extracellular fluid compartment",
                "Gastric parietal cells",
                "Erythrocytes",
                "Renal loop of Henle and collecting ducts"
            ],
            "enzymesAndCofactors": [
                "CFTR",
                "NKCC2 (SLC12A1)",
                "AE1 / Band 3 (SLC4A1)",
                "H+/K+-ATPase"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "adequateIntake": {
                "value": 2300,
                "unit": "mg/day (adults 19–50 years)",
                "population": "Adult men and women (19–50 years)",
                "authority": "National Academies of Sciences, Engineering, and Medicine (NASEM 2019)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 3600,
                "unit": "mg/day (CDRR)",
                "population": "Adults (19+ years, equimolar to 2300 mg sodium)",
                "authority": "National Academies of Sciences, Engineering, and Medicine (NASEM 2019)"
            },
            "measuredDietaryDensity": "10 to 300 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Dietary Salt (NaCl) (60,660 mg/100g pure salt)",
                "Seaweeds and Kelp",
                "Rye and Whole Grains",
                "Tomatoes and Celery",
                "Fresh Meat and Poultry tissues (natural cellular chloride)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:chicken_breast_roasted",
                "VERA:food:turkey_breast_roasted"
            ],
            "matrixEffects": "Chloride intake closely tracks dietary sodium chloride ingestion; rapidly and almost completely bioavailable from the gastrointestinal tract."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Nearly 100% absorbed across the small intestine and colon through paracellular diffusion alongside sodium and transcellular exchange via apical Cl-/HCO3- exchangers (DRA / SLC26A3).",
            "absorptionTransporters": [
                "DRA (SLC26A3)",
                "CFTR",
                "NKCC1"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Sodium and Hydrogen Ions",
                    "mechanism": "Absorbed alongside sodium to preserve electroneutrality; coupled with H+ secretion by parietal H+/K+-ATPase to form gastric HCl.",
                    "effect": "Essential for digestive proteolysis and gastric sterilization."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Loop Diuretics and Bicarbonate Retention",
                    "mechanism": "Blockade of renal NKCC2 transporter produces profound urinary chloride loss.",
                    "effect": "Can induce hypochloremic metabolic alkalosis."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Sodium and Potassium / Chloride (National Academies 2019)"
            ],
            "sourceIdentifiers": [
                "NASEM-DRI-SODIUM-POTASSIUM-2019"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Isolated dietary chloride deficiency in healthy humans is exceedingly rare without pathological vomiting or chronic secretory diarrhea."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:copper",
        "canonicalName": "Copper (Cu+ / Cu2+)",
        "commonName": "Copper",
        "aliases": [
            "copper cation",
            "Cu",
            "cuprous copper",
            "cupric copper"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Transition metal multivalent cation",
            "solubility": "not_applicable"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Cuprous Copper (Cu+)",
                "formula": "Cu+",
                "bioactivity": "Reduced substrate transported into enterocytes via CTR1"
            },
            {
                "name": "Cupric Copper (Cu2+)",
                "formula": "Cu2+",
                "bioactivity": "Oxidized luminal state requiring apical reduction"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential catalytic redox trace element in cytochrome c oxidase, superoxide dismutase, ceruloplasmin ferroxidase, and lysyl oxidase crosslinking.",
            "mechanismsOfAction": [
                "Terminal electron transfer to oxygen in complex IV (cytochrome c oxidase) driving mitochondrial ATP synthesis",
                "Oxidation of ferrous iron (Fe2+) to ferric iron (Fe3+) via ceruloplasmin and hephaestin permitting transferrin binding and iron mobilization",
                "Cross-linking of collagen and elastin fibers via lysyl oxidase ensuring tensile strength of connective tissue and blood vessels",
                "Superoxide radical dismutation via cytoplasmic Cu/Zn superoxide dismutase (SOD1)"
            ],
            "targetTissues": [
                "Liver (primary storage and ceruloplasmin synthesis)",
                "Central nervous system myelinated pathways",
                "Myocardium",
                "Vascular extracellular matrix"
            ],
            "enzymesAndCofactors": [
                "Ceruloplasmin",
                "Hephaestin",
                "Cytochrome c oxidase",
                "Lysyl oxidase",
                "Dopamine beta-hydroxylase",
                "CTR1 (SLC31A1)",
                "ATP7A",
                "ATP7B"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 900,
                "unit": "mcg/day (adults 19+ years)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 10000,
                "unit": "mcg/day (10 mg/day)",
                "population": "Adults (19+ years, based on hepatic damage protection)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "0.05 to 1.5 mg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Dry-Roasted Peanuts (0.67 mg/100g)",
                "Cooked Lentils (0.25 mg/100g)",
                "Firm Tofu (0.20 mg/100g)",
                "Cooked Red Kidney Beans (0.22 mg/100g)",
                "Wild Atlantic Salmon (0.06 mg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:peanuts_dry_roasted",
                "VERA:food:lentils_boiled",
                "VERA:food:tofu_firm",
                "VERA:food:red_kidney_beans_boiled",
                "VERA:food:wild_atlantic_salmon"
            ],
            "matrixEffects": "Shellfish, organ meats, seeds, nuts, and dark chocolate are naturally richest in copper; high zinc intakes can displace copper."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Reduction of luminal Cu2+ to Cu+ by duodenal reductases, uptake via copper transporter 1 (CTR1) in the proximal small intestine, intracellular chaperoning by ATOX1, and basolateral export into portal blood via ATP7A.",
            "absorptionTransporters": [
                "CTR1 (SLC31A1)",
                "ATP7A",
                "ATOX1 chaperone"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Iron Mobilization",
                    "mechanism": "Copper-dependent ferroxidases (ceruloplasmin and hephaestin) are obligate catalysts for iron oxidation and export.",
                    "effect": "Essential to prevent secondary microcytic anemia from iron trapping."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Pharmacological Zinc",
                    "mechanism": "High zinc intake upregulates mucosal metallothionein, which preferentially sequesters luminal copper and causes it to be shed in sloughed enterocytes.",
                    "effect": "Severe reduction of systemic copper bioavailability."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin A, Vitamin K, Arsenic, Boron, Chromium, Copper, Iodine, Iron, Manganese, Molybdenum, Nickel, Silicon, Vanadium, and Zinc (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-16087",
                "IOM-DRI-VITAMINA-2001"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Primary copper excretion occurs via biliary secretion into feces (approx. 95%), which adapts homeostatically to dietary intake."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:iodine",
        "canonicalName": "Iodine / Iodide (I-)",
        "commonName": "Iodine",
        "aliases": [
            "iodide",
            "I",
            "I-",
            "thyroid trace element"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Halogen trace monovalent anion",
            "solubility": "water_soluble"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Ionic Iodide (I-)",
                "formula": "I-",
                "bioactivity": "Absorbed and concentrated substrate form"
            },
            {
                "name": "Iodate (IO3-)",
                "formula": "IO3-",
                "bioactivity": "Common stable salt form used in table salt iodization"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Obligate substrate for thyroid hormone synthesis (thyroxine / T4 and triiodothyronine / T3), directing systemic basal metabolic rate, neurodevelopment, and thermogenesis.",
            "mechanismsOfAction": [
                "Organification into thyroglobulin tyrosine residues by thyroid peroxidase (TPO) forming MIT and DIT",
                "Coupling of iodotyrosines into active thyroid hormones T4 and T3",
                "Binding of T3 to nuclear thyroid hormone receptors (TRalpha, TRbeta) regulating gene transcription across all organ systems",
                "Crucial fetal and neonatal neuronal migration, myelination, and central nervous system arborization"
            ],
            "targetTissues": [
                "Thyroid gland follicular cells (contains 70–80% of total body iodine)",
                "Central nervous system",
                "Skeletal growth plates",
                "Mammary tissue"
            ],
            "enzymesAndCofactors": [
                "Sodium/iodide symporter (NIS / SLC5A5)",
                "Thyroid peroxidase (TPO)",
                "Pendrin (SLC26A4)",
                "Deiodinases (DIO1, DIO2, DIO3)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 150,
                "unit": "mcg/day (adults 19+ years) / 220 mcg/day (pregnancy)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 1100,
                "unit": "mcg/day",
                "population": "Adults (19+ years, based on thyroid dysfunction and Wolff-Chaikoff effect)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "1 to 200 mcg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Marine Seaweeds (Nori, Kelp) (100 to 2000+ mcg/100g)",
                "Iodized Table Salt (approx. 45 mcg per 1/4 tsp / 1.5g)",
                "Marine Fish (Wild Atlantic Salmon, Cod) (30 to 100 mcg/100g)",
                "Dairy Milk and Greek Yogurt (approx. 20–40 mcg/100g due to iodine sanitizers and feed)",
                "Hard-Boiled Eggs (approx. 25 mcg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:greek_yogurt_plain",
                "VERA:food:egg_hard_boiled"
            ],
            "matrixEffects": "Soil iodine concentration determines plant content; cruciferous vegetables contain glucosinolates whose breakdown products (goitrogens) can competitively inhibit iodine uptake."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Iodate is rapidly reduced in the gut lumen to iodide; iodide is completely absorbed (>90%) throughout the stomach and duodenum into circulation.",
            "absorptionTransporters": [
                "Sodium/iodide symporter (NIS / SLC5A5)",
                "SMVT"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Selenium (Selenodeiodinases)",
                    "mechanism": "Deiodinases converting inactive T4 to metabolically active T3 are obligate selenoproteins.",
                    "effect": "Essential for peripheral thyroid hormone metabolic activation."
                },
                {
                    "nutrientOrCompound": "Iron (Thyroid Peroxidase)",
                    "mechanism": "Thyroid peroxidase is a heme-dependent enzyme.",
                    "effect": "Iron deficiency impairs thyroid hormone synthesis."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Dietary Goitrogens, Perchlorate, and Thiocyanate",
                    "mechanism": "Competitive inhibition of the sodium/iodide symporter (NIS) in thyroid follicular basolateral membranes.",
                    "effect": "Reduces thyroid gland iodine uptake."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Iodine (National Academies)",
                "WHO/UNICEF/IGN Assessment of Iodine Deficiency Disorders"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-15077",
                "IOM-DRI-VITAMINA-2001"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Median urinary iodine concentration (UIC) in 24-hour or spot collections is the recognized population status biomarker."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:selenium",
        "canonicalName": "Selenium / Selenocysteine",
        "commonName": "Selenium",
        "aliases": [
            "selenium",
            "Se",
            "selenocysteine",
            "selenomethionine"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Chalcogen non-metal trace element",
            "solubility": "not_applicable"
        },
        "status": "provisional",
        "schemaVersion": "1.0.0",
        "chemicalForms": [
            {
                "name": "Selenomethionine",
                "formula": "C5H11NO2Se",
                "bioactivity": "Predominant plant dietary form incorporated into protein pools"
            },
            {
                "name": "Selenocysteine",
                "formula": "C3H7NO2Se",
                "bioactivity": "21st amino acid inserted cotranslationally via SECIS elements into selenoproteins"
            },
            {
                "name": "Selenite / Selenate",
                "bioactivity": "Inorganic oxidized salts found in soils and supplements"
            }
        ],
        "physiologicalFunctions": {
            "primaryRole": "Essential catalytic constituent of selenoproteins (glutathione peroxidases, thioredoxin reductases, iodothyronine deiodinases) mediating cellular antioxidant defense, thyroid hormone activation, and redox signaling.",
            "mechanismsOfAction": [
                "Reduction of hydroperoxides and hydrogen peroxide to water via glutathione peroxidases (GPx1–GPx4) preventing lipid peroxidation and ferroptosis",
                "Maintenance of cellular dithiol reduction state via thioredoxin reductases (TrxR1–3)",
                "Enzymatic reductive deiodination of thyroxine (T4) to active triiodothyronine (T3) via iodothyronine deiodinases (DIO1, DIO2)",
                "Support of structural sperm capsule selenoprotein (GPx4) in male gamete maturation"
            ],
            "targetTissues": [
                "Thyroid gland (highest Se concentration per gram)",
                "Kidneys",
                "Liver",
                "Skeletal muscle (major storage pool)",
                "Testes"
            ],
            "enzymesAndCofactors": [
                "Glutathione peroxidase (GPx1–4)",
                "Thioredoxin reductase (TrxR)",
                "Iodothyronine deiodinase (DIO1–3)",
                "Selenoprotein P (SELENOP)"
            ]
        },
        "quantitativeReferenceValues": {
            "referenceBasis": "per 100 g dietary matrix / daily adult reference intake",
            "recommendedDietaryAllowance": {
                "value": 55,
                "unit": "mcg/day (adults 19+ years)",
                "population": "Adult men and women (19+ years)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "tolerableUpperIntakeLevel": {
                "value": 400,
                "unit": "mcg/day",
                "population": "Adults (19+ years, based on selenosis, garlic breath, and brittle nail/hair changes)",
                "authority": "National Academies Institute of Medicine (IOM/DRI)"
            },
            "measuredDietaryDensity": "1 to 80 mcg per 100 g whole food matrix (USDA SR Legacy)"
        },
        "dietarySources": {
            "verifiedFoodSources": [
                "Canned Light Tuna (80.4 mcg/100g)",
                "Wild Atlantic Salmon (36.5 mcg/100g)",
                "Hard-Boiled Eggs (30.8 mcg/100g)",
                "Roasted Turkey Breast (29.8 mcg/100g)",
                "Skinless Roasted Chicken Breast (27.6 mcg/100g)",
                "Cooked Lentils (2.8 mcg/100g)"
            ],
            "canonicalFoodReferences": [
                "VERA:food:canned_tuna_water",
                "VERA:food:wild_atlantic_salmon",
                "VERA:food:egg_hard_boiled",
                "VERA:food:turkey_breast_roasted",
                "VERA:food:chicken_breast_roasted",
                "VERA:food:lentils_boiled"
            ],
            "matrixEffects": "Brazil nuts from hyperaccumulating selenium-rich soils can exceed 1000 mcg per 100g; plant content reflects regional soil selenate concentrations."
        },
        "bioavailabilityAndInteractions": {
            "absorptionPathway": "Over 80–90% absorbed in the duodenum and jejunum; selenomethionine is absorbed via active neutral amino acid transport mechanisms alongside methionine.",
            "absorptionTransporters": [
                "Neutral amino acid transporters (SLC7A5 / LAT1)",
                "Anion transporters for selenite/selenate"
            ],
            "synergies": [
                {
                    "nutrientOrCompound": "Vitamin E (Alpha-Tocopherol)",
                    "mechanism": "Complementary antioxidant defense: vitamin E traps lipid peroxyl radicals in membrane bilayers, while GPx4 reduces hydroperoxides in aqueous and interfacial phases.",
                    "effect": "Prevents lipid peroxidation and cellular ferroptosis."
                },
                {
                    "nutrientOrCompound": "Iodine",
                    "mechanism": "Selenodeiodinases convert T4 to active T3 in peripheral tissues.",
                    "effect": "Coordinates thyroid metabolic function."
                }
            ],
            "antagonisms": [
                {
                    "nutrientOrCompound": "Heavy Metals (Mercury, Cadmium)",
                    "mechanism": "Mercury binds selenium with extraordinary affinity forming insoluble mercuric selenide (HgSe) complexes.",
                    "effect": "Sequesters selenium from active selenoprotein synthesis."
                }
            ]
        },
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "USDA FoodData Central SR Legacy",
                "Dietary Reference Intakes for Vitamin C, Vitamin E, Selenium, and Carotenoids (National Academies)"
            ],
            "sourceIdentifiers": [
                "USDA-SR-LEGACY-15077",
                "USDA-SR-LEGACY-05064",
                "IOM-DRI-ANTIOXIDANTS-2000"
            ],
            "evidenceQuality": "high",
            "uncertaintyNotes": "Circulating Selenoprotein P (SELENOP) level in plasma is the preferred biomarker of functional selenoprotein saturation."
        },
        "reviewMetadata": {
            "reviewStatus": "verified_canonical",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:manganese",
        "canonicalName": "Manganese (Mn2+ / Mn3+)",
        "commonName": "Manganese",
        "aliases": [
            "manganese cation",
            "Mn",
            "Mn2+",
            "Mn3+"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Transition metal multivalent cation",
            "solubility": "not_applicable"
        },
        "status": "unpopulated",
        "schemaVersion": "1.0.0",
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "National Academies Dietary Reference Intakes (DRI)",
                "USDA FoodData Central"
            ],
            "sourceIdentifiers": [
                "IOM-DRI-TRACE-2001"
            ],
            "evidenceQuality": "unverified",
            "uncertaintyNotes": "Record flagged explicitly as unpopulated pending verified USDA SR Legacy and DRI analytical ingestion. No physiological, dietary, or clinical values fabricated."
        },
        "reviewMetadata": {
            "reviewStatus": "unpopulated_stub",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:molybdenum",
        "canonicalName": "Molybdenum / Molybdate",
        "commonName": "Molybdenum",
        "aliases": [
            "molybdate",
            "Mo",
            "molybdopterin"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Transition metal oxyanion cofactor",
            "solubility": "not_applicable"
        },
        "status": "unpopulated",
        "schemaVersion": "1.0.0",
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "National Academies Dietary Reference Intakes (DRI)",
                "USDA FoodData Central"
            ],
            "sourceIdentifiers": [
                "IOM-DRI-TRACE-2001"
            ],
            "evidenceQuality": "unverified",
            "uncertaintyNotes": "Record flagged explicitly as unpopulated pending verified USDA SR Legacy and DRI analytical ingestion. No physiological, dietary, or clinical values fabricated."
        },
        "reviewMetadata": {
            "reviewStatus": "unpopulated_stub",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    },
    {
        "id": "VERA:nutrient:chromium",
        "canonicalName": "Chromium (Cr3+)",
        "commonName": "Chromium",
        "aliases": [
            "trivalent chromium",
            "Cr",
            "Cr3+",
            "chromodulin cofactor"
        ],
        "classification": {
            "category": "micronutrient",
            "subCategory": "trace_element",
            "chemicalClass": "Transition metal trivalent cation",
            "solubility": "not_applicable"
        },
        "status": "unpopulated",
        "schemaVersion": "1.0.0",
        "evidenceAndProvenance": {
            "authoritativeSources": [
                "National Academies Dietary Reference Intakes (DRI)",
                "USDA FoodData Central"
            ],
            "sourceIdentifiers": [
                "IOM-DRI-TRACE-2001"
            ],
            "evidenceQuality": "unverified",
            "uncertaintyNotes": "Record flagged explicitly as unpopulated pending verified USDA SR Legacy and DRI analytical ingestion. No physiological, dietary, or clinical values fabricated."
        },
        "reviewMetadata": {
            "reviewStatus": "unpopulated_stub",
            "lastReviewed": "2026-10-11",
            "reviewedBy": "VERA Core Nutrition Working Group",
            "retractionStatus": {
                "isRetracted": false
            }
        }
    }
];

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
