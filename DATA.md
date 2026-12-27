# Data sources and limitations

Read the [27 December 2026 correction](CORRECTIONS.md) before using these estimates. The [source review register](data/nutrition/source-review.json) includes historical IDs for comparison. Only the generated food store and its active batches are for lookup. The register pins the associations for drift detection. It does not certify their accuracy.

The food catalog contains a selected subset of VERA entries attributed to **U.S. Department of Agriculture, Agricultural Research Service, Beltsville Human Nutrition Research Center, [FoodData Central](https://fdc.nal.usda.gov/)**. USDA publishes its FoodData Central data under CC0 1.0. The project adds aliases, descriptions and calculations. USDA does not certify this implementation.

Each JSON food record contains a provenance block. Use the source ID to check the original record, preparation method and units. Source IDs and nutrient values have not all been independently checked. Values derived from yield or portion calculations are estimates. An unavailable measurement should not be interpreted as zero.

Nutrient and evidence records include project summaries and references to external publications. Follow the source links to check the populations, outcomes, and limitations. The app does not perform a live literature search. An internal verification label is not an independent scientific review.

The MIT license applies to original software and its documentation. Referenced publications and third-party materials retain their own terms. Contributions should include a source, method and permission for redistribution. Do not submit private meal histories or copies of restricted tables.
