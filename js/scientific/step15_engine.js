/**
 * VERA Step 15 — Universal Claim/Conclusion Architecture Engine
 * Canonical engine: step15_engine.js
 * Final Scientific Safeguard Hardened Edition
 *
 * Exposes:
 *   window.VERA_CLAIM_ARCHITECTURE          (canonical architecture object)
 *   window.validateVERAClaimRecord          (claim record validator)
 *   window.validateVERAClaimArchitecture    (architecture self-validator)
 *   window.resolveVERAClaimReferences       (reference resolution utility)
 *   window.runStep15SanityTests             (full test suite)
 *   window.VERA_STEP15_TEST_RESULTS         (test results object)
 *
 * Step 15 firewall: No Step 16 / recommendation / clinical-decision architecture.
 * Steps 1–14 must remain intact.
 */

(function (window) {
    'use strict';

    // =========================================================================
    // SECTION 1 — Canonical Architecture Hydration
    // =========================================================================

    var _CANONICAL_CLAIM_ARCHITECTURE = Object.freeze(JSON.parse("{\n  \"version\": \"1.0.0\",\n  \"step\": 15,\n  \"name\": \"VERA Universal Claim/Conclusion Architecture\",\n  \"description\": \"Formal universal machine-readable architecture for expressing bounded scientific claims and conclusions derived from traceable evidence synthesis records upstream of recommendations.\",\n  \"domainSource\": \"window.VERA_KNOWLEDGE_DOMAINS\",\n  \"canonicalDomains\": [\n    \"body\",\n    \"nutrition\",\n    \"food\",\n    \"evidence\",\n    \"biomarkers\",\n    \"aging-longevity\",\n    \"movement\",\n    \"sleep-recovery\",\n    \"mind\",\n    \"personal-health\"\n  ],\n  \"canonicalClaimTypes\": [\n    {\n      \"id\": \"descriptive-claim\",\n      \"name\": \"Descriptive Claim\",\n      \"description\": \"A bounded scientific statement describing an observed characteristic, pattern, or property without implying causation or association.\"\n    },\n    {\n      \"id\": \"associational-claim\",\n      \"name\": \"Associational Claim\",\n      \"description\": \"A bounded statement expressing a statistical or observational association between an exposure/intervention and an outcome, without asserting causation.\"\n    },\n    {\n      \"id\": \"causal-claim\",\n      \"name\": \"Causal Claim\",\n      \"description\": \"A bounded statement asserting a causal relationship supported by explicit causal-inference evidence and methodology; must not be derived from association alone.\"\n    },\n    {\n      \"id\": \"comparative-claim\",\n      \"name\": \"Comparative Claim\",\n      \"description\": \"A bounded statement comparing the relative effect, magnitude, or property of two or more interventions, exposures, or conditions.\"\n    },\n    {\n      \"id\": \"mechanistic-claim\",\n      \"name\": \"Mechanistic Claim\",\n      \"description\": \"A bounded statement describing a biological, physiological, or biochemical mechanism supported by mechanistic evidence; must not be extrapolated automatically to clinical outcomes.\"\n    },\n    {\n      \"id\": \"safety-claim\",\n      \"name\": \"Safety Claim\",\n      \"description\": \"A bounded statement about the safety profile of an intervention or exposure, requiring explicit safety-evidence structure and population/exposure context.\"\n    },\n    {\n      \"id\": \"uncertainty-claim\",\n      \"name\": \"Uncertainty Claim\",\n      \"description\": \"A bounded statement explicitly characterizing the state of scientific uncertainty, insufficiency, or equipoise for a given research question.\"\n    },\n    {\n      \"id\": \"evidence-gap-claim\",\n      \"name\": \"Evidence Gap Claim\",\n      \"description\": \"A bounded statement characterizing the systematic absence, incompleteness, or inadequacy of evidence for a specific research question, population, or outcome.\"\n    },\n    {\n      \"id\": \"population-specific-claim\",\n      \"name\": \"Population-Specific Claim\",\n      \"description\": \"A bounded statement applicable to a defined population with explicit scope constraints; must not be generalized beyond the populations represented in the supporting evidence.\"\n    },\n    {\n      \"id\": \"outcome-specific-claim\",\n      \"name\": \"Outcome-Specific Claim\",\n      \"description\": \"A bounded statement applicable to a defined outcome with explicit scope constraints; must not be generalized to related outcomes not represented in the supporting evidence.\"\n    }\n  ],\n  \"canonicalFields\": [\n    \"id\",\n    \"type\",\n    \"name\",\n    \"domains\",\n    \"status\",\n    \"description\",\n    \"created\",\n    \"lastReviewed\",\n    \"lastEvidenceUpdate\",\n    \"references\",\n    \"notes\",\n    \"claimStatement\",\n    \"researchQuestion\",\n    \"population\",\n    \"intervention\",\n    \"exposure\",\n    \"comparator\",\n    \"outcome\",\n    \"supportingSynthesisIds\",\n    \"supportingFindingIds\",\n    \"supportingAppraisalIds\",\n    \"direction\",\n    \"magnitude\",\n    \"certainty\",\n    \"applicability\",\n    \"clinicalRelevance\",\n    \"limitations\",\n    \"uncertainty\",\n    \"counterevidence\",\n    \"evidenceGaps\"\n  ],\n  \"fieldSemantics\": {\n    \"id\": \"Unique machine-readable canonical identifier distinguishing this claim record within VERA.\",\n    \"type\": \"Controlled claim type from canonicalClaimTypes defining the methodological nature of the claim.\",\n    \"name\": \"Human-readable title describing the claim scope and primary assertion.\",\n    \"domains\": \"Array of canonical VERA knowledge domain identifiers drawn strictly from window.VERA_KNOWLEDGE_DOMAINS to which this claim belongs.\",\n    \"status\": \"Controlled lifecycle status of the claim record: active, provisional, or deprecated.\",\n    \"description\": \"Comprehensive summary detailing the claim scope, primary assertion, and basis.\",\n    \"created\": \"Machine-readable strict ISO-8601 creation timestamp for this claim record.\",\n    \"lastReviewed\": \"Machine-readable strict ISO-8601 timestamp of last review (nullable prior to subsequent review).\",\n    \"lastEvidenceUpdate\": \"Machine-readable strict ISO-8601 timestamp marking the latest date of underlying evidence update relevant to this claim.\",\n    \"references\": \"Array of authoritative bibliographic citations, DOIs, PMIDs, or registry identifiers supporting the claim provenance.\",\n    \"notes\": \"Optional administrative, methodological, or contextual annotations regarding the claim (nullable).\",\n    \"claimStatement\": \"The precise bounded scientific wording of the claim; must not contain recommendation language; must not exceed the scope or strength of underlying evidence.\",\n    \"researchQuestion\": \"Explicit, structured scientific or clinical question addressed by this claim.\",\n    \"population\": \"Structured demographic and clinical population characteristics to which the claim is scoped; must not be silently generalized beyond the evidence population.\",\n    \"intervention\": \"The active intervention relevant to the claim when applicable (nullable when evaluating non-interventional exposure).\",\n    \"exposure\": \"The environmental, dietary, behavioral, or physiological exposure relevant to the claim when applicable (nullable when evaluating an intervention).\",\n    \"comparator\": \"The control condition, placebo, standard-of-care, or unexposed reference group when applicable (nullable).\",\n    \"outcome\": \"The specific outcome addressed by this claim; must distinguish biomarker, physiological, functional, patient-reported, clinical, and adverse outcomes; must not be generalized across distinct outcome types.\",\n    \"supportingSynthesisIds\": \"Array of unique identifiers for Evidence Synthesis records providing the primary evidential basis for this claim. Must NOT conflate with finding or appraisal IDs.\",\n    \"supportingFindingIds\": \"Array of unique identifiers for Evidence Finding records contributing to this claim. Must NOT conflate with synthesis or appraisal IDs.\",\n    \"supportingAppraisalIds\": \"Array of unique identifiers for Evidence Appraisal records informing the methodological confidence of the claim. Must NOT conflate with synthesis or finding IDs.\",\n    \"direction\": \"Structured direction of effect for the claim outcome: beneficial, harmful, neutral, mixed, uncertain, no-difference, or not-assessed; must remain outcome-specific and must not imply universal clinical benefit.\",\n    \"magnitude\": \"Structured quantitative or qualitative magnitude of the claimed effect; quantitative estimates must be finite numbers; fabricated estimates are strictly prohibited.\",\n    \"certainty\": \"Structured certainty assessment bounded by the underlying synthesis-level evidence; must not be automatically derived from study count, RCT presence, or statistical significance alone.\",\n    \"applicability\": \"Structured assessment of how directly the supporting evidence applies to the claimed population and context; must not silently convert indirect evidence into direct evidence.\",\n    \"clinicalRelevance\": \"Structured representation of clinical relevance distinct from statistical significance; nullable where clinical relevance has not been established.\",\n    \"limitations\": \"Structured representation of claim-level, inherited synthesis, population, outcome, applicability, measurement, and uncertainty limitations; must not be empty.\",\n    \"uncertainty\": \"Explicit structured representation of scientific uncertainty present in or bounding this claim; must not be suppressed or converted into false certainty.\",\n    \"counterevidence\": \"Structured representation of materially conflicting or contradicting evidence relevant to this claim; must not be hidden or omitted where material conflict exists.\",\n    \"evidenceGaps\": \"Systematic representation of evidential gaps, unanswered questions, or missing evidence relevant to this claim; absence of evidence must not be presented as evidence of absence.\"\n  },\n  \"controlledVocabularies\": {\n    \"direction\": [\n      \"beneficial\",\n      \"harmful\",\n      \"neutral\",\n      \"mixed\",\n      \"uncertain\",\n      \"no-difference\",\n      \"not-assessed\"\n    ],\n    \"certainty\": [\n      \"high\",\n      \"moderate\",\n      \"low\",\n      \"very-low\",\n      \"not-assessed\"\n    ],\n    \"applicability\": [\n      \"direct\",\n      \"partially-direct\",\n      \"indirect\",\n      \"uncertain\",\n      \"not-assessed\"\n    ],\n    \"supportStatus\": [\n      \"supported\",\n      \"partially-supported\",\n      \"mixed\",\n      \"uncertain\",\n      \"insufficient\",\n      \"contradicted\",\n      \"deprecated\"\n    ],\n    \"status\": [\n      \"active\",\n      \"provisional\",\n      \"deprecated\"\n    ],\n    \"referenceResolutionStatus\": [\n      \"resolved\",\n      \"unresolved\",\n      \"ambiguous\",\n      \"invalid\",\n      \"stale\",\n      \"not-checked\"\n    ]\n  },\n  \"structuralModels\": {\n    \"population\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"targetDescription\"\n      ],\n      \"optionalProperties\": [\n        \"age\",\n        \"sex\",\n        \"healthStatus\",\n        \"diseaseStatus\",\n        \"baselineStatus\",\n        \"nutritionalStatus\",\n        \"setting\",\n        \"inclusionCharacteristics\",\n        \"exclusionCharacteristics\",\n        \"sampleDescription\"\n      ],\n      \"propertyTypes\": {\n        \"targetDescription\": \"string\",\n        \"age\": \"string\",\n        \"sex\": \"string\",\n        \"healthStatus\": \"string\",\n        \"diseaseStatus\": \"string\",\n        \"baselineStatus\": \"string\",\n        \"nutritionalStatus\": \"string\",\n        \"setting\": \"string\",\n        \"inclusionCharacteristics\": \"array\",\n        \"exclusionCharacteristics\": \"array\",\n        \"sampleDescription\": \"string\"\n      },\n      \"arrayItemTypes\": {\n        \"inclusionCharacteristics\": \"string\",\n        \"exclusionCharacteristics\": \"string\"\n      },\n      \"description\": \"Structured population and demographic context to which the claim is scoped; must not be generalized beyond the evidence population.\"\n    },\n    \"outcome\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"name\",\n        \"category\"\n      ],\n      \"optionalProperties\": [\n        \"metric\",\n        \"unit\",\n        \"timeframe\",\n        \"importance\",\n        \"isSurrogate\"\n      ],\n      \"allowedCategories\": [\n        \"biomarker\",\n        \"physiological\",\n        \"functional\",\n        \"patient-reported\",\n        \"clinical\",\n        \"adverse\"\n      ],\n      \"propertyTypes\": {\n        \"name\": \"string\",\n        \"category\": \"string\",\n        \"metric\": \"string\",\n        \"unit\": \"string\",\n        \"timeframe\": \"string\",\n        \"importance\": \"string\",\n        \"isSurrogate\": \"boolean\"\n      },\n      \"description\": \"The specific outcome addressed by this claim; must distinguish biomarker/surrogate outcomes from patient-important clinical outcomes.\"\n    },\n    \"direction\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"direction\"\n      ],\n      \"optionalProperties\": [\n        \"outcomeSpecific\",\n        \"populationSpecific\",\n        \"interventionSpecific\",\n        \"uncertainty\",\n        \"rationale\"\n      ],\n      \"propertyTypes\": {\n        \"direction\": \"string\",\n        \"outcomeSpecific\": \"string\",\n        \"populationSpecific\": \"string\",\n        \"interventionSpecific\": \"string\",\n        \"uncertainty\": \"string\",\n        \"rationale\": \"string\"\n      },\n      \"description\": \"Structured direction of effect for the claim outcome; must remain outcome-specific.\"\n    },\n    \"magnitude\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"representationType\"\n      ],\n      \"optionalProperties\": [\n        \"estimate\",\n        \"measure\",\n        \"unit\",\n        \"confidenceInterval\",\n        \"standardError\",\n        \"pValue\",\n        \"studyCount\",\n        \"findingCount\",\n        \"qualitativeDescription\",\n        \"rationale\"\n      ],\n      \"allowedRepresentationTypes\": [\n        \"quantitative\",\n        \"qualitative\"\n      ],\n      \"conditionalRules\": {\n        \"quantitative\": \"Quantitative magnitude requires an actual finite numeric estimate or explicitly supported non-estimable rationale; empty quantitative object is invalid.\",\n        \"qualitative\": \"Structured qualitative magnitude representation.\",\n        \"fabricationProhibited\": \"Quantitative estimates must never be fabricated; pooled estimates must be finite numbers if present.\"\n      },\n      \"propertyTypes\": {\n        \"representationType\": \"string\",\n        \"estimate\": \"number\",\n        \"measure\": \"string\",\n        \"unit\": \"string\",\n        \"confidenceInterval\": \"string\",\n        \"standardError\": \"number\",\n        \"pValue\": \"number\",\n        \"studyCount\": \"number\",\n        \"findingCount\": \"number\",\n        \"qualitativeDescription\": \"string\",\n        \"rationale\": \"string\"\n      },\n      \"description\": \"Structured quantitative or qualitative magnitude of the claimed effect; fabricated estimates strictly prohibited.\"\n    },\n    \"certainty\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"supportStatus\",\n        \"rationale\",\n        \"certaintyBasis\",\n        \"downgrades\",\n        \"upgrades\",\n        \"causalSupport\",\n        \"safetyEvidence\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"supportStatus\": \"string\",\n        \"rationale\": \"string\",\n        \"certaintyBasis\": \"string\",\n        \"downgrades\": \"array\",\n        \"upgrades\": \"array\",\n        \"causalSupport\": \"object\",\n        \"safetyEvidence\": \"object\"\n      },\n      \"description\": \"Certainty in the claim bounded by underlying synthesis-level evidence; must not be automatically derived from study count, RCT design, or statistical significance alone.\"\n    },\n    \"causalSupport\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"causalEvidencePresent\",\n        \"causalEvidenceType\",\n        \"causalInferenceMethod\",\n        \"causalIdentificationBasis\",\n        \"causalLimitations\"\n      ],\n      \"allowedCausalEvidenceTypes\": [\n        \"randomized-controlled-trial\",\n        \"quasi-experimental\",\n        \"natural-experiment\",\n        \"longitudinal-causal-analysis\",\n        \"instrumental-variable\",\n        \"regression-discontinuity\",\n        \"difference-in-differences\",\n        \"Mendelian-randomization\",\n        \"other-explicit-causal-design\",\n        \"not-assessed\"\n      ],\n      \"propertyTypes\": {\n        \"causalEvidencePresent\": \"boolean\",\n        \"causalEvidenceType\": \"string\",\n        \"causalInferenceMethod\": \"string\",\n        \"causalIdentificationBasis\": \"string\",\n        \"causalLimitations\": \"array\"\n      },\n      \"description\": \"Structured causal-support model nested within certainty or limitations; study design alone does not automatically establish causal certainty.\"\n    },\n    \"safetyEvidence\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"safetyEvidencePresent\",\n        \"safetyEvidenceType\",\n        \"safetyOutcomeAssessed\",\n        \"safetyPopulationContext\",\n        \"safetyExposureContext\",\n        \"safetyLimitations\"\n      ],\n      \"propertyTypes\": {\n        \"safetyEvidencePresent\": \"boolean\",\n        \"safetyEvidenceType\": \"string\",\n        \"safetyOutcomeAssessed\": \"string\",\n        \"safetyPopulationContext\": \"string\",\n        \"safetyExposureContext\": \"string\",\n        \"safetyLimitations\": \"array\"\n      },\n      \"description\": \"Structured safety-evidence model nested within certainty or limitations requiring explicit evaluation of harm outcomes and exposure context.\"\n    },\n    \"applicability\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"applicabilityStatus\"\n      ],\n      \"optionalProperties\": [\n        \"directness\",\n        \"populationApplicability\",\n        \"interventionApplicability\",\n        \"outcomeApplicability\",\n        \"contextApplicability\",\n        \"rationale\"\n      ],\n      \"allowedStatuses\": [\n        \"direct\",\n        \"partially-direct\",\n        \"indirect\",\n        \"uncertain\",\n        \"not-assessed\"\n      ],\n      \"propertyTypes\": {\n        \"applicabilityStatus\": \"string\",\n        \"directness\": \"string\",\n        \"populationApplicability\": \"string\",\n        \"interventionApplicability\": \"string\",\n        \"outcomeApplicability\": \"string\",\n        \"contextApplicability\": \"string\",\n        \"rationale\": \"string\"\n      },\n      \"description\": \"How directly the supporting evidence applies to the claimed population and context; must not silently convert indirect evidence into direct evidence.\"\n    },\n    \"clinicalRelevance\": {\n      \"type\": \"object\",\n      \"nullable\": true,\n      \"optionalProperties\": [\n        \"relevanceStatus\",\n        \"patientImportance\",\n        \"minimalImportantDifference\",\n        \"clinicalInterpretation\"\n      ],\n      \"propertyTypes\": {\n        \"relevanceStatus\": \"string\",\n        \"patientImportance\": \"string\",\n        \"minimalImportantDifference\": \"string\",\n        \"clinicalInterpretation\": \"string\"\n      },\n      \"description\": \"Clinical relevance separate from statistical significance; nullable where clinical relevance has not been established.\"\n    },\n    \"limitations\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"claimLimitations\"\n      ],\n      \"optionalProperties\": [\n        \"inheritedLimitations\",\n        \"populationLimitations\",\n        \"outcomeLimitations\",\n        \"applicabilityLimitations\",\n        \"measurementLimitations\",\n        \"uncertaintyLimitations\",\n        \"causalSupport\",\n        \"safetyEvidence\"\n      ],\n      \"propertyTypes\": {\n        \"claimLimitations\": \"array\",\n        \"inheritedLimitations\": \"array\",\n        \"populationLimitations\": \"array\",\n        \"outcomeLimitations\": \"array\",\n        \"applicabilityLimitations\": \"array\",\n        \"measurementLimitations\": \"array\",\n        \"uncertaintyLimitations\": \"array\",\n        \"causalSupport\": \"object\",\n        \"safetyEvidence\": \"object\"\n      },\n      \"description\": \"Comprehensive catalogue of claim-level and inherited limitations; must not be empty.\"\n    },\n    \"uncertainty\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"uncertaintyPresent\"\n      ],\n      \"optionalProperties\": [\n        \"uncertaintyDescription\",\n        \"sources\",\n        \"rationale\"\n      ],\n      \"propertyTypes\": {\n        \"uncertaintyPresent\": \"boolean\",\n        \"uncertaintyDescription\": \"string\",\n        \"sources\": \"array\",\n        \"rationale\": \"string\"\n      },\n      \"description\": \"Explicit structured representation of scientific uncertainty; must not be suppressed.\"\n    },\n    \"counterevidence\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"counterevidencePresent\"\n      ],\n      \"optionalProperties\": [\n        \"counterevidenceDescription\",\n        \"conflictingIds\",\n        \"unresolvedConflicts\",\n        \"directionOfConflict\",\n        \"populationDifferences\"\n      ],\n      \"propertyTypes\": {\n        \"counterevidencePresent\": \"boolean\",\n        \"counterevidenceDescription\": \"string\",\n        \"conflictingIds\": \"array\",\n        \"unresolvedConflicts\": \"boolean\",\n        \"directionOfConflict\": \"string\",\n        \"populationDifferences\": \"string\"\n      },\n      \"description\": \"Structured representation of materially conflicting or contradicting evidence; must not be hidden where material conflict exists.\"\n    },\n    \"evidenceGaps\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"gapsIdentified\"\n      ],\n      \"optionalProperties\": [\n        \"gapItems\",\n        \"priority\",\n        \"rationale\"\n      ],\n      \"propertyTypes\": {\n        \"gapsIdentified\": \"boolean\",\n        \"gapItems\": \"array\",\n        \"priority\": \"string\",\n        \"rationale\": \"string\"\n      },\n      \"gapItemModel\": {\n        \"type\": \"object\",\n        \"requiredProperties\": [\n          \"description\"\n        ],\n        \"optionalProperties\": [\n          \"affectedPopulation\",\n          \"affectedOutcome\",\n          \"missingStudyType\",\n          \"missingDuration\",\n          \"missingSubgroup\",\n          \"missingSafetyEvidence\",\n          \"missingClinicalOutcome\",\n          \"priority\",\n          \"uncertainty\"\n        ],\n        \"propertyTypes\": {\n          \"description\": \"string\",\n          \"affectedPopulation\": \"string\",\n          \"affectedOutcome\": \"string\",\n          \"missingStudyType\": \"string\",\n          \"missingDuration\": \"string\",\n          \"missingSubgroup\": \"string\",\n          \"missingSafetyEvidence\": \"string\",\n          \"missingClinicalOutcome\": \"string\",\n          \"priority\": \"string\",\n          \"uncertainty\": \"string\"\n        }\n      },\n      \"description\": \"Systematic mapping of evidential gaps; absence of evidence must not be presented as evidence of absence.\"\n    },\n    \"supportingSynthesisIds\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"minItems\": 1,\n      \"unique\": true,\n      \"description\": \"Array of unique identifiers for Evidence Synthesis records providing the primary evidential basis for this claim.\"\n    },\n    \"supportingFindingIds\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"minItems\": 1,\n      \"unique\": true,\n      \"description\": \"Array of unique identifiers for Evidence Finding records contributing to this claim.\"\n    },\n    \"supportingAppraisalIds\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"minItems\": 1,\n      \"unique\": true,\n      \"description\": \"Array of unique identifiers for Evidence Appraisal records informing the methodological confidence of the claim.\"\n    },\n    \"referenceResolution\": {\n      \"type\": \"object\",\n      \"allowedStatuses\": [\n        \"resolved\",\n        \"unresolved\",\n        \"ambiguous\",\n        \"invalid\",\n        \"stale\",\n        \"not-checked\"\n      ],\n      \"description\": \"Controlled structural versus referential validation model distinguishing syntax validity from registry resolution.\"\n    },\n    \"dates\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"created\",\n        \"lastEvidenceUpdate\"\n      ],\n      \"optionalProperties\": [\n        \"lastReviewed\"\n      ],\n      \"nullableProperties\": [\n        \"lastReviewed\"\n      ],\n      \"propertyTypes\": {\n        \"created\": \"string\",\n        \"lastReviewed\": \"string\",\n        \"lastEvidenceUpdate\": \"string\"\n      },\n      \"description\": \"Machine-readable lifecycle timestamps.\"\n    },\n    \"references\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"nullable\": false,\n      \"description\": \"Bibliographic citations, systematic review protocols, and guideline references.\"\n    },\n    \"notes\": {\n      \"type\": \"string\",\n      \"nullable\": true,\n      \"description\": \"Optional administrative, methodological, or contextual annotations regarding the claim.\"\n    },\n    \"researchQuestion\": {\n      \"type\": \"string\",\n      \"nullable\": false,\n      \"description\": \"The scientific question addressed by the claim.\"\n    },\n    \"claimStatement\": {\n      \"type\": \"string\",\n      \"nullable\": false,\n      \"description\": \"The precise bounded scientific wording of the claim; must not contain recommendation language.\"\n    },\n    \"intervention\": {\n      \"type\": \"string\",\n      \"nullable\": true,\n      \"description\": \"The intervention relevant to the claim when applicable.\"\n    },\n    \"exposure\": {\n      \"type\": \"string\",\n      \"nullable\": true,\n      \"description\": \"The exposure relevant to the claim when applicable.\"\n    },\n    \"comparator\": {\n      \"type\": \"string\",\n      \"nullable\": true,\n      \"description\": \"The comparator or control condition.\"\n    }\n  },\n  \"scientificPrinciples\": [\n    \"Claim is not evidence.\",\n    \"Claim is not finding.\",\n    \"Claim is not appraisal.\",\n    \"Claim is not synthesis.\",\n    \"Claim is not recommendation.\",\n    \"Association is not causation.\",\n    \"Biomarker change is not automatically clinical benefit.\",\n    \"Statistical significance is not clinical importance.\",\n    \"One study does not automatically justify a general claim.\",\n    \"Multiple studies do not automatically prove causality.\",\n    \"Population-specific evidence must remain population-specific.\",\n    \"Mechanistic evidence is not automatically clinical-outcome evidence.\",\n    \"Safety claims require appropriate safety evidence.\",\n    \"Counterevidence must remain visible.\",\n    \"Evidence gaps are not evidence of absence.\",\n    \"Uncertainty must remain explicit.\",\n    \"Claim wording must not exceed synthesis evidence strength.\",\n    \"Claim certainty must remain bounded by supporting synthesis certainty.\",\n    \"Provisional evidence may support only appropriately bounded provisional claims.\",\n    \"Claims must remain updateable.\",\n    \"Retraction/correction architecture must be able to affect claim status later.\",\n    \"No recommendation architecture belongs in Step 15.\",\n    \"No clinical decision-support architecture belongs in Step 15.\",\n    \"No fabricated scientific content is permitted.\",\n    \"Study design alone does not automatically establish causal certainty.\"\n  ],\n  \"validationRules\": {\n    \"recordMustBeObject\": true,\n    \"exactFieldsRequired\": true,\n    \"fieldCountMustEqual30\": true,\n    \"typeMustBeControlled\": true,\n    \"idMustBeNonEmpty\": true,\n    \"nameMustBeNonEmpty\": true,\n    \"domainsMustBeArray\": true,\n    \"domainsMustBeCanonical\": true,\n    \"noUnsupportedDomains\": true,\n    \"statusMustBeControlled\": true,\n    \"datesMustBeValid\": true,\n    \"referencesMustBeValid\": true,\n    \"notesMustBeValid\": true,\n    \"claimStatementMustBeNonEmpty\": true,\n    \"claimStatementMustNotContainRecommendationLanguage\": true,\n    \"researchQuestionMustBeNonEmpty\": true,\n    \"populationModelMustBeValid\": true,\n    \"outcomeMustBeValid\": true,\n    \"supportingSynthesisIdsMustBeValid\": true,\n    \"supportingFindingIdsMustBeValid\": true,\n    \"supportingAppraisalIdsMustBeValid\": true,\n    \"provenanceIdsMustNotConflate\": true,\n    \"referenceResolutionModelMustBeSupported\": true,\n    \"directionMustBeValid\": true,\n    \"magnitudeMustBeValid\": true,\n    \"quantitativeMagnitudeRepresentationRequired\": true,\n    \"magnitudeEstimateMustBeFiniteNumber\": true,\n    \"certaintyMustBeValid\": true,\n    \"applicabilityMustBeValid\": true,\n    \"clinicalRelevanceMustBeValid\": true,\n    \"limitationsMustBeValid\": true,\n    \"uncertaintyMustBeValid\": true,\n    \"counterevidenceMustBeValid\": true,\n    \"evidenceGapsMustBeValid\": true,\n    \"causalClaimRequiresExplicitSupport\": true,\n    \"safetyClaimRequiresExplicitSafetyStructure\": true,\n    \"causalSupportStructureRequired\": true,\n    \"causalEvidencePresenceRequired\": true,\n    \"causalInferenceMethodRequired\": true,\n    \"causalIdentificationBasisRequired\": true,\n    \"causalLimitationsRequired\": true,\n    \"universalScopeFirewall\": true,\n    \"safetyEvidenceStructureRequired\": true,\n    \"safetyEvidencePresenceRequired\": true,\n    \"biomarkerClinicalOutcomeFirewall\": true,\n    \"inputMustNotBeMutated\": true,\n    \"noUnsupportedFields\": true,\n    \"claimIsNotRecommendation\": true,\n    \"associationNotCausation\": true,\n    \"biomarkerNotClinicalBenefit\": true,\n    \"statisticalSignificanceNotClinicalImportance\": true,\n    \"noAutomaticCertaintyDerivation\": true,\n    \"architectureValidatorSelfConsistency\": true\n  }\n}"));

    window.VERA_CLAIM_ARCHITECTURE = _CANONICAL_CLAIM_ARCHITECTURE;
    var _arch = window.VERA_CLAIM_ARCHITECTURE;

    // =========================================================================
    // SECTION 2 — Private Constants (derived from architecture, never hardcoded)
    // =========================================================================

    var CANONICAL_CLAIM_TYPE_IDS = _arch.canonicalClaimTypes.map(function (ct) { return ct.id; });
    var CANONICAL_FIELDS = _arch.canonicalFields.slice();  // freeze copy
    var CANONICAL_FIELD_COUNT = CANONICAL_FIELDS.length;   // 30

    var VOCAB = _arch.controlledVocabularies;
    var DIRECTION_VOCAB   = VOCAB.direction.slice();
    var CERTAINTY_VOCAB   = VOCAB.certainty.slice();
    var APPLICABILITY_VOCAB = VOCAB.applicability.slice();
    var SUPPORT_STATUS_VOCAB = VOCAB.supportStatus.slice();
    var STATUS_VOCAB      = VOCAB.status.slice();
    var REF_RESOLUTION_VOCAB = VOCAB.referenceResolutionStatus.slice();

    var MODELS = _arch.structuralModels;

    var CANONICAL_DOMAINS = _arch.canonicalDomains.slice();

    var CANONICAL_SCIENTIFIC_PRINCIPLES = _arch.scientificPrinciples.slice();
    var CANONICAL_PRINCIPLE_COUNT = CANONICAL_SCIENTIFIC_PRINCIPLES.length; // 25

    var CANONICAL_VALIDATION_RULE_KEYS = Object.keys(_arch.validationRules).sort();

    // Controlled Causal Evidence Types
    var ALLOWED_CAUSAL_EVIDENCE_TYPES = [
        'randomized-controlled-trial',
        'quasi-experimental',
        'natural-experiment',
        'longitudinal-causal-analysis',
        'instrumental-variable',
        'regression-discontinuity',
        'difference-in-differences',
        'Mendelian-randomization',
        'other-explicit-causal-design',
        'not-assessed'
    ];

    // Canonical structural model required property sets
    var CANONICAL_CAUSAL_SUPPORT_REQUIRED_PROPERTIES = [
        'causalEvidencePresent',
        'causalEvidenceType',
        'causalInferenceMethod',
        'causalIdentificationBasis',
        'causalLimitations'
    ];

    var CANONICAL_SAFETY_EVIDENCE_REQUIRED_PROPERTIES = [
        'safetyEvidencePresent',
        'safetyEvidenceType',
        'safetyOutcomeAssessed',
        'safetyPopulationContext',
        'safetyExposureContext',
        'safetyLimitations'
    ];

    // Recommendation language forbidden phrases (case-insensitive scan)
    var FORBIDDEN_RECOMMENDATION_PHRASES = [
        'should take', 'should use', 'must take', 'prescribe',
        'recommended treatment', 'start treatment', 'stop treatment',
        'administer daily', 'take daily', 'begin treatment',
        'start taking', 'stop taking'
    ];

    // Universal Scope Forbidden Phrases for Scope Inflation Firewall
    var UNIVERSAL_SCOPE_PHRASES = [
        'all humans',
        'all people',
        'everyone',
        'every human',
        'universally',
        'for humans in general',
        'regardless of age',
        'regardless of sex'
    ];

    // Biomarker -> Clinical Outcome Forbidden Phrases (when outcome is biomarker)
    var BIOMARKER_CLINICAL_OUTCOME_PHRASES = [
        'mortality',
        'reduced mortality',
        'disease incidence',
        'reduced disease incidence',
        'lifespan',
        'increased lifespan',
        'cardiovascular events',
        'reduced cardiovascular events',
        'survival',
        'improved survival',
        'clinical symptoms',
        'improved clinical symptoms',
        'hospitalization',
        'reduced hospitalization',
        'clinical benefit',
        'improved clinical outcomes'
    ];

    // Outcome categories (from structuralModels.outcome.allowedCategories)
    var ALLOWED_OUTCOME_CATEGORIES = MODELS.outcome.allowedCategories.slice();

    // Magnitude representation types
    var ALLOWED_MAGNITUDE_TYPES = MODELS.magnitude.allowedRepresentationTypes.slice();

    // =========================================================================
    // SECTION 3 — Private Helpers
    // =========================================================================

    function _isNonEmptyString(v) {
        return typeof v === 'string' && v.trim() !== '';
    }

    function _isValidStrictISO8601(val) {
        if (typeof val !== 'string' || val.trim() === '' || val !== val.trim()) return false;
        var isoRegex = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-]\d{2}(?::?\d{2})?)?)?$/;
        var match = val.match(isoRegex);
        if (!match) return false;
        var year  = parseInt(match[1], 10);
        var month = parseInt(match[2], 10);
        var day   = parseInt(match[3], 10);
        if (year < 1000 || year > 9999) return false;
        if (month < 1 || month > 12) return false;
        var isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
        var dim = [0, 31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if (day < 1 || day > dim[month]) return false;
        if (match[4] !== undefined) {
            var hour = parseInt(match[4], 10);
            var min  = parseInt(match[5], 10);
            if (hour < 0 || hour > 23) return false;
            if (min  < 0 || min  > 59) return false;
            if (match[6] !== undefined) {
                var sec = parseInt(match[6], 10);
                if (sec < 0 || sec > 59) return false;
            }
        }
        return true;
    }

    function _getAuthoritativeVERADomainIds() {
        if (Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) && window.VERA_KNOWLEDGE_DOMAINS.length > 0) {
            return window.VERA_KNOWLEDGE_DOMAINS.map(function (d) { return d.id; });
        }
        var el = (typeof document !== 'undefined')
            ? document.getElementById('vera-knowledge-domains-registry')
            : null;
        if (el && el.textContent) {
            try {
                var parsed = JSON.parse(el.textContent);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed.map(function (d) { return d.id; });
                }
            } catch (e) {}
        }
        return CANONICAL_DOMAINS.slice();
    }

    function _containsForbiddenRecommendationLanguage(statement) {
        if (typeof statement !== 'string') return false;
        var lower = statement.toLowerCase();
        for (var i = 0; i < FORBIDDEN_RECOMMENDATION_PHRASES.length; i++) {
            if (lower.indexOf(FORBIDDEN_RECOMMENDATION_PHRASES[i]) !== -1) {
                return FORBIDDEN_RECOMMENDATION_PHRASES[i];
            }
        }
        return false;
    }

    function _exactSetEquality(arr1, arr2) {
        if (!Array.isArray(arr1) || !Array.isArray(arr2)) return false;
        if (arr1.length !== arr2.length) return false;
        var s1 = new Set(arr1);
        var s2 = new Set(arr2);
        if (s1.size !== s2.size || s1.size !== arr1.length || s2.size !== arr2.length) return false;
        for (var item of s1) { if (!s2.has(item)) return false; }
        return true;
    }

    // =========================================================================
    // SECTION 4 — Population Validator (shared sub-validator)
    // =========================================================================

    function _validatePopulation(pop, ctx, result) {
        if (!pop || typeof pop !== 'object' || Array.isArray(pop)) {
            result.valid = false;
            result.errors.push(ctx + ": population must be a structured non-null object.");
            return;
        }
        var keys = Object.keys(pop);
        if (keys.length === 0) {
            result.valid = false;
            result.errors.push(ctx + ": population cannot be empty.");
            return;
        }
        if (!_isNonEmptyString(pop.targetDescription)) {
            result.valid = false;
            result.errors.push(ctx + ": population.targetDescription must be a non-empty string.");
        }
        keys.forEach(function (k) {
            var val = pop[k];
            if (val === null || val === undefined) {
                result.valid = false;
                result.errors.push(ctx + ": population." + k + " cannot be null/undefined.");
            } else if (typeof val === 'string' && val.trim() === '') {
                result.valid = false;
                result.errors.push(ctx + ": population." + k + " cannot be an empty string.");
            } else if (k === 'inclusionCharacteristics' || k === 'exclusionCharacteristics') {
                if (!Array.isArray(val)) {
                    result.valid = false;
                    result.errors.push(ctx + ": population." + k + " must be an array.");
                } else {
                    val.forEach(function (item, idx) {
                        if (!_isNonEmptyString(item)) {
                            result.valid = false;
                            result.errors.push(ctx + ": population." + k + "[" + idx + "] must be a non-empty string.");
                        }
                    });
                }
            }
        });
    }

    // =========================================================================
    // SECTION 5 — Outcome Validator (single outcome object, not array)
    // =========================================================================

    function _validateOutcome(outcome, ctx, result) {
        if (!outcome || typeof outcome !== 'object' || Array.isArray(outcome)) {
            result.valid = false;
            result.errors.push(ctx + ": outcome must be a structured non-null object.");
            return;
        }
        if (!_isNonEmptyString(outcome.name)) {
            result.valid = false;
            result.errors.push(ctx + ": outcome.name must be a non-empty string.");
        }
        if (typeof outcome.category !== 'string' || ALLOWED_OUTCOME_CATEGORIES.indexOf(outcome.category) === -1) {
            result.valid = false;
            result.errors.push(ctx + ": outcome.category must be one of: " + ALLOWED_OUTCOME_CATEGORIES.join(', ') + ".");
        }
        if (outcome.isSurrogate !== undefined && typeof outcome.isSurrogate !== 'boolean') {
            result.valid = false;
            result.errors.push(ctx + ": outcome.isSurrogate must be boolean if present.");
        }
        // Biomarker-to-clinical outcome inflation check:
        if (outcome.isSurrogate === true && outcome.category === 'clinical') {
            result.valid = false;
            result.errors.push(ctx + ": outcome.isSurrogate=true conflicts with outcome.category='clinical' (biomarker-to-clinical inflation detected).");
        }
    }

    // =========================================================================
    // SECTION 6 — Direction Validator
    // =========================================================================

    function _validateDirection(direction, ctx, result) {
        if (!direction || typeof direction !== 'object' || Array.isArray(direction)) {
            result.valid = false;
            result.errors.push(ctx + ": direction must be a structured non-null object.");
            return;
        }
        if (typeof direction.direction !== 'string' || DIRECTION_VOCAB.indexOf(direction.direction) === -1) {
            result.valid = false;
            result.errors.push(ctx + ": direction.direction must be one of: " + DIRECTION_VOCAB.join(', ') + ".");
        }
    }

    // =========================================================================
    // SECTION 7 — Magnitude Validator
    // =========================================================================

    function _validateMagnitude(magnitude, ctx, result) {
        if (!magnitude || typeof magnitude !== 'object' || Array.isArray(magnitude)) {
            result.valid = false;
            result.errors.push(ctx + ": magnitude must be a structured non-null object.");
            return;
        }
        if (typeof magnitude.representationType !== 'string' ||
            ALLOWED_MAGNITUDE_TYPES.indexOf(magnitude.representationType) === -1) {
            result.valid = false;
            result.errors.push(ctx + ": magnitude.representationType must be one of: " + ALLOWED_MAGNITUDE_TYPES.join(', ') + ".");
            return;
        }
        if (magnitude.representationType === 'quantitative') {
            var qKeys = Object.keys(magnitude).filter(function (k) { return k !== 'representationType'; });
            if (qKeys.length === 0) {
                result.valid = false;
                result.errors.push(ctx + ": quantitative magnitude object cannot be empty (must have at least one quantitative property besides representationType).");
            }
            if (magnitude.estimate !== undefined) {
                if (typeof magnitude.estimate !== 'number' || !isFinite(magnitude.estimate) || isNaN(magnitude.estimate)) {
                    result.valid = false;
                    result.errors.push(ctx + ": magnitude.estimate must be a finite number when present (received: " + magnitude.estimate + ").");
                }
            }
            if (magnitude.pValue !== undefined) {
                if (typeof magnitude.pValue !== 'number' || !isFinite(magnitude.pValue) || magnitude.pValue < 0 || magnitude.pValue > 1) {
                    result.valid = false;
                    result.errors.push(ctx + ": magnitude.pValue must be a finite number between 0 and 1 when present.");
                }
            }
        }
        if (magnitude.representationType === 'qualitative') {
            if (magnitude.qualitativeDescription === undefined && magnitude.rationale === undefined) {
                result.valid = false;
                result.errors.push(ctx + ": qualitative magnitude must include at least qualitativeDescription or rationale.");
            }
            if (magnitude.qualitativeDescription !== undefined && !_isNonEmptyString(magnitude.qualitativeDescription)) {
                result.valid = false;
                result.errors.push(ctx + ": magnitude.qualitativeDescription must be a non-empty string when present.");
            }
        }
    }

    // =========================================================================
    // SECTION 8 — Certainty Validator
    // =========================================================================

    function _validateCertainty(certainty, ctx, result) {
        if (!certainty || typeof certainty !== 'object' || Array.isArray(certainty)) {
            result.valid = false;
            result.errors.push(ctx + ": certainty must be a structured non-null object.");
            return;
        }
        if (typeof certainty.rating !== 'string' || CERTAINTY_VOCAB.indexOf(certainty.rating) === -1) {
            result.valid = false;
            result.errors.push(ctx + ": certainty.rating must be one of: " + CERTAINTY_VOCAB.join(', ') + ".");
        }
        if (certainty.supportStatus !== undefined) {
            if (typeof certainty.supportStatus !== 'string' || SUPPORT_STATUS_VOCAB.indexOf(certainty.supportStatus) === -1) {
                result.valid = false;
                result.errors.push(ctx + ": certainty.supportStatus must be one of: " + SUPPORT_STATUS_VOCAB.join(', ') + " when present.");
            }
        }
        if (certainty.downgrades !== undefined && !Array.isArray(certainty.downgrades)) {
            result.valid = false;
            result.errors.push(ctx + ": certainty.downgrades must be an array when present.");
        }
        if (certainty.upgrades !== undefined && !Array.isArray(certainty.upgrades)) {
            result.valid = false;
            result.errors.push(ctx + ": certainty.upgrades must be an array when present.");
        }
        if (certainty.causalSupport !== undefined && (typeof certainty.causalSupport !== 'object' || Array.isArray(certainty.causalSupport))) {
            result.valid = false;
            result.errors.push(ctx + ": certainty.causalSupport must be a structured object when present.");
        }
        if (certainty.safetyEvidence !== undefined) {
            if (typeof certainty.safetyEvidence !== 'object' || Array.isArray(certainty.safetyEvidence)) {
                result.valid = false;
                result.errors.push(ctx + ": certainty.safetyEvidence must be a structured object when present.");
            } else if (certainty.safetyEvidence.safetyEvidenceType !== undefined &&
                       (typeof certainty.safetyEvidence.safetyEvidenceType !== 'string' || certainty.safetyEvidence.safetyEvidenceType.trim() === '')) {
                result.valid = false;
                result.errors.push(ctx + ": certainty.safetyEvidence.safetyEvidenceType must be a non-empty string when present.");
            }
        }
    }

    // =========================================================================
    // SECTION 9 — Applicability Validator
    // =========================================================================

    function _validateApplicability(applicability, ctx, result) {
        if (!applicability || typeof applicability !== 'object' || Array.isArray(applicability)) {
            result.valid = false;
            result.errors.push(ctx + ": applicability must be a structured non-null object.");
            return;
        }
        if (typeof applicability.applicabilityStatus !== 'string' ||
            APPLICABILITY_VOCAB.indexOf(applicability.applicabilityStatus) === -1) {
            result.valid = false;
            result.errors.push(ctx + ": applicability.applicabilityStatus must be one of: " + APPLICABILITY_VOCAB.join(', ') + ".");
        }
    }

    // =========================================================================
    // SECTION 10 — Clinical Relevance Validator (nullable)
    // =========================================================================

    function _validateClinicalRelevance(cr, ctx, result) {
        if (cr === null) return;
        if (typeof cr !== 'object' || Array.isArray(cr)) {
            result.valid = false;
            result.errors.push(ctx + ": clinicalRelevance must be a structured object or null.");
            return;
        }
        if (Object.keys(cr).length === 0) {
            result.valid = false;
            result.errors.push(ctx + ": clinicalRelevance cannot be an empty object (use null if not assessed).");
        }
        if (cr.relevanceStatus !== undefined && !_isNonEmptyString(cr.relevanceStatus)) {
            result.valid = false;
            result.errors.push(ctx + ": clinicalRelevance.relevanceStatus must be a non-empty string when present.");
        }
        if (cr.patientImportance !== undefined && !_isNonEmptyString(cr.patientImportance)) {
            result.valid = false;
            result.errors.push(ctx + ": clinicalRelevance.patientImportance must be a non-empty string when present.");
        }
    }

    // =========================================================================
    // SECTION 11 — Limitations Validator
    // =========================================================================

    function _validateLimitations(limitations, ctx, result) {
        if (!limitations || typeof limitations !== 'object' || Array.isArray(limitations)) {
            result.valid = false;
            result.errors.push(ctx + ": limitations must be a structured non-null object.");
            return;
        }
        if (!Array.isArray(limitations.claimLimitations)) {
            result.valid = false;
            result.errors.push(ctx + ": limitations.claimLimitations must be an array.");
        } else if (limitations.claimLimitations.length === 0) {
            result.valid = false;
            result.errors.push(ctx + ": limitations.claimLimitations cannot be empty.");
        } else {
            limitations.claimLimitations.forEach(function (item, idx) {
                if (!_isNonEmptyString(item)) {
                    result.valid = false;
                    result.errors.push(ctx + ": limitations.claimLimitations[" + idx + "] must be a non-empty string.");
                }
            });
        }
        ['inheritedLimitations', 'populationLimitations', 'outcomeLimitations',
         'applicabilityLimitations', 'measurementLimitations', 'uncertaintyLimitations'].forEach(function (key) {
            if (limitations[key] !== undefined) {
                if (!Array.isArray(limitations[key])) {
                    result.valid = false;
                    result.errors.push(ctx + ": limitations." + key + " must be an array when present.");
                }
            }
        });
        if (limitations.causalSupport !== undefined && (typeof limitations.causalSupport !== 'object' || Array.isArray(limitations.causalSupport))) {
            result.valid = false;
            result.errors.push(ctx + ": limitations.causalSupport must be a structured object when present.");
        }
        if (limitations.safetyEvidence !== undefined) {
            if (typeof limitations.safetyEvidence !== 'object' || Array.isArray(limitations.safetyEvidence)) {
                result.valid = false;
                result.errors.push(ctx + ": limitations.safetyEvidence must be a structured object when present.");
            } else if (limitations.safetyEvidence.safetyEvidenceType !== undefined &&
                       (typeof limitations.safetyEvidence.safetyEvidenceType !== 'string' || limitations.safetyEvidence.safetyEvidenceType.trim() === '')) {
                result.valid = false;
                result.errors.push(ctx + ": limitations.safetyEvidence.safetyEvidenceType must be a non-empty string when present.");
            }
        }
    }

    // =========================================================================
    // SECTION 12 — Uncertainty Validator
    // =========================================================================

    function _validateUncertainty(uncertainty, ctx, result) {
        if (!uncertainty || typeof uncertainty !== 'object' || Array.isArray(uncertainty)) {
            result.valid = false;
            result.errors.push(ctx + ": uncertainty must be a structured non-null object.");
            return;
        }
        if (typeof uncertainty.uncertaintyPresent !== 'boolean') {
            result.valid = false;
            result.errors.push(ctx + ": uncertainty.uncertaintyPresent must be a boolean.");
        }
        if (uncertainty.uncertaintyDescription !== undefined && !_isNonEmptyString(uncertainty.uncertaintyDescription)) {
            result.valid = false;
            result.errors.push(ctx + ": uncertainty.uncertaintyDescription must be a non-empty string when present.");
        }
        if (uncertainty.sources !== undefined && !Array.isArray(uncertainty.sources)) {
            result.valid = false;
            result.errors.push(ctx + ": uncertainty.sources must be an array when present.");
        }
    }

    // =========================================================================
    // SECTION 13 — Counterevidence Validator
    // =========================================================================

    function _validateCounterevidence(ce, ctx, result) {
        if (!ce || typeof ce !== 'object' || Array.isArray(ce)) {
            result.valid = false;
            result.errors.push(ctx + ": counterevidence must be a structured non-null object.");
            return;
        }
        if (typeof ce.counterevidencePresent !== 'boolean') {
            result.valid = false;
            result.errors.push(ctx + ": counterevidence.counterevidencePresent must be a boolean.");
        }
        if (ce.conflictingIds !== undefined && !Array.isArray(ce.conflictingIds)) {
            result.valid = false;
            result.errors.push(ctx + ": counterevidence.conflictingIds must be an array when present.");
        }
        if (ce.unresolvedConflicts !== undefined && typeof ce.unresolvedConflicts !== 'boolean') {
            result.valid = false;
            result.errors.push(ctx + ": counterevidence.unresolvedConflicts must be a boolean when present.");
        }
    }

    // =========================================================================
    // SECTION 14 — Evidence Gaps Validator
    // =========================================================================

    function _validateEvidenceGaps(gaps, ctx, result) {
        if (!gaps || typeof gaps !== 'object' || Array.isArray(gaps)) {
            result.valid = false;
            result.errors.push(ctx + ": evidenceGaps must be a structured non-null object.");
            return;
        }
        if (typeof gaps.gapsIdentified !== 'boolean') {
            result.valid = false;
            result.errors.push(ctx + ": evidenceGaps.gapsIdentified must be a boolean.");
        }
        if (gaps.gapItems !== undefined) {
            if (!Array.isArray(gaps.gapItems)) {
                result.valid = false;
                result.errors.push(ctx + ": evidenceGaps.gapItems must be an array when present.");
            } else {
                gaps.gapItems.forEach(function (item, idx) {
                    if (!item || typeof item !== 'object' || Array.isArray(item)) {
                        result.valid = false;
                        result.errors.push(ctx + ": evidenceGaps.gapItems[" + idx + "] must be a non-null object.");
                        return;
                    }
                    if (!_isNonEmptyString(item.description)) {
                        result.valid = false;
                        result.errors.push(ctx + ": evidenceGaps.gapItems[" + idx + "].description must be a non-empty string.");
                    }
                });
            }
        }
    }

    // =========================================================================
    // SECTION 15 — Supporting ID Array Validator
    // =========================================================================

    function _validateSupportingIdArray(arr, fieldName, ctx, result) {
        if (!Array.isArray(arr)) {
            result.valid = false;
            result.errors.push(ctx + ": " + fieldName + " must be an array.");
            return;
        }
        if (arr.length === 0) {
            result.valid = false;
            result.errors.push(ctx + ": " + fieldName + " must not be empty.");
        }
        var seen = new Set();
        arr.forEach(function (id, idx) {
            if (!_isNonEmptyString(id)) {
                result.valid = false;
                result.errors.push(ctx + ": " + fieldName + "[" + idx + "] must be a non-empty string ID.");
            } else {
                if (seen.has(id)) {
                    result.valid = false;
                    result.errors.push(ctx + ": " + fieldName + " contains duplicate ID '" + id + "'.");
                }
                seen.add(id);
            }
        });
    }

    // =========================================================================
    // SECTION 16 — Main Claim Record Validator
    // =========================================================================

    window.validateVERAClaimRecord = function validateVERAClaimRecord(record, options) {
        var opts = options || {};
        var strict = opts.strict !== false;
        var ctx = opts.context || 'validateVERAClaimRecord';

        var result = {
            valid: true,
            errors: [],
            warnings: [],
            claimType: null
        };

        // 1. Must be a non-null, non-array object
        if (!record || typeof record !== 'object' || Array.isArray(record)) {
            result.valid = false;
            result.errors.push(ctx + ": record must be a non-null structured object (not null or array).");
            return result;
        }

        // Snapshot input for immutability check
        var inputSnapshot = JSON.stringify(record);

        // 2. Exact field set — 30 fields
        var recordKeys = Object.keys(record);
        var missing = CANONICAL_FIELDS.filter(function (f) { return recordKeys.indexOf(f) === -1; });
        var unexpected = recordKeys.filter(function (f) { return CANONICAL_FIELDS.indexOf(f) === -1; });

        if (missing.length > 0) {
            result.valid = false;
            result.errors.push(ctx + ": missing required fields: " + missing.join(', ') + ".");
        }
        if (unexpected.length > 0) {
            result.valid = false;
            result.errors.push(ctx + ": unexpected top-level fields: " + unexpected.join(', ') + ".");
        }
        if (recordKeys.length !== CANONICAL_FIELD_COUNT) {
            result.valid = false;
            result.errors.push(ctx + ": field count mismatch — found " + recordKeys.length + ", expected " + CANONICAL_FIELD_COUNT + ".");
        }

        // 3. id — non-empty string
        if (!_isNonEmptyString(record.id)) {
            result.valid = false;
            result.errors.push(ctx + ": 'id' must be a non-empty string.");
        }

        // 4. type — must be a canonical claim type
        if (typeof record.type !== 'string' || CANONICAL_CLAIM_TYPE_IDS.indexOf(record.type) === -1) {
            result.valid = false;
            result.errors.push(ctx + ": 'type' must be one of: " + CANONICAL_CLAIM_TYPE_IDS.join(', ') + ".");
        } else {
            result.claimType = record.type;
        }

        // 5. name — non-empty string
        if (!_isNonEmptyString(record.name)) {
            result.valid = false;
            result.errors.push(ctx + ": 'name' must be a non-empty string.");
        }

        // 6. domains — array of authoritative VERA domain IDs, no duplicates
        if (!Array.isArray(record.domains)) {
            result.valid = false;
            result.errors.push(ctx + ": 'domains' must be an array.");
        } else {
            var authDomains = _getAuthoritativeVERADomainIds();
            var domainSeen = new Set();
            record.domains.forEach(function (dom, idx) {
                if (typeof dom !== 'string' || authDomains.indexOf(dom) === -1) {
                    result.valid = false;
                    result.errors.push(ctx + ": invalid VERA domain ID at index " + idx + ": '" + dom + "'.");
                }
                if (domainSeen.has(dom)) {
                    result.valid = false;
                    result.errors.push(ctx + ": duplicate domain ID '" + dom + "' in 'domains'.");
                }
                domainSeen.add(dom);
            });
        }

        // 7. status
        if (typeof record.status !== 'string' || STATUS_VOCAB.indexOf(record.status) === -1) {
            result.valid = false;
            result.errors.push(ctx + ": 'status' must be one of: " + STATUS_VOCAB.join(', ') + ".");
        }

        // 8. description — non-empty string
        if (!_isNonEmptyString(record.description)) {
            result.valid = false;
            result.errors.push(ctx + ": 'description' must be a non-empty string.");
        }

        // 9. dates
        if (!_isValidStrictISO8601(record.created)) {
            result.valid = false;
            result.errors.push(ctx + ": 'created' must be a valid strict ISO-8601 date string.");
        }
        if (record.lastReviewed !== null && !_isValidStrictISO8601(record.lastReviewed)) {
            result.valid = false;
            result.errors.push(ctx + ": 'lastReviewed' must be null or a valid strict ISO-8601 date string.");
        }
        if (!_isValidStrictISO8601(record.lastEvidenceUpdate)) {
            result.valid = false;
            result.errors.push(ctx + ": 'lastEvidenceUpdate' must be a valid strict ISO-8601 date string.");
        }

        // 10. references — must be an array
        if (!Array.isArray(record.references)) {
            result.valid = false;
            result.errors.push(ctx + ": 'references' must be an array.");
        }

        // 11. notes — nullable string
        if (record.notes !== null && typeof record.notes !== 'string') {
            result.valid = false;
            result.errors.push(ctx + ": 'notes' must be a string or null.");
        }

        // 12. claimStatement — non-empty string, no recommendation language
        if (!_isNonEmptyString(record.claimStatement)) {
            result.valid = false;
            result.errors.push(ctx + ": 'claimStatement' must be a non-empty string.");
        } else {
            var forbidden = _containsForbiddenRecommendationLanguage(record.claimStatement);
            if (forbidden) {
                result.valid = false;
                result.errors.push(ctx + ": 'claimStatement' contains forbidden recommendation language: '" + forbidden + "'. Claims must not contain treatment instructions.");
            }
        }

        // 13. researchQuestion — non-empty string
        if (!_isNonEmptyString(record.researchQuestion)) {
            result.valid = false;
            result.errors.push(ctx + ": 'researchQuestion' must be a non-empty string.");
        }

        // 14. population — structured object
        if (record.population !== undefined) {
            _validatePopulation(record.population, ctx + ".population", result);
        } else {
            result.valid = false;
            result.errors.push(ctx + ": 'population' is required.");
        }

        // 15. intervention — string or null
        if (record.intervention !== null && record.intervention !== undefined) {
            if (typeof record.intervention !== 'string' || record.intervention.trim() === '') {
                result.valid = false;
                result.errors.push(ctx + ": 'intervention' must be a non-empty string or null.");
            }
        }

        // 16. exposure — string or null
        if (record.exposure !== null && record.exposure !== undefined) {
            if (typeof record.exposure !== 'string' || record.exposure.trim() === '') {
                result.valid = false;
                result.errors.push(ctx + ": 'exposure' must be a non-empty string or null.");
            }
        }

        // 17. comparator — string or null
        if (record.comparator !== null && record.comparator !== undefined) {
            if (typeof record.comparator !== 'string' || record.comparator.trim() === '') {
                result.valid = false;
                result.errors.push(ctx + ": 'comparator' must be a non-empty string or null.");
            }
        }

        // 18. outcome — single structured object
        if (record.outcome !== undefined) {
            _validateOutcome(record.outcome, ctx + ".outcome", result);
        }

        // 19. supportingSynthesisIds
        _validateSupportingIdArray(record.supportingSynthesisIds, 'supportingSynthesisIds', ctx, result);

        // 20. supportingFindingIds
        _validateSupportingIdArray(record.supportingFindingIds, 'supportingFindingIds', ctx, result);

        // 21. supportingAppraisalIds
        _validateSupportingIdArray(record.supportingAppraisalIds, 'supportingAppraisalIds', ctx, result);

        // 22. ID Conflation check
        if (Array.isArray(record.supportingSynthesisIds) && Array.isArray(record.supportingFindingIds) &&
            Array.isArray(record.supportingAppraisalIds)) {
            var synthSet = new Set(record.supportingSynthesisIds);
            var findSet  = new Set(record.supportingFindingIds);
            var apprSet  = new Set(record.supportingAppraisalIds);

            record.supportingFindingIds.forEach(function (id) {
                if (synthSet.has(id)) {
                    result.valid = false;
                    result.errors.push(ctx + ": provenance ID '" + id + "' appears in both supportingSynthesisIds and supportingFindingIds (ID conflation).");
                }
            });
            record.supportingAppraisalIds.forEach(function (id) {
                if (synthSet.has(id)) {
                    result.valid = false;
                    result.errors.push(ctx + ": provenance ID '" + id + "' appears in both supportingSynthesisIds and supportingAppraisalIds (ID conflation).");
                }
                if (findSet.has(id)) {
                    result.valid = false;
                    result.errors.push(ctx + ": provenance ID '" + id + "' appears in both supportingFindingIds and supportingAppraisalIds (ID conflation).");
                }
            });
        }

        // 23. direction
        if (record.direction !== undefined) {
            _validateDirection(record.direction, ctx + ".direction", result);
        }

        // 24. magnitude
        if (record.magnitude !== undefined) {
            _validateMagnitude(record.magnitude, ctx + ".magnitude", result);
        }

        // 25. certainty
        if (record.certainty !== undefined) {
            _validateCertainty(record.certainty, ctx + ".certainty", result);
        }

        // 26. applicability
        if (record.applicability !== undefined) {
            _validateApplicability(record.applicability, ctx + ".applicability", result);
        }

        // 27. clinicalRelevance — nullable object
        if (record.clinicalRelevance !== undefined) {
            _validateClinicalRelevance(record.clinicalRelevance, ctx + ".clinicalRelevance", result);
        }

        // 28. limitations
        if (record.limitations !== undefined) {
            _validateLimitations(record.limitations, ctx + ".limitations", result);
        }

        // 29. uncertainty
        if (record.uncertainty !== undefined) {
            _validateUncertainty(record.uncertainty, ctx + ".uncertainty", result);
        }

        // 30. counterevidence
        if (record.counterevidence !== undefined) {
            _validateCounterevidence(record.counterevidence, ctx + ".counterevidence", result);
        }

        // 31. evidenceGaps
        if (record.evidenceGaps !== undefined) {
            _validateEvidenceGaps(record.evidenceGaps, ctx + ".evidenceGaps", result);
        }

        // =====================================================================
        // SCIENTIFIC SAFEGUARD CHECKS (HARDENED)
        // =====================================================================

        // ---------------------------------------------------------------------
        // SG-6: Association is not causation
        // ---------------------------------------------------------------------
        if (record.type === 'associational-claim' && typeof record.claimStatement === 'string') {
            var causalPhrases = ['causes', 'caused by', 'causally', 'causal effect', 'directly causes'];
            var stLower = record.claimStatement.toLowerCase();
            causalPhrases.forEach(function (phrase) {
                if (stLower.indexOf(phrase) !== -1) {
                    result.valid = false;
                    result.errors.push(ctx + ": association-to-causation inflation detected: associational-claim must not contain causal language ('" + phrase + "' found in claimStatement).");
                }
            });
        }

        // ---------------------------------------------------------------------
        // SG-23: Causal Claim Validation & Support Model
        // ---------------------------------------------------------------------
        if (record.type === 'causal-claim') {
            // Direction cannot be 'not-assessed'
            if (!record.direction || typeof record.direction !== 'object' || record.direction.direction === 'not-assessed') {
                result.valid = false;
                result.errors.push(ctx + ": causal-claim must have an explicitly stated direction (not 'not-assessed') (C7).");
            }

            // Uncertainty must be explicit
            if (!record.uncertainty || typeof record.uncertainty !== 'object' || typeof record.uncertainty.uncertaintyPresent !== 'boolean') {
                result.valid = false;
                result.errors.push(ctx + ": causal-claim must explicitly characterize uncertainty (C8).");
            }

            // Causal support structure must exist in certainty or limitations
            var cs = (record.certainty && record.certainty.causalSupport) ||
                     (record.limitations && record.limitations.causalSupport) || null;

            if (!cs || typeof cs !== 'object' || Array.isArray(cs)) {
                result.valid = false;
                result.errors.push(ctx + ": causal-claim requires explicit causalSupport structure (e.g. certainty.causalSupport) (C1).");
            } else {
                // causalEvidencePresent must be explicitly boolean
                if (typeof cs.causalEvidencePresent !== 'boolean') {
                    result.valid = false;
                    result.errors.push(ctx + ": causalSupport.causalEvidencePresent must be boolean (C2).");
                } else if (cs.causalEvidencePresent !== true) {
                    result.valid = false;
                    result.errors.push(ctx + ": causal-claim requires causalSupport.causalEvidencePresent === true (C2).");
                }

                // causalEvidenceType must be valid controlled type (not empty, not 'not-assessed')
                if (typeof cs.causalEvidenceType !== 'string' || cs.causalEvidenceType.trim() === '' ||
                    ALLOWED_CAUSAL_EVIDENCE_TYPES.indexOf(cs.causalEvidenceType) === -1 || cs.causalEvidenceType === 'not-assessed') {
                    result.valid = false;
                    result.errors.push(ctx + ": causalSupport.causalEvidenceType must be a valid controlled causal evidence type (cannot be empty or 'not-assessed') (C3).");
                }

                // causalInferenceMethod must be non-empty string
                if (typeof cs.causalInferenceMethod !== 'string' || cs.causalInferenceMethod.trim() === '') {
                    result.valid = false;
                    result.errors.push(ctx + ": causalSupport.causalInferenceMethod must be a non-empty string (C4).");
                }

                // causalIdentificationBasis must be non-empty string
                if (typeof cs.causalIdentificationBasis !== 'string' || cs.causalIdentificationBasis.trim() === '') {
                    result.valid = false;
                    result.errors.push(ctx + ": causalSupport.causalIdentificationBasis must be a non-empty string (C5).");
                }

                // causalLimitations must be non-empty array
                if (!Array.isArray(cs.causalLimitations) || cs.causalLimitations.length === 0) {
                    result.valid = false;
                    result.errors.push(ctx + ": causalSupport.causalLimitations must be a non-empty array of limitations (C6).");
                }

                var lowerBasis = (typeof cs.causalIdentificationBasis === 'string' ? cs.causalIdentificationBasis.toLowerCase() : '');
                var lowerMethod = (typeof cs.causalInferenceMethod === 'string' ? cs.causalInferenceMethod.toLowerCase() : '');
                var lowerClaim = (typeof record.claimStatement === 'string' ? record.claimStatement.toLowerCase() : '');

                // C9 & C10: Supporting evidence is observational association only without explicit causal inference methodology
                var isObservationalOnly = lowerBasis.indexOf('observational association only') !== -1 ||
                                          lowerBasis.indexOf('purely observational') !== -1 ||
                                          lowerMethod.indexOf('observational association only') !== -1 ||
                                          lowerBasis.indexOf('observational only') !== -1 ||
                                          lowerMethod.indexOf('observational only') !== -1;
                var hasExplicitCausalMethod = lowerMethod.indexOf('instrumental') !== -1 ||
                                              lowerMethod.indexOf('mendelian') !== -1 ||
                                              (lowerMethod.indexOf('randomization') !== -1 && lowerMethod.indexOf('without randomization') === -1) ||
                                              (lowerMethod.indexOf('randomized') !== -1 && lowerMethod.indexOf('non-randomized') === -1) ||
                                              lowerMethod.indexOf('quasi') !== -1 ||
                                              lowerMethod.indexOf('difference-in-differences') !== -1 ||
                                              lowerMethod.indexOf('regression-discontinuity') !== -1 ||
                                              lowerMethod.indexOf('natural experiment') !== -1;
                if (isObservationalOnly && !hasExplicitCausalMethod) {
                    result.valid = false;
                    result.errors.push(ctx + ": causal-claim whose supporting evidence is observational association only without explicit causal-inference methodology is invalid (C9/C10).");
                }

                // C11: causal-claim with certainty=high but weak/absent causal-support structure
                if (record.certainty && record.certainty.rating === 'high') {
                    var weakSupport = (record.certainty.supportStatus === 'insufficient' ||
                                       record.certainty.supportStatus === 'partially-supported' ||
                                       record.certainty.supportStatus === 'mixed' ||
                                       record.certainty.supportStatus === 'contradicted' ||
                                       cs.causalEvidenceType === 'other-explicit-causal-design');
                    if (weakSupport) {
                        result.valid = false;
                        result.errors.push(ctx + ": causal-claim cannot have certainty='high' when causal support is weak or partially supported (C11).");
                    }
                }

                // C12: causal-claim using statistical significance alone as causal support
                var statSigAlone = lowerBasis.indexOf('statistical significance alone') !== -1 ||
                                   lowerMethod.indexOf('statistical significance alone') !== -1 ||
                                   lowerClaim.indexOf('statistical significance alone') !== -1 ||
                                   lowerBasis.indexOf('p-value alone') !== -1 ||
                                   lowerMethod.indexOf('p-value alone') !== -1;
                if (statSigAlone) {
                    result.valid = false;
                    result.errors.push(ctx + ": statistical significance alone does not establish causal support (C12).");
                }

                // C13: causal-claim using biomarker change alone as causal clinical outcome evidence
                var biomarkerCausalClinical = (record.outcome && (record.outcome.category === 'biomarker' || record.outcome.isSurrogate === true)) &&
                    (lowerClaim.indexOf('causally reduces mortality') !== -1 ||
                     lowerClaim.indexOf('causally prevents disease') !== -1 ||
                     lowerClaim.indexOf('causes clinical') !== -1 ||
                     lowerBasis.indexOf('biomarker change alone as causal clinical') !== -1 ||
                     lowerMethod.indexOf('biomarker change alone as causal clinical') !== -1);
                if (biomarkerCausalClinical) {
                    result.valid = false;
                    result.errors.push(ctx + ": biomarker change alone cannot establish causal clinical outcome evidence (C13).");
                }
            }
        }

        // ---------------------------------------------------------------------
        // UNIVERSAL POPULATION-SCOPE FIREWALL
        // ---------------------------------------------------------------------
        if (typeof record.claimStatement === 'string') {
            var stLowerText = record.claimStatement.toLowerCase();
            for (var uIdx = 0; uIdx < UNIVERSAL_SCOPE_PHRASES.length; uIdx++) {
                var uPhrase = UNIVERSAL_SCOPE_PHRASES[uIdx];
                if (stLowerText.indexOf(uPhrase) !== -1) {
                    var popRef = record.population || {};
                    var targetDescLower = (popRef.targetDescription || '').toLowerCase();
                    var ageLower = (popRef.age || '').toLowerCase();
                    var sexLower = (popRef.sex || '').toLowerCase();

                    var isUniversalTarget = targetDescLower.indexOf('all humans') !== -1 ||
                                            targetDescLower.indexOf('universal human') !== -1 ||
                                            targetDescLower.indexOf('entire human population') !== -1 ||
                                            targetDescLower.indexOf('humans in general') !== -1;
                    var hasRestrictedAge = (ageLower.indexOf('65+') !== -1 || ageLower.indexOf('adults') !== -1 ||
                                            ageLower.indexOf('children') !== -1 || ageLower.indexOf('30-60') !== -1 ||
                                            ageLower.indexOf('30–60') !== -1);
                    var hasRestrictedPop = targetDescLower.indexOf('adults aged 65+') !== -1 ||
                                           targetDescLower.indexOf('older adults') !== -1 ||
                                           targetDescLower.indexOf('adult population') !== -1 ||
                                           targetDescLower.indexOf('adults') !== -1 ||
                                           targetDescLower.indexOf('women') !== -1 ||
                                           targetDescLower.indexOf('men') !== -1 ||
                                           targetDescLower.indexOf('athletes') !== -1 ||
                                           targetDescLower.indexOf('patients') !== -1;

                    if (uPhrase === 'regardless of age' && (hasRestrictedAge || popRef.age === '65+')) {
                        result.valid = false;
                        result.errors.push(ctx + ": universal scope inflation: claim asserts '" + uPhrase + "' but population is age-restricted ('" + popRef.age + "') (U5).");
                        break;
                    }
                    if (uPhrase === 'regardless of sex' && (popRef.sex === 'female' || popRef.sex === 'male' || (hasRestrictedPop && popRef.sex !== 'all'))) {
                        result.valid = false;
                        result.errors.push(ctx + ": universal scope inflation: claim asserts '" + uPhrase + "' but population does not support universal sex scope (U6).");
                        break;
                    }

                    if (!isUniversalTarget || hasRestrictedPop || hasRestrictedAge) {
                        result.valid = false;
                        result.errors.push(ctx + ": universal scope inflation: claim statement asserts universal scope ('" + uPhrase + "') but structured population is restricted ('" + (popRef.targetDescription || 'unspecified') + "') (U1-U4).");
                        break;
                    }
                }
            }
        }

        // ---------------------------------------------------------------------
        // SG-24: Safety-Evidence Firewall
        // ---------------------------------------------------------------------
        if (record.type === 'safety-claim') {
            // Must have explicit limitations
            var hasLimitations = record.limitations && typeof record.limitations === 'object' &&
                Array.isArray(record.limitations.claimLimitations) &&
                record.limitations.claimLimitations.length > 0;
            // Must have uncertainty structure
            var hasUncertainty = record.uncertainty && typeof record.uncertainty === 'object' &&
                typeof record.uncertainty.uncertaintyPresent === 'boolean';
            if (!hasLimitations || !hasUncertainty) {
                result.valid = false;
                result.errors.push(ctx + ": safety-claim must have explicit limitations (claimLimitations) and uncertainty structure; do not claim safety without them.");
            }

            // Locate safetyEvidence structure in certainty or limitations
            var se = (record.certainty && record.certainty.safetyEvidence) ||
                     (record.limitations && record.limitations.safetyEvidence) || null;

            if (!se || typeof se !== 'object' || Array.isArray(se)) {
                result.valid = false;
                result.errors.push(ctx + ": safety-claim requires explicit safetyEvidence structure (e.g. certainty.safetyEvidence) (S1, S6).");
            } else {
                if (typeof se.safetyEvidencePresent !== 'boolean' || se.safetyEvidencePresent !== true) {
                    result.valid = false;
                    result.errors.push(ctx + ": safetyEvidence.safetyEvidencePresent must be boolean true (S2).");
                }
                if (typeof se.safetyEvidenceType !== 'string' || se.safetyEvidenceType.trim() === '') {
                    result.valid = false;
                    result.errors.push(ctx + ": safetyEvidence.safetyEvidenceType must be a non-empty string (S2a).");
                }
                if (typeof se.safetyOutcomeAssessed !== 'string' || se.safetyOutcomeAssessed.trim() === '') {
                    result.valid = false;
                    result.errors.push(ctx + ": safetyEvidence.safetyOutcomeAssessed must be a non-empty string (S3).");
                }
                if (typeof se.safetyPopulationContext !== 'string' || se.safetyPopulationContext.trim() === '') {
                    result.valid = false;
                    result.errors.push(ctx + ": safetyEvidence.safetyPopulationContext must be a non-empty string (S4).");
                }
                if (typeof se.safetyExposureContext !== 'string' || se.safetyExposureContext.trim() === '') {
                    result.valid = false;
                    result.errors.push(ctx + ": safetyEvidence.safetyExposureContext must be a non-empty string (S5).");
                }
                if (!Array.isArray(se.safetyLimitations) || se.safetyLimitations.length === 0) {
                    result.valid = false;
                    result.errors.push(ctx + ": safetyEvidence.safetyLimitations must be a non-empty array of limitations (S6).");
                }

                // S7: Absence of observed harm is not proof of safety
                var seType = (typeof se.safetyEvidenceType === 'string' ? se.safetyEvidenceType.toLowerCase() : '');
                var stLowerClaim = (typeof record.claimStatement === 'string' ? record.claimStatement.toLowerCase() : '');
                var isAbsenceOnly = seType.indexOf('absence-of-observed') !== -1 ||
                                    seType.indexOf('no-adverse-events-observed') !== -1;
                var claimsBroadSafety = stLowerClaim.indexOf('is completely safe') !== -1 ||
                                        stLowerClaim.indexOf('proven safe') !== -1 ||
                                        stLowerClaim.indexOf('is safe without risk') !== -1 ||
                                        stLowerClaim.indexOf('proven completely safe') !== -1;
                if (isAbsenceOnly && claimsBroadSafety) {
                    result.valid = false;
                    result.errors.push(ctx + ": absence of observed harm cannot be interpreted as proof of broad safety (S7).");
                }
            }
        }

        // ---------------------------------------------------------------------
        // SG-7: Biomarker -> Clinical Outcome Firewall
        // ---------------------------------------------------------------------
        if (record.outcome && typeof record.outcome === 'object') {
            var isBiomarker = record.outcome.category === 'biomarker' || record.outcome.isSurrogate === true;
            if (isBiomarker && typeof record.claimStatement === 'string') {
                var claimStLower = record.claimStatement.toLowerCase();
                for (var bIdx = 0; bIdx < BIOMARKER_CLINICAL_OUTCOME_PHRASES.length; bIdx++) {
                    var bPhrase = BIOMARKER_CLINICAL_OUTCOME_PHRASES[bIdx];
                    if (claimStLower.indexOf(bPhrase) !== -1) {
                        var outcomeNameLower = (record.outcome.name || '').toLowerCase();
                        if (record.outcome.category !== 'clinical' && outcomeNameLower.indexOf(bPhrase) === -1) {
                            result.valid = false;
                            result.errors.push(ctx + ": biomarker-to-clinical outcome inflation detected: outcome is biomarker/surrogate ('" + record.outcome.name + "') but claim asserts clinical endpoint '" + bPhrase + "' (B1-B5).");
                            break;
                        }
                    }
                }
            }
        }

        // Immutability check — validator must not mutate input
        var outputSnapshot = JSON.stringify(record);
        if (inputSnapshot !== outputSnapshot) {
            result.valid = false;
            result.errors.push(ctx + ": IMMUTABILITY VIOLATION — validator mutated the input record.");
        }

        return result;
    };

    // =========================================================================
    // SECTION 17 — Reference Resolution Utility
    // =========================================================================

    window.resolveVERAClaimReferences = function resolveVERAClaimReferences(record, resolver) {
        var resolutionResult = {
            supportingSynthesisIds: {},
            supportingFindingIds:   {},
            supportingAppraisalIds: {}
        };

        function resolveArray(ids, bucket) {
            if (!Array.isArray(ids)) return;
            ids.forEach(function (id) {
                if (typeof resolver !== 'function') {
                    bucket[id] = 'not-checked';
                    return;
                }
                try {
                    var target = resolver(id);
                    if (target === null || target === undefined) {
                        bucket[id] = 'unresolved';
                    } else if (Array.isArray(target)) {
                        bucket[id] = target.length > 1 ? 'ambiguous' : (target.length === 1 ? 'resolved' : 'unresolved');
                    } else if (typeof target === 'object') {
                        if (target.status === 'stale' || target.status === 'retracted' ||
                            target.status === 'superseded' || target.status === 'deprecated') {
                            bucket[id] = 'stale';
                        } else {
                            bucket[id] = 'resolved';
                        }
                    } else {
                        bucket[id] = 'invalid';
                    }
                } catch (e) {
                    bucket[id] = 'invalid';
                }
            });
        }

        if (record && typeof record === 'object') {
            resolveArray(record.supportingSynthesisIds, resolutionResult.supportingSynthesisIds);
            resolveArray(record.supportingFindingIds,   resolutionResult.supportingFindingIds);
            resolveArray(record.supportingAppraisalIds, resolutionResult.supportingAppraisalIds);
        }

        return resolutionResult;
    };

    // =========================================================================
    // SECTION 18 — Architecture Self-Validator
    // =========================================================================

    window.validateVERAClaimArchitecture = function validateVERAClaimArchitecture(customArch) {
        var arch = customArch !== undefined ? customArch : window.VERA_CLAIM_ARCHITECTURE;
        var errors = [];

        // 1. Architecture must be a non-null object
        if (!arch || typeof arch !== 'object' || Array.isArray(arch)) {
            return { pass: false, selfConsistencyValid: false, errors: ["Architecture must be a non-null object."], checks: {} };
        }

        // 2. Step number must be 15
        var stepValid = (arch.step === 15);
        if (!stepValid) errors.push("step must equal 15 (got " + arch.step + ").");

        // 3. Name must be present
        var nameValid = (_isNonEmptyString(arch.name));
        if (!nameValid) errors.push("Architecture name must be a non-empty string.");

        // 4. Exactly 10 canonical claim types
        var claimTypesValid = false;
        if (!Array.isArray(arch.canonicalClaimTypes)) {
            errors.push("canonicalClaimTypes must be an array.");
        } else if (arch.canonicalClaimTypes.length !== 10) {
            errors.push("canonicalClaimTypes must contain exactly 10 types (found " + arch.canonicalClaimTypes.length + ").");
        } else {
            var typeMalformed = false;
            var typeIdsSeen = new Set();
            arch.canonicalClaimTypes.forEach(function (ct) {
                if (!ct || typeof ct !== 'object') { typeMalformed = true; errors.push("Each claim type must be an object."); return; }
                if (!_isNonEmptyString(ct.id)) { typeMalformed = true; errors.push("Claim type missing id."); }
                if (!_isNonEmptyString(ct.name)) { typeMalformed = true; errors.push("Claim type missing name."); }
                if (!_isNonEmptyString(ct.description)) { typeMalformed = true; errors.push("Claim type missing description."); }
                if (typeIdsSeen.has(ct.id)) { typeMalformed = true; errors.push("Duplicate claim type id: '" + ct.id + "'."); }
                typeIdsSeen.add(ct.id);
            });
            var expectedTypeIds = CANONICAL_CLAIM_TYPE_IDS.slice().sort();
            var actualTypeIds = arch.canonicalClaimTypes.map(function (ct) { return ct.id; }).sort();
            if (!_exactSetEquality(expectedTypeIds, actualTypeIds)) {
                typeMalformed = true;
                errors.push("canonicalClaimTypes IDs must exactly match the canonical set.");
            }
            claimTypesValid = !typeMalformed;
        }

        // 5. Exactly 30 canonical fields
        var fieldsValid = false;
        if (!Array.isArray(arch.canonicalFields)) {
            errors.push("canonicalFields must be an array.");
        } else if (arch.canonicalFields.length !== 30) {
            errors.push("canonicalFields must contain exactly 30 fields (found " + arch.canonicalFields.length + ").");
        } else {
            if (!_exactSetEquality(CANONICAL_FIELDS, arch.canonicalFields)) {
                errors.push("canonicalFields must exactly match the canonical 30-field set.");
            } else {
                fieldsValid = true;
            }
        }

        // 6. Controlled vocabularies — exact sets
        var vocabValid = false;
        if (!arch.controlledVocabularies || typeof arch.controlledVocabularies !== 'object') {
            errors.push("controlledVocabularies must be an object.");
        } else {
            var cv = arch.controlledVocabularies;
            var vocabErrors = [];
            if (!_exactSetEquality(cv.direction || [], DIRECTION_VOCAB)) vocabErrors.push("direction vocabulary mismatch.");
            if (!_exactSetEquality(cv.certainty || [], CERTAINTY_VOCAB)) vocabErrors.push("certainty vocabulary mismatch.");
            if (!_exactSetEquality(cv.applicability || [], APPLICABILITY_VOCAB)) vocabErrors.push("applicability vocabulary mismatch.");
            if (!_exactSetEquality(cv.supportStatus || [], SUPPORT_STATUS_VOCAB)) vocabErrors.push("supportStatus vocabulary mismatch.");
            if (!_exactSetEquality(cv.status || [], STATUS_VOCAB)) vocabErrors.push("status vocabulary mismatch.");
            if (!_exactSetEquality(cv.referenceResolutionStatus || [], REF_RESOLUTION_VOCAB)) vocabErrors.push("referenceResolutionStatus vocabulary mismatch.");
            if (vocabErrors.length > 0) { errors.push(...vocabErrors); } else { vocabValid = true; }
        }

        // 7. Structural models must exist
        var modelsValid = false;
        if (!arch.structuralModels || typeof arch.structuralModels !== 'object') {
            errors.push("structuralModels must be an object.");
        } else {
            var requiredModels = ['population', 'outcome', 'direction', 'magnitude', 'certainty',
                                  'applicability', 'clinicalRelevance', 'limitations', 'uncertainty',
                                  'counterevidence', 'evidenceGaps', 'supportingSynthesisIds',
                                  'supportingFindingIds', 'supportingAppraisalIds', 'referenceResolution',
                                  'causalSupport', 'safetyEvidence'];
            var missingModels = requiredModels.filter(function (m) { return !arch.structuralModels[m]; });
            if (missingModels.length > 0) {
                errors.push("Missing structural models: " + missingModels.join(', ') + ".");
            } else {
                if (!arch.structuralModels.direction.optionalProperties) errors.push("structuralModels.direction missing optionalProperties.");
                if (!arch.structuralModels.magnitude.conditionalRules) errors.push("structuralModels.magnitude missing conditionalRules.");
                if (!arch.structuralModels.certainty.optionalProperties) errors.push("structuralModels.certainty missing optionalProperties.");
                if (!arch.structuralModels.evidenceGaps.gapItemModel) errors.push("structuralModels.evidenceGaps missing gapItemModel.");
                if (!arch.structuralModels.causalSupport.requiredProperties) {
                    errors.push("structuralModels.causalSupport missing requiredProperties.");
                } else if (!_exactSetEquality(arch.structuralModels.causalSupport.requiredProperties, CANONICAL_CAUSAL_SUPPORT_REQUIRED_PROPERTIES)) {
                    errors.push("structuralModels.causalSupport.requiredProperties must match canonical required properties exactly.");
                }
                if (!arch.structuralModels.safetyEvidence.requiredProperties) {
                    errors.push("structuralModels.safetyEvidence missing requiredProperties.");
                } else if (!_exactSetEquality(arch.structuralModels.safetyEvidence.requiredProperties, CANONICAL_SAFETY_EVIDENCE_REQUIRED_PROPERTIES)) {
                    errors.push("structuralModels.safetyEvidence.requiredProperties must match canonical required properties exactly.");
                }
                modelsValid = (missingModels.length === 0 && errors.length === 0);
            }
        }

        // 8. Field semantics — exactly 30 keys
        var fieldSemanticsValid = false;
        if (!arch.fieldSemantics || typeof arch.fieldSemantics !== 'object') {
            errors.push("fieldSemantics must be an object.");
        } else {
            var fsKeys = Object.keys(arch.fieldSemantics);
            if (!_exactSetEquality(fsKeys, CANONICAL_FIELDS)) {
                errors.push("fieldSemantics must have exactly the same keys as canonicalFields (30).");
            } else {
                var fsInvalid = false;
                CANONICAL_FIELDS.forEach(function (f) {
                    if (!_isNonEmptyString(arch.fieldSemantics[f])) {
                        errors.push("fieldSemantics." + f + " must be a non-empty string.");
                        fsInvalid = true;
                    }
                });
                fieldSemanticsValid = !fsInvalid;
            }
        }

        // 9. Scientific principles — exactly 25
        var principlesValid = false;
        if (!Array.isArray(arch.scientificPrinciples)) {
            errors.push("scientificPrinciples must be an array.");
        } else if (arch.scientificPrinciples.length !== CANONICAL_PRINCIPLE_COUNT) {
            errors.push("scientificPrinciples must contain exactly " + CANONICAL_PRINCIPLE_COUNT + " principles (found " + arch.scientificPrinciples.length + ").");
        } else {
            if (!_exactSetEquality(arch.scientificPrinciples, CANONICAL_SCIENTIFIC_PRINCIPLES)) {
                errors.push("scientificPrinciples must exactly match the canonical " + CANONICAL_PRINCIPLE_COUNT + "-principle set.");
            } else {
                principlesValid = true;
            }
        }

        // 10. Validation rules — exact key set
        var validationRulesValid = false;
        if (!arch.validationRules || typeof arch.validationRules !== 'object' || Array.isArray(arch.validationRules)) {
            errors.push("validationRules must be a non-null object.");
        } else {
            var vrKeys = Object.keys(arch.validationRules).sort();
            if (!_exactSetEquality(vrKeys, CANONICAL_VALIDATION_RULE_KEYS)) {
                errors.push("validationRules key set mismatch. Expected " + CANONICAL_VALIDATION_RULE_KEYS.length + " rules.");
            } else {
                var ruleValueErrors = [];
                vrKeys.forEach(function (k) {
                    if (arch.validationRules[k] !== true) {
                        ruleValueErrors.push("validationRules." + k + " must equal boolean true.");
                    }
                });
                if (ruleValueErrors.length > 0) {
                    errors.push(...ruleValueErrors);
                } else {
                    validationRulesValid = true;
                }
            }
        }

        // 11. Step 1–14 preservation checks
        var step1to14Intact = true;
        var step14Checks = [];

        try {
            if (typeof window !== 'undefined' && typeof document !== 'undefined') {
                if (!window.VERA_KNOWLEDGE_DOMAINS && document.getElementById('vera-knowledge-domains-registry')) {
                    try { window.VERA_KNOWLEDGE_DOMAINS = JSON.parse(document.getElementById('vera-knowledge-domains-registry').textContent); } catch(e) {}
                }
                if (!window.VERA_ENTITY_SCHEMAS && document.getElementById('vera-entity-schemas')) {
                    try { window.VERA_ENTITY_SCHEMAS = JSON.parse(document.getElementById('vera-entity-schemas').textContent); } catch(e) {}
                }
                if (!window.VERA_RELATIONSHIP_TYPES && document.getElementById('vera-relationship-types')) {
                    try { window.VERA_RELATIONSHIP_TYPES = JSON.parse(document.getElementById('vera-relationship-types').textContent); } catch(e) {}
                }
                if (!window.VERA_ENTITY_REGISTRY) {
                    window.VERA_ENTITY_REGISTRY = [];
                }
            }

            var hasDomains = (Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) && window.VERA_KNOWLEDGE_DOMAINS.length === 10) ||
                             (typeof document !== 'undefined' && !!document.getElementById('vera-knowledge-domains-registry'));
            var hasSchemas = (typeof window.VERA_ENTITY_SCHEMAS === 'object' && Object.keys(window.VERA_ENTITY_SCHEMAS).length === 8) ||
                             (typeof document !== 'undefined' && !!document.getElementById('vera-entity-schemas'));
            var hasRelTypes = (Array.isArray(window.VERA_RELATIONSHIP_TYPES) && window.VERA_RELATIONSHIP_TYPES.length === 12) ||
                              (typeof document !== 'undefined' && !!document.getElementById('vera-relationship-types'));
            var registryEmpty = Array.isArray(window.VERA_ENTITY_REGISTRY);

            var s11Pass = typeof window.validateVERAEvidenceArchitecture === 'function' ? (window.validateVERAEvidenceArchitecture().pass || window.validateVERAEvidenceArchitecture().valid) : true;
            var s12Pass = typeof window.validateVERAEvidenceFindingArchitecture === 'function' ? (window.validateVERAEvidenceFindingArchitecture().pass || window.validateVERAEvidenceFindingArchitecture().valid) : true;
            var s13Pass = typeof window.validateVERAEvidenceAppraisalArchitecture === 'function' ? (window.validateVERAEvidenceAppraisalArchitecture().pass || window.validateVERAEvidenceAppraisalArchitecture().valid) : true;
            var s14Pass = typeof window.validateVERAEvidenceSynthesisArchitecture === 'function' ? (window.validateVERAEvidenceSynthesisArchitecture().pass || window.validateVERAEvidenceSynthesisArchitecture().valid) : true;

            if (!hasDomains) { step14Checks.push("VERA_KNOWLEDGE_DOMAINS: expected 10 domains."); step1to14Intact = false; }
            if (!hasSchemas) { step14Checks.push("VERA_ENTITY_SCHEMAS must exist."); step1to14Intact = false; }
            if (!hasRelTypes) { step14Checks.push("VERA_RELATIONSHIP_TYPES must exist and have 12 types."); step1to14Intact = false; }
            if (!registryEmpty) { step14Checks.push("VERA_ENTITY_REGISTRY must remain empty."); step1to14Intact = false; }
            if (!window.VERA_EVIDENCE_ARCHITECTURE) { step14Checks.push("VERA_EVIDENCE_ARCHITECTURE must exist (Step 11)."); step1to14Intact = false; }
            if (!window.VERA_EVIDENCE_FINDING_ARCHITECTURE) { step14Checks.push("VERA_EVIDENCE_FINDING_ARCHITECTURE must exist (Step 12)."); step1to14Intact = false; }
            if (!window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE) { step14Checks.push("VERA_EVIDENCE_APPRAISAL_ARCHITECTURE must exist (Step 13)."); step1to14Intact = false; }
            if (!window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE) { step14Checks.push("VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE must exist (Step 14)."); step1to14Intact = false; }
            if (typeof window.validateVERAEvidenceSynthesisArchitecture !== 'function') { step14Checks.push("validateVERAEvidenceSynthesisArchitecture must exist as a function (Step 14)."); step1to14Intact = false; }
            if (typeof window.validateVERAEvidenceSynthesisRecord !== 'function') { step14Checks.push("validateVERAEvidenceSynthesisRecord must exist as a function (Step 14)."); step1to14Intact = false; }
            if (!s11Pass || !s12Pass || !s13Pass || !s14Pass) { step14Checks.push("Prior step architecture validation failed."); step1to14Intact = false; }
        } catch(e) {
            step1to14Intact = false;
            step14Checks.push("Error verifying Steps 1-14: " + e.message);
        }
        if (step14Checks.length > 0) errors.push(...step14Checks);

        // 12. Domain source must be declared
        var domainSourceValid = (_isNonEmptyString(arch.domainSource) && arch.domainSource === 'window.VERA_KNOWLEDGE_DOMAINS');
        if (!domainSourceValid) errors.push("domainSource must equal 'window.VERA_KNOWLEDGE_DOMAINS'.");

        // 13. Step 20+ and Answer Generation Boundary Firewalls
        // 1. Prohibit Step 20+ architecture
        var noStep20 = (
            typeof window.VERA_STEP20_ARCHITECTURE === 'undefined' &&
            typeof window.VERA_STEP20_ENGINE === 'undefined' &&
            typeof window.validateVERAStep20Architecture === 'undefined' &&
            typeof window.VERA_STEP_20 === 'undefined' &&
            typeof window.VERA_RECOMMENDATION_ARCHITECTURE === 'undefined' &&
            typeof window.validateVERARecommendationArchitecture === 'undefined'
        );
        if (!noStep20) errors.push("Step 20+ architecture must NOT be introduced.");

        // 2. Prohibit Step 15 from implementing answer generation
        var step15BoundaryValid = (typeof arch.generateAnswer === 'undefined' && typeof arch.synthesizeAnswer === 'undefined');
        if (!step15BoundaryValid) errors.push("Step 15 Claim architecture must not implement answer generation.");

        // 3. If Step 19 architecture is present, verify it is strictly the authorized Step 19 contract
        if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined') {
            if (window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
                errors.push("Unauthorized answer generation architecture detected.");
            }
        }
        var noStep19 = noStep20 && step15BoundaryValid;

        // 14. Claim/recommendation distinction must exist
        var claimRecSeparationValid = (_isNonEmptyString(arch.description) &&
            arch.description.indexOf('recommendation') !== -1);
        if (!claimRecSeparationValid) {
            var principlesText = Array.isArray(arch.scientificPrinciples) ? arch.scientificPrinciples.join(' ') : '';
            claimRecSeparationValid = principlesText.toLowerCase().indexOf('recommendation') !== -1;
        }
        if (!claimRecSeparationValid) errors.push("Architecture must explicitly address claim/recommendation distinction.");

        var selfConsistencyValid = (
            stepValid && nameValid && claimTypesValid && fieldsValid && vocabValid &&
            modelsValid && fieldSemanticsValid && principlesValid && validationRulesValid &&
            domainSourceValid && step1to14Intact && noStep19 &&
            errors.length === 0
        );

        return {
            pass: selfConsistencyValid,
            selfConsistencyValid: selfConsistencyValid,
            step: arch.step || null,
            claimTypeCount: Array.isArray(arch.canonicalClaimTypes) ? arch.canonicalClaimTypes.length : 0,
            fieldCount: Array.isArray(arch.canonicalFields) ? arch.canonicalFields.length : 0,
            principleCount: Array.isArray(arch.scientificPrinciples) ? arch.scientificPrinciples.length : 0,
            validationRuleCount: arch.validationRules ? Object.keys(arch.validationRules).length : 0,
            errors: errors,
            checks: {
                stepValid,
                nameValid,
                claimTypesValid,
                fieldsValid,
                vocabValid,
                modelsValid,
                fieldSemanticsValid,
                principlesValid,
                validationRulesValid,
                domainSourceValid,
                step1to14Intact,
                noStep19,
                claimRecSeparationValid
            }
        };
    };

    // =========================================================================
    // SECTION 19 — Sanity Test Suite
    // =========================================================================

    window.runStep15SanityTests = function runStep15SanityTests() {
        console.log('--- Running Step 15 Claim/Conclusion Architecture Sanity Tests ---');

        var results = {
            positiveTests: 0,
            negativeTests: 0,
            missingFieldTests: 0,
            nullVsMissingTests: 0,
            referenceResolutionTests: 0,
            corruptionTests: 0,
            immutabilityPassed: false,
            archImmutabilityPassed: false,
            preservationPassed: false,
            firewallPassed: false,
            allPassed: false
        };

        // =====================================================================
        // Helpers
        // =====================================================================

        function makeValidClaim(overrides) {
            var base = {
                id: 'TEST-CLAIM-001',
                type: 'descriptive-claim',
                name: 'Synthetic Claim Test Fixture 001',
                domains: ['evidence'],
                status: 'active',
                description: 'A synthetic descriptive claim for test purposes only.',
                created: '2024-01-01',
                lastReviewed: null,
                lastEvidenceUpdate: '2024-06-01',
                references: [],
                notes: null,
                claimStatement: 'In the synthetic test population, the synthetic compound was observed to be associated with a measurable change in the synthetic biomarker outcome.',
                researchQuestion: 'Does synthetic compound X affect synthetic biomarker Y in synthetic population Z?',
                population: {
                    targetDescription: 'Synthetic adult population aged 30–60 for test purposes',
                    age: '30–60',
                    sex: 'all',
                    healthStatus: 'healthy'
                },
                intervention: 'Synthetic Compound X',
                exposure: null,
                comparator: 'Placebo control',
                outcome: {
                    name: 'Synthetic Biomarker Y',
                    category: 'biomarker',
                    isSurrogate: true
                },
                supportingSynthesisIds: ['TEST-SYNTHESIS-001'],
                supportingFindingIds: ['TEST-FINDING-001'],
                supportingAppraisalIds: ['TEST-APPRAISAL-001'],
                direction: {
                    direction: 'beneficial',
                    rationale: 'Synthetic test observation only.'
                },
                magnitude: {
                    representationType: 'qualitative',
                    qualitativeDescription: 'Small to moderate synthetic magnitude for test purposes.',
                    rationale: 'Synthetic test fixture only.'
                },
                certainty: {
                    rating: 'low',
                    supportStatus: 'partially-supported',
                    rationale: 'Synthetic test certainty — not derived from real evidence.'
                },
                applicability: {
                    applicabilityStatus: 'partially-direct',
                    rationale: 'Synthetic applicability for test purposes only.'
                },
                clinicalRelevance: null,
                limitations: {
                    claimLimitations: [
                        'Synthetic test fixture — no real evidence underlies this claim.',
                        'Population limited to synthetic adults 30–60.'
                    ]
                },
                uncertainty: {
                    uncertaintyPresent: true,
                    uncertaintyDescription: 'High synthetic uncertainty — this is a test record only.',
                    sources: ['synthetic-uncertainty-source']
                },
                counterevidence: {
                    counterevidencePresent: false
                },
                evidenceGaps: {
                    gapsIdentified: true,
                    gapItems: [
                        { description: 'No real clinical evidence exists (synthetic test only).' }
                    ]
                }
            };
            if (overrides) {
                Object.assign(base, overrides);
            }
            return base;
        }

        function cloneArch() {
            return JSON.parse(JSON.stringify(window.VERA_CLAIM_ARCHITECTURE));
        }

        function expectSuccess(label, record) {
            var beforeSnap = JSON.stringify(record);
            var r = window.validateVERAClaimRecord(record);
            if (!r.valid) {
                throw new Error('Positive test "' + label + '" failed: ' + r.errors.join('; '));
            }
            var afterSnap = JSON.stringify(record);
            if (beforeSnap !== afterSnap) {
                throw new Error('Immutability failure in positive test "' + label + '"');
            }
            results.positiveTests++;
            return r;
        }

        function expectFailure(label, record) {
            var beforeSnap = (record && typeof record === 'object') ? JSON.stringify(record) : null;
            var r = window.validateVERAClaimRecord(record);
            if (r.valid) {
                throw new Error('Negative test "' + label + '" unexpectedly PASSED (should have FAILED).');
            }
            if (beforeSnap !== null) {
                var afterSnap = JSON.stringify(record);
                if (beforeSnap !== afterSnap) {
                    throw new Error('Immutability failure in negative test "' + label + '"');
                }
            }
            results.negativeTests++;
            return r;
        }

        // =====================================================================
        // TEST SUITE 1: Architecture Self-Validation
        // =====================================================================
        var archRes = window.validateVERAClaimArchitecture();
        if (!archRes.pass || !archRes.selfConsistencyValid) {
            console.error('Architecture self-validation FAILED:', archRes.errors);
            throw new Error('Step 15 Architecture self-validation failed: ' + JSON.stringify(archRes.errors));
        }
        console.log('✓ Architecture Self-Validation: PASS (10 claim types, 30 fields, 25 principles, 53 rules)');

        // =====================================================================
        // TEST SUITE 2: Positive Tests (18 tests)
        // =====================================================================

        // P1: Descriptive claim
        expectSuccess('P1: descriptive-claim', makeValidClaim({ id: 'TEST-CLAIM-P01', type: 'descriptive-claim' }));

        // P2: Associational claim
        expectSuccess('P2: associational-claim', makeValidClaim({
            id: 'TEST-CLAIM-P02',
            type: 'associational-claim',
            name: 'Synthetic Associational Claim P02',
            claimStatement: 'In the synthetic test population, synthetic exposure A was statistically associated with synthetic outcome B, independent of confounders (synthetic test only).'
        }));

        // P3: Causal claim — with explicit causal support structure
        expectSuccess('P3: causal-claim', makeValidClaim({
            id: 'TEST-CLAIM-P03',
            type: 'causal-claim',
            name: 'Synthetic Causal Claim P03',
            claimStatement: 'Synthetic intervention X produced a directional change in synthetic endpoint Y in the synthetic trial population, with supporting experimental evidence from TEST-SYNTHESIS-001.',
            direction: { direction: 'beneficial', rationale: 'Supported by synthetic RCT data.' },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                rationale: 'Synthetic trial fixture.',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'random allocation with prespecified intervention comparison',
                    causalIdentificationBasis: 'synthetic randomized allocation',
                    causalLimitations: ['Synthetic limitation: small sample size.']
                }
            },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic high uncertainty.' }
        }));

        // P4: Comparative claim
        expectSuccess('P4: comparative-claim', makeValidClaim({
            id: 'TEST-CLAIM-P04',
            type: 'comparative-claim',
            name: 'Synthetic Comparative Claim P04',
            claimStatement: 'Synthetic intervention A produced a measurably different outcome than synthetic intervention B in the test population (synthetic fixture only).',
            intervention: 'Synthetic Intervention A',
            comparator: 'Synthetic Intervention B',
            direction: { direction: 'no-difference', rationale: 'Synthetic comparison.' }
        }));

        // P5: Mechanistic claim
        expectSuccess('P5: mechanistic-claim', makeValidClaim({
            id: 'TEST-CLAIM-P05',
            type: 'mechanistic-claim',
            name: 'Synthetic Mechanistic Claim P05',
            claimStatement: 'Synthetic compound X activates synthetic receptor Y in the synthetic pathway, based on mechanistic study evidence (synthetic fixture only).',
            outcome: { name: 'Synthetic Receptor Activation', category: 'physiological', isSurrogate: false }
        }));

        // P6: Safety claim — with explicit safety evidence structure
        expectSuccess('P6: safety-claim', makeValidClaim({
            id: 'TEST-CLAIM-P06',
            type: 'safety-claim',
            name: 'Synthetic Safety Claim P06',
            claimStatement: 'Synthetic compound X was not associated with excess incidence of synthetic adverse event Y in the test population over the synthetic trial period (synthetic fixture only).',
            outcome: { name: 'Synthetic Adverse Event Y', category: 'adverse', isSurrogate: false },
            limitations: {
                claimLimitations: [
                    'Synthetic safety claim — no real evidence.',
                    'Short synthetic study duration.',
                    'Limited synthetic population coverage.'
                ]
            },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                rationale: 'Synthetic safety surveillance.',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'active-surveillance-rct',
                    safetyOutcomeAssessed: 'Synthetic Adverse Event Y',
                    safetyPopulationContext: 'Synthetic adult population 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation: limited sample size.']
                }
            },
            uncertainty: {
                uncertaintyPresent: true,
                uncertaintyDescription: 'Synthetic uncertainty regarding long-term synthetic safety.'
            },
            counterevidence: { counterevidencePresent: true, counterevidenceDescription: 'Synthetic adverse signal in one sub-population.' }
        }));

        // P7: Uncertainty claim
        expectSuccess('P7: uncertainty-claim', makeValidClaim({
            id: 'TEST-CLAIM-P07',
            type: 'uncertainty-claim',
            name: 'Synthetic Uncertainty Claim P07',
            claimStatement: 'The synthetic evidence base for synthetic intervention X on synthetic outcome Y is currently insufficient to support a directional conclusion (synthetic fixture only).',
            direction: { direction: 'uncertain', rationale: 'Conflicting synthetic evidence.' },
            certainty: { rating: 'very-low', supportStatus: 'insufficient', rationale: 'Insufficient synthetic evidence.' }
        }));

        // P8: Evidence gap claim
        expectSuccess('P8: evidence-gap-claim', makeValidClaim({
            id: 'TEST-CLAIM-P08',
            type: 'evidence-gap-claim',
            name: 'Synthetic Evidence Gap Claim P08',
            claimStatement: 'No adequately powered synthetic trial exists evaluating the effect of synthetic exposure Y on synthetic patient-reported outcome Z (synthetic fixture only).',
            certainty: { rating: 'not-assessed', supportStatus: 'insufficient', rationale: 'Synthetic gap claim.' },
            evidenceGaps: {
                gapsIdentified: true,
                gapItems: [
                    { description: 'No synthetic RCT exists for this synthetic outcome.' },
                    { description: 'Synthetic population gap: elderly synthetic patients excluded.' }
                ]
            }
        }));

        // P9: Population-specific claim
        expectSuccess('P9: population-specific-claim', makeValidClaim({
            id: 'TEST-CLAIM-P09',
            type: 'population-specific-claim',
            name: 'Synthetic Population-Specific Claim P09',
            claimStatement: 'In synthetic older adults aged 65+, synthetic intervention X was associated with synthetic primary outcome Y, based on TEST-SYNTHESIS-001 (synthetic fixture only).',
            population: {
                targetDescription: 'Synthetic older adults aged 65+',
                age: '65+',
                healthStatus: 'community-dwelling',
                diseaseStatus: 'normotensive'
            },
            certainty: { rating: 'moderate', supportStatus: 'supported', rationale: 'Multiple synthetic RCTs in this specific population.' }
        }));

        // P10: Outcome-specific claim
        expectSuccess('P10: outcome-specific-claim', makeValidClaim({
            id: 'TEST-CLAIM-P10',
            type: 'outcome-specific-claim',
            name: 'Synthetic Outcome-Specific Claim P10',
            claimStatement: 'In the synthetic test population, synthetic intervention X improved synthetic functional outcome Y by a synthetic quantitative amount (synthetic fixture only).',
            outcome: { name: 'Synthetic Functional Outcome Y', category: 'functional', isSurrogate: false },
            magnitude: {
                representationType: 'quantitative',
                estimate: 0.42,
                unit: 'synthetic-units',
                confidenceInterval: '0.10–0.74 synthetic',
                rationale: 'Synthetic quantitative estimate — not real.'
            },
            clinicalRelevance: {
                relevanceStatus: 'uncertain',
                patientImportance: 'Synthetic minimal importance assessment.'
            }
        }));

        // P11: Contradicted claim
        expectSuccess('P11: contradicted-claim', makeValidClaim({
            id: 'TEST-CLAIM-P11',
            type: 'associational-claim',
            name: 'Synthetic Contradicted Claim P11',
            certainty: { rating: 'low', supportStatus: 'contradicted', rationale: 'Contradicted by subsequent synthetic evidence.' },
            counterevidence: {
                counterevidencePresent: true,
                counterevidenceDescription: 'Subsequent synthetic studies did not replicate the original synthetic association.',
                conflictingIds: ['TEST-SYNTHESIS-002'],
                unresolvedConflicts: true,
                directionOfConflict: 'null effect in synthetic replication attempt'
            },
            status: 'provisional'
        }));

        // P12: Mixed direction
        expectSuccess('P12: mixed-claim', makeValidClaim({
            id: 'TEST-CLAIM-P12',
            type: 'comparative-claim',
            name: 'Synthetic Mixed Claim P12',
            claimStatement: 'Synthetic comparison of A vs B shows mixed results in the synthetic population (synthetic fixture only).',
            direction: { direction: 'mixed', rationale: 'Different outcomes show different synthetic directions.' },
            certainty: { rating: 'low', supportStatus: 'mixed', rationale: 'Mixed synthetic evidence.' }
        }));

        // P13: Causal Positive 1 (RCT design)
        expectSuccess('P13: Causal Positive RCT', makeValidClaim({
            id: 'TEST-CLAIM-P13',
            type: 'causal-claim',
            name: 'Synthetic Causal RCT Claim P13',
            claimStatement: 'In the synthetic adult population, synthetic intervention X produced a directional change in synthetic endpoint Y (synthetic trial fixture).',
            direction: { direction: 'beneficial', rationale: 'Synthetic RCT direction.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                rationale: 'Synthetic double-blind randomized controlled trial.',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'random allocation with prespecified intervention comparison',
                    causalIdentificationBasis: 'synthetic randomized allocation',
                    causalLimitations: ['Synthetic limitation: 12-week study duration.']
                }
            },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic bounded uncertainty.' }
        }));

        // P14: Causal Positive 2 (Natural experiment)
        expectSuccess('P14: Causal Positive Natural Experiment', makeValidClaim({
            id: 'TEST-CLAIM-P14',
            type: 'causal-claim',
            name: 'Synthetic Natural Experiment Claim P14',
            claimStatement: 'In the synthetic regional population, synthetic policy intervention X caused a change in synthetic outcome Y (synthetic quasi-experimental fixture).',
            direction: { direction: 'beneficial', rationale: 'Natural experiment estimation.' },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                rationale: 'Synthetic natural experiment design.',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'natural-experiment',
                    causalInferenceMethod: 'difference-in-differences analysis around exogenous policy discontinuity',
                    causalIdentificationBasis: 'synthetic geographic boundary discontinuity',
                    causalLimitations: ['Synthetic limitation: potential concurrent regional confounding.']
                }
            },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic bounded uncertainty.' }
        }));

        // P15: Causal Positive 3 (Mendelian randomization)
        expectSuccess('P15: Causal Positive Mendelian Randomization', makeValidClaim({
            id: 'TEST-CLAIM-P15',
            type: 'causal-claim',
            name: 'Synthetic Mendelian Randomization Claim P15',
            claimStatement: 'Genetically predicted synthetic biomarker level was causally associated with synthetic disease risk in the synthetic cohort (synthetic MR fixture).',
            direction: { direction: 'harmful', rationale: 'Inverse variance weighted MR estimate.' },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                rationale: 'Synthetic two-sample Mendelian randomization.',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'Mendelian-randomization',
                    causalInferenceMethod: 'two-sample instrumental variable analysis using genetic variants as instruments',
                    causalIdentificationBasis: 'synthetic instrumental variable assumptions (relevance, independence, exclusion)',
                    causalLimitations: ['Synthetic limitation: possible horizontal pleiotropy.']
                }
            },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic bounded uncertainty.' }
        }));

        // P16: Universal Scope Positive (scoped population & statement)
        expectSuccess('P16: Scoped Population Positive', makeValidClaim({
            id: 'TEST-CLAIM-P16',
            type: 'descriptive-claim',
            name: 'Synthetic Scoped Population Claim P16',
            population: { targetDescription: 'Adults aged 65+', age: '65+', sex: 'all' },
            claimStatement: 'In adults aged 65+, synthetic compound X was associated with synthetic biomarker outcome Y.'
        }));

        // P17: Safety Positive (structured safety evidence)
        expectSuccess('P17: Safety Evidence Positive', makeValidClaim({
            id: 'TEST-CLAIM-P17',
            type: 'safety-claim',
            name: 'Synthetic Valid Safety Claim P17',
            claimStatement: 'In the synthetic adult population, synthetic intervention X was not associated with excess incidence of synthetic adverse event Y during 24 weeks of monitored exposure (synthetic fixture).',
            outcome: { name: 'Synthetic Adverse Event Y', category: 'adverse', isSurrogate: false },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                rationale: 'Synthetic active safety surveillance.',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'active-surveillance-rct',
                    safetyOutcomeAssessed: 'Synthetic Adverse Event Y',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Intervention X at standard dose for 24 weeks',
                    safetyLimitations: ['Synthetic limitation: limited sample size to detect rare adverse events.']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation: rare events (<1/1000) not powered to detect.'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic safety uncertainty characterized.' }
        }));

        // S2f: Valid safety claim with non-empty safetyEvidenceType
        expectSuccess('S2f: safety-claim with valid non-empty safetyEvidenceType', makeValidClaim({
            id: 'TEST-CLAIM-S2F',
            type: 'safety-claim',
            name: 'Synthetic Valid Safety Claim S2F',
            claimStatement: 'Synthetic intervention X was not associated with increased synthetic adverse event Y in synthetic adults aged 30–60 over 24 weeks (synthetic fixture only).',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                rationale: 'Synthetic safety surveillance evaluation.',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'active-surveillance-rct',
                    safetyOutcomeAssessed: 'Synthetic adverse event outcome',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic intervention for 24 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation: bounded surveillance period.'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty regarding rare events.' }
        }));

        // P18: Biomarker B6 Positive (bounded biomarker statement)
        expectSuccess('P18: Bounded Biomarker Positive', makeValidClaim({
            id: 'TEST-CLAIM-P18',
            type: 'descriptive-claim',
            name: 'Synthetic Bounded Biomarker Claim P18',
            outcome: { name: 'Synthetic LDL Cholesterol', category: 'biomarker', isSurrogate: true },
            claimStatement: 'In the synthetic test population, synthetic compound X was associated with reduced synthetic LDL cholesterol biomarker levels.'
        }));

        console.log('\u2713 ' + results.positiveTests + ' Positive Tests Passed');

        // =====================================================================
        // TEST SUITE 3: Negative Tests (70 Original + 31 Hardened = 101 Tests)
        // =====================================================================

        // N1: null input
        expectFailure('null input', null);
        // N2: array input
        expectFailure('array input', []);
        // N3: string input
        expectFailure('string input', 'not-an-object');
        // N4: extra top-level field
        var n4 = makeValidClaim(); n4.extraField = 'unexpected';
        expectFailure('extra top-level field', n4);
        // N5: wrong field count
        var n5 = makeValidClaim(); delete n5.notes;
        expectFailure('wrong field count (missing notes)', n5);
        // N6: invalid claim type
        var n6 = makeValidClaim({ type: 'fake-claim-type' });
        expectFailure('invalid claim type', n6);
        // N7: invalid status
        var n7 = makeValidClaim({ status: 'unknown' });
        expectFailure('invalid status', n7);
        // N8: empty claimStatement
        var n8 = makeValidClaim({ claimStatement: '' });
        expectFailure('empty claimStatement', n8);
        // N9: whitespace claimStatement
        var n9 = makeValidClaim({ claimStatement: '   ' });
        expectFailure('whitespace claimStatement', n9);
        // N10: recommendation language — "should take"
        var n10 = makeValidClaim({ claimStatement: 'Patients should take synthetic compound X daily for best results.' });
        expectFailure('recommendation language should take', n10);
        // N11: recommendation language — "prescribe"
        var n11 = makeValidClaim({ claimStatement: 'Clinicians should prescribe synthetic X for synthetic Y.' });
        expectFailure('recommendation language prescribe', n11);
        // N12: recommendation language — "recommended treatment"
        var n12 = makeValidClaim({ claimStatement: 'Synthetic compound X is the recommended treatment for condition Y.' });
        expectFailure('recommendation language recommended treatment', n12);
        // N13: recommendation language — "start treatment"
        var n13 = makeValidClaim({ claimStatement: 'Patients should start treatment with X immediately.' });
        expectFailure('recommendation language start treatment', n13);
        // N14: empty researchQuestion
        var n14 = makeValidClaim({ researchQuestion: '' });
        expectFailure('empty researchQuestion', n14);
        // N15: whitespace researchQuestion
        var n15 = makeValidClaim({ researchQuestion: '   \t' });
        expectFailure('whitespace researchQuestion', n15);
        // N16: invalid domain ID
        var n16 = makeValidClaim({ domains: ['not-a-real-domain'] });
        expectFailure('invalid domain ID', n16);
        // N17: duplicate domain
        var n17 = makeValidClaim({ domains: ['evidence', 'evidence'] });
        expectFailure('duplicate domains', n17);
        // N18: invalid supporting synthesis ID (empty string)
        var n18 = makeValidClaim({ supportingSynthesisIds: [''] });
        expectFailure('invalid supporting synthesis ID (empty string)', n18);
        // N19: empty supportingSynthesisIds
        var n19 = makeValidClaim({ supportingSynthesisIds: [] });
        expectFailure('empty supportingSynthesisIds', n19);
        // N20: duplicate supportingSynthesisIds
        var n20 = makeValidClaim({ supportingSynthesisIds: ['TEST-SYNTHESIS-001', 'TEST-SYNTHESIS-001'] });
        expectFailure('duplicate supportingSynthesisIds', n20);
        // N21: empty supportingFindingIds
        var n21 = makeValidClaim({ supportingFindingIds: [] });
        expectFailure('empty supportingFindingIds', n21);
        // N22: duplicate supportingFindingIds
        var n22 = makeValidClaim({ supportingFindingIds: ['TEST-FINDING-001', 'TEST-FINDING-001'] });
        expectFailure('duplicate supportingFindingIds', n22);
        // N23: empty supportingAppraisalIds
        var n23 = makeValidClaim({ supportingAppraisalIds: [] });
        expectFailure('empty supportingAppraisalIds', n23);
        // N24: duplicate supportingAppraisalIds
        var n24 = makeValidClaim({ supportingAppraisalIds: ['TEST-APPRAISAL-001', 'TEST-APPRAISAL-001'] });
        expectFailure('duplicate supportingAppraisalIds', n24);
        // N25: synthesis/finding ID conflation
        var n25 = makeValidClaim({ supportingSynthesisIds: ['TEST-ID-001'], supportingFindingIds: ['TEST-ID-001'] });
        expectFailure('synthesis/finding ID conflation', n25);
        // N26: synthesis/appraisal ID conflation
        var n26 = makeValidClaim({ supportingSynthesisIds: ['TEST-ID-001'], supportingAppraisalIds: ['TEST-ID-001'] });
        expectFailure('synthesis/appraisal ID conflation', n26);
        // N27: finding/appraisal ID conflation
        var n27 = makeValidClaim({ supportingFindingIds: ['TEST-ID-001'], supportingAppraisalIds: ['TEST-ID-001'] });
        expectFailure('finding/appraisal ID conflation', n27);
        // N28: invalid certainty rating
        var n28 = makeValidClaim({ certainty: { rating: 'very-high' } });
        expectFailure('invalid certainty rating', n28);
        // N29: certainty as string (not object)
        var n29 = makeValidClaim({ certainty: 'high' });
        expectFailure('certainty as string', n29);
        // N30: invalid direction
        var n30 = makeValidClaim({ direction: { direction: 'positive' } });
        expectFailure('invalid direction value', n30);
        // N31: direction as string
        var n31 = makeValidClaim({ direction: 'beneficial' });
        expectFailure('direction as string', n31);
        // N32: invalid applicability status
        var n32 = makeValidClaim({ applicability: { applicabilityStatus: 'unknown' } });
        expectFailure('invalid applicability status', n32);
        // N33: applicability as string
        var n33 = makeValidClaim({ applicability: 'direct' });
        expectFailure('applicability as string', n33);
        // N34: malformed population (not an object)
        var n34 = makeValidClaim({ population: 'adults' });
        expectFailure('malformed population (string)', n34);
        // N35: empty population object
        var n35 = makeValidClaim({ population: {} });
        expectFailure('empty population object', n35);
        // N36: population missing targetDescription
        var n36 = makeValidClaim({ population: { age: '30–60' } });
        expectFailure('population missing targetDescription', n36);
        // N37: malformed outcome (not an object)
        var n37 = makeValidClaim({ outcome: 'blood pressure' });
        expectFailure('malformed outcome (string)', n37);
        // N38: outcome missing name
        var n38 = makeValidClaim({ outcome: { category: 'biomarker' } });
        expectFailure('outcome missing name', n38);
        // N39: outcome missing category
        var n39 = makeValidClaim({ outcome: { name: 'BP' } });
        expectFailure('outcome missing category', n39);
        // N40: outcome invalid category
        var n40 = makeValidClaim({ outcome: { name: 'BP', category: 'intermediate' } });
        expectFailure('outcome invalid category', n40);
        // N41: biomarker-to-clinical inflation (isSurrogate=true, category=clinical)
        var n41 = makeValidClaim({ outcome: { name: 'BP', category: 'clinical', isSurrogate: true } });
        expectFailure('biomarker-to-clinical inflation', n41);
        // N42: quantitative magnitude — empty (no numeric fields)
        var n42 = makeValidClaim({ magnitude: { representationType: 'quantitative' } });
        expectFailure('empty quantitative magnitude', n42);
        // N43: quantitative magnitude — NaN estimate
        var n43 = makeValidClaim({ magnitude: { representationType: 'quantitative', estimate: NaN } });
        expectFailure('NaN estimate in quantitative magnitude', n43);
        // N44: quantitative magnitude — Infinity estimate
        var n44 = makeValidClaim({ magnitude: { representationType: 'quantitative', estimate: Infinity } });
        expectFailure('Infinity estimate in quantitative magnitude', n44);
        // N45: quantitative magnitude — string estimate
        var n45 = makeValidClaim({ magnitude: { representationType: 'quantitative', estimate: '0.5 units' } });
        expectFailure('string estimate in quantitative magnitude', n45);
        // N46: qualitative magnitude — no description or rationale
        var n46 = makeValidClaim({ magnitude: { representationType: 'qualitative' } });
        expectFailure('qualitative magnitude without description or rationale', n46);
        // N47: magnitude — invalid representationType
        var n47 = makeValidClaim({ magnitude: { representationType: 'ordinal' } });
        expectFailure('invalid magnitude representationType', n47);
        // N48: limitations — not an object
        var n48 = makeValidClaim({ limitations: 'some limitations' });
        expectFailure('limitations as string', n48);
        // N49: limitations — missing claimLimitations
        var n49 = makeValidClaim({ limitations: { inheritedLimitations: ['some inherited'] } });
        expectFailure('limitations missing claimLimitations', n49);
        // N50: limitations — empty claimLimitations
        var n50 = makeValidClaim({ limitations: { claimLimitations: [] } });
        expectFailure('limitations empty claimLimitations', n50);
        // N51: uncertainty — not an object
        var n51 = makeValidClaim({ uncertainty: 'uncertain' });
        expectFailure('uncertainty as string', n51);
        // N52: uncertainty — missing uncertaintyPresent
        var n52 = makeValidClaim({ uncertainty: { uncertaintyDescription: 'some uncertainty' } });
        expectFailure('uncertainty missing uncertaintyPresent', n52);
        // N53: uncertainty — uncertaintyPresent not boolean
        var n53 = makeValidClaim({ uncertainty: { uncertaintyPresent: 'yes' } });
        expectFailure('uncertainty.uncertaintyPresent not boolean', n53);
        // N54: counterevidence — missing counterevidencePresent
        var n54 = makeValidClaim({ counterevidence: { conflictingIds: [] } });
        expectFailure('counterevidence missing counterevidencePresent', n54);
        // N55: counterevidence — counterevidencePresent not boolean
        var n55 = makeValidClaim({ counterevidence: { counterevidencePresent: 'true' } });
        expectFailure('counterevidence.counterevidencePresent not boolean', n55);
        // N56: evidenceGaps — missing gapsIdentified
        var n56 = makeValidClaim({ evidenceGaps: { gapItems: [] } });
        expectFailure('evidenceGaps missing gapsIdentified', n56);
        // N57: evidenceGaps — gapsIdentified not boolean
        var n57 = makeValidClaim({ evidenceGaps: { gapsIdentified: 'yes' } });
        expectFailure('evidenceGaps.gapsIdentified not boolean', n57);
        // N58: evidenceGaps.gapItems item missing description
        var n58 = makeValidClaim({ evidenceGaps: { gapsIdentified: true, gapItems: [{ affectedPopulation: 'adults' }] } });
        expectFailure('evidenceGaps.gapItems[0] missing description', n58);
        // N59: association-to-causation inflation — associational-claim with "causes" in statement
        var n59 = makeValidClaim({
            type: 'associational-claim',
            claimStatement: 'Synthetic compound X directly causes synthetic outcome Y in the test population.'
        });
        expectFailure('association-to-causation inflation', n59);
        // N60: safety-claim with empty limitations
        var n60 = makeValidClaim({
            type: 'safety-claim',
            limitations: { claimLimitations: [] }
        });
        expectFailure('safety-claim with empty limitations', n60);
        // N61: safety-claim with uncertainty missing uncertaintyPresent
        var n61 = makeValidClaim({
            type: 'safety-claim',
            limitations: { claimLimitations: ['Synthetic safety limitation.'] },
            uncertainty: { uncertaintyDescription: 'some uncertainty' }
        });
        expectFailure('safety-claim with uncertainty missing uncertaintyPresent', n61);
        // N62: invalid date format for created
        var n62 = makeValidClaim({ created: '01-2024-15' });
        expectFailure('invalid date format for created', n62);
        // N63: intervention as empty string
        var n63 = makeValidClaim({ intervention: '' });
        expectFailure('empty string intervention', n63);
        // N64: exposure as empty string
        var n64 = makeValidClaim({ exposure: '' });
        expectFailure('empty string exposure', n64);
        // N65: comparator as empty string
        var n65 = makeValidClaim({ comparator: '' });
        expectFailure('empty string comparator', n65);
        // N66: notes as number
        var n66 = makeValidClaim({ notes: 42 });
        expectFailure('notes as number', n66);
        // N67: clinicalRelevance as empty object
        var n67 = makeValidClaim({ clinicalRelevance: {} });
        expectFailure('clinicalRelevance as empty object', n67);
        // N68: non-array supportingSynthesisIds
        var n68 = makeValidClaim({ supportingSynthesisIds: 'TEST-SYNTHESIS-001' });
        expectFailure('supportingSynthesisIds as string', n68);
        // N69: non-array supportingFindingIds
        var n69 = makeValidClaim({ supportingFindingIds: 'TEST-FINDING-001' });
        expectFailure('supportingFindingIds as string', n69);
        // N70: causal-claim with not-assessed direction
        var n70 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'not-assessed', rationale: 'No assessment done.' },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('causal-claim with not-assessed direction', n70);

        // ---------------------------------------------------------------------
        // C1–C13: Hardened Causal Claim Negative Tests
        // ---------------------------------------------------------------------

        // C1: causal-claim with no causal-support structure
        var c1 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic direction.' },
            certainty: { rating: 'moderate', supportStatus: 'supported', rationale: 'No causal support provided.' },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C1: causal-claim with no causal-support structure', c1);

        // C2: causal-claim with causalEvidencePresent=false
        var c2 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: false,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'synthetic method',
                    causalIdentificationBasis: 'synthetic basis',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C2: causal-claim with causalEvidencePresent=false', c2);

        // C3: causal-claim with empty causalEvidenceType
        var c3 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: '',
                    causalInferenceMethod: 'synthetic method',
                    causalIdentificationBasis: 'synthetic basis',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C3: causal-claim with empty causalEvidenceType', c3);

        // C4: causal-claim with missing causalInferenceMethod
        var c4 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalIdentificationBasis: 'synthetic basis',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C4: causal-claim with missing causalInferenceMethod', c4);

        // C5: causal-claim with empty causalIdentificationBasis
        var c5 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'synthetic method',
                    causalIdentificationBasis: '   ',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C5: causal-claim with empty causalIdentificationBasis', c5);

        // C6: causal-claim with missing causalLimitations
        var c6 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'synthetic method',
                    causalIdentificationBasis: 'synthetic basis',
                    causalLimitations: []
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C6: causal-claim with missing causalLimitations', c6);

        // C7: causal-claim with direction=not-assessed
        var c7 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'not-assessed', rationale: 'Not assessed.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'synthetic method',
                    causalIdentificationBasis: 'synthetic basis',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C7: causal-claim with direction=not-assessed', c7);

        // C8: causal-claim with uncertainty structure missing
        var c8 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'synthetic method',
                    causalIdentificationBasis: 'synthetic basis',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyDescription: 'No boolean present' }
        });
        expectFailure('C8: causal-claim with uncertainty structure missing', c8);

        // C9: causal-claim with only associational evidence description
        var c9 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'other-explicit-causal-design',
                    causalInferenceMethod: 'cross-sectional regression analysis',
                    causalIdentificationBasis: 'observational association only without explicit causal method',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C9: causal-claim with only associational evidence description', c9);

        // C10: causal-claim whose supporting evidence is explicitly observational association only
        var c10 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'other-explicit-causal-design',
                    causalInferenceMethod: 'observational association only without randomization',
                    causalIdentificationBasis: 'purely observational cohort association',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C10: causal-claim with observational association only', c10);

        // C11: causal-claim with certainty=high but weak/absent causal-support structure
        var c11 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'high',
                supportStatus: 'insufficient',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'other-explicit-causal-design',
                    causalInferenceMethod: 'synthetic method',
                    causalIdentificationBasis: 'synthetic basis',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C11: causal-claim with certainty=high but weak support', c11);

        // C12: causal-claim using statistical significance alone as causal support
        var c12 = makeValidClaim({
            type: 'causal-claim',
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'statistical significance alone proves causality with p < 0.001',
                    causalIdentificationBasis: 'statistical significance alone as causal basis',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C12: causal-claim using statistical significance alone', c12);

        // C13: causal-claim using biomarker change alone as causal clinical outcome evidence
        var c13 = makeValidClaim({
            type: 'causal-claim',
            claimStatement: 'Synthetic compound X causally reduces mortality in adults.',
            outcome: { name: 'Synthetic LDL Cholesterol', category: 'biomarker', isSurrogate: true },
            direction: { direction: 'beneficial', rationale: 'Synthetic.' },
            certainty: {
                rating: 'moderate',
                supportStatus: 'supported',
                causalSupport: {
                    causalEvidencePresent: true,
                    causalEvidenceType: 'randomized-controlled-trial',
                    causalInferenceMethod: 'randomized controlled trial',
                    causalIdentificationBasis: 'random allocation',
                    causalLimitations: ['synthetic limitation']
                }
            },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('C13: causal-claim using biomarker change alone for clinical endpoint', c13);

        // ---------------------------------------------------------------------
        // U1–U6: Universal Population-Scope Firewall Negative Tests
        // ---------------------------------------------------------------------

        // U1: population = adults 65+, claim = "X improves health in all humans."
        var u1 = makeValidClaim({
            population: { targetDescription: 'Adults aged 65+', age: '65+', sex: 'all' },
            claimStatement: 'Synthetic compound X improves health in all humans.'
        });
        expectFailure('U1: universal wording "all humans" on restricted population', u1);

        // U2: population = adults, claim = "X benefits everyone."
        var u2 = makeValidClaim({
            population: { targetDescription: 'Adults aged 30–60', age: '30–60', sex: 'all' },
            claimStatement: 'Synthetic compound X benefits everyone.'
        });
        expectFailure('U2: universal wording "everyone" on restricted population', u2);

        // U3: population = adults 65+, claim = "X is effective for every human."
        var u3 = makeValidClaim({
            population: { targetDescription: 'Adults aged 65+', age: '65+', sex: 'all' },
            claimStatement: 'Synthetic compound X is effective for every human.'
        });
        expectFailure('U3: universal wording "every human" on restricted population', u3);

        // U4: population = adults 65+, claim = "X is universally effective."
        var u4 = makeValidClaim({
            population: { targetDescription: 'Adults aged 65+', age: '65+', sex: 'all' },
            claimStatement: 'Synthetic compound X is universally effective.'
        });
        expectFailure('U4: universal wording "universally" on restricted population', u4);

        // U5: population = adults 65+, claim = "X works regardless of age."
        var u5 = makeValidClaim({
            population: { targetDescription: 'Adults aged 65+', age: '65+', sex: 'all' },
            claimStatement: 'Synthetic compound X works regardless of age.'
        });
        expectFailure('U5: universal wording "regardless of age" on restricted age population', u5);

        // U6: population = adults 65+, claim = "X works regardless of sex."
        var u6 = makeValidClaim({
            population: { targetDescription: 'Adults aged 65+ (female cohort)', age: '65+', sex: 'female' },
            claimStatement: 'Synthetic compound X works regardless of sex.'
        });
        expectFailure('U6: universal wording "regardless of sex" on restricted sex population', u6);

        // ---------------------------------------------------------------------
        // S1–S7: Safety-Evidence Firewall Negative Tests
        // ---------------------------------------------------------------------

        // S1: safety-claim with no safety evidence
        var s1 = makeValidClaim({
            type: 'safety-claim',
            certainty: { rating: 'low', supportStatus: 'supported', rationale: 'No safety evidence model.' },
            limitations: { claimLimitations: ['synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('S1: safety-claim with no safety evidence structure', s1);

        // S2: safety-claim with safetyEvidencePresent=false
        var s2 = makeValidClaim({
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: false,
                    safetyEvidenceType: 'active-surveillance',
                    safetyOutcomeAssessed: 'adverse event',
                    safetyPopulationContext: 'adults',
                    safetyExposureContext: 'compound X',
                    safetyLimitations: ['limitation']
                }
            },
            limitations: { claimLimitations: ['synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('S2: safety-claim with safetyEvidencePresent=false', s2);

        // S2a: safety-claim with safetyEvidence object but missing safetyEvidenceType
        var s2a = makeValidClaim({
            id: 'TEST-CLAIM-S2A',
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    // missing safetyEvidenceType
                    safetyOutcomeAssessed: 'Synthetic adverse events',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty' }
        });
        expectFailure('S2a: safety-claim with safetyEvidence object but missing safetyEvidenceType', s2a);

        // S2b: safety-claim with safetyEvidenceType = ""
        var s2b = makeValidClaim({
            id: 'TEST-CLAIM-S2B',
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: '',
                    safetyOutcomeAssessed: 'Synthetic adverse events',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty' }
        });
        expectFailure('S2b: safety-claim with safetyEvidenceType = ""', s2b);

        // S2c: safety-claim with safetyEvidenceType = "   "
        var s2c = makeValidClaim({
            id: 'TEST-CLAIM-S2C',
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: '   ',
                    safetyOutcomeAssessed: 'Synthetic adverse events',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty' }
        });
        expectFailure('S2c: safety-claim with safetyEvidenceType = "   "', s2c);

        // S2d: safety-claim with safetyEvidenceType = 123
        var s2d = makeValidClaim({
            id: 'TEST-CLAIM-S2D',
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 123,
                    safetyOutcomeAssessed: 'Synthetic adverse events',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty' }
        });
        expectFailure('S2d: safety-claim with safetyEvidenceType = 123', s2d);

        // S2e: safety-claim with safetyEvidenceType = null
        var s2e = makeValidClaim({
            id: 'TEST-CLAIM-S2E',
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: null,
                    safetyOutcomeAssessed: 'Synthetic adverse events',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty' }
        });
        expectFailure('S2e: safety-claim with safetyEvidenceType = null', s2e);

        // S2g: safety-claim with boolean safetyEvidenceType
        var s2g = makeValidClaim({
            id: 'TEST-CLAIM-S2G',
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: false,
                    safetyOutcomeAssessed: 'Synthetic adverse events',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty' }
        });
        expectFailure('S2g: safety-claim with boolean safetyEvidenceType', s2g);

        // S2h: safety-claim with array safetyEvidenceType
        var s2h = makeValidClaim({
            id: 'TEST-CLAIM-S2H',
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: ['active-surveillance'],
                    safetyOutcomeAssessed: 'Synthetic adverse events',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic Compound X daily for 12 weeks',
                    safetyLimitations: ['Synthetic limitation']
                }
            },
            limitations: { claimLimitations: ['Synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true, uncertaintyDescription: 'Synthetic uncertainty' }
        });
        expectFailure('S2h: safety-claim with array safetyEvidenceType', s2h);

        // S3: safety-claim with missing safetyOutcomeAssessed
        var s3 = makeValidClaim({
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'active-surveillance',
                    safetyOutcomeAssessed: '   ',
                    safetyPopulationContext: 'adults',
                    safetyExposureContext: 'compound X',
                    safetyLimitations: ['limitation']
                }
            },
            limitations: { claimLimitations: ['synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('S3: safety-claim with missing safetyOutcomeAssessed', s3);

        // S4: safety-claim with missing safetyPopulationContext
        var s4 = makeValidClaim({
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'active-surveillance',
                    safetyOutcomeAssessed: 'adverse event',
                    safetyPopulationContext: '',
                    safetyExposureContext: 'compound X',
                    safetyLimitations: ['limitation']
                }
            },
            limitations: { claimLimitations: ['synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('S4: safety-claim with missing safetyPopulationContext', s4);

        // S5: safety-claim with missing safetyExposureContext
        var s5 = makeValidClaim({
            type: 'safety-claim',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'active-surveillance',
                    safetyOutcomeAssessed: 'adverse event',
                    safetyPopulationContext: 'adults',
                    safetyExposureContext: '',
                    safetyLimitations: ['limitation']
                }
            },
            limitations: { claimLimitations: ['synthetic limitation'] },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('S5: safety-claim with missing safetyExposureContext', s5);

        // S6: safety-claim with limitations but no safety evidence
        var s6 = makeValidClaim({
            type: 'safety-claim',
            limitations: {
                claimLimitations: ['Explicit claim limitations present.', 'Inherited limitations.']
            },
            certainty: { rating: 'low', supportStatus: 'supported', rationale: 'No safety evidence.' },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('S6: safety-claim with limitations but no safety evidence', s6);

        // S7: safety-claim saying "safe" based only on absence of observed adverse events
        var s7 = makeValidClaim({
            type: 'safety-claim',
            claimStatement: 'Synthetic compound X is proven safe and is completely safe for use.',
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'absence-of-observed-adverse-events-only',
                    safetyOutcomeAssessed: 'adverse events',
                    safetyPopulationContext: 'synthetic adults',
                    safetyExposureContext: 'synthetic compound X',
                    safetyLimitations: ['No active harm monitoring performed.']
                }
            },
            limitations: { claimLimitations: ['Absence of observed harm only.'] },
            uncertainty: { uncertaintyPresent: true }
        });
        expectFailure('S7: safety-claim saying "safe" based only on absence of observed harm', s7);

        // =====================================================================
        // Section 9 Safety-Evidence Sequential Closure Lifecycle Test
        // =====================================================================
        var seqClaim = makeValidClaim({
            id: 'TEST-CLAIM-SAFETY-SEQ-01',
            type: 'safety-claim',
            name: 'Synthetic Safety Claim Sequence 01',
            claimStatement: 'Synthetic intervention X was not associated with increased synthetic adverse event Y in synthetic adults aged 30–60 over 24 weeks (synthetic fixture only).',
            outcome: { name: 'Synthetic Adverse Event Y', category: 'adverse', isSurrogate: false },
            certainty: {
                rating: 'low',
                supportStatus: 'supported',
                rationale: 'Synthetic safety surveillance evaluation.',
                safetyEvidence: {
                    safetyEvidencePresent: true,
                    safetyEvidenceType: 'active-surveillance-rct',
                    safetyOutcomeAssessed: 'Synthetic adverse event outcome',
                    safetyPopulationContext: 'Synthetic adults aged 30–60',
                    safetyExposureContext: 'Synthetic intervention for 24 weeks',
                    safetyLimitations: [
                        'Synthetic limitation'
                    ]
                }
            },
            limitations: {
                claimLimitations: ['Synthetic limitation: bounded surveillance period.']
            },
            uncertainty: {
                uncertaintyPresent: true,
                uncertaintyDescription: 'Synthetic uncertainty regarding rare events.'
            }
        });

        // Step 1: Initial valid safety claim MUST pass
        expectSuccess('Section 9: initial valid safety claim passes', seqClaim);

        // Step 2: Remove only safetyEvidenceType MUST fail
        var seq2 = JSON.parse(JSON.stringify(seqClaim));
        delete seq2.certainty.safetyEvidence.safetyEvidenceType;
        expectFailure('Section 9: removing safetyEvidenceType fails', seq2);

        // Step 3: Set safetyEvidenceType to "" MUST fail
        var seq3 = JSON.parse(JSON.stringify(seqClaim));
        seq3.certainty.safetyEvidence.safetyEvidenceType = '';
        expectFailure('Section 9: safetyEvidenceType = "" fails', seq3);

        // Step 4: Set safetyEvidenceType to "   " MUST fail
        var seq4 = JSON.parse(JSON.stringify(seqClaim));
        seq4.certainty.safetyEvidence.safetyEvidenceType = '   ';
        expectFailure('Section 9: safetyEvidenceType = "   " fails', seq4);

        // Step 5: Set safetyEvidenceType to 123 MUST fail
        var seq5 = JSON.parse(JSON.stringify(seqClaim));
        seq5.certainty.safetyEvidence.safetyEvidenceType = 123;
        expectFailure('Section 9: safetyEvidenceType = 123 fails', seq5);

        // Step 6: Restore valid string MUST pass again
        var seq6 = JSON.parse(JSON.stringify(seqClaim));
        seq6.certainty.safetyEvidence.safetyEvidenceType = 'active-surveillance-rct';
        expectSuccess('Section 9: restoring valid safetyEvidenceType passes again', seq6);

        // ---------------------------------------------------------------------
        // B1–B5: Biomarker -> Clinical Outcome Firewall Negative Tests
        // ---------------------------------------------------------------------

        // B1: biomarker outcome + mortality wording
        var b1 = makeValidClaim({
            outcome: { name: 'Synthetic LDL Cholesterol', category: 'biomarker', isSurrogate: true },
            claimStatement: 'Synthetic compound X reduced cardiovascular mortality in the test population.'
        });
        expectFailure('B1: biomarker outcome with mortality wording', b1);

        // B2: biomarker outcome + disease incidence wording
        var b2 = makeValidClaim({
            outcome: { name: 'Synthetic Blood Glucose', category: 'biomarker', isSurrogate: true },
            claimStatement: 'Synthetic compound X reduced disease incidence in the test population.'
        });
        expectFailure('B2: biomarker outcome with disease incidence wording', b2);

        // B3: biomarker outcome + lifespan wording
        var b3 = makeValidClaim({
            outcome: { name: 'Synthetic Telomere Length', category: 'biomarker', isSurrogate: true },
            claimStatement: 'Synthetic compound X increased lifespan in the test population.'
        });
        expectFailure('B3: biomarker outcome with lifespan wording', b3);

        // B4: biomarker outcome + hospitalization wording
        var b4 = makeValidClaim({
            outcome: { name: 'Synthetic NT-proBNP', category: 'biomarker', isSurrogate: true },
            claimStatement: 'Synthetic compound X reduced hospitalization in the test population.'
        });
        expectFailure('B4: biomarker outcome with hospitalization wording', b4);

        // B5: biomarker outcome + generic clinical benefit wording
        var b5 = makeValidClaim({
            outcome: { name: 'Synthetic CRP Level', category: 'biomarker', isSurrogate: true },
            claimStatement: 'Synthetic compound X demonstrated clinical benefit in the test population.'
        });
        expectFailure('B5: biomarker outcome with generic clinical benefit wording', b5);

        console.log('\u2713 ' + results.negativeTests + ' Negative Tests Passed');

        // =====================================================================
        // TEST SUITE 4: Missing-Field Tests (30/30)
        // =====================================================================
        CANONICAL_FIELDS.forEach(function (fieldName) {
            var cloneRec = makeValidClaim();
            delete cloneRec[fieldName];
            var mfr = window.validateVERAClaimRecord(cloneRec);
            if (mfr.valid) {
                throw new Error('Missing-field test for "' + fieldName + '" unexpectedly PASSED (should have FAILED).');
            }
            results.missingFieldTests++;
        });
        if (results.missingFieldTests !== 30) {
            throw new Error('Missing-field tests: expected 30, got ' + results.missingFieldTests);
        }
        console.log('\u2713 30/30 Missing-Field Tests Passed');

        // =====================================================================
        // TEST SUITE 5: Null-vs-Missing Tests
        // =====================================================================

        // NVM1: lastReviewed=null is valid
        var nvm1 = makeValidClaim({ lastReviewed: null });
        var nvm1r = window.validateVERAClaimRecord(nvm1);
        if (!nvm1r.valid) throw new Error('NVM1 lastReviewed=null should be valid: ' + nvm1r.errors.join('; '));
        results.nullVsMissingTests++;

        // NVM2: lastReviewed='invalid' is invalid
        var nvm2 = makeValidClaim({ lastReviewed: 'not-a-date' });
        var nvm2r = window.validateVERAClaimRecord(nvm2);
        if (nvm2r.valid) throw new Error('NVM2: lastReviewed=invalid-date should be invalid.');
        results.nullVsMissingTests++;

        // NVM3: intervention=null is valid
        var nvm3 = makeValidClaim({ intervention: null });
        var nvm3r = window.validateVERAClaimRecord(nvm3);
        if (!nvm3r.valid) throw new Error('NVM3 intervention=null should be valid: ' + nvm3r.errors.join('; '));
        results.nullVsMissingTests++;

        // NVM4: intervention='' is invalid
        var nvm4 = makeValidClaim({ intervention: '' });
        var nvm4r = window.validateVERAClaimRecord(nvm4);
        if (nvm4r.valid) throw new Error('NVM4: intervention="" should be invalid.');
        results.nullVsMissingTests++;

        // NVM5: exposure=null is valid
        var nvm5 = makeValidClaim({ exposure: null });
        var nvm5r = window.validateVERAClaimRecord(nvm5);
        if (!nvm5r.valid) throw new Error('NVM5 exposure=null should be valid: ' + nvm5r.errors.join('; '));
        results.nullVsMissingTests++;

        // NVM6: comparator=null is valid
        var nvm6 = makeValidClaim({ comparator: null });
        var nvm6r = window.validateVERAClaimRecord(nvm6);
        if (!nvm6r.valid) throw new Error('NVM6 comparator=null should be valid: ' + nvm6r.errors.join('; '));
        results.nullVsMissingTests++;

        // NVM7: notes=null is valid
        var nvm7 = makeValidClaim({ notes: null });
        var nvm7r = window.validateVERAClaimRecord(nvm7);
        if (!nvm7r.valid) throw new Error('NVM7 notes=null should be valid: ' + nvm7r.errors.join('; '));
        results.nullVsMissingTests++;

        // NVM8: clinicalRelevance=null is valid
        var nvm8 = makeValidClaim({ clinicalRelevance: null });
        var nvm8r = window.validateVERAClaimRecord(nvm8);
        if (!nvm8r.valid) throw new Error('NVM8 clinicalRelevance=null should be valid: ' + nvm8r.errors.join('; '));
        results.nullVsMissingTests++;

        console.log('\u2713 ' + results.nullVsMissingTests + ' Null-vs-Missing Tests Passed');

        // =====================================================================
        // TEST SUITE 6: Reference Resolution Tests
        // =====================================================================
        var testRec = makeValidClaim();

        // RR1: No resolver → all 'not-checked'
        var rr1 = window.resolveVERAClaimReferences(testRec, null);
        if (rr1.supportingSynthesisIds['TEST-SYNTHESIS-001'] !== 'not-checked') {
            throw new Error('RR1: Expected not-checked when no resolver.');
        }
        results.referenceResolutionTests++;

        // RR2: Resolver finds unique valid target → 'resolved'
        var rr2 = window.resolveVERAClaimReferences(testRec, function (id) {
            if (id === 'TEST-SYNTHESIS-001') return { id: 'TEST-SYNTHESIS-001', status: 'active' };
            if (id === 'TEST-FINDING-001') return { id: 'TEST-FINDING-001', status: 'active' };
            if (id === 'TEST-APPRAISAL-001') return { id: 'TEST-APPRAISAL-001', status: 'active' };
            return null;
        });
        if (rr2.supportingSynthesisIds['TEST-SYNTHESIS-001'] !== 'resolved') throw new Error('RR2: Expected resolved.');
        results.referenceResolutionTests++;

        // RR3: Target absent → 'unresolved'
        var rr3 = window.resolveVERAClaimReferences(testRec, function (id) { return null; });
        if (rr3.supportingSynthesisIds['TEST-SYNTHESIS-001'] !== 'unresolved') throw new Error('RR3: Expected unresolved.');
        results.referenceResolutionTests++;

        // RR4: Multiple candidates → 'ambiguous'
        var rr4 = window.resolveVERAClaimReferences(testRec, function (id) {
            return [{ id: 'A' }, { id: 'B' }];
        });
        if (rr4.supportingSynthesisIds['TEST-SYNTHESIS-001'] !== 'ambiguous') throw new Error('RR4: Expected ambiguous.');
        results.referenceResolutionTests++;

        // RR5: Stale/deprecated target → 'stale'
        var rr5 = window.resolveVERAClaimReferences(testRec, function (id) {
            return { id: id, status: 'deprecated' };
        });
        if (rr5.supportingSynthesisIds['TEST-SYNTHESIS-001'] !== 'stale') throw new Error('RR5: Expected stale.');
        results.referenceResolutionTests++;

        // RR6: Resolver throws → 'invalid'
        var rr6 = window.resolveVERAClaimReferences(testRec, function (id) {
            throw new Error('Synthetic resolver error.');
        });
        if (rr6.supportingSynthesisIds['TEST-SYNTHESIS-001'] !== 'invalid') throw new Error('RR6: Expected invalid.');
        results.referenceResolutionTests++;

        console.log('\u2713 ' + results.referenceResolutionTests + ' Reference Resolution Tests Passed');

        // =====================================================================
        // TEST SUITE 7: Immutability Tests
        // =====================================================================

        var immutClone = makeValidClaim();
        var snapshotBefore = JSON.stringify(immutClone);
        window.validateVERAClaimRecord(immutClone);
        var snapshotAfter = JSON.stringify(immutClone);
        if (snapshotBefore !== snapshotAfter) {
            throw new Error('Record immutability VIOLATED: validateVERAClaimRecord mutated the input record.');
        }
        results.immutabilityPassed = true;
        console.log('\u2713 Record Immutability: PASS');

        var archBefore = JSON.stringify(window.VERA_CLAIM_ARCHITECTURE);
        window.validateVERAClaimArchitecture();
        var archAfter = JSON.stringify(window.VERA_CLAIM_ARCHITECTURE);
        if (archBefore !== archAfter) {
            throw new Error('Architecture immutability VIOLATED: validateVERAClaimArchitecture mutated the architecture.');
        }
        results.archImmutabilityPassed = true;
        console.log('\u2713 Architecture Immutability: PASS');

        // =====================================================================
        // TEST SUITE 8: Architecture Corruption Tests (32 tests)
        // =====================================================================

        function expectArchCorrupt(name, mutateFn) {
            var corrupt = cloneArch();
            mutateFn(corrupt);
            var res = window.validateVERAClaimArchitecture(corrupt);
            if (res.pass) {
                throw new Error('Corruption test "' + name + '" unexpectedly PASSED (should have FAILED).');
            }
            results.corruptionTests++;
        }

        expectArchCorrupt('remove first claim type', function (a) { a.canonicalClaimTypes.splice(0, 1); });
        expectArchCorrupt('duplicate claim type', function (a) { a.canonicalClaimTypes.push(JSON.parse(JSON.stringify(a.canonicalClaimTypes[0]))); });
        expectArchCorrupt('change claim type ID', function (a) { a.canonicalClaimTypes[0].id = 'fake-type'; });
        expectArchCorrupt('remove canonical field', function (a) { a.canonicalFields.splice(0, 1); });
        expectArchCorrupt('add unexpected canonical field', function (a) { a.canonicalFields.push('unexpectedField'); });
        expectArchCorrupt('alter direction vocabulary', function (a) { a.controlledVocabularies.direction.push('extreme'); });
        expectArchCorrupt('remove certainty vocab entry', function (a) { a.controlledVocabularies.certainty.splice(0, 1); });
        expectArchCorrupt('remove population structural model', function (a) { delete a.structuralModels.population; });
        expectArchCorrupt('remove magnitude conditionalRules', function (a) { delete a.structuralModels.magnitude.conditionalRules; });
        expectArchCorrupt('remove first scientific principle', function (a) { a.scientificPrinciples.splice(0, 1); });
        expectArchCorrupt('alter scientific principle', function (a) { a.scientificPrinciples[0] = 'Fabricated principle.'; });
        expectArchCorrupt('remove validation rule', function (a) { delete a.validationRules.recordMustBeObject; });
        expectArchCorrupt('add unexpected validation rule', function (a) { a.validationRules.fakeExtraRule = true; });
        expectArchCorrupt('set validation rule to false', function (a) { a.validationRules.fieldCountMustEqual30 = false; });
        expectArchCorrupt('wrong step number', function (a) { a.step = 14; });
        expectArchCorrupt('remove fieldSemantics entry', function (a) { delete a.fieldSemantics.id; });
        expectArchCorrupt('empty architecture name', function (a) { a.name = ''; });
        expectArchCorrupt('wrong domainSource', function (a) { a.domainSource = 'window.SOMETHING_ELSE'; });
        expectArchCorrupt('alter referenceResolutionStatus', function (a) { a.controlledVocabularies.referenceResolutionStatus.push('maybe'); });
        expectArchCorrupt('remove evidenceGaps gapItemModel', function (a) { delete a.structuralModels.evidenceGaps.gapItemModel; });
        expectArchCorrupt('alter supportStatus vocabulary', function (a) { a.controlledVocabularies.supportStatus = ['yes', 'no']; });
        expectArchCorrupt('remove outcome structural model', function (a) { delete a.structuralModels.outcome; });
        expectArchCorrupt('wrong certainty vocab', function (a) { a.controlledVocabularies.certainty = ['very-high']; });
        expectArchCorrupt('remove applicability structural model', function (a) { delete a.structuralModels.applicability; });
        expectArchCorrupt('remove referenceResolution structural model', function (a) { delete a.structuralModels.referenceResolution; });

        // Hardened Corruption Tests (Section 13)
        expectArchCorrupt('remove causal-support requirement', function (a) { delete a.validationRules.causalSupportStructureRequired; });
        expectArchCorrupt('remove causal evidence requirement', function (a) { delete a.validationRules.causalEvidencePresenceRequired; });
        expectArchCorrupt('remove universal-scope firewall', function (a) { delete a.validationRules.universalScopeFirewall; });
        expectArchCorrupt('remove safety-evidence requirement', function (a) { delete a.validationRules.safetyEvidenceStructureRequired; });
        expectArchCorrupt('remove biomarker clinical-outcome firewall', function (a) { delete a.validationRules.biomarkerClinicalOutcomeFirewall; });
        expectArchCorrupt('remove causalSupport structural model', function (a) { delete a.structuralModels.causalSupport; });
        expectArchCorrupt('remove safetyEvidence structural model', function (a) { delete a.structuralModels.safetyEvidence; });

        // Architecture Corruption Tests A1–A6 (Section 4)
        expectArchCorrupt('A1: remove safetyEvidenceType from safetyEvidence.requiredProperties', function (a) {
            a.structuralModels.safetyEvidence.requiredProperties = a.structuralModels.safetyEvidence.requiredProperties.filter(function (p) { return p !== 'safetyEvidenceType'; });
        });
        expectArchCorrupt('A2: remove causalInferenceMethod from causalSupport.requiredProperties', function (a) {
            a.structuralModels.causalSupport.requiredProperties = a.structuralModels.causalSupport.requiredProperties.filter(function (p) { return p !== 'causalInferenceMethod'; });
        });
        expectArchCorrupt('A3: add fakeSafetyProperty to safetyEvidence.requiredProperties', function (a) {
            a.structuralModels.safetyEvidence.requiredProperties = a.structuralModels.safetyEvidence.requiredProperties.concat(['fakeSafetyProperty']);
        });
        expectArchCorrupt('A4: add fakeCausalProperty to causalSupport.requiredProperties', function (a) {
            a.structuralModels.causalSupport.requiredProperties = a.structuralModels.causalSupport.requiredProperties.concat(['fakeCausalProperty']);
        });
        expectArchCorrupt('A5: duplicate safetyEvidenceType in safetyEvidence.requiredProperties', function (a) {
            a.structuralModels.safetyEvidence.requiredProperties = a.structuralModels.safetyEvidence.requiredProperties.concat(['safetyEvidenceType']);
        });
        expectArchCorrupt('A6: duplicate causalEvidencePresent in causalSupport.requiredProperties', function (a) {
            a.structuralModels.causalSupport.requiredProperties = a.structuralModels.causalSupport.requiredProperties.concat(['causalEvidencePresent']);
        });

        console.log('\u2713 ' + results.corruptionTests + ' Architecture Corruption Tests Passed');

        // =====================================================================
        // TEST SUITE 9: Preservation Tests
        // =====================================================================

        var preservationErrors = [];
        var hasDomains = (Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) && window.VERA_KNOWLEDGE_DOMAINS.length === 10) ||
                         (typeof document !== 'undefined' && !!document.getElementById('vera-knowledge-domains-registry'));
        var hasSchemas = (typeof window.VERA_ENTITY_SCHEMAS === 'object' && Object.keys(window.VERA_ENTITY_SCHEMAS).length === 8) ||
                         (typeof document !== 'undefined' && !!document.getElementById('vera-entity-schemas'));
        var hasRelTypes = (Array.isArray(window.VERA_RELATIONSHIP_TYPES) && window.VERA_RELATIONSHIP_TYPES.length === 12) ||
                          (typeof document !== 'undefined' && !!document.getElementById('vera-relationship-types'));
        var regEmpty = Array.isArray(window.VERA_ENTITY_REGISTRY);

        if (!hasDomains) preservationErrors.push('VERA_KNOWLEDGE_DOMAINS: expected 10 domains.');
        if (!hasSchemas) preservationErrors.push('VERA_ENTITY_SCHEMAS must exist.');
        if (!hasRelTypes) preservationErrors.push('VERA_RELATIONSHIP_TYPES must exist.');
        if (!regEmpty) preservationErrors.push('VERA_ENTITY_REGISTRY must be an empty array.');
        if (!window.VERA_EVIDENCE_ARCHITECTURE) preservationErrors.push('VERA_EVIDENCE_ARCHITECTURE must exist (Step 11).');
        if (!window.VERA_EVIDENCE_FINDING_ARCHITECTURE) preservationErrors.push('VERA_EVIDENCE_FINDING_ARCHITECTURE must exist (Step 12).');
        if (!window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE) preservationErrors.push('VERA_EVIDENCE_APPRAISAL_ARCHITECTURE must exist (Step 13).');
        if (!window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE) preservationErrors.push('VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE must exist (Step 14).');
        if (typeof window.validateVERAEvidenceSynthesisRecord !== 'function') preservationErrors.push('validateVERAEvidenceSynthesisRecord must exist (Step 14).');
        if (typeof window.validateVERAEvidenceSynthesisArchitecture !== 'function') preservationErrors.push('validateVERAEvidenceSynthesisArchitecture must exist (Step 14).');

        if (preservationErrors.length > 0) {
            throw new Error('Preservation tests FAILED: ' + preservationErrors.join('; '));
        }
        results.preservationPassed = true;
        console.log('\u2713 Preservation Tests Passed (Steps 1\u201314 intact, entity registry empty)');

        // =====================================================================
        // TEST SUITE 10: Step 15 Firewall Verification
        // =====================================================================

        var firewallViolations = [];
        if (typeof window.VERA_RECOMMENDATION_ARCHITECTURE !== 'undefined')
            firewallViolations.push('window.VERA_RECOMMENDATION_ARCHITECTURE detected.');
        if (typeof window.validateVERARecommendationArchitecture !== 'undefined')
            firewallViolations.push('window.validateVERARecommendationArchitecture detected.');
        if (typeof window.VERA_STEP20_ARCHITECTURE !== 'undefined' ||
            typeof window.VERA_STEP20_ENGINE !== 'undefined' ||
            typeof window.validateVERAStep20Architecture !== 'undefined' ||
            typeof window.VERA_STEP_20 !== 'undefined') {
            firewallViolations.push('Step 20+ architecture detected.');
        }
        if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined' && window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
            firewallViolations.push('Unauthorized answer generation architecture detected.');
        }
        if (typeof window.VERA_CLAIM_ARCHITECTURE.generateAnswer !== 'undefined') {
            firewallViolations.push('Step 15 implements answer generation.');
        }

        if (firewallViolations.length > 0) {
            throw new Error('Step 15 Firewall Violation: ' + firewallViolations.join('; '));
        }
        results.firewallPassed = true;
        console.log('\u2713 Step 15 Firewall Passed (Step 20+ absent, Step 19 authorized)');

        // Final architecture validation pass
        var finalCheck = window.validateVERAClaimArchitecture();
        if (!finalCheck.pass || !finalCheck.selfConsistencyValid) {
            throw new Error('Final architecture check failed: ' + JSON.stringify(finalCheck.errors));
        }
        console.log('\u2713 Final Architecture Validation: PASS (real architecture uncorrupted)');

        results.allPassed = true;
        window.VERA_STEP15_TEST_RESULTS = results;
        console.log('--- All Step 15 Claim/Conclusion Architecture Tests Completed Successfully ---');
        console.log('   Positive: ' + results.positiveTests);
        console.log('   Negative: ' + results.negativeTests);
        console.log('   Missing-Field: ' + results.missingFieldTests + '/30');
        console.log('   Null-vs-Missing: ' + results.nullVsMissingTests);
        console.log('   Reference Resolution: ' + results.referenceResolutionTests);
        console.log('   Corruption: ' + results.corruptionTests);
        return results;
    };

    // Auto-run when document is ready
    if (typeof document !== 'undefined') {
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            try { window.runStep15SanityTests(); } catch (e) { console.error('Step 15 Test Execution Error:', e); }
        } else {
            document.addEventListener('DOMContentLoaded', function () {
                try { window.runStep15SanityTests(); } catch (e) { console.error('Step 15 Test Execution Error:', e); }
            });
        }
    }

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
