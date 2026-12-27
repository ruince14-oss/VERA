/**
 * VERA CANONICAL NUTRITION DATA FOUNDATION — COMPILED RUNTIME STORE
 * 
 * GENERATED ARTIFACT — DO NOT EDIT DIRECTLY!
 * Authoritative Source: data/nutrition/foods/*.json
 * Generator: scripts/build-food-database.js
 * 
 * Architectural Role:
 * Authoritative, immutable canonical data store for dietary nutrition composition,
 * containing 55 foods from the preview catalog.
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

    var CANONICAL_PROTEIN_FOODS = [
    {
        "id": "VERA:food:chicken_breast_roasted",
        "canonicalName": "Chicken, broilers or fryers, breast, meat only, cooked, roasted",
        "commonName": "Roasted Chicken Breast",
        "aliases": [
            "roasted chicken breast",
            "chicken breast",
            "skinless chicken breast cooked"
        ],
        "foodCategory": "Poultry Products",
        "preparation": "cooked, roasted",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 85,
            "unit": "g",
            "description": "3 oz cooked fillet"
        },
        "composition": {
            "energy": {
                "value": 165,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 31.02,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 3.57,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 65.26,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 15,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.04,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 29,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 74,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 256,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.34,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171477",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171477",
            "ndbNumber": "05064",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Values apply specifically to roasted broiler/fryer breast meat without skin. Thermal moisture loss during roasting concentrates macronutrient and mineral density relative to raw state."
    },
    {
        "id": "VERA:food:turkey_breast_roasted",
        "canonicalName": "Turkey, whole, breast, meat only, cooked, roasted",
        "commonName": "Roasted Turkey Breast",
        "aliases": [
            "roasted turkey breast",
            "turkey breast",
            "skinless turkey breast cooked"
        ],
        "foodCategory": "Poultry Products",
        "preparation": "cooked, roasted",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 85,
            "unit": "g",
            "description": "3 oz cooked portion"
        },
        "composition": {
            "energy": {
                "value": 147,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 30.06,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 2.08,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 67.06,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 14,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.43,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.72,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 30,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 54,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 293,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.4,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171496",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171496",
            "ndbNumber": "05194",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Values apply to meat only from whole roasted turkey breast with skin removed. Lean avian myofibrillar protein matrix."
    },
    {
        "id": "VERA:food:egg_whole_hard_boiled",
        "canonicalName": "Egg, whole, cooked, hard-boiled",
        "commonName": "Hard-Boiled Egg",
        "aliases": [
            "hard boiled egg",
            "boiled egg",
            "whole egg cooked"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "cooked, hard-boiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 50,
            "unit": "g",
            "description": "1 large egg"
        },
        "composition": {
            "energy": {
                "value": 155,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 12.58,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 1.12,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 10.61,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 74.62,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 50,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.19,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.05,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 10,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 124,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 126,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 1.11,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "173424",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173424",
            "ndbNumber": "01129",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Per 100 g standardized basis (equivalent to approximately 2 large 50 g eggs). Complete amino acid score matrix comprising ovalbumin, ovotransferrin, and yolk phosphoproteins."
    },
    {
        "id": "VERA:food:salmon_atlantic_wild_cooked",
        "canonicalName": "Fish, salmon, Atlantic, wild, cooked, dry heat",
        "commonName": "Cooked Wild Atlantic Salmon",
        "aliases": [
            "wild salmon cooked",
            "cooked salmon",
            "atlantic salmon wild dry heat"
        ],
        "foodCategory": "Finfish and Marine Products",
        "preparation": "cooked, dry heat",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 85,
            "unit": "g",
            "description": "3 oz cooked fillet"
        },
        "composition": {
            "energy": {
                "value": 182,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 25.44,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 8.13,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 65.41,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 12,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.8,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.64,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 37,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 56,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 628,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 3.05,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171998",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171998",
            "ndbNumber": "15077",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Values apply to wild Atlantic salmon fillet prepared by dry heat without added cooking fat. Marine protein matrix rich in long-chain polyunsaturated fatty acids."
    },
    {
        "id": "VERA:food:tuna_light_canned_water",
        "canonicalName": "Fish, tuna, light, canned in water, without salt, drained solids",
        "commonName": "Canned Light Tuna in Water",
        "aliases": [
            "canned tuna",
            "tuna in water",
            "light tuna canned drained"
        ],
        "foodCategory": "Finfish and Marine Products",
        "preparation": "canned in water, drained solids",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 85,
            "unit": "g",
            "description": "3 oz drained solids"
        },
        "composition": {
            "energy": {
                "value": 116,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 25.51,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.82,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 72.58,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 11,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.54,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.92,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 31,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 43,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 237,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 2.99,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171986",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171986",
            "ndbNumber": "15121",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Drained solids of light tuna canned in water without added salt. Exceptionally lean marine muscle protein matrix."
    },
    {
        "id": "VERA:food:ground_beef_90_10_cooked",
        "canonicalName": "Beef, ground, 90% lean meat / 10% fat, patty, cooked, pan-broiled",
        "commonName": "Cooked Ground Beef (90% Lean)",
        "aliases": [
            "ground beef 90/10",
            "lean ground beef cooked",
            "beef patty 90 lean"
        ],
        "foodCategory": "Beef Products",
        "preparation": "cooked, pan-broiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 85,
            "unit": "g",
            "description": "3 oz cooked patty"
        },
        "composition": {
            "energy": {
                "value": 204,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 25.2,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 10.7,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 63.3,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 18,
                    "unit": "mg"
                },
                "iron": {
                    "value": 2.61,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 5.74,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 21,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 66,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 342,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 2.55,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171793",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171793",
            "ndbNumber": "13346",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Pan-broiled patty prepared from raw 90% lean / 10% fat ground beef. Mammalian myofibrillar and connective tissue protein matrix with bioavailable heme iron."
    },
    {
        "id": "VERA:food:greek_yogurt_nonfat_plain",
        "canonicalName": "Yogurt, Greek, plain, nonfat",
        "commonName": "Nonfat Plain Greek Yogurt",
        "aliases": [
            "plain greek yogurt",
            "nonfat greek yogurt",
            "greek yogurt zero fat"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "cultured, strained",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 170,
            "unit": "g",
            "description": "1 standard container (approx. 6 oz)"
        },
        "composition": {
            "energy": {
                "value": 59,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 10.19,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 3.6,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.39,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 85.1,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 110,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.05,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.52,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 11,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 36,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 141,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.75,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "170894",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170894",
            "ndbNumber": "01256",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Strained cultured dairy product with liquid whey removed, concentrating micellar casein and lactalbumin proteins."
    },
    {
        "id": "VERA:food:cottage_cheese_lowfat_2pct",
        "canonicalName": "Cheese, cottage, lowfat, 2% milkfat",
        "commonName": "2% Lowfat Cottage Cheese",
        "aliases": [
            "cottage cheese 2%",
            "lowfat cottage cheese",
            "2% cottage cheese curd"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "cultured, unripened curd",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 113,
            "unit": "g",
            "description": "1/2 cup curd"
        },
        "composition": {
            "energy": {
                "value": 81,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 10.45,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 4.76,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 2.27,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 81.24,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 111,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.14,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.4,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 9,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 308,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 125,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.47,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "172182",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "172182",
            "ndbNumber": "01015",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Unripened acid/rennet-coagulated dairy curd with 2% cream dressing added. Slowly digested casein-rich matrix."
    },
    {
        "id": "VERA:food:milk_whole_3_25_fat",
        "canonicalName": "Milk, whole, 3.25% milkfat, with added vitamin D",
        "commonName": "Whole Milk (3.25%)",
        "aliases": [
            "whole milk",
            "fluid whole milk",
            "cow milk 3.25%"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "pasteurized, fluid",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 244,
            "unit": "g",
            "description": "1 cup (8 fl oz)"
        },
        "composition": {
            "energy": {
                "value": 61,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 3.15,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 4.78,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 3.27,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "water": {
                    "value": 88.13,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 113,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.03,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.37,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 10,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 43,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 132,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.45,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171265",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171265",
            "ndbNumber": "01211",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Standard fluid bovine milk. Protein fraction consists of approximately 80% micellar casein and 20% soluble whey proteins."
    },
    {
        "id": "VERA:food:lentils_mature_cooked_boiled",
        "canonicalName": "Lentils, mature seeds, cooked, boiled, without salt",
        "commonName": "Cooked Lentils",
        "aliases": [
            "cooked lentils",
            "boiled lentils",
            "lentils"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, boiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 198,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 116,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 9.02,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 20.13,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.38,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 7.9,
                    "unit": "g"
                },
                "water": {
                    "value": 69.64,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 19,
                    "unit": "mg"
                },
                "iron": {
                    "value": 3.33,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.27,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 36,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 2,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 369,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "172421",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "172421",
            "ndbNumber": "16070",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Cooked boiled from mature dried seeds without added sodium. High-fiber intact botanical legume matrix rich in globulin and albumin storage proteins."
    },
    {
        "id": "VERA:food:tofu_firm_prepared",
        "canonicalName": "Tofu, firm, prepared with calcium sulfate and magnesium chloride",
        "commonName": "Firm Tofu",
        "aliases": [
            "firm tofu",
            "soybean curd firm",
            "tofu nigari calcium"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "precipitated curd, pressed",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 126,
            "unit": "g",
            "description": "1/2 cup firm block"
        },
        "composition": {
            "energy": {
                "value": 78,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 9.04,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 2.85,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 4.17,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0.9,
                    "unit": "g"
                },
                "water": {
                    "value": 82.35,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 201,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.62,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.8,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 37,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 8,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 146,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "172448",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "172448",
            "ndbNumber": "16126",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Soybean curd coagulated with calcium sulfate and nigari (magnesium chloride). Precipitated glycinin and conglycinin protein network."
    },
    {
        "id": "VERA:food:chickpeas_cooked_boiled",
        "canonicalName": "Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt",
        "commonName": "Cooked Chickpeas (Garbanzo Beans)",
        "aliases": [
            "cooked chickpeas",
            "garbanzo beans cooked",
            "boiled chickpeas",
            "boiled chhole",
            "cooked kabuli chana"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, boiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 164,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 164,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 8.86,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 27.42,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 2.59,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 7.6,
                    "unit": "g"
                },
                "water": {
                    "value": 60.21,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 49,
                    "unit": "mg"
                },
                "iron": {
                    "value": 2.89,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.53,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 48,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 7,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 291,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "173757",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173757",
            "ndbNumber": "16057",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Boiled mature pulse seeds without salt. Starchy pulse matrix delivering non-heme iron, resistant starch, and vicilin storage proteins."
    },
    {
        "id": "VERA:food:black_beans_cooked_boiled",
        "canonicalName": "Beans, black, mature seeds, cooked, boiled, without salt",
        "commonName": "Cooked Black Beans",
        "aliases": [
            "cooked black beans",
            "boiled black beans",
            "black beans mature"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, boiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 172,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 132,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 8.86,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 23.71,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.54,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 8.7,
                    "unit": "g"
                },
                "water": {
                    "value": 65.44,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 27,
                    "unit": "mg"
                },
                "iron": {
                    "value": 2.1,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.12,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 60,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 355,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "173735",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173735",
            "ndbNumber": "16015",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Boiled mature black turtle beans without added sodium. Phaseolin protein matrix with high soluble and insoluble cell-wall fibers."
    },
    {
        "id": "VERA:food:edamame_frozen_prepared",
        "canonicalName": "Edamame, frozen, prepared",
        "commonName": "Prepared Edamame (Soybeans)",
        "aliases": [
            "edamame",
            "green soybeans prepared",
            "edamame beans"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, boiled/steamed",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 155,
            "unit": "g",
            "description": "1 cup shelled edamame"
        },
        "composition": {
            "energy": {
                "value": 121,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 11.91,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 8.91,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 5.2,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 5.2,
                    "unit": "g"
                },
                "water": {
                    "value": 72.82,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 63,
                    "unit": "mg"
                },
                "iron": {
                    "value": 2.27,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.37,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 64,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 6,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 436,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "168411",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "168411",
            "ndbNumber": "11212",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Immature whole soybean pods harvested before seed hardening; prepared from frozen state. Natural combination of complete plant protein and dietary fibers."
    },
    {
        "id": "VERA:food:peanuts_dry_roasted_unsalted",
        "canonicalName": "Peanuts, all types, dry-roasted, without salt",
        "commonName": "Dry-Roasted Peanuts",
        "aliases": [
            "roasted peanuts",
            "dry roasted peanuts",
            "unsalted peanuts"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, dry-roasted",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 28.35,
            "unit": "g",
            "description": "1 oz (approx. 28 g)"
        },
        "composition": {
            "energy": {
                "value": 587,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 24.35,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 21.26,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 49.66,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 8.4,
                    "unit": "g"
                },
                "water": {
                    "value": 1.76,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 54,
                    "unit": "mg"
                },
                "iron": {
                    "value": 2.05,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 3.31,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 176,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 6,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 658,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "173806",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173806",
            "ndbNumber": "16390",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Botanical subterranean legume; dense mono/polyunsaturated lipid and arachin/conarachin protein matrix dry-roasted without salt."
    }
];

    var CANONICAL_CARB_FIBER_FOODS = [
    {
        "id": "VERA:food:oats_rolled_dry",
        "canonicalName": "Cereals, oats, regular and quick, not fortified, dry",
        "commonName": "Oats, Regular and Quick (Dry)",
        "aliases": [
            "rolled oats",
            "oatmeal dry",
            "quick oats",
            "rolled oats dry",
            "regular oats",
            "oats dry"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "dry, rolled",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 40,
            "unit": "g",
            "description": "1/2 cup dry"
        },
        "composition": {
            "energy": {
                "value": 379,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 13.15,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 67.7,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 6.52,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 10.1,
                    "unit": "g"
                },
                "water": {
                    "value": 10.84,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 52,
                    "unit": "mg"
                },
                "iron": {
                    "value": 4.25,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 3.64,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 138,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 6,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 362,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "173904",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173904",
            "ndbNumber": "08120",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-09",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Unfortified dry oats (regular and quick oats) assayed by USDA SR Legacy. Whole grain groats delivering starch endosperm encased in beta-glucan soluble fiber matrix."
    },
    {
        "id": "VERA:food:rice_brown_longgrain_cooked",
        "canonicalName": "Rice, brown, long-grain, cooked",
        "commonName": "Cooked Long-Grain Brown Rice",
        "aliases": [
            "cooked brown rice",
            "brown rice cooked",
            "long grain brown rice cooked"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "cooked, boiled/steamed",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 195,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 123,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 2.74,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 25.58,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.97,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 1.6,
                    "unit": "g"
                },
                "water": {
                    "value": 70.37,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 10,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.56,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.71,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 44,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 4,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 79,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "169704",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "169704",
            "ndbNumber": "20037",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Intact caryopsis grain cooked without salt, retaining the bran layer and germ delivering complex amylose/amylopectin starch."
    },
    {
        "id": "VERA:food:quinoa_cooked",
        "canonicalName": "Quinoa, cooked",
        "commonName": "Cooked Quinoa",
        "aliases": [
            "cooked quinoa",
            "quinoa cooked",
            "boiled quinoa"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "cooked, boiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 185,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 120,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 4.4,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 21.3,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 1.92,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.8,
                    "unit": "g"
                },
                "water": {
                    "value": 71.61,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 17,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.49,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.09,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 64,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 7,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 172,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "168917",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "168917",
            "ndbNumber": "20137",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Chenopodium quinoa pseudocereal seed cooked without salt; provides complex starch alongside all essential amino acids."
    },
    {
        "id": "VERA:food:bread_whole_wheat",
        "canonicalName": "Bread, whole-wheat, commercially prepared",
        "commonName": "Whole-Wheat Bread",
        "aliases": [
            "whole wheat bread",
            "whole grain bread",
            "100 percent whole wheat bread"
        ],
        "foodCategory": "Baked Products",
        "preparation": "baked, commercially prepared",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 32,
            "unit": "g",
            "description": "1 slice"
        },
        "composition": {
            "energy": {
                "value": 252,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 12.45,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 42.71,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 3.5,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 6,
                    "unit": "g"
                },
                "water": {
                    "value": 39.01,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 161,
                    "unit": "mg"
                },
                "iron": {
                    "value": 2.47,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.77,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 75,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 455,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 254,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "172688",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "172688",
            "ndbNumber": "18075",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Leavened baked product formulated from 100% whole-wheat flour containing bran, germ, and endosperm starch with arabinoxylan fiber."
    },
    {
        "id": "VERA:food:pasta_whole_wheat_cooked",
        "canonicalName": "Pasta, whole-wheat, cooked",
        "commonName": "Cooked Whole-Wheat Pasta",
        "aliases": [
            "cooked whole wheat pasta",
            "whole wheat spaghetti cooked",
            "boiled whole wheat pasta"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "cooked, boiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 140,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 149,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 5.99,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 30.07,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 1.71,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 3.9,
                    "unit": "g"
                },
                "water": {
                    "value": 61.8,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 13,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.72,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.34,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 54,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 4,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 96,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "168910",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "168910",
            "ndbNumber": "20125",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-09",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Extruded whole-durum wheat alimentary paste boiled without salt; compact protein-starch matrix moderating enzymatic amylolysis. Verified against USDA SR Legacy FDC 168910 / NDB 20125."
    },
    {
        "id": "VERA:food:sweet_potato_baked",
        "canonicalName": "Sweet potato, cooked, baked in skin, flesh, without salt",
        "commonName": "Baked Sweet Potato",
        "aliases": [
            "baked sweet potato",
            "sweet potato cooked",
            "cooked sweet potato flesh"
        ],
        "foodCategory": "Vegetables and Vegetable Products",
        "preparation": "cooked, baked in skin",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 114,
            "unit": "g",
            "description": "1 medium (approx. 2 inch diameter)"
        },
        "composition": {
            "energy": {
                "value": 90,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 2.01,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 20.71,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.15,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 3.3,
                    "unit": "g"
                },
                "water": {
                    "value": 75.78,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 38,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.69,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.32,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 27,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 36,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 475,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "168483",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "168483",
            "ndbNumber": "11508",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Ipomoea batatas storage root baked in skin without salt; gelatinized complex starch with endogenous maltose and pectin."
    },
    {
        "id": "VERA:food:potato_russet_baked",
        "canonicalName": "Potatoes, Russet, flesh and skin, baked",
        "commonName": "Baked Russet Potato (Flesh & Skin)",
        "aliases": [
            "baked potato",
            "baked russet potato",
            "potato baked with skin",
            "russet potato baked"
        ],
        "foodCategory": "Vegetables and Vegetable Products",
        "preparation": "cooked, baked",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 173,
            "unit": "g",
            "description": "1 medium potato (approx. 2-1/4 to 3-1/4 inch diameter)"
        },
        "composition": {
            "energy": {
                "value": 95,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 2.63,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 21.44,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.13,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.3,
                    "unit": "g"
                },
                "water": {
                    "value": 74.45,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 18,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.07,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.35,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 30,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 14,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 550,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "170030",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170030",
            "ndbNumber": "11356",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-09",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Solanum tuberosum Russet cultivar tuber baked with skin intact without salt; rich in potassium, complex amylopectin starch, and cell-wall fiber. Verified against USDA SR Legacy FDC 170030 / NDB 11356."
    },
    {
        "id": "VERA:food:apple_raw_with_skin",
        "canonicalName": "Apples, raw, with skin",
        "commonName": "Raw Apple (With Skin)",
        "aliases": [
            "raw apple",
            "apple with skin",
            "fresh apple"
        ],
        "foodCategory": "Fruits and Fruit Juices",
        "preparation": "raw, unpeeled",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 182,
            "unit": "g",
            "description": "1 medium apple (approx. 3 inch diameter)"
        },
        "composition": {
            "energy": {
                "value": 52,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 0.26,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 13.81,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.17,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.4,
                    "unit": "g"
                },
                "water": {
                    "value": 85.56,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 6,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.12,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.04,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 5,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 107,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171688",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171688",
            "ndbNumber": "09003",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Whole pome fruit with intact epidermal peel; rich in soluble pectin and insoluble cellulose fiber fractions."
    },
    {
        "id": "VERA:food:banana_raw",
        "canonicalName": "Bananas, raw",
        "commonName": "Raw Banana",
        "aliases": [
            "raw banana",
            "fresh banana",
            "yellow banana"
        ],
        "foodCategory": "Fruits and Fruit Juices",
        "preparation": "raw, peeled",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 118,
            "unit": "g",
            "description": "1 medium banana (approx. 7 to 8 inches long)"
        },
        "composition": {
            "energy": {
                "value": 89,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 1.09,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 22.84,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.33,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.6,
                    "unit": "g"
                },
                "water": {
                    "value": 74.91,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 5,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.26,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.15,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 27,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 358,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "173944",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173944",
            "ndbNumber": "09040",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Musa acuminata fruit flesh edible portion; delivers digestible hexoses alongside resistant starch and fructooligosaccharides."
    },
    {
        "id": "VERA:food:blueberries_raw",
        "canonicalName": "Blueberries, raw",
        "commonName": "Raw Blueberries",
        "aliases": [
            "raw blueberries",
            "fresh blueberries",
            "blueberries"
        ],
        "foodCategory": "Fruits and Fruit Juices",
        "preparation": "raw, fresh",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 148,
            "unit": "g",
            "description": "1 cup"
        },
        "composition": {
            "energy": {
                "value": 57,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 0.74,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 14.49,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.33,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.4,
                    "unit": "g"
                },
                "water": {
                    "value": 84.21,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 6,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.28,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.16,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 6,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 77,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "171711",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171711",
            "ndbNumber": "09050",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Vaccinium corymbosum berry edible portion; intact pericarp providing pectinaceous and hemicellulosic dietary fiber."
    },
    {
        "id": "VERA:food:orange_raw",
        "canonicalName": "Oranges, raw, all commercial varieties",
        "commonName": "Raw Orange",
        "aliases": [
            "raw orange",
            "fresh orange",
            "navel orange raw"
        ],
        "foodCategory": "Fruits and Fruit Juices",
        "preparation": "raw, peeled",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 131,
            "unit": "g",
            "description": "1 medium (approx. 2-5/8 inch diameter)"
        },
        "composition": {
            "energy": {
                "value": 47,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 0.94,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 11.75,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.12,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.4,
                    "unit": "g"
                },
                "water": {
                    "value": 86.75,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 40,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.1,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.07,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 10,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 0,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 181,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "169097",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "169097",
            "ndbNumber": "09200",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Citrus sinensis fruit flesh and segment membranes; high water content with soluble pectin fibers and simple hexoses."
    },
    {
        "id": "VERA:food:broccoli_cooked_boiled",
        "canonicalName": "Broccoli, cooked, boiled, drained, without salt",
        "commonName": "Cooked Broccoli",
        "aliases": [
            "cooked broccoli",
            "boiled broccoli",
            "steamed broccoli drained"
        ],
        "foodCategory": "Vegetables and Vegetable Products",
        "preparation": "cooked, boiled, drained",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 156,
            "unit": "g",
            "description": "1 cup chopped"
        },
        "composition": {
            "energy": {
                "value": 35,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 2.38,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 7.18,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.41,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 3.3,
                    "unit": "g"
                },
                "water": {
                    "value": 89.3,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 40,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.67,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.45,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 21,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 41,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 293,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "169967",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "169967",
            "ndbNumber": "11091",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Brassica oleracea var. italica florets and tender stalks boiled without salt; rich in plant cell wall structural fiber."
    },
    {
        "id": "VERA:food:carrots_raw",
        "canonicalName": "Carrots, raw",
        "commonName": "Raw Carrots",
        "aliases": [
            "raw carrots",
            "fresh carrots",
            "whole carrots raw"
        ],
        "foodCategory": "Vegetables and Vegetable Products",
        "preparation": "raw",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 61,
            "unit": "g",
            "description": "1 medium carrot (approx. 61 g)"
        },
        "composition": {
            "energy": {
                "value": 41,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 0.93,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 9.58,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.24,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.8,
                    "unit": "g"
                },
                "water": {
                    "value": 88.29,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 33,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.3,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.24,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 12,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 69,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 320,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "170393",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170393",
            "ndbNumber": "11124",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Daucus carota taproot edible portion; dense parenchyma matrix providing cellulose, hemicellulose, and calcium pectate."
    },
    {
        "id": "VERA:food:spinach_cooked_boiled",
        "canonicalName": "Spinach, cooked, boiled, drained, without salt",
        "commonName": "Cooked Spinach",
        "aliases": [
            "cooked spinach",
            "boiled spinach",
            "steamed spinach drained"
        ],
        "foodCategory": "Vegetables and Vegetable Products",
        "preparation": "cooked, boiled, drained",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 180,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 23,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 2.97,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 3.75,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.26,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 2.4,
                    "unit": "g"
                },
                "water": {
                    "value": 91.21,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 136,
                    "unit": "mg"
                },
                "iron": {
                    "value": 3.57,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.76,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 87,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 70,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 466,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "168463",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "168463",
            "ndbNumber": "11458",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Spinacia oleracea leaves boiled and drained without salt; high moisture foliar matrix concentrated in minerals and dietary fiber."
    },
    {
        "id": "VERA:food:beans_kidney_red_cooked",
        "canonicalName": "Beans, kidney, red, mature seeds, cooked, boiled, without salt",
        "commonName": "Cooked Red Kidney Beans",
        "aliases": [
            "cooked red kidney beans",
            "boiled red kidney beans",
            "red kidney beans cooked",
            "cooked rajma",
            "boiled rajma"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, boiled",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 177,
            "unit": "g",
            "description": "1 cup cooked"
        },
        "composition": {
            "energy": {
                "value": 127,
                "unit": "kcal"
            },
            "macronutrients": {
                "protein": {
                    "value": 8.67,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 22.8,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.5,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 7.4,
                    "unit": "g"
                },
                "water": {
                    "value": 66.94,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 28,
                    "unit": "mg"
                },
                "iron": {
                    "value": 2.94,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.07,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 42,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 2,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 403,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central",
        "sourceIdentifier": "175194",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "175194",
            "ndbNumber": "16033",
            "releaseVersion": "SR Legacy (April 2018 / October 2019)",
            "attribution": "U.S. Department of Agriculture, Agricultural Research Service",
            "acquisitionDate": "2026-10-08",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Phaseolus vulgaris mature seeds boiled without salt; delivering amylose and resistant starches, soluble fiber, and phaseolin."
    }
];

    var CANONICAL_INDIAN_FOODS = [
    {
        "id": "VERA:food:cheese_cheddar",
        "canonicalName": "Cheese, cheddar, natural",
        "commonName": "Cheddar Cheese",
        "aliases": [
            "cheddar cheese",
            "cheddar",
            "natural cheese slice"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "aged natural hard cheese",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 28,
            "unit": "g",
            "description": "1 slice / 1 oz (28 g)"
        },
        "composition": {
            "energy": {
                "value": 403,
                "unit": "kcal",
                "kJ": 1686
            },
            "macronutrients": {
                "protein": {
                    "value": 24.9,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 1.28,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 33.14,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 21.09,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 0.52,
                    "unit": "g"
                },
                "water": {
                    "value": 36.75,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 721,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.68,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 28,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 3.11,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 98,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 621,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.83,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 18,
                    "unit": "mcg"
                },
                "vitaminD": {
                    "value": 0.6,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "173414",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173414",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Natural aged cheddar cheese; concentrated dairy protein, calcium, and milk lipids."
    },
    {
        "id": "VERA:food:rice_white_raw",
        "canonicalName": "Rice, white, long-grain, regular, raw, dry grain",
        "commonName": "White Rice (Dry, Uncooked)",
        "aliases": [
            "white rice dry",
            "raw white rice",
            "uncooked white rice",
            "chawal kacha"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "dry, uncooked polished grain",
        "rawVsCooked": "dry",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 50,
            "unit": "g",
            "description": "50 g raw dry grain (yields approx. 140 g cooked)"
        },
        "composition": {
            "energy": {
                "value": 365,
                "unit": "kcal",
                "kJ": 1527
            },
            "macronutrients": {
                "protein": {
                    "value": 7.13,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 79.95,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.66,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 1.3,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.18,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 0.12,
                    "unit": "g"
                },
                "water": {
                    "value": 11.62,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 9,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.8,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 25,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.09,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 115,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 5,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 8,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "169756",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "169756",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Uncooked dry polished long-grain rice; high starch density prior to water uptake during boiling."
    },
    {
        "id": "VERA:food:rice_white_cooked",
        "canonicalName": "Rice, white, long-grain, regular, cooked, steamed",
        "commonName": "White Rice (Cooked, Steamed)",
        "aliases": [
            "cooked white rice",
            "steamed white rice",
            "boiled white rice",
            "cooked rice",
            "chawal"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "cooked, steamed without salt",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 158,
            "unit": "g",
            "description": "1 cup cooked (158 g)"
        },
        "composition": {
            "energy": {
                "value": 130,
                "unit": "kcal",
                "kJ": 544
            },
            "macronutrients": {
                "protein": {
                    "value": 2.69,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 28.17,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.28,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0.4,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.08,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 0.05,
                    "unit": "g"
                },
                "water": {
                    "value": 68.44,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 10,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.2,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 12,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.49,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 35,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 3,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "168878",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "168878",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Steamed white rice without added oil or salt; reflects gelatinized starch and significant cooking water expansion."
    },
    {
        "id": "VERA:food:rice_brown_raw",
        "canonicalName": "Rice, brown, long-grain, raw, dry grain",
        "commonName": "Brown Rice (Dry, Uncooked)",
        "aliases": [
            "brown rice dry",
            "raw brown rice",
            "uncooked brown rice"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "dry, uncooked whole grain",
        "rawVsCooked": "dry",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 45,
            "unit": "g",
            "description": "45 g raw dry grain (yields approx. 120 g cooked)"
        },
        "composition": {
            "energy": {
                "value": 370,
                "unit": "kcal",
                "kJ": 1548
            },
            "macronutrients": {
                "protein": {
                    "value": 7.94,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 77.24,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 2.92,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 3.5,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.58,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 0.85,
                    "unit": "g"
                },
                "water": {
                    "value": 10.37,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 23,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.47,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 143,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 2.02,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 223,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 7,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 20,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "169703",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "169703",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Whole grain brown rice with intact bran and germ prior to cooking; higher fiber, magnesium, and lipid content than polished rice."
    },
    {
        "id": "VERA:food:semolina_suji_dry",
        "canonicalName": "Wheat flour, semolina / suji / rava, coarse durum, raw",
        "commonName": "Semolina / Suji / Rava (Dry, Raw)",
        "aliases": [
            "suji",
            "rava",
            "semolina",
            "sooji",
            "durum wheat semolina"
        ],
        "foodCategory": "Cereal Grains and Pasta",
        "preparation": "dry coarse durum wheat middlings, raw",
        "rawVsCooked": "dry",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 50,
            "unit": "g",
            "description": "50 g dry rava (approx. 1/3 cup, base for upma / halwa)"
        },
        "composition": {
            "energy": {
                "value": 360,
                "unit": "kcal",
                "kJ": 1506
            },
            "macronutrients": {
                "protein": {
                    "value": 12.68,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 72.83,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 1.05,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 3.9,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.15,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 0.43,
                    "unit": "g"
                },
                "water": {
                    "value": 12.67,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 17,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.23,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 47,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.05,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 186,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 72,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "168933",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "168933",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical assay"
        },
        "notes": "Coarse durum wheat endosperm middlings; primary substrate for upma, sheera, and idli batters."
    },
    {
        "id": "VERA:food:rajma_dry_raw",
        "canonicalName": "Beans, kidney, red, mature seeds, raw, dry legume",
        "commonName": "Rajma / Red Kidney Beans (Dry, Raw)",
        "aliases": [
            "rajma dry",
            "red kidney beans dry",
            "raw rajma",
            "uncooked kidney beans"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "dry mature seeds, uncooked",
        "rawVsCooked": "dry",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 50,
            "unit": "g",
            "description": "50 g dry beans (yields approx. 130 g cooked)"
        },
        "composition": {
            "energy": {
                "value": 337,
                "unit": "kcal",
                "kJ": 1410
            },
            "macronutrients": {
                "protein": {
                    "value": 22.53,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 61.29,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 1.06,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 15.2,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.15,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 2.1,
                    "unit": "g"
                },
                "water": {
                    "value": 11.75,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 83,
                    "unit": "mg"
                },
                "iron": {
                    "value": 6.69,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 138,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 2.69,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 1359,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 12,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 394,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "175193",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "175193",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Raw dry Phaseolus vulgaris seeds; requires thorough soaking and boiling to eliminate phytohaemagglutinin lectins before consumption."
    },
    {
        "id": "VERA:food:chickpeas_raw_dry",
        "canonicalName": "Chickpeas (garbanzo beans, kabuli chana), mature seeds, raw, dry",
        "commonName": "Chickpeas / Kabuli Chana (Dry, Raw)",
        "aliases": [
            "kabuli chana dry",
            "raw chickpeas",
            "dry garbanzo beans",
            "safed chana dry"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "dry mature seeds, uncooked",
        "rawVsCooked": "dry",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 50,
            "unit": "g",
            "description": "50 g dry chickpeas (yields approx. 125 g cooked)"
        },
        "composition": {
            "energy": {
                "value": 378,
                "unit": "kcal",
                "kJ": 1582
            },
            "macronutrients": {
                "protein": {
                    "value": 20.47,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 62.95,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 6.04,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 12.2,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.6,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 10.7,
                    "unit": "g"
                },
                "water": {
                    "value": 7.68,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 57,
                    "unit": "mg"
                },
                "iron": {
                    "value": 4.31,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 79,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 2.76,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 718,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 24,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 437,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "173756",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173756",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Uncooked dry kabuli chickpeas; high in folate, resistant starch, and globulin plant protein."
    },
    {
        "id": "VERA:food:masoor_dal_cooked",
        "canonicalName": "Lentils, red split (masoor dal), cooked, boiled",
        "commonName": "Red Masoor Dal (Cooked, Boiled)",
        "aliases": [
            "cooked masoor dal",
            "boiled red lentils",
            "masoor dal soup"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, boiled in water without added fat",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 180,
            "unit": "g",
            "description": "1 medium katori / bowl (180 g cooked dal)"
        },
        "composition": {
            "energy": {
                "value": 116,
                "unit": "kcal",
                "kJ": 485
            },
            "macronutrients": {
                "protein": {
                    "value": 9.02,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 20.13,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.38,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 7.9,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.05,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 1.8,
                    "unit": "g"
                },
                "water": {
                    "value": 69.64,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 19,
                    "unit": "mg"
                },
                "iron": {
                    "value": 3.33,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 36,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.27,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 369,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 2,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 181,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "172421",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "172421",
            "evidenceTier": "reproducible_calculation",
            "derivationMethod": "hydration_yield_model"
        },
        "confidence": {
            "rating": "high",
            "basis": "Calculated from raw masoor dal analytical assay via hydration yield model; cooked food not directly assayed"
        },
        "notes": "Boiled split red lentils; nutrient-dense pulse providing over 16g protein per 180g bowl."
    },
    {
        "id": "VERA:food:soybeans_mature_dry",
        "canonicalName": "Soybeans, mature seeds, raw, dry",
        "commonName": "Mature Soybeans (Dry, Raw)",
        "aliases": [
            "soybeans dry",
            "raw soybeans",
            "whole dry soybeans",
            "bhatmash"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "dry mature whole seeds, uncooked",
        "rawVsCooked": "dry",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 40,
            "unit": "g",
            "description": "40 g dry soybeans (yields approx. 95 g cooked)"
        },
        "composition": {
            "energy": {
                "value": 446,
                "unit": "kcal",
                "kJ": 1866
            },
            "macronutrients": {
                "protein": {
                    "value": 36.49,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 30.16,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 19.94,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 9.3,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 2.88,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 7.33,
                    "unit": "g"
                },
                "water": {
                    "value": 8.54,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 277,
                    "unit": "mg"
                },
                "iron": {
                    "value": 15.7,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 280,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 4.89,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 1797,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 2,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 375,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "174270",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "174270",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Uncooked mature Glycine max seeds; high in protein and unsaturated fatty acids."
    },
    {
        "id": "VERA:food:soybeans_mature_cooked",
        "canonicalName": "Soybeans, mature cooked, boiled, without salt",
        "commonName": "Mature Soybeans (Cooked, Boiled)",
        "aliases": [
            "cooked soybeans",
            "boiled soybeans",
            "mature soybeans boiled"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "cooked, boiled without salt",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 172,
            "unit": "g",
            "description": "1 cup cooked boiled soybeans (172 g)"
        },
        "composition": {
            "energy": {
                "value": 172,
                "unit": "kcal",
                "kJ": 720
            },
            "macronutrients": {
                "protein": {
                    "value": 18.2,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 8.4,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 8.96,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 6,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 1.3,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 3,
                    "unit": "g"
                },
                "water": {
                    "value": 62.5,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 102,
                    "unit": "mg"
                },
                "iron": {
                    "value": 5.14,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 86,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.15,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 515,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 54,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "174271",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "174271",
            "evidenceTier": "reproducible_calculation",
            "derivationMethod": "hydration_yield_model"
        },
        "confidence": {
            "rating": "high",
            "basis": "Calculated from raw mature soybean analytical assay via hydration yield model; cooked food not directly assayed"
        },
        "notes": "Boiled whole mature soybeans; excellent source of complete plant protein and dietary isoflavones."
    },
    {
        "id": "VERA:food:soy_flour_defatted",
        "canonicalName": "Soy flour, defatted, raw",
        "commonName": "Soy Flour (Defatted)",
        "aliases": [
            "defatted soy flour",
            "soy flour",
            "soya atta"
        ],
        "foodCategory": "Legumes and Legume Products",
        "preparation": "defatted roasted soy flour",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 30,
            "unit": "g",
            "description": "30 g soy flour (typically blended into wheat atta for high-protein rotis)"
        },
        "composition": {
            "energy": {
                "value": 327,
                "unit": "kcal",
                "kJ": 1368
            },
            "macronutrients": {
                "protein": {
                    "value": 51.46,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 33.92,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 1.22,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 17.5,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.19,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 8.45,
                    "unit": "g"
                },
                "water": {
                    "value": 7.42,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 241,
                    "unit": "mg"
                },
                "iron": {
                    "value": 9.24,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 290,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 4.88,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 2384,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 15,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 305,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "174275",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "174275",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Finely milled defatted soybean flour; provides over 51g protein per 100g."
    },
    {
        "id": "VERA:food:egg_whole_raw",
        "canonicalName": "Egg, whole, raw, fresh",
        "commonName": "Whole Egg (Raw)",
        "aliases": [
            "raw egg",
            "whole raw egg",
            "fresh egg",
            "anda kacha"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "raw fresh whole egg",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 50,
            "unit": "g",
            "description": "1 large raw egg without shell (50 g)"
        },
        "composition": {
            "energy": {
                "value": 143,
                "unit": "kcal",
                "kJ": 598
            },
            "macronutrients": {
                "protein": {
                    "value": 12.56,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0.72,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 9.51,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 3.13,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 0.37,
                    "unit": "g"
                },
                "water": {
                    "value": 76.15,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 56,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.75,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 12,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 1.29,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 138,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 142,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.89,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 47,
                    "unit": "mcg"
                },
                "vitaminD": {
                    "value": 2,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "171287",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171287",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Raw whole chicken egg without shell; gold standard reference protein score (DIAAS/PDCAAS 1.0) with choline and lutein."
    },
    {
        "id": "VERA:food:almonds_raw",
        "canonicalName": "Nuts, almonds, whole, raw, unroasted",
        "commonName": "Almonds (Raw, Whole)",
        "aliases": [
            "almonds",
            "raw almonds",
            "badam",
            "whole almonds"
        ],
        "foodCategory": "Nut and Seed Products",
        "preparation": "raw unroasted whole nuts with brown skin",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 28,
            "unit": "g",
            "description": "1 oz (approx. 23 almonds, 28 g)"
        },
        "composition": {
            "energy": {
                "value": 579,
                "unit": "kcal",
                "kJ": 2423
            },
            "macronutrients": {
                "protein": {
                    "value": 21.15,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 21.55,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 49.93,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 12.5,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 3.8,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 4.35,
                    "unit": "g"
                },
                "water": {
                    "value": 4.41,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 269,
                    "unit": "mg"
                },
                "iron": {
                    "value": 3.71,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 270,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 3.12,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 733,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 1,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 44,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "170567",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170567",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Prunus dulcis kernels with intact skins; rich in monounsaturated oleic acid, alpha-tocopherol (vitamin E), and magnesium."
    },
    {
        "id": "VERA:food:peanut_butter_natural",
        "canonicalName": "Peanut butter, smooth style, without salt or added sugar",
        "commonName": "Natural Peanut Butter (100% Peanuts)",
        "aliases": [
            "peanut butter",
            "natural peanut butter",
            "creamy peanut butter 100%"
        ],
        "foodCategory": "Nut and Seed Products",
        "preparation": "roasted peanuts ground to smooth paste, no hydrogenated oil or added sugar",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 32,
            "unit": "g",
            "description": "2 tbsp (32 g)"
        },
        "composition": {
            "energy": {
                "value": 588,
                "unit": "kcal",
                "kJ": 2460
            },
            "macronutrients": {
                "protein": {
                    "value": 25.09,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 20,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 50.39,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 6,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 10.3,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 9.2,
                    "unit": "g"
                },
                "water": {
                    "value": 1.8,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 43,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.9,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 154,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 2.9,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 649,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 17,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 86,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "174266",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "174266",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory assay"
        },
        "notes": "Pure ground roasted peanut paste; energy-dense staple providing 8g protein per 2 tbsp serving."
    },
    {
        "id": "VERA:food:potato_boiled",
        "canonicalName": "Potatoes, boiled, cooked in skin, flesh, without salt",
        "commonName": "Potato (Boiled, Flesh)",
        "aliases": [
            "boiled potato",
            "potato boiled",
            "aloo boiled",
            "boiled aloo"
        ],
        "foodCategory": "Vegetables and Vegetable Products",
        "preparation": "cooked, boiled without peel in unsalted water",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 150,
            "unit": "g",
            "description": "1 medium boiled potato (150 g)"
        },
        "composition": {
            "energy": {
                "value": 87,
                "unit": "kcal",
                "kJ": 364
            },
            "macronutrients": {
                "protein": {
                    "value": 1.87,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 20.13,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.1,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 1.8,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.03,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 0.89,
                    "unit": "g"
                },
                "water": {
                    "value": 77,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 5,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.31,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 22,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.3,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 379,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 4,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                },
                "folate": {
                    "value": 10,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "170028",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170028",
            "evidenceTier": "reproducible_calculation",
            "derivationMethod": "hydration_yield_model"
        },
        "confidence": {
            "rating": "high",
            "basis": "Calculated from raw potato analytical assay via hydration yield model; cooked food not directly assayed"
        },
        "notes": "Boiled potato flesh; high satiety index tuber rich in potassium and easily digestible starches."
    }
];

    var CANONICAL_BATCH2_FOODS = [
    {
        "id": "VERA:food:chicken_breast_skinless_raw",
        "canonicalName": "Chicken, broiler or fryer, breast, meat only, raw",
        "commonName": "Chicken Breast (Raw, Skinless)",
        "aliases": [
            "raw chicken breast",
            "boneless skinless chicken breast",
            "chicken breast raw",
            "murgh breast raw"
        ],
        "foodCategory": "Poultry Products",
        "preparation": "raw, bone and skin removed",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 100,
            "unit": "g",
            "description": "100 g raw portion"
        },
        "composition": {
            "energy": {
                "value": 120,
                "unit": "kcal",
                "kJ": 502
            },
            "macronutrients": {
                "protein": {
                    "value": 22.5,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 2.62,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.56,
                    "unit": "g"
                },
                "water": {
                    "value": 74,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 11,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.72,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 28,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.8,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 334,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 65,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.34,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "171077",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171077",
            "ndbNumber": "05062",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "Raw skinless broiler breast meat; zero carbohydrate and high bioavailability essential amino acid profile."
    },
    {
        "id": "VERA:food:chicken_breast_skinless_boiled",
        "canonicalName": "Chicken, broiler or fryer, breast, meat only, cooked, boiled/poached",
        "commonName": "Chicken Breast (Boiled / Poached, Skinless)",
        "aliases": [
            "boiled chicken breast",
            "poached chicken breast",
            "cooked chicken breast boiled",
            "steamed chicken breast"
        ],
        "foodCategory": "Poultry Products",
        "preparation": "cooked, boiled/poached without added salt",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 100,
            "unit": "g",
            "description": "100 g cooked portion"
        },
        "composition": {
            "energy": {
                "value": 158,
                "unit": "kcal",
                "kJ": 661
            },
            "macronutrients": {
                "protein": {
                    "value": 31.02,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 3.24,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.77,
                    "unit": "g"
                },
                "water": {
                    "value": 65.26,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 13,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.9,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 32,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.97,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 390,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 70,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.3,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "171079",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171079",
            "ndbNumber": "05064",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "Boiled skinless chicken breast; thermal moisture loss concentrates protein to 31.02g per 100g."
    },
    {
        "id": "VERA:food:goat_meat_lean_cooked",
        "canonicalName": "Goat meat, lean, cooked, braised/roasted",
        "commonName": "Goat Meat / Mutton (Cooked, Lean)",
        "aliases": [
            "cooked goat meat",
            "braised goat meat",
            "cooked mutton lean",
            "goat curry meat lean cooked"
        ],
        "foodCategory": "Meat and Meat Products",
        "preparation": "cooked, braised/simmered without added fat",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 100,
            "unit": "g",
            "description": "100 g cooked lean meat portion"
        },
        "composition": {
            "energy": {
                "value": 143,
                "unit": "kcal",
                "kJ": 598
            },
            "macronutrients": {
                "protein": {
                    "value": 27.1,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 3.03,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.93,
                    "unit": "g"
                },
                "water": {
                    "value": 68.8,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 17,
                    "unit": "mg"
                },
                "iron": {
                    "value": 3.73,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 30,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 5.26,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 405,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 86,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 1.19,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "172429",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "172429",
            "ndbNumber": "17169",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "Braised lean goat meat; cooking concentrates protein to 27.1g/100g and heme iron to 3.73mg/100g."
    },
    {
        "id": "VERA:food:tuna_canned_in_oil_drained",
        "canonicalName": "Fish, tuna, light, canned in oil, drained solids",
        "commonName": "Canned Tuna (in Oil, Drained)",
        "aliases": [
            "canned tuna in oil",
            "tuna in oil drained",
            "chunk light tuna in oil",
            "oil packed tuna"
        ],
        "foodCategory": "Finfish and Marine Products",
        "preparation": "canned light tuna in vegetable oil, solids drained",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 100,
            "unit": "g",
            "description": "100 g drained portion"
        },
        "composition": {
            "energy": {
                "value": 198,
                "unit": "kcal",
                "kJ": 828
            },
            "macronutrients": {
                "protein": {
                    "value": 29.13,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 8.21,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 1.48,
                    "unit": "g"
                },
                "water": {
                    "value": 59.88,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 13,
                    "unit": "mg"
                },
                "iron": {
                    "value": 1.39,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 31,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.85,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 204,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 396,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 2.2,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "173714",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "173714",
            "ndbNumber": "15126",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "Light chunk tuna canned in vegetable oil and drained; higher caloric and lipid density than water-packed tuna."
    },
    {
        "id": "VERA:food:yogurt_greek_whole_milk_plain",
        "canonicalName": "Yogurt, Greek, plain, whole milk",
        "commonName": "Greek Yogurt (Plain, Whole Milk)",
        "aliases": [
            "whole milk greek yogurt",
            "full fat greek yogurt",
            "plain whole milk greek yogurt",
            "greek style curd whole milk"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "strained whole-milk cultured yogurt, plain",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 170,
            "unit": "g",
            "description": "1 container (approx. 170 g / 6 oz)"
        },
        "composition": {
            "energy": {
                "value": 97,
                "unit": "kcal",
                "kJ": 406
            },
            "macronutrients": {
                "protein": {
                    "value": 9,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 3.98,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 5,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 2.39,
                    "unit": "g"
                },
                "totalSugars": {
                    "value": 3.98,
                    "unit": "g"
                },
                "water": {
                    "value": 81.3,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 100,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.05,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 11,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.52,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 141,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 35,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.52,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "170891",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170891",
            "ndbNumber": "01258",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "Whole-milk strained Greek yogurt providing balanced creaminess and concentrated casein/whey protein."
    },
    {
        "id": "VERA:food:egg_white_boiled",
        "canonicalName": "Egg, white, cooked, hard-boiled",
        "commonName": "Egg White (Hard-Boiled)",
        "aliases": [
            "egg white boiled",
            "hard boiled egg white",
            "boiled egg white",
            "egg whites cooked"
        ],
        "foodCategory": "Dairy and Egg Products",
        "preparation": "cooked, hard-boiled, yolk removed",
        "rawVsCooked": "cooked",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 33,
            "unit": "g",
            "description": "1 large egg white (approx. 33 g)"
        },
        "composition": {
            "energy": {
                "value": 52,
                "unit": "kcal",
                "kJ": 218
            },
            "macronutrients": {
                "protein": {
                    "value": 10.9,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0.73,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 0.17,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 0.03,
                    "unit": "g"
                },
                "water": {
                    "value": 87.57,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 7,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.08,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 11,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0.03,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 163,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 166,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0.09,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "172184",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "172184",
            "ndbNumber": "01124",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "Hard-boiled egg albumin (white); isolated pure protein source virtually devoid of lipids and cholesterol."
    },
    {
        "id": "VERA:food:chia_seeds_raw",
        "canonicalName": "Seeds, chia seeds, dried",
        "commonName": "Chia Seeds (Raw)",
        "aliases": [
            "chia seeds",
            "raw chia seeds",
            "salvia hispanica seeds",
            "black chia seeds"
        ],
        "foodCategory": "Nut and Seed Products",
        "preparation": "raw dried mature seeds",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 28,
            "unit": "g",
            "description": "1 oz (approx. 2 tbsp / 28 g)"
        },
        "composition": {
            "energy": {
                "value": 486,
                "unit": "kcal",
                "kJ": 2033
            },
            "macronutrients": {
                "protein": {
                    "value": 16.54,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 42.12,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 30.74,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 34.4,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 3.33,
                    "unit": "g"
                },
                "water": {
                    "value": 5.8,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 631,
                    "unit": "mg"
                },
                "iron": {
                    "value": 7.72,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 335,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 4.58,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 407,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 16,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "170554",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170554",
            "ndbNumber": "12006",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Raw chia seeds (Salvia hispanica); rich in mucilaginous soluble fiber (34.4g) and alpha-linolenic acid (ALA)."
    },
    {
        "id": "VERA:food:flaxseeds_whole_raw",
        "canonicalName": "Seeds, flaxseed, whole, raw",
        "commonName": "Flaxseeds (Whole, Raw)",
        "aliases": [
            "flaxseeds",
            "flax seed whole",
            "linseed raw",
            "alsi seeds whole",
            "raw flax seeds"
        ],
        "foodCategory": "Nut and Seed Products",
        "preparation": "raw whole seeds",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 20,
            "unit": "g",
            "description": "approx. 2 tbsp whole seeds (20 g)"
        },
        "composition": {
            "energy": {
                "value": 534,
                "unit": "kcal",
                "kJ": 2234
            },
            "macronutrients": {
                "protein": {
                    "value": 18.29,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 28.88,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 42.16,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 27.3,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 3.66,
                    "unit": "g"
                },
                "water": {
                    "value": 6.96,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 255,
                    "unit": "mg"
                },
                "iron": {
                    "value": 5.73,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 392,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 4.34,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 813,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 30,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "169414",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "169414",
            "ndbNumber": "12220",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA analytical chemical laboratory assay"
        },
        "notes": "Whole brown flaxseed (Linum usitatissimum); dense in lignans, magnesium, and plant omega-3 fatty acids."
    },
    {
        "id": "VERA:food:pumpkin_seeds_pepitas_raw",
        "canonicalName": "Seeds, pumpkin and squash seed kernels, dried, raw",
        "commonName": "Pumpkin Seeds / Pepitas (Raw)",
        "aliases": [
            "pumpkin seeds",
            "pepitas",
            "raw pumpkin seeds",
            "kaddu ke beej raw",
            "squash seed kernels"
        ],
        "foodCategory": "Nut and Seed Products",
        "preparation": "raw dried hulled kernels (pepitas)",
        "rawVsCooked": "raw",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 28,
            "unit": "g",
            "description": "1 oz (approx. 28 g)"
        },
        "composition": {
            "energy": {
                "value": 559,
                "unit": "kcal",
                "kJ": 2339
            },
            "macronutrients": {
                "protein": {
                    "value": 30.23,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 10.71,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 49.05,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 6,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 8.66,
                    "unit": "g"
                },
                "water": {
                    "value": 5.23,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 46,
                    "unit": "mg"
                },
                "iron": {
                    "value": 8.82,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 592,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 7.81,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 809,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 7,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "170556",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "170556",
            "ndbNumber": "12014",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "Hulled raw pumpkin seeds (pepitas); exceptionally high plant-based protein (30.23g/100g), zinc (7.81mg), and magnesium (592mg)."
    },
    {
        "id": "VERA:food:olive_oil_extra_virgin",
        "canonicalName": "Oil, olive, salad or cooking, extra virgin",
        "commonName": "Extra-Virgin Olive Oil",
        "aliases": [
            "olive oil",
            "extra virgin olive oil",
            "evoo",
            "cold pressed olive oil"
        ],
        "foodCategory": "Fats and Oils",
        "preparation": "cold-extracted virgin oil from olive fruit",
        "rawVsCooked": "not_applicable",
        "referenceBasis": "per 100 g",
        "servingInfo": {
            "amount": 14,
            "unit": "g",
            "description": "1 tablespoon (approx. 14 g / 15 ml)"
        },
        "composition": {
            "energy": {
                "value": 884,
                "unit": "kcal",
                "kJ": 3699
            },
            "macronutrients": {
                "protein": {
                    "value": 0,
                    "unit": "g"
                },
                "carbohydrate": {
                    "value": 0,
                    "unit": "g"
                },
                "totalFat": {
                    "value": 100,
                    "unit": "g"
                },
                "dietaryFiber": {
                    "value": 0,
                    "unit": "g"
                },
                "saturatedFat": {
                    "value": 13.81,
                    "unit": "g"
                },
                "water": {
                    "value": 0,
                    "unit": "g"
                }
            },
            "micronutrients": {
                "calcium": {
                    "value": 1,
                    "unit": "mg"
                },
                "iron": {
                    "value": 0.56,
                    "unit": "mg"
                },
                "magnesium": {
                    "value": 0,
                    "unit": "mg"
                },
                "zinc": {
                    "value": 0,
                    "unit": "mg"
                },
                "potassium": {
                    "value": 1,
                    "unit": "mg"
                },
                "sodium": {
                    "value": 2,
                    "unit": "mg"
                },
                "vitaminB12": {
                    "value": 0,
                    "unit": "mcg"
                }
            }
        },
        "source": "USDA FoodData Central SR Legacy",
        "sourceIdentifier": "171413",
        "provenance": {
            "sourceDatabase": "USDA FoodData Central",
            "sourceType": "SR Legacy",
            "sourceId": "171413",
            "ndbNumber": "04053",
            "evidenceTier": "laboratory_verified",
            "derivationMethod": "direct_analytical_assay"
        },
        "confidence": {
            "rating": "high",
            "basis": "Official USDA laboratory analytical assay"
        },
        "notes": "100% lipid extract from Olea europaea; predominantly oleic acid (monounsaturated fatty acid ~73g/100g) and polyphenolic antioxidant fractions."
    }
];

    var CANONICAL_BATCH3_FOODS = [];

    var CANONICAL_BATCH4_FOODS = [];

    var CANONICAL_BATCH5_FOODS = [];

    var CANONICAL_BATCH6_FOODS = [];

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
        if (!entity || !entity.composition || !entity.servingInfo) return null;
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
        version: "2.0.0",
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
