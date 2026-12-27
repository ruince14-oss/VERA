/**
 * =====================================================================
 * VERA 2.0 — SCIENTIFIC MODULE: UNIVERSAL EVIDENCE APPRAISAL (STEP 13)
 * Subsystem: Universal Methodological Appraisal Architecture & Evaluation Engine
 * File: js/scientific/evidence-appraisal.js
 *
 * Responsibilities:
 * - Canonical Evidence Appraisal Architecture definition (window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE)
 * - Strict ISO-8601 calendar date/timestamp validator (window.isValidStrictISO8601)
 * - Canonical Evidence Appraisal Record validator (window.validateVERAEvidenceAppraisalRecord)
 * - Architecture Self-Consistency Validator (window.validateVERAEvidenceAppraisalArchitecture)
 * - Dedicated Step 13 sanity, corruption, and record test suite (window.runStep13SanityTests)
 * =====================================================================
 */
(function (window) {
    'use strict';

    // Embedded canonical architecture representation so module is self-contained (Requirement 3)
    const _CANONICAL_APPRAISAL_ARCHITECTURE = Object.freeze(JSON.parse("{\n  \"version\": \"1.0.0\",\n  \"step\": 13,\n  \"name\": \"VERA Universal Evidence Appraisal Architecture\",\n  \"description\": \"Canonical methodological appraisal architecture for systematic evaluation of evidence records and findings across bias, certainty, applicability, precision, consistency, and directness.\",\n  \"canonicalAppraisalTypes\": [\n    {\n      \"id\": \"study-level-appraisal\",\n      \"name\": \"Study-Level Methodological Appraisal\",\n      \"description\": \"Evaluation of overall study design, conduct, and methodological rigor of an Evidence Record.\"\n    },\n    {\n      \"id\": \"finding-level-appraisal\",\n      \"name\": \"Finding-Level Methodological Appraisal\",\n      \"description\": \"Evaluation of outcome-specific or endpoint-specific methodological rigor for an Evidence Finding.\"\n    },\n    {\n      \"id\": \"risk-of-bias-appraisal\",\n      \"name\": \"Risk of Bias Assessment\",\n      \"description\": \"Systematic assessment of potential systematic error across study design-dependent bias domains.\"\n    },\n    {\n      \"id\": \"certainty-appraisal\",\n      \"name\": \"Certainty of Evidence Evaluation\",\n      \"description\": \"Evaluation of confidence in effect estimates and conclusions across structured criteria.\"\n    },\n    {\n      \"id\": \"applicability-appraisal\",\n      \"name\": \"Applicability & Context Assessment\",\n      \"description\": \"Evaluation of the directness and relevance of evidence to target populations and clinical contexts.\"\n    },\n    {\n      \"id\": \"precision-appraisal\",\n      \"name\": \"Statistical Precision Assessment\",\n      \"description\": \"Evaluation of confidence interval adequacy, sample size power, and statistical precision.\"\n    },\n    {\n      \"id\": \"consistency-appraisal\",\n      \"name\": \"Consistency & Heterogeneity Assessment\",\n      \"description\": \"Evaluation of concordance and heterogeneity across findings and studies.\"\n    },\n    {\n      \"id\": \"evidence-quality-appraisal\",\n      \"name\": \"Holistic Evidence Quality Appraisal\",\n      \"description\": \"Multi-dimensional synthesis of methodological validity, reporting completeness, and appraisal confidence.\"\n    }\n  ],\n  \"canonicalFields\": [\n    \"id\",\n    \"type\",\n    \"name\",\n    \"evidenceId\",\n    \"findingId\",\n    \"appraisalScope\",\n    \"studyDesign\",\n    \"riskOfBias\",\n    \"certainty\",\n    \"applicability\",\n    \"precision\",\n    \"consistency\",\n    \"directness\",\n    \"limitations\",\n    \"missingInformation\",\n    \"methodologicalConcerns\",\n    \"interpretationConcerns\",\n    \"overallAssessment\",\n    \"confidence\",\n    \"appraisalRationale\",\n    \"references\",\n    \"created\",\n    \"lastReviewed\",\n    \"notes\"\n  ],\n  \"fieldSemantics\": {\n    \"id\": \"Stable canonical appraisal identifier distinguishing this specific appraisal record within VERA.\",\n    \"type\": \"Controlled appraisal type classifying the evaluation focus (e.g. study-level, finding-level, risk-of-bias, certainty).\",\n    \"name\": \"Human-readable appraisal title summarizing the evaluated target and appraisal perspective.\",\n    \"evidenceId\": \"Identifies the parent VERA Evidence Record; must NOT be interchangeable with findingId.\",\n    \"findingId\": \"Identifies the specific VERA Evidence Finding being appraised, or null for purely study-level appraisals; must NOT be interchangeable with evidenceId.\",\n    \"appraisalScope\": \"Explicitly identifies what is being appraised: study, finding, or both.\",\n    \"studyDesign\": \"Describes the study design relevant to methodological appraisal, defining design-dependent criteria.\",\n    \"riskOfBias\": \"Structured appraisal of systematic error risk across relevant design-specific methodological domains.\",\n    \"certainty\": \"Confidence in the conclusion represented by the appraised evidence/finding; must NOT simply equal study design or statistical significance.\",\n    \"applicability\": \"How well the evidence applies to the population, setting, intervention, comparator, and context of interest.\",\n    \"precision\": \"Degree of statistical/estimate precision including uncertainty and sample size adequacy; not equivalent to statistical significance.\",\n    \"consistency\": \"Agreement or disagreement across relevant evidence/findings, evaluating heterogeneity and concordance.\",\n    \"directness\": \"How directly the evidence addresses the intended population, intervention/exposure, comparator, outcome, and question.\",\n    \"limitations\": \"Known limitations affecting the validity, precision, or applicability of the appraised evidence.\",\n    \"missingInformation\": \"Information genuinely unavailable or unreported in the source evidence; must remain explicitly distinguishable from negative findings.\",\n    \"methodologicalConcerns\": \"Methodological issues or deviations in design, conduct, or reporting that could affect interpretation.\",\n    \"interpretationConcerns\": \"Concerns regarding overinterpretation, inappropriate inference, extrapolation, or surrogate endpoint inflation.\",\n    \"overallAssessment\": \"Structured summary assessment of methodological quality and evidential reliability; NOT a clinical or efficacy claim.\",\n    \"confidence\": \"Appraisal confidence reflecting certainty in the appraisal judgment itself, distinct from treatment efficacy.\",\n    \"appraisalRationale\": \"Explicit structured reasoning and justification supporting the appraisal classifications and ratings.\",\n    \"references\": \"Supporting source references or methodological guidelines cited in the appraisal; must never be invented.\",\n    \"created\": \"Machine-readable strict ISO-8601 creation timestamp for this appraisal record (required, non-empty).\",\n    \"lastReviewed\": \"Machine-readable strict ISO-8601 latest appraisal review timestamp (nullable prior to subsequent review, strict ISO-8601 when present).\",\n    \"notes\": \"Additional bounded maintenance, provenance, or interpretive notes relating to the appraisal.\"\n  },\n  \"controlledVocabularies\": {\n    \"riskOfBias\": [\n      \"low\",\n      \"some-concerns\",\n      \"high\",\n      \"critical\",\n      \"not-assessed\"\n    ],\n    \"certainty\": [\n      \"high\",\n      \"moderate\",\n      \"low\",\n      \"very-low\",\n      \"not-assessed\"\n    ],\n    \"applicability\": [\n      \"directly-applicable\",\n      \"probably-applicable\",\n      \"partially-applicable\",\n      \"poorly-applicable\",\n      \"not-assessed\"\n    ],\n    \"precision\": [\n      \"high\",\n      \"moderate\",\n      \"low\",\n      \"very-low\",\n      \"not-assessed\"\n    ],\n    \"consistency\": [\n      \"consistent\",\n      \"mostly-consistent\",\n      \"mixed\",\n      \"inconsistent\",\n      \"not-assessed\"\n    ],\n    \"directness\": [\n      \"direct\",\n      \"mostly-direct\",\n      \"indirect\",\n      \"highly-indirect\",\n      \"not-assessed\"\n    ],\n    \"overallAssessment\": [\n      \"strong\",\n      \"moderate\",\n      \"limited\",\n      \"very-limited\",\n      \"insufficient\",\n      \"mixed\",\n      \"not-assessed\"\n    ],\n    \"confidence\": [\n      \"high\",\n      \"moderate\",\n      \"low\",\n      \"very-low\",\n      \"not-assessed\"\n    ],\n    \"appraisalScope\": [\n      \"study\",\n      \"finding\",\n      \"both\"\n    ]\n  },\n  \"appraisalDimensions\": {\n    \"riskOfBias\": {\n      \"name\": \"Risk of Bias\",\n      \"description\": \"Design-dependent assessment of systematic error and internal validity.\",\n      \"designDependent\": true,\n      \"domains\": [\n        \"randomization\",\n        \"allocation-concealment\",\n        \"blinding\",\n        \"deviations-from-intended-intervention\",\n        \"missing-outcome-data\",\n        \"outcome-measurement\",\n        \"selective-reporting\",\n        \"confounding\",\n        \"selection-bias\",\n        \"measurement-bias\"\n      ]\n    },\n    \"certainty\": {\n      \"name\": \"Certainty of Evidence\",\n      \"description\": \"Confidence that an estimate of effect or clinical finding represents true effect.\",\n      \"distinctFrom\": [\n        \"studyDesign\",\n        \"evidenceType\",\n        \"statisticalSignificance\",\n        \"effectSize\",\n        \"riskOfBias\"\n      ]\n    },\n    \"applicability\": {\n      \"name\": \"Applicability\",\n      \"description\": \"Relevance to intended clinical target population, setting, and comparator.\",\n      \"domains\": [\n        \"population\",\n        \"setting\",\n        \"intervention\",\n        \"comparator\",\n        \"outcome\",\n        \"dose\",\n        \"duration\"\n      ]\n    },\n    \"precision\": {\n      \"name\": \"Precision\",\n      \"description\": \"Adequacy of sample size and narrowness of confidence intervals.\",\n      \"domains\": [\n        \"sampleSize\",\n        \"confidenceInterval\",\n        \"eventCount\",\n        \"powerAdequacy\"\n      ]\n    },\n    \"consistency\": {\n      \"name\": \"Consistency\",\n      \"description\": \"Concordance of results across studies or subgroup findings.\",\n      \"domains\": [\n        \"directionOfEffect\",\n        \"magnitudeOfEffect\",\n        \"statisticalHeterogeneity\",\n        \"subgroupAgreement\"\n      ]\n    },\n    \"directness\": {\n      \"name\": \"Directness\",\n      \"description\": \"Preservation of logical pathway from evidence to target clinical question.\",\n      \"pathway\": \"population -> intervention/exposure -> comparator -> outcome -> question\"\n    }\n  },\n  \"biasModel\": {\n    \"ratingField\": \"rating\",\n    \"domainsField\": \"domains\",\n    \"designDependency\": \"applicable domains are determined by study design\"\n  },\n  \"certaintyModel\": {\n    \"ratingField\": \"rating\",\n    \"factorsField\": \"factors\",\n    \"downgradesField\": \"downgrades\",\n    \"upgradesField\": \"upgrades\"\n  },\n  \"applicabilityModel\": {\n    \"ratingField\": \"rating\",\n    \"targetContextField\": \"targetContext\",\n    \"populationRelevanceField\": \"populationRelevance\"\n  },\n  \"precisionModel\": {\n    \"ratingField\": \"rating\",\n    \"sampleAdequacyField\": \"sampleAdequacy\",\n    \"confidenceIntervalAdequacyField\": \"confidenceIntervalAdequacy\"\n  },\n  \"consistencyModel\": {\n    \"ratingField\": \"rating\",\n    \"heterogeneityField\": \"heterogeneity\"\n  },\n  \"limitationModel\": {\n    \"limitationsField\": \"limitations\",\n    \"missingInformationField\": \"missingInformation\",\n    \"distinction\": \"limitations represent identified boundary conditions; missingInformation represents unmeasured or unreported parameters\"\n  },\n  \"structuralModels\": {\n    \"riskOfBias\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"domains\",\n        \"details\",\n        \"toolUsed\",\n        \"rationale\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"domains\": \"array\",\n        \"details\": \"string\",\n        \"toolUsed\": \"string\",\n        \"rationale\": \"string\"\n      },\n      \"domainItemModel\": {\n        \"type\": \"object\",\n        \"requiredProperties\": [\n          \"domain\",\n          \"rating\"\n        ],\n        \"optionalProperties\": [\n          \"details\",\n          \"rationale\"\n        ],\n        \"propertyTypes\": {\n          \"domain\": \"string\",\n          \"rating\": \"string\",\n          \"details\": \"string\",\n          \"rationale\": \"string\"\n        }\n      },\n      \"description\": \"Structured model for risk of bias evaluations.\"\n    },\n    \"certainty\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"criteria\",\n        \"downgrades\",\n        \"upgrades\",\n        \"rationale\",\n        \"factors\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"criteria\": \"array\",\n        \"downgrades\": \"array\",\n        \"upgrades\": \"array\",\n        \"rationale\": \"string\",\n        \"factors\": \"array\"\n      },\n      \"description\": \"Structured model for evidence certainty evaluations.\"\n    },\n    \"applicability\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"targetContext\",\n        \"directnessFactors\",\n        \"caveats\",\n        \"populationRelevance\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"targetContext\": \"string\",\n        \"directnessFactors\": \"array\",\n        \"caveats\": \"array\",\n        \"populationRelevance\": \"string\"\n      },\n      \"description\": \"Structured model for applicability assessments.\"\n    },\n    \"precision\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"sampleSize\",\n        \"ciWidth\",\n        \"powerAdequacy\",\n        \"rationale\",\n        \"sampleAdequacy\",\n        \"confidenceIntervalAdequacy\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"sampleSize\": \"number\",\n        \"ciWidth\": \"string\",\n        \"powerAdequacy\": \"string\",\n        \"rationale\": \"string\",\n        \"sampleAdequacy\": \"string\",\n        \"confidenceIntervalAdequacy\": \"string\"\n      },\n      \"description\": \"Structured model for precision assessments.\"\n    },\n    \"consistency\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"heterogeneityLevel\",\n        \"discordanceFactors\",\n        \"rationale\",\n        \"heterogeneity\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"heterogeneityLevel\": \"string\",\n        \"discordanceFactors\": \"array\",\n        \"rationale\": \"string\",\n        \"heterogeneity\": \"string\"\n      },\n      \"description\": \"Structured model for consistency across findings.\"\n    },\n    \"directness\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"surrogateEndpointUsed\",\n        \"comparatorDirectness\",\n        \"rationale\",\n        \"targetPico\",\n        \"pathway\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"surrogateEndpointUsed\": \"boolean\",\n        \"comparatorDirectness\": \"string\",\n        \"rationale\": \"string\",\n        \"targetPico\": \"string\",\n        \"pathway\": \"string\"\n      },\n      \"description\": \"Structured model for directness of evidence to clinical target.\"\n    },\n    \"limitations\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"nullable\": true,\n      \"description\": \"Structured collection of study limitations.\"\n    },\n    \"missingInformation\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"nullable\": true,\n      \"description\": \"Structured collection of unreported, unmeasured, or missing data points.\"\n    },\n    \"methodologicalConcerns\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"nullable\": true,\n      \"description\": \"Specific methodological issues identified during appraisal.\"\n    },\n    \"interpretationConcerns\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"nullable\": true,\n      \"description\": \"Concerns regarding extrapolation, spin, or overinterpretation in primary reports.\"\n    },\n    \"overallAssessment\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"summary\",\n        \"strengths\",\n        \"weaknesses\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"summary\": \"string\",\n        \"strengths\": \"array\",\n        \"weaknesses\": \"array\"\n      },\n      \"description\": \"Synthesis of appraisal dimensions into evidential strength rating.\"\n    },\n    \"confidence\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"rating\"\n      ],\n      \"optionalProperties\": [\n        \"appraiserAgreement\",\n        \"rationale\"\n      ],\n      \"propertyTypes\": {\n        \"rating\": \"string\",\n        \"appraiserAgreement\": \"string\",\n        \"rationale\": \"string\"\n      },\n      \"description\": \"Confidence in the appraisal evaluation itself.\"\n    },\n    \"appraisalRationale\": {\n      \"type\": \"string\",\n      \"nullable\": false,\n      \"description\": \"Explicit structured reasoning justifying appraisal ratings.\"\n    },\n    \"references\": {\n      \"type\": \"array\",\n      \"itemType\": \"string\",\n      \"nullable\": false,\n      \"description\": \"Citations or guidelines supporting appraisal.\"\n    },\n    \"dates\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"created\"\n      ],\n      \"optionalProperties\": [\n        \"lastReviewed\"\n      ],\n      \"nullableProperties\": [\n        \"lastReviewed\"\n      ],\n      \"propertyTypes\": {\n        \"created\": \"string\",\n        \"lastReviewed\": \"string\"\n      },\n      \"description\": \"Machine-readable timestamps for appraisal lifecycle.\"\n    }\n  },\n  \"interpretationPrinciples\": [\n    \"Study design is not equivalent to evidence certainty.\",\n    \"Statistical significance is not equivalent to clinical importance.\",\n    \"Statistical significance is not equivalent to precision.\",\n    \"Effect size alone does not establish certainty.\",\n    \"Risk of bias and certainty are related but distinct constructs.\",\n    \"Applicability is population/context dependent.\",\n    \"Directness is question dependent.\",\n    \"A finding may be precise but still biased.\",\n    \"A finding may be statistically significant but clinically unimportant.\",\n    \"A finding may be clinically important but imprecise.\",\n    \"Heterogeneity does not automatically mean evidence is invalid.\",\n    \"Consistency must be assessed across comparable findings.\",\n    \"Missing information must remain explicitly missing.\",\n    \"Absence of reported information must not automatically be interpreted as absence of the underlying event.\",\n    \"Appraisal must not manufacture information that the source evidence does not provide.\",\n    \"Appraisal must not silently convert uncertainty into certainty.\",\n    \"Appraisal must not itself create a clinical recommendation.\",\n    \"A single appraisal must not automatically establish a body-of-evidence conclusion.\",\n    \"Appraisal conclusions must remain bounded by the underlying evidence and finding.\",\n    \"Different study designs may require different appraisal criteria.\"\n  ],\n  \"validationRules\": {\n    \"recordMustBeObject\": true,\n    \"exactFieldsRequired\": true,\n    \"fieldCountMustEqual24\": true,\n    \"typeMustBeControlled\": true,\n    \"idMustBeNonEmpty\": true,\n    \"nameMustBeNonEmpty\": true,\n    \"evidenceIdMustBeValid\": true,\n    \"findingIdMustBeValid\": true,\n    \"appraisalScopeMustBeControlled\": true,\n    \"vocabulariesMustBeControlled\": true,\n    \"structuredDimensionsMustBeValid\": true,\n    \"datesMustBeValid\": true,\n    \"referencesMustBeValid\": true,\n    \"missingInformationMustRemainExplicit\": true,\n    \"inputMustNotBeMutated\": true,\n    \"noUnsupportedFields\": true,\n    \"evidenceIdAndFindingIdMustNotConflate\": true\n  }\n}"));
    window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE = _CANONICAL_APPRAISAL_ARCHITECTURE;

    /**
     * Strict ISO-8601 machine-readable date/timestamp validator.
     * Enforces valid calendar dates, leap years, time components, and strict UTC/offset formatting.
     * Rejects whitespace padding, invalid dates (e.g. 2026-02-30), and loose JS strings.
     */
    function isValidStrictISO8601(val) {
        if (typeof val !== 'string' || val.trim() === '' || val !== val.trim()) return false;
        const isoRegex = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-]\d{2}(?::?\d{2})?)?)?$/;
        const match = val.match(isoRegex);
        if (!match) return false;
        const year = parseInt(match[1], 10);
        const month = parseInt(match[2], 10);
        const day = parseInt(match[3], 10);
        if (year < 1000 || year > 9999) return false;
        if (month < 1 || month > 12) return false;
        const daysInMonth = [31, (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if (day < 1 || day > daysInMonth[month - 1]) return false;
        if (match[4] !== undefined) {
            const hour = parseInt(match[4], 10);
            const minute = parseInt(match[5], 10);
            if (hour < 0 || hour > 23) return false;
            if (minute < 0 || minute > 59) return false;
            if (match[6] !== undefined) {
                const second = parseInt(match[6], 10);
                if (second < 0 || second > 59) return false;
            }
        }
        return true;
    }
    window.isValidStrictISO8601 = isValidStrictISO8601;

    /**
     * VERA Step 13 Universal Evidence Appraisal Record Validator (Final Hardened Step 13.1)
     * Validates that an appraisal record strictly conforms to all canonical fields,
     * controlled vocabularies, strict ISO dates, and deep nested structural models.
     */
    window.validateVERAEvidenceAppraisalRecord = function(record) {
        const errors = [];
        if (!record || typeof record !== 'object' || Array.isArray(record)) {
            return { valid: false, errors: ["Appraisal record must be a non-null object"] };
        }

        const arch = window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE;
        if (!arch) {
            return { valid: false, errors: ["VERA Evidence Appraisal Architecture not loaded"] };
        }

        // Snapshot to verify non-mutation
        const snapshotBefore = JSON.stringify(record);

        const recordKeys = Object.keys(record);
        const canonicalFields = arch.canonicalFields;
        const canonicalFieldSet = new Set(canonicalFields);

        // 1. Missing canonical fields check
        for (const f of canonicalFields) {
            if (!Object.prototype.hasOwnProperty.call(record, f)) {
                errors.push(`Missing required canonical appraisal field: ${f}`);
            }
        }

        // 2. Unexpected fields check
        for (const k of recordKeys) {
            if (!canonicalFieldSet.has(k)) {
                errors.push(`Unexpected appraisal field: ${k}`);
            }
        }

        // 3. Exact field count check = 24
        if (recordKeys.length !== canonicalFields.length) {
            errors.push(`Appraisal record must contain exactly ${canonicalFields.length} canonical fields (found ${recordKeys.length})`);
        }

        // 4. Required ID
        if (typeof record.id !== 'string' || record.id.trim() === '' || record.id !== record.id.trim()) {
            errors.push("Missing or invalid appraisal ID (must be non-empty trimmed string)");
        }

        // 5. Required Type
        const allowedTypes = new Set(arch.canonicalAppraisalTypes.map(t => t.id));
        if (typeof record.type !== 'string' || !allowedTypes.has(record.type)) {
            errors.push(`Unsupported or missing appraisal type '${record.type}'`);
        }

        // 6. Required Name
        if (typeof record.name !== 'string' || record.name.trim() === '' || record.name !== record.name.trim()) {
            errors.push("Missing or empty appraisal name");
        }

        // 7. evidenceId & findingId linkage
        if (typeof record.evidenceId !== 'string' || record.evidenceId.trim() === '' || record.evidenceId !== record.evidenceId.trim()) {
            errors.push("Missing or invalid evidenceId linking to parent evidence record");
        }

        if (record.findingId !== null) {
            if (typeof record.findingId !== 'string') {
                errors.push("findingId must be a string or null");
            } else if (record.findingId.trim() === '' || record.findingId !== record.findingId.trim()) {
                errors.push("findingId cannot be empty or untrimmed string (use null when not applicable)");
            } else if (record.findingId === record.evidenceId) {
                errors.push("evidenceId and findingId cannot be identical (evidenceId identifies parent study; findingId identifies finding)");
            }
        }

        // 8. appraisalScope
        const allowedScopes = new Set(arch.controlledVocabularies.appraisalScope || ["study", "finding", "both"]);
        if (typeof record.appraisalScope !== 'string' || !allowedScopes.has(record.appraisalScope)) {
            errors.push(`Invalid appraisalScope '${record.appraisalScope}'; must be one of: study, finding, both`);
        } else {
            if (record.appraisalScope === 'finding' && record.findingId === null) {
                errors.push("findingId is required and cannot be null when appraisalScope is 'finding'");
            }
        }

        // 9. studyDesign
        if (typeof record.studyDesign !== 'string' || record.studyDesign.trim() === '') {
            errors.push("studyDesign must be a non-empty string");
        }

        // 10. The 8 Structured Appraisal Dimensions
        const vocabs = arch.controlledVocabularies;
        const models = arch.structuralModels || {};

        const validateStructuredDimension = (fieldName, vocabList, model) => {
            const val = record[fieldName];
            if (typeof val !== 'object' || val === null || Array.isArray(val)) {
                errors.push(`${fieldName} must be a structured object conforming to structuralModels.${fieldName}`);
                return;
            }

            const allowedSet = new Set(vocabList);
            if (typeof val.rating !== 'string' || !allowedSet.has(val.rating)) {
                errors.push(`Structured ${fieldName} object has missing or invalid rating '${val.rating}'; must be one of: ${vocabList.join(', ')}`);
            }

            if (!model) return;

            const reqProps = model.requiredProperties || ["rating"];
            for (const rp of reqProps) {
                if (!Object.prototype.hasOwnProperty.call(val, rp)) {
                    errors.push(`Structured ${fieldName} missing required property '${rp}'`);
                }
            }

            const optProps = model.optionalProperties || [];
            const allowedProps = new Set([...reqProps, ...optProps]);
            for (const p of Object.keys(val)) {
                if (!allowedProps.has(p)) {
                    errors.push(`Structured ${fieldName} object contains unexpected property '${p}'`);
                }
            }

            // Check declared propertyTypes
            const pTypes = model.propertyTypes || {};
            for (const [propName, expectedType] of Object.entries(pTypes)) {
                if (val[propName] !== undefined && val[propName] !== null) {
                    const actualVal = val[propName];
                    if (expectedType === "string") {
                        if (typeof actualVal !== 'string' || actualVal.trim() === '') {
                            errors.push(`Structured ${fieldName}.${propName} must be a non-empty string`);
                        }
                    } else if (expectedType === "number") {
                        if (typeof actualVal !== 'number' || isNaN(actualVal) || actualVal < 0) {
                            errors.push(`Structured ${fieldName}.${propName} must be a valid non-negative number`);
                        }
                    } else if (expectedType === "boolean") {
                        if (typeof actualVal !== 'boolean') {
                            errors.push(`Structured ${fieldName}.${propName} must be a boolean`);
                        }
                    } else if (expectedType === "array") {
                        if (!Array.isArray(actualVal)) {
                            errors.push(`Structured ${fieldName}.${propName} must be an array`);
                        } else if (propName !== "domains") {
                            for (const item of actualVal) {
                                if (typeof item !== 'string' || item.trim() === '') {
                                    errors.push(`Items in structured ${fieldName}.${propName} array must be non-empty strings`);
                                }
                            }
                        }
                    }
                }
            }

            // Specific validation for riskOfBias.domains
            if (fieldName === 'riskOfBias' && val.domains !== undefined) {
                if (!Array.isArray(val.domains)) {
                    errors.push("Structured riskOfBias 'domains' must be an array");
                } else {
                    for (let i = 0; i < val.domains.length; i++) {
                        const d = val.domains[i];
                        if (typeof d !== 'object' || d === null || Array.isArray(d)) {
                            errors.push(`Risk of bias domain item at index ${i} must be a non-null object conforming to domainItemModel`);
                        } else {
                            if (typeof d.domain !== 'string' || d.domain.trim() === '') {
                                errors.push(`Risk of bias domain item at index ${i} must have non-empty 'domain' string`);
                            }
                            if (typeof d.rating !== 'string' || !allowedSet.has(d.rating)) {
                                errors.push(`Risk of bias domain item at index ${i} has invalid rating '${d.rating}'`);
                            }
                            const allowedDomainProps = new Set(["domain", "rating", "details", "rationale"]);
                            for (const dk of Object.keys(d)) {
                                if (!allowedDomainProps.has(dk)) {
                                    errors.push(`Risk of bias domain item contains unexpected property '${dk}'`);
                                }
                            }
                            if (d.details !== undefined && (typeof d.details !== 'string' || d.details.trim() === '')) {
                                errors.push(`Risk of bias domain details at index ${i} must be a non-empty string`);
                            }
                            if (d.rationale !== undefined && (typeof d.rationale !== 'string' || d.rationale.trim() === '')) {
                                errors.push(`Risk of bias domain rationale at index ${i} must be a non-empty string`);
                            }
                        }
                    }
                }
            }

            // Specific validation for directness.pathway
            if (fieldName === 'directness' && val.pathway !== undefined) {
                if (typeof val.pathway !== 'string' || !val.pathway.includes("->")) {
                    errors.push("Structured directness.pathway must be a string containing '->' representing the clinical pathway");
                }
            }
        };

        validateStructuredDimension("riskOfBias", vocabs.riskOfBias, models.riskOfBias);
        validateStructuredDimension("certainty", vocabs.certainty, models.certainty);
        validateStructuredDimension("applicability", vocabs.applicability, models.applicability);
        validateStructuredDimension("precision", vocabs.precision, models.precision);
        validateStructuredDimension("consistency", vocabs.consistency, models.consistency);
        validateStructuredDimension("directness", vocabs.directness, models.directness);
        validateStructuredDimension("overallAssessment", vocabs.overallAssessment, models.overallAssessment);
        validateStructuredDimension("confidence", vocabs.confidence, models.confidence);

        // Anti-collapse safeguards
        if (record.certainty && record.studyDesign && typeof record.certainty === 'string' && record.certainty === record.studyDesign) {
            errors.push("certainty cannot be collapsed into studyDesign");
        }
        if (record.certainty && record.riskOfBias && typeof record.certainty === 'object' && typeof record.riskOfBias === 'object' && JSON.stringify(record.certainty) === JSON.stringify(record.riskOfBias)) {
            errors.push("certainty and riskOfBias cannot have identical collapsed structured content");
        }

        // 11. Secondary Array / Nullable Fields (limitations, missingInformation, methodologicalConcerns, interpretationConcerns)
        const validateNullableArray = (fieldName) => {
            const v = record[fieldName];
            if (v === null) return;
            if (!Array.isArray(v)) {
                errors.push(`${fieldName} must be an array of strings or null`);
                return;
            }
            for (let i = 0; i < v.length; i++) {
                const item = v[i];
                if (typeof item !== 'string' || item.trim() === '') {
                    errors.push(`Items in ${fieldName} array must be non-empty strings (index ${i} invalid)`);
                }
            }
        };

        validateNullableArray("limitations");
        validateNullableArray("missingInformation");
        validateNullableArray("methodologicalConcerns");
        validateNullableArray("interpretationConcerns");

        // 12. References (non-nullable array of non-empty strings)
        if (!Array.isArray(record.references) || record.references.length === 0) {
            errors.push("references must be a non-empty array of citation/guideline strings");
        } else {
            for (let i = 0; i < record.references.length; i++) {
                const ref = record.references[i];
                if (typeof ref !== 'string' || ref.trim() === '') {
                    errors.push(`Item at index ${i} in references must be a non-empty string`);
                }
            }
        }

        // 13. appraisalRationale (non-nullable string)
        if (typeof record.appraisalRationale !== 'string' || record.appraisalRationale.trim() === '') {
            errors.push("appraisalRationale must be a non-empty string documenting methodological reasoning");
        }

        // 14. Dates (created: required ISO-8601, lastReviewed: ISO-8601 or null)
        if (!isValidStrictISO8601(record.created)) {
            errors.push(`created timestamp '${record.created}' is not a valid strict machine-readable ISO-8601 timestamp`);
        }
        if (record.lastReviewed !== null) {
            if (!isValidStrictISO8601(record.lastReviewed)) {
                errors.push(`lastReviewed timestamp '${record.lastReviewed}' is not a valid strict machine-readable ISO-8601 timestamp (must be null or valid ISO-8601)`);
            }
        }

        // 15. Notes
        if (record.notes !== null && typeof record.notes !== 'string') {
            errors.push("notes must be a string or null");
        }

        // Non-mutation verification
        if (JSON.stringify(record) !== snapshotBefore) {
            errors.push("Critical error: input record was mutated during validation");
        }

        return {
            valid: errors.length === 0,
            errors: errors
        };
    };

    /**
     * VERA Step 13 Universal Evidence Appraisal Architecture Self-Consistency Validator
     * Validates the architecture definition itself (Criteria A through Z and Consistency Contract).
     */
    window.validateVERAEvidenceAppraisalArchitecture = function(customArch) {
        const arch = customArch || window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE;
        const errors = [];

        // Canonical Definitions
        const CANONICAL_APPRAISAL_TYPES = [
            "study-level-appraisal",
            "finding-level-appraisal",
            "risk-of-bias-appraisal",
            "certainty-appraisal",
            "applicability-appraisal",
            "precision-appraisal",
            "consistency-appraisal",
            "evidence-quality-appraisal"
        ];

        const CANONICAL_APPRAISAL_FIELDS = [
            "id", "type", "name", "evidenceId", "findingId", "appraisalScope", "studyDesign",
            "riskOfBias", "certainty", "applicability", "precision", "consistency", "directness",
            "limitations", "missingInformation", "methodologicalConcerns", "interpretationConcerns",
            "overallAssessment", "confidence", "appraisalRationale", "references", "created",
            "lastReviewed", "notes"
        ];

        const CANONICAL_VOCABS = {
            riskOfBias: ["low", "some-concerns", "high", "critical", "not-assessed"],
            certainty: ["high", "moderate", "low", "very-low", "not-assessed"],
            applicability: ["directly-applicable", "probably-applicable", "partially-applicable", "poorly-applicable", "not-assessed"],
            precision: ["high", "moderate", "low", "very-low", "not-assessed"],
            consistency: ["consistent", "mostly-consistent", "mixed", "inconsistent", "not-assessed"],
            directness: ["direct", "mostly-direct", "indirect", "highly-indirect", "not-assessed"],
            overallAssessment: ["strong", "moderate", "limited", "very-limited", "insufficient", "mixed", "not-assessed"],
            confidence: ["high", "moderate", "low", "very-low", "not-assessed"],
            appraisalScope: ["study", "finding", "both"]
        };

        const CANONICAL_PRINCIPLES = [
            "Study design is not equivalent to evidence certainty.",
            "Statistical significance is not equivalent to clinical importance.",
            "Statistical significance is not equivalent to precision.",
            "Effect size alone does not establish certainty.",
            "Risk of bias and certainty are related but distinct constructs.",
            "Applicability is population/context dependent.",
            "Directness is question dependent.",
            "A finding may be precise but still biased.",
            "A finding may be statistically significant but clinically unimportant.",
            "A finding may be clinically important but imprecise.",
            "Heterogeneity does not automatically mean evidence is invalid.",
            "Consistency must be assessed across comparable findings.",
            "Missing information must remain explicitly missing.",
            "Absence of reported information must not automatically be interpreted as absence of the underlying event.",
            "Appraisal must not manufacture information that the source evidence does not provide.",
            "Appraisal must not silently convert uncertainty into certainty.",
            "Appraisal must not itself create a clinical recommendation.",
            "A single appraisal must not automatically establish a body-of-evidence conclusion.",
            "Appraisal conclusions must remain bounded by the underlying evidence and finding.",
            "Different study designs may require different appraisal criteria."
        ];

        const CANONICAL_VALIDATION_RULES = [
            "recordMustBeObject",
            "exactFieldsRequired",
            "fieldCountMustEqual24",
            "typeMustBeControlled",
            "idMustBeNonEmpty",
            "nameMustBeNonEmpty",
            "evidenceIdMustBeValid",
            "findingIdMustBeValid",
            "appraisalScopeMustBeControlled",
            "vocabulariesMustBeControlled",
            "structuredDimensionsMustBeValid",
            "datesMustBeValid",
            "referencesMustBeValid",
            "missingInformationMustRemainExplicit",
            "inputMustNotBeMutated",
            "noUnsupportedFields",
            "evidenceIdAndFindingIdMustNotConflate"
        ];

        // A. Architecture exists
        if (!arch || typeof arch !== 'object') {
            return {
                pass: false,
                selfConsistencyValid: false,
                errors: ["Evidence appraisal architecture definition missing or not an object"]
            };
        }

        try {

        // B, C, D, E. Canonical Appraisal Types
        let appraisalTypesValid = true;
        if (!Array.isArray(arch.canonicalAppraisalTypes) || arch.canonicalAppraisalTypes.length !== CANONICAL_APPRAISAL_TYPES.length) {
            errors.push(`canonicalAppraisalTypes must have exactly ${CANONICAL_APPRAISAL_TYPES.length} entries`);
            appraisalTypesValid = false;
        } else {
            const seenIds = new Set();
            for (let i = 0; i < arch.canonicalAppraisalTypes.length; i++) {
                const item = arch.canonicalAppraisalTypes[i];
                if (!item || typeof item !== 'object' || !item.id || !item.name || !item.description) {
                    errors.push(`Appraisal type at index ${i} missing id, name, or description`);
                    appraisalTypesValid = false;
                } else if (seenIds.has(item.id)) {
                    errors.push(`Duplicate appraisal type ID: '${item.id}'`);
                    appraisalTypesValid = false;
                } else if (!CANONICAL_APPRAISAL_TYPES.includes(item.id)) {
                    errors.push(`Unknown appraisal type ID: '${item.id}'`);
                    appraisalTypesValid = false;
                } else {
                    seenIds.add(item.id);
                }
            }
            if (seenIds.size !== CANONICAL_APPRAISAL_TYPES.length) {
                errors.push("canonicalAppraisalTypes does not contain all canonical appraisal types");
                appraisalTypesValid = false;
            }
        }

        // F, G, H. Canonical Fields
        let fieldsValid = true;
        if (!Array.isArray(arch.canonicalFields) || arch.canonicalFields.length !== CANONICAL_APPRAISAL_FIELDS.length) {
            errors.push(`canonicalFields must contain exactly ${CANONICAL_APPRAISAL_FIELDS.length} fields`);
            fieldsValid = false;
        } else {
            const fieldSet = new Set(arch.canonicalFields);
            if (fieldSet.size !== CANONICAL_APPRAISAL_FIELDS.length) {
                errors.push("canonicalFields contains duplicates");
                fieldsValid = false;
            }
            for (const f of CANONICAL_APPRAISAL_FIELDS) {
                if (!fieldSet.has(f)) {
                    errors.push(`canonicalFields missing required field '${f}'`);
                    fieldsValid = false;
                }
            }
            for (const f of arch.canonicalFields) {
                if (!CANONICAL_APPRAISAL_FIELDS.includes(f)) {
                    errors.push(`canonicalFields contains unknown field '${f}'`);
                    fieldsValid = false;
                }
            }
        }

        // I, J. Controlled Vocabularies
        let vocabulariesValid = true;
        if (!arch.controlledVocabularies || typeof arch.controlledVocabularies !== 'object') {
            errors.push("controlledVocabularies must be an object");
            vocabulariesValid = false;
        } else {
            const canonicalVocabKeys = Object.keys(CANONICAL_VOCABS);
            const archVocabKeys = Object.keys(arch.controlledVocabularies);
            if (archVocabKeys.length !== canonicalVocabKeys.length) {
                errors.push(`controlledVocabularies key count mismatch: ${archVocabKeys.length} vs expected ${canonicalVocabKeys.length}`);
                vocabulariesValid = false;
            }
            for (const k of archVocabKeys) {
                if (!CANONICAL_VOCABS[k]) {
                    errors.push(`Unexpected vocabulary key '${k}' in controlledVocabularies`);
                    vocabulariesValid = false;
                }
            }
            for (const [vocabName, canonicalVals] of Object.entries(CANONICAL_VOCABS)) {
                const actualVals = arch.controlledVocabularies[vocabName];
                if (!Array.isArray(actualVals) || actualVals.length !== canonicalVals.length) {
                    errors.push(`Vocabulary '${vocabName}' member count mismatch`);
                    vocabulariesValid = false;
                } else {
                    for (let i = 0; i < canonicalVals.length; i++) {
                        if (actualVals[i] !== canonicalVals[i]) {
                            errors.push(`Vocabulary '${vocabName}' member '${actualVals[i]}' does not match canonical '${canonicalVals[i]}'`);
                            vocabulariesValid = false;
                        }
                    }
                }
            }
        }

        // K, L. Field Semantics
        let fieldSemanticsValid = true;
        if (!arch.fieldSemantics || typeof arch.fieldSemantics !== 'object') {
            errors.push("fieldSemantics must be an object");
            fieldSemanticsValid = false;
        } else {
            const semKeys = Object.keys(arch.fieldSemantics);
            if (semKeys.length !== CANONICAL_APPRAISAL_FIELDS.length) {
                errors.push(`fieldSemantics key count mismatch: ${semKeys.length} vs ${CANONICAL_APPRAISAL_FIELDS.length}`);
                fieldSemanticsValid = false;
            }
            for (const f of CANONICAL_APPRAISAL_FIELDS) {
                if (!arch.fieldSemantics[f] || typeof arch.fieldSemantics[f] !== 'string' || arch.fieldSemantics[f].trim().length < 10) {
                    errors.push(`Missing or invalid semantic description for field '${f}'`);
                    fieldSemanticsValid = false;
                }
            }
            for (const k of semKeys) {
                if (!CANONICAL_APPRAISAL_FIELDS.includes(k)) {
                    errors.push(`Unexpected semantic key '${k}' in fieldSemantics`);
                    fieldSemanticsValid = false;
                }
            }

            const s = arch.fieldSemantics;
            const toLower = (str) => (typeof str === 'string' ? str.toLowerCase() : '');
            if (s.evidenceId && !toLower(s.evidenceId).includes("evidence record")) {
                errors.push("evidenceId semantics must identify parent Evidence Record");
                fieldSemanticsValid = false;
            }
            if (s.findingId && !toLower(s.findingId).includes("finding")) {
                errors.push("findingId semantics must identify specific Evidence Finding");
                fieldSemanticsValid = false;
            }
            if (s.evidenceId && s.findingId && s.evidenceId === s.findingId) {
                errors.push("evidenceId and findingId semantics must not be collapsed");
                fieldSemanticsValid = false;
            }
            if (s.certainty && !toLower(s.certainty).includes("confidence") && !toLower(s.certainty).includes("certainty")) {
                errors.push("certainty semantics must describe confidence in conclusion");
                fieldSemanticsValid = false;
            }
            if (s.certainty && s.studyDesign && s.certainty === s.studyDesign) {
                errors.push("certainty and studyDesign semantics must not be collapsed");
                fieldSemanticsValid = false;
            }
            if (s.precision && !toLower(s.precision).includes("precision") && !toLower(s.precision).includes("uncertainty")) {
                errors.push("precision semantics must specify precision/uncertainty");
                fieldSemanticsValid = false;
            }
            if (s.overallAssessment && !toLower(s.overallAssessment).includes("summary") && !toLower(s.overallAssessment).includes("claim")) {
                errors.push("overallAssessment semantics must distinguish summary assessment from clinical claim");
                fieldSemanticsValid = false;
            }
            if (s.confidence && !toLower(s.confidence).includes("appraisal") && !toLower(s.confidence).includes("efficacy")) {
                errors.push("confidence semantics must distinguish appraisal confidence from efficacy");
                fieldSemanticsValid = false;
            }
            if (s.created && !toLower(s.created).includes("iso-8601")) {
                errors.push("created semantics must explicitly require machine-readable ISO-8601 timestamp");
                fieldSemanticsValid = false;
            }
        }

        // M, N. Structural Models
        let structuralModelsValid = true;
        const requiredStructuralModels = [
            "riskOfBias", "certainty", "applicability", "precision", "consistency", "directness",
            "limitations", "missingInformation", "methodologicalConcerns", "interpretationConcerns",
            "overallAssessment", "confidence", "appraisalRationale", "references", "dates"
        ];
        const sm = arch.structuralModels;
        if (!sm || typeof sm !== 'object') {
            errors.push("structuralModels must be an object");
            structuralModelsValid = false;
        } else {
            const smKeys = Object.keys(sm);
            if (smKeys.length !== requiredStructuralModels.length) {
                errors.push(`structuralModels has ${smKeys.length} models; expected ${requiredStructuralModels.length}`);
                structuralModelsValid = false;
            }
            for (const rm of requiredStructuralModels) {
                const model = sm[rm];
                if (!model || typeof model !== 'object') {
                    errors.push(`Missing or non-object structural model for '${rm}'`);
                    structuralModelsValid = false;
                } else if (!model.type || typeof model.type !== 'string') {
                    errors.push(`Structural model '${rm}' missing valid 'type'`);
                    structuralModelsValid = false;
                } else {
                    if (["limitations", "missingInformation", "methodologicalConcerns", "interpretationConcerns", "references"].includes(rm)) {
                        if (model.type !== "array") {
                            errors.push(`Structural model '${rm}' must have type 'array'`);
                            structuralModelsValid = false;
                        }
                    } else if (["riskOfBias", "certainty", "applicability", "precision", "consistency", "directness", "overallAssessment", "confidence", "dates"].includes(rm)) {
                        if (model.type !== "object") {
                            errors.push(`Structural model '${rm}' must have type 'object'`);
                            structuralModelsValid = false;
                        }
                    } else if (rm === "appraisalRationale") {
                        if (model.type !== "string") {
                            errors.push(`Structural model '${rm}' must have type 'string'`);
                            structuralModelsValid = false;
                        }
                    }

                    if (model.type === "object") {
                        if (!Array.isArray(model.requiredProperties) || model.requiredProperties.length === 0) {
                            errors.push(`Structural object model '${rm}' must have non-empty requiredProperties array`);
                            structuralModelsValid = false;
                        } else {
                            if (model.optionalProperties !== undefined && !Array.isArray(model.optionalProperties)) {
                                errors.push(`Structural object model '${rm}' optionalProperties must be array if present`);
                                structuralModelsValid = false;
                            }
                            if (["riskOfBias", "certainty", "applicability", "precision", "consistency", "directness", "overallAssessment", "confidence"].includes(rm)) {
                                if (!model.requiredProperties.includes("rating")) {
                                    errors.push(`Structural dimension model '${rm}' requiredProperties must include 'rating'`);
                                    structuralModelsValid = false;
                                }
                            }
                            if (rm === "dates") {
                                if (!model.requiredProperties.includes("created")) {
                                    errors.push("Dates structural model requiredProperties must include 'created'");
                                    structuralModelsValid = false;
                                }
                            }
                        }
                    } else if (model.type === "array") {
                        if (!model.itemType || typeof model.itemType !== 'string') {
                            errors.push(`Structural array model '${rm}' must define itemType string`);
                            structuralModelsValid = false;
                        }
                    } else if (model.type === "string") {
                        // string type models are valid
                    } else {
                        errors.push(`Structural model '${rm}' has unsupported type '${model.type}'`);
                        structuralModelsValid = false;
                    }
                }
            }
            if (sm.riskOfBias && sm.certainty && JSON.stringify(sm.riskOfBias) === JSON.stringify(sm.certainty)) {
                errors.push("riskOfBias and certainty models must be structurally distinct");
                structuralModelsValid = false;
            }
            if (sm.precision && sm.consistency && JSON.stringify(sm.precision) === JSON.stringify(sm.consistency)) {
                errors.push("precision and consistency models must be structurally distinct");
                structuralModelsValid = false;
            }
        }

        // Nested Property Models Deep Validation
        let nestedPropertyModelsValid = true;
        if (sm && typeof sm === 'object') {
            const EXPECTED_PROPERTY_TYPES = {
                riskOfBias: { rating: "string", domains: "array", details: "string", toolUsed: "string", rationale: "string" },
                certainty: { rating: "string", criteria: "array", downgrades: "array", upgrades: "array", rationale: "string", factors: "array" },
                applicability: { rating: "string", targetContext: "string", directnessFactors: "array", caveats: "array", populationRelevance: "string" },
                precision: { rating: "string", sampleSize: "number", ciWidth: "string", powerAdequacy: "string", rationale: "string", sampleAdequacy: "string", confidenceIntervalAdequacy: "string" },
                consistency: { rating: "string", heterogeneityLevel: "string", discordanceFactors: "array", rationale: "string", heterogeneity: "string" },
                directness: { rating: "string", surrogateEndpointUsed: "boolean", comparatorDirectness: "string", rationale: "string", targetPico: "string", pathway: "string" },
                overallAssessment: { rating: "string", summary: "string", strengths: "array", weaknesses: "array" },
                confidence: { rating: "string", appraiserAgreement: "string", rationale: "string" },
                dates: { created: "string", lastReviewed: "string" }
            };
            for (const [od, expTypes] of Object.entries(EXPECTED_PROPERTY_TYPES)) {
                const m = sm[od];
                if (!m || m.type !== "object" || !m.propertyTypes || typeof m.propertyTypes !== 'object') {
                    errors.push(`Structural model '${od}' missing propertyTypes dictionary`);
                    nestedPropertyModelsValid = false;
                } else {
                    for (const [p, expT] of Object.entries(expTypes)) {
                        if (m.propertyTypes[p] !== expT) {
                            errors.push(`Structural model '${od}' propertyTypes.${p} must be '${expT}' (found '${m.propertyTypes[p]}')`);
                            nestedPropertyModelsValid = false;
                        }
                    }
                }
            }
            if (sm.riskOfBias && sm.riskOfBias.type === "object") {
                const dim = sm.riskOfBias.domainItemModel;
                if (!dim || typeof dim !== 'object' || dim.type !== "object" || !Array.isArray(dim.requiredProperties) || !dim.requiredProperties.includes("domain") || !dim.requiredProperties.includes("rating")) {
                    errors.push("riskOfBias structural model missing valid domainItemModel definition");
                    nestedPropertyModelsValid = false;
                }
            }
            if (sm.dates && sm.dates.type === "object") {
                if (!Array.isArray(sm.dates.nullableProperties) || !sm.dates.nullableProperties.includes("lastReviewed")) {
                    errors.push("dates structural model must explicitly declare lastReviewed in nullableProperties");
                    nestedPropertyModelsValid = false;
                }
            }
            if (sm.references && sm.references.nullable === true) {
                errors.push("references structural model must not be nullable");
                nestedPropertyModelsValid = false;
            }
            if (sm.appraisalRationale && sm.appraisalRationale.nullable === true) {
                errors.push("appraisalRationale structural model must not be nullable");
                nestedPropertyModelsValid = false;
            }
            if (sm.limitations && typeof sm.limitations.nullable !== 'boolean') {
                errors.push("limitations structural model must explicitly declare boolean nullable property");
                nestedPropertyModelsValid = false;
            }
            if (sm.missingInformation && typeof sm.missingInformation.nullable !== 'boolean') {
                errors.push("missingInformation structural model must explicitly declare boolean nullable property");
                nestedPropertyModelsValid = false;
            }
        }

        // Top-level models check
        let topModelsValid = true;
        const requiredTopModels = ["biasModel", "certaintyModel", "applicabilityModel", "precisionModel", "consistencyModel", "limitationModel"];
        for (const tm of requiredTopModels) {
            const m = arch[tm];
            if (!m || typeof m !== 'object') {
                errors.push(`Missing or non-object top-level model '${tm}'`);
                topModelsValid = false;
            } else {
                if (tm === "biasModel" && (!m.ratingField || !m.domainsField)) {
                    errors.push("biasModel missing ratingField or domainsField");
                    topModelsValid = false;
                }
                if (tm === "certaintyModel" && (!m.ratingField || !m.factorsField)) {
                    errors.push("certaintyModel missing ratingField or factorsField");
                    topModelsValid = false;
                }
                if (tm === "precisionModel" && (!m.ratingField || !m.sampleAdequacyField || !m.confidenceIntervalAdequacyField)) {
                    errors.push("precisionModel missing required fields");
                    topModelsValid = false;
                }
            }
        }

        // Appraisal Dimensions
        let appraisalDimensionsValid = true;
        const ad = arch.appraisalDimensions;
        if (!ad || typeof ad !== 'object') {
            errors.push("appraisalDimensions must be an object");
            appraisalDimensionsValid = false;
        } else {
            const requiredDimensions = ["riskOfBias", "certainty", "applicability", "precision", "consistency", "directness"];
            for (const d of requiredDimensions) {
                if (!ad[d] || typeof ad[d] !== 'object') {
                    errors.push(`Missing or non-object appraisalDimension '${d}'`);
                    appraisalDimensionsValid = false;
                }
            }
            if (ad.riskOfBias && (!ad.riskOfBias.domains || !Array.isArray(ad.riskOfBias.domains) || ad.riskOfBias.domains.length < 5)) {
                errors.push("riskOfBias dimension must contain a domains array with at least 5 design-specific domains");
                appraisalDimensionsValid = false;
            }
            if (ad.riskOfBias && ad.riskOfBias.designDependent !== true) {
                errors.push("riskOfBias dimension must declare designDependent: true");
                appraisalDimensionsValid = false;
            }
            if (ad.certainty && (!ad.certainty.distinctFrom || !Array.isArray(ad.certainty.distinctFrom) || ad.certainty.distinctFrom.length === 0)) {
                errors.push("certainty dimension must declare distinctFrom factors");
                appraisalDimensionsValid = false;
            }
            if (ad.precision && (!ad.precision.domains || !Array.isArray(ad.precision.domains) || ad.precision.domains.length === 0)) {
                errors.push("precision dimension must contain a non-empty domains array");
                appraisalDimensionsValid = false;
            }
            if (ad.consistency && (!ad.consistency.domains || !Array.isArray(ad.consistency.domains) || ad.consistency.domains.length === 0)) {
                errors.push("consistency dimension must contain a non-empty domains array");
                appraisalDimensionsValid = false;
            }
            if (ad.applicability && (!ad.applicability.domains || !Array.isArray(ad.applicability.domains) || ad.applicability.domains.length === 0)) {
                errors.push("applicability dimension must contain a non-empty domains array");
                appraisalDimensionsValid = false;
            }
            if (ad.directness && (!ad.directness.pathway || typeof ad.directness.pathway !== 'string' || !ad.directness.pathway.includes("->"))) {
                errors.push("directness dimension must define a valid pathway string");
                appraisalDimensionsValid = false;
            }
        }

        // Validation Rules
        let validationRulesValid = true;
        if (!arch.validationRules || typeof arch.validationRules !== 'object') {
            errors.push("validationRules must be an object");
            validationRulesValid = false;
        } else {
            const ruleKeys = Object.keys(arch.validationRules);
            if (ruleKeys.length !== CANONICAL_VALIDATION_RULES.length) {
                errors.push(`validationRules has ${ruleKeys.length} rules; expected ${CANONICAL_VALIDATION_RULES.length}`);
                validationRulesValid = false;
            }
            for (const rk of CANONICAL_VALIDATION_RULES) {
                if (arch.validationRules[rk] !== true) {
                    errors.push(`Validation rule '${rk}' must be explicitly boolean true`);
                    validationRulesValid = false;
                }
            }
            for (const rk of ruleKeys) {
                if (!CANONICAL_VALIDATION_RULES.includes(rk)) {
                    errors.push(`Unexpected validation rule '${rk}'`);
                    validationRulesValid = false;
                }
            }
        }

        // Interpretation Principles
        let interpretationPrinciplesValid = true;
        if (!Array.isArray(arch.interpretationPrinciples) || arch.interpretationPrinciples.length !== CANONICAL_PRINCIPLES.length) {
            errors.push(`interpretationPrinciples must have exactly ${CANONICAL_PRINCIPLES.length} items`);
            interpretationPrinciplesValid = false;
        } else {
            const pSet = new Set(arch.interpretationPrinciples);
            if (pSet.size !== CANONICAL_PRINCIPLES.length) {
                errors.push("interpretationPrinciples contains duplicate principles");
                interpretationPrinciplesValid = false;
            }
            for (let i = 0; i < CANONICAL_PRINCIPLES.length; i++) {
                if (arch.interpretationPrinciples[i] !== CANONICAL_PRINCIPLES[i]) {
                    errors.push(`interpretationPrinciples[${i}] does not match canonical definition`);
                    interpretationPrinciplesValid = false;
                }
            }
        }

        // Architecture <-> Validator Consistency Contract
        let consistencyContractValid = true;
        for (const cf of CANONICAL_APPRAISAL_FIELDS) {
            if (!arch.fieldSemantics[cf]) {
                errors.push(`Consistency contract violation: field '${cf}' has no semantic definition`);
                consistencyContractValid = false;
            }
        }
        for (const [vName, vList] of Object.entries(CANONICAL_VOCABS)) {
            if (!Array.isArray(vList) || vList.length === 0) {
                errors.push(`Consistency contract violation: vocabulary '${vName}' is empty or invalid`);
                consistencyContractValid = false;
            }
        }

        // Validator function existence
        const validatorExists = typeof window.validateVERAEvidenceAppraisalRecord === 'function';
        if (!validatorExists) {
            errors.push("validateVERAEvidenceAppraisalRecord validator function does not exist");
        }

        // Steps 1-12 remain intact
        let step1to12Intact = true;
        try {
            const hasDomains = Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) && window.VERA_KNOWLEDGE_DOMAINS.length === 10;
            const hasSchemas = typeof window.VERA_ENTITY_SCHEMAS === 'object' && Object.keys(window.VERA_ENTITY_SCHEMAS).length === 8;
            const hasRelTypes = Array.isArray(window.VERA_RELATIONSHIP_TYPES) && window.VERA_RELATIONSHIP_TYPES.length === 12;
            const s11Pass = typeof window.validateVERAEvidenceArchitecture === 'function' ? window.validateVERAEvidenceArchitecture().pass : false;
            const s12Pass = typeof window.validateVERAEvidenceFindingArchitecture === 'function' ? window.validateVERAEvidenceFindingArchitecture().pass : false;
            const registryEmpty = Array.isArray(window.VERA_ENTITY_REGISTRY);

            if (!hasDomains || !hasSchemas || !hasRelTypes || !s11Pass || !s12Pass || !registryEmpty) {
                step1to12Intact = false;
                errors.push("Steps 1-12 architectures are not fully intact or their validators failed");
            }
        } catch(e) {
            step1to12Intact = false;
            errors.push("Error verifying Steps 1-12: " + e.message);
        }

        // Step 20+ and Answer Generation Boundary Firewalls
        // 1. Prohibit Step 20+ architecture
        const noStep20 = (
            typeof window.VERA_STEP20_ARCHITECTURE === 'undefined' &&
            typeof window.VERA_STEP20_ENGINE === 'undefined' &&
            typeof window.validateVERAStep20Architecture === 'undefined' &&
            typeof window.VERA_STEP_20 === 'undefined' &&
            typeof window.VERA_RECOMMENDATION_ARCHITECTURE === 'undefined' &&
            typeof window.validateVERARecommendationArchitecture === 'undefined'
        );
        if (!noStep20) {
            errors.push("Step 20+ architecture must NOT be introduced");
        }
        // 2. Prohibit Step 13 from implementing answer generation
        const boundaryValid = (typeof arch.generateAnswer === 'undefined' && typeof arch.synthesizeAnswer === 'undefined');
        if (!boundaryValid) {
            errors.push("Step 13 Appraisal architecture must not implement answer generation");
        }
        // 3. If Step 19 architecture is present, verify it is strictly the authorized Step 19 contract
        if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined') {
            if (window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
                errors.push("Unauthorized answer generation architecture detected");
            }
        }
        const noStep19 = noStep20 && boundaryValid;

        // Architecture self-consistency
        const selfConsistencyValid = (
            appraisalTypesValid &&
            fieldsValid &&
            vocabulariesValid &&
            fieldSemanticsValid &&
            structuralModelsValid &&
            nestedPropertyModelsValid &&
            topModelsValid &&
            appraisalDimensionsValid &&
            validationRulesValid &&
            interpretationPrinciplesValid &&
            consistencyContractValid &&
            validatorExists &&
            step1to12Intact &&
            noStep19 &&
            errors.length === 0
        );

        return {
            pass: selfConsistencyValid && errors.length === 0,
            selfConsistencyValid: selfConsistencyValid,
            errors: errors,
            checks: {
                appraisalTypesValid,
                fieldsValid,
                vocabulariesValid,
                fieldSemanticsValid,
                structuralModelsValid,
                nestedPropertyModelsValid,
                topModelsValid,
                appraisalDimensionsValid,
                validationRulesValid,
                interpretationPrinciplesValid,
                consistencyContractValid,
                validatorExists,
                step1to12Intact,
                noStep19
            }
        };
        } catch (e) {
            return {
                pass: false,
                selfConsistencyValid: false,
                errors: ["Architecture validation encountered fatal structural error: " + e.message],
                checks: {}
            };
        }
    };

    /**
     * VERA Step 13 Runtime Sanity, Corruption, and Record Test Suite (Final Hardened Step 13.1)
     */
    window.runStep13SanityTests = function() {
        console.log("--- Starting VERA Step 13 Universal Evidence Appraisal Architecture Tests ---");
        const results = {
            archValidation: null,
            positiveTests: 0,
            negativeTests: 0,
            missingFieldTests: 0,
            exactFieldCountTestsPassed: false,
            nullVsMissingTestsPassed: false,
            nestedModelTests: 0,
            corruptionTests: 0,
            recordImmutabilityPassed: false,
            archImmutabilityPassed: false,
            allPassed: false
        };

        // 1. Architecture Validation
        const archRes = window.validateVERAEvidenceAppraisalArchitecture();
        results.archValidation = archRes.pass;
        if (!archRes.pass) {
            console.error("Step 13 Architecture Self-Validation Failed:", archRes.errors);
            throw new Error("Step 13 Architecture Self-Validation Failed: " + archRes.errors.join("; "));
        }
        console.log("✓ Step 13 Architecture Self-Validation Passed (selfConsistencyValid === true)");

        // 2. Positive Record Tests (10 fully compliant positive appraisal records)
        const positiveSamples = [
            // 1. Study-level appraisal (RCT, low risk of bias)
            {
                id: "appr-001",
                type: "study-level-appraisal",
                name: "Methodological appraisal of double-blind randomized trial",
                evidenceId: "evi-trial-001",
                findingId: null,
                appraisalScope: "study",
                studyDesign: "Double-blind, placebo-controlled randomized clinical trial",
                riskOfBias: {
                    rating: "low",
                    toolUsed: "RoB 2.0",
                    domains: [
                        { domain: "randomization", rating: "low", details: "Adequate random sequence generation" },
                        { domain: "allocation-concealment", rating: "low", details: "Centralized pharmacy allocation" },
                        { domain: "blinding", rating: "low", details: "Double-blind matching placebo" }
                    ],
                    rationale: "Pre-specified analysis plan with intention-to-treat retention."
                },
                certainty: {
                    rating: "high",
                    factors: ["Large effect size", "Direct population match"],
                    rationale: "No downgrades applicable."
                },
                applicability: {
                    rating: "directly-applicable",
                    populationRelevance: "Exact match with target clinical population.",
                    targetContext: "Adults with Stage 2 Hypertension"
                },
                precision: {
                    rating: "high",
                    sampleAdequacy: "Sample size (N=1200) powered for primary endpoint",
                    confidenceIntervalAdequacy: "Narrow 95% CI excludes clinical equivalence"
                },
                consistency: {
                    rating: "consistent",
                    heterogeneity: "Homogeneous treatment response across pre-specified subgroups",
                    rationale: "No discordant directionality."
                },
                directness: {
                    rating: "direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question",
                    targetPico: "P: Hypertensive adults, I: ACE-i, C: Placebo, O: SBP reduction"
                },
                limitations: ["Single-center academic setting with 12-week duration."],
                missingInformation: ["Long-term adherence post-trial discontinuation not recorded."],
                methodologicalConcerns: null,
                interpretationConcerns: null,
                overallAssessment: {
                    rating: "strong",
                    summary: "High quality evidence across all evaluated domains.",
                    strengths: ["Double-blind", "Intention-to-treat", "Complete follow-up"]
                },
                confidence: {
                    rating: "high",
                    appraiserAgreement: "Consensus between two independent appraisers.",
                    rationale: "Standardized RoB 2.0 methodology applied."
                },
                appraisalRationale: "Robust allocation concealment, complete blinding, and pre-specified analysis plan.",
                references: ["Cochrane RoB 2 Guideline 2019"],
                created: "2026-03-01T12:00:00Z",
                lastReviewed: "2026-03-15T12:00:00Z",
                notes: "Primary study-level evaluation completed by two independent reviewers."
            },
            // 2. Finding-level appraisal (Primary SBP outcome finding)
            {
                id: "appr-002",
                type: "finding-level-appraisal",
                name: "Finding appraisal for primary systolic blood pressure outcome",
                evidenceId: "evi-trial-001",
                findingId: "fnd-001",
                appraisalScope: "finding",
                studyDesign: "Randomized controlled trial",
                riskOfBias: {
                    rating: "low",
                    toolUsed: "RoB 2.0"
                },
                certainty: {
                    rating: "high",
                    factors: ["Narrow CI", "No attrition bias"]
                },
                applicability: {
                    rating: "directly-applicable",
                    populationRelevance: "Target demographic"
                },
                precision: {
                    rating: "high",
                    sampleAdequacy: "Adequate power"
                },
                consistency: {
                    rating: "consistent",
                    heterogeneity: "Consistent finding"
                },
                directness: {
                    rating: "direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: null,
                missingInformation: null,
                methodologicalConcerns: null,
                interpretationConcerns: null,
                overallAssessment: {
                    rating: "strong",
                    summary: "Robust finding"
                },
                confidence: {
                    rating: "high"
                },
                appraisalRationale: "Narrow 95% confidence interval and intention-to-treat analysis.",
                references: ["GRADE Handbook 2013"],
                created: "2026-03-01T12:00:00Z",
                lastReviewed: null,
                notes: "Specific to primary endpoint finding."
            },
            // 3. Risk of bias appraisal (Observational cohort with some concerns)
            {
                id: "appr-003",
                type: "risk-of-bias-appraisal",
                name: "Risk of bias evaluation for prospective cohort study",
                evidenceId: "evi-obs-001",
                findingId: null,
                appraisalScope: "study",
                studyDesign: "Prospective cohort study",
                riskOfBias: {
                    rating: "some-concerns",
                    toolUsed: "ROBINS-I",
                    domains: [
                        { domain: "confounding", rating: "some-concerns", details: "Residual confounding possible" }
                    ]
                },
                certainty: {
                    rating: "moderate",
                    factors: ["Observational design with residual confounding"]
                },
                applicability: {
                    rating: "probably-applicable",
                    targetContext: "Community cohort"
                },
                precision: {
                    rating: "moderate",
                    sampleAdequacy: "Adequate event count"
                },
                consistency: {
                    rating: "mostly-consistent",
                    heterogeneity: "Mild heterogeneity across sites"
                },
                directness: {
                    rating: "mostly-direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: ["Potential unmeasured confounding in lifestyle variables."],
                missingInformation: ["Missing baseline dietary sodium intake data."],
                methodologicalConcerns: ["Self-reported dietary assessments introduce measurement error."],
                interpretationConcerns: null,
                overallAssessment: {
                    rating: "moderate",
                    summary: "Moderate methodological validity with minor observational limitations."
                },
                confidence: {
                    rating: "moderate",
                    rationale: "Evaluated by single appraiser with secondary spot check."
                },
                appraisalRationale: "Well-characterized cohort with robust statistical controls, but observational.",
                references: ["ROBINS-I Tool 2016"],
                created: "2026-03-02T10:00:00Z",
                lastReviewed: "2026-03-20T10:00:00Z",
                notes: "ROBINS-I assessment indicated moderate risk in confounding domain."
            },
            // 4. Certainty appraisal (All-cause mortality reduction)
            {
                id: "appr-004",
                type: "certainty-appraisal",
                name: "Certainty appraisal for all-cause mortality reduction",
                evidenceId: "evi-trial-002",
                findingId: "fnd-002",
                appraisalScope: "finding",
                studyDesign: "Large multi-center randomized controlled trial",
                riskOfBias: {
                    rating: "low",
                    toolUsed: "RoB 2"
                },
                certainty: {
                    rating: "high",
                    factors: ["No risk of bias", "No inconsistency", "No indirectness"]
                },
                applicability: {
                    rating: "directly-applicable",
                    populationRelevance: "Standard clinical setting"
                },
                precision: {
                    rating: "high",
                    sampleAdequacy: "Over 5,000 patient-years"
                },
                consistency: {
                    rating: "consistent",
                    heterogeneity: "Consistent across all age categories"
                },
                directness: {
                    rating: "direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: null,
                missingInformation: null,
                methodologicalConcerns: null,
                interpretationConcerns: null,
                overallAssessment: {
                    rating: "strong",
                    summary: "Unanimous high certainty consensus."
                },
                confidence: {
                    rating: "high"
                },
                appraisalRationale: "No downgrade for risk of bias, inconsistency, indirectness, or imprecision.",
                references: ["GRADE working group guidelines"],
                created: "2026-03-02T12:00:00Z",
                lastReviewed: null,
                notes: "Unanimous high certainty consensus."
            },
            // 5. Applicability appraisal (Phase 2 pilot trial)
            {
                id: "appr-005",
                type: "applicability-appraisal",
                name: "Applicability assessment to community-dwelling elderly",
                evidenceId: "evi-trial-003",
                findingId: "fnd-003",
                appraisalScope: "finding",
                studyDesign: "Phase 2 pilot trial",
                riskOfBias: {
                    rating: "some-concerns",
                    toolUsed: "RoB 2"
                },
                certainty: {
                    rating: "low",
                    factors: ["Indirect population", "Imprecise estimate"]
                },
                applicability: {
                    rating: "partially-applicable",
                    populationRelevance: "Restricted sample limits direct applicability to general community."
                },
                precision: {
                    rating: "low",
                    sampleAdequacy: "Pilot sample size (N=45)"
                },
                consistency: {
                    rating: "mixed",
                    heterogeneity: "High variance across small cohorts"
                },
                directness: {
                    rating: "mostly-direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: ["Enrolled strict inpatient demographic with severe comorbid exclusions."],
                missingInformation: ["Cognitive subscale individual participant data."],
                methodologicalConcerns: ["Attrition of 18% at 24 months."],
                interpretationConcerns: ["Generalization to primary care outpatients uncertain."],
                overallAssessment: {
                    rating: "limited",
                    summary: "Applicability constrained by strict inpatient enrollment."
                },
                confidence: {
                    rating: "moderate"
                },
                appraisalRationale: "Restricted sample limits direct applicability to general community.",
                references: ["AHRQ EPC Methods Guide"],
                created: "2026-03-03T09:00:00Z",
                lastReviewed: "2026-03-22T14:00:00Z",
                notes: "Downgraded due to indirect study population."
            },
            // 6. Precision appraisal (Crossover randomized trial)
            {
                id: "appr-006",
                type: "precision-appraisal",
                name: "Statistical precision assessment for inflammatory biomarker",
                evidenceId: "evi-trial-004",
                findingId: "fnd-004",
                appraisalScope: "finding",
                studyDesign: "Crossover randomized trial",
                riskOfBias: {
                    rating: "low"
                },
                certainty: {
                    rating: "moderate",
                    factors: ["Imprecision downgrade of 1 level"]
                },
                applicability: {
                    rating: "directly-applicable"
                },
                precision: {
                    rating: "moderate",
                    sampleAdequacy: "Small sample size (N=80) yields moderately wide confidence intervals.",
                    confidenceIntervalAdequacy: "Confidence interval spans 11% to 34% reduction."
                },
                consistency: {
                    rating: "consistent"
                },
                directness: {
                    rating: "mostly-direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: ["Small sample size (N=80) yields moderately wide confidence intervals."],
                missingInformation: null,
                methodologicalConcerns: null,
                interpretationConcerns: ["Biomarker surrogate change does not prove clinical event reduction."],
                overallAssessment: {
                    rating: "moderate",
                    summary: "Adequately powered for surrogate endpoint but wide CI."
                },
                confidence: {
                    rating: "high"
                },
                appraisalRationale: "Adequately powered for biomarker endpoint, but confidence interval spans 11% to 34%.",
                references: ["GRADE Imprecision Guidance 2011"],
                created: "2026-03-03T11:00:00Z",
                lastReviewed: null,
                notes: "Imprecision downgrade of 1 level."
            },
            // 7. Consistency appraisal (Multicenter trial)
            {
                id: "appr-007",
                type: "consistency-appraisal",
                name: "Consistency assessment across MACE event strata",
                evidenceId: "evi-trial-005",
                findingId: "fnd-005",
                appraisalScope: "both",
                studyDesign: "Multicenter multinational trial",
                riskOfBias: {
                    rating: "low"
                },
                certainty: {
                    rating: "high"
                },
                applicability: {
                    rating: "directly-applicable"
                },
                precision: {
                    rating: "high"
                },
                consistency: {
                    rating: "consistent",
                    heterogeneity: "Homogeneous findings across regional centers.",
                    rationale: "Consistent hazard ratios across secondary and subgroup endpoints."
                },
                directness: {
                    rating: "direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: null,
                missingInformation: null,
                methodologicalConcerns: null,
                interpretationConcerns: null,
                overallAssessment: {
                    rating: "strong",
                    summary: "Highly consistent trial results across geographic strata."
                },
                confidence: {
                    rating: "high"
                },
                appraisalRationale: "Consistent hazard ratios across secondary and subgroup endpoints.",
                references: ["Cochrane Handbook Section 10"],
                created: "2026-03-04T10:00:00Z",
                lastReviewed: "2026-03-25T16:00:00Z",
                notes: "Homogeneous findings across regional centers."
            },
            // 8. Evidence quality appraisal (Nutritional trial)
            {
                id: "appr-008",
                type: "evidence-quality-appraisal",
                name: "Holistic quality assessment of nutritional intervention trial",
                evidenceId: "evi-trial-006",
                findingId: "fnd-007",
                appraisalScope: "finding",
                studyDesign: "Double-blind randomized trial",
                riskOfBias: {
                    rating: "low"
                },
                certainty: {
                    rating: "high"
                },
                applicability: {
                    rating: "directly-applicable"
                },
                precision: {
                    rating: "high"
                },
                consistency: {
                    rating: "consistent"
                },
                directness: {
                    rating: "direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: null,
                missingInformation: null,
                methodologicalConcerns: null,
                interpretationConcerns: null,
                overallAssessment: {
                    rating: "strong",
                    summary: "High overall evidence quality."
                },
                confidence: {
                    rating: "high"
                },
                appraisalRationale: "Excellent compliance, objective adverse event recording, transparent reporting.",
                references: ["CONSORT 2010 Checklist"],
                created: "2026-03-04T15:00:00Z",
                lastReviewed: null,
                notes: "High overall evidence quality."
            },
            // 9. Finding-level appraisal (Ferritin endpoint)
            {
                id: "appr-009",
                type: "finding-level-appraisal",
                name: "Structured dimension evaluation of ferritin endpoint",
                evidenceId: "evi-trial-007",
                findingId: "fnd-008",
                appraisalScope: "finding",
                studyDesign: "Phase 3 randomized controlled trial",
                riskOfBias: {
                    rating: "low",
                    domains: [
                        { domain: "randomization", rating: "low", details: "Computer-generated sequence" },
                        { domain: "blinding", rating: "low", details: "Double blind" }
                    ]
                },
                certainty: {
                    rating: "high",
                    factors: ["large effect", "narrow CI"]
                },
                applicability: {
                    rating: "directly-applicable",
                    targetContext: "Premenopausal women"
                },
                precision: {
                    rating: "high",
                    sampleAdequacy: "adequate"
                },
                consistency: {
                    rating: "consistent",
                    heterogeneity: "none"
                },
                directness: {
                    rating: "direct",
                    targetPico: "matched",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: ["Short duration of 8 weeks follow-up."],
                missingInformation: ["Dietary iron intake unadjusted in food logs."],
                methodologicalConcerns: [],
                interpretationConcerns: [],
                overallAssessment: {
                    rating: "strong",
                    summary: "High quality evidence across all domains."
                },
                confidence: {
                    rating: "high",
                    rationale: "Multiple appraisers in agreement"
                },
                appraisalRationale: "Gold standard measurement and complete retention.",
                references: ["GRADE Guidelines 2020"],
                created: "2026-03-05T08:00:00Z",
                lastReviewed: "2026-03-26T11:00:00Z",
                notes: "Valid structured object dimension format."
            },
            // 10. Study-level appraisal (Multi-arm mobility trial)
            {
                id: "appr-010",
                type: "study-level-appraisal",
                name: "Comprehensive appraisal of multi-arm mobility trial",
                evidenceId: "evi-trial-009",
                findingId: "fnd-010",
                appraisalScope: "both",
                studyDesign: "Three-arm randomized active- and placebo-controlled trial",
                riskOfBias: {
                    rating: "low"
                },
                certainty: {
                    rating: "high"
                },
                applicability: {
                    rating: "directly-applicable"
                },
                precision: {
                    rating: "high"
                },
                consistency: {
                    rating: "mostly-consistent"
                },
                directness: {
                    rating: "direct",
                    pathway: "population -> intervention/exposure -> comparator -> outcome -> question"
                },
                limitations: ["Differential dropout between active and control arms."],
                missingInformation: ["Subgroup adherence logs partially missing."],
                methodologicalConcerns: null,
                interpretationConcerns: ["Composite endpoint components had unequal clinical severity."],
                overallAssessment: {
                    rating: "strong",
                    summary: "Rigorous intention-to-treat trial with balanced arms."
                },
                confidence: {
                    rating: "high"
                },
                appraisalRationale: "Rigorous intention-to-treat analysis with robust sensitivity analyses.",
                references: ["Cochrane RoB 2", "GRADE Handbook"],
                created: "2026-03-05T14:00:00Z",
                lastReviewed: null,
                notes: "Scope covers both whole-study design and composite finding."
            }
        ];

        for (let i = 0; i < positiveSamples.length; i++) {
            const vRes = window.validateVERAEvidenceAppraisalRecord(positiveSamples[i]);
            if (!vRes.valid) {
                console.error(`Positive appraisal sample #${i+1} failed validation:`, vRes.errors);
                throw new Error(`Positive appraisal sample #${i+1} failed: ` + vRes.errors.join("; "));
            }
            results.positiveTests++;
        }
        console.log(`✓ All ${results.positiveTests} Positive Appraisal Record Tests Passed`);

        // 3. Negative Record Tests
        const baseValid = positiveSamples[0];
        const negativeCases = [
            // Structural and Identity Negatives
            { desc: "Non-object record", rec: "invalid string" },
            { desc: "Null record", rec: null },
            { desc: "Array record", rec: [baseValid] },
            { desc: "Missing ID", rec: (function() { const r = Object.assign({}, baseValid); delete r.id; return r; })() },
            { desc: "Empty ID", rec: Object.assign({}, baseValid, { id: "" }) },
            { desc: "Whitespace ID", rec: Object.assign({}, baseValid, { id: "  appr-001  " }) },
            { desc: "Unsupported appraisal type", rec: Object.assign({}, baseValid, { type: "miracle-appraisal" }) },
            { desc: "Missing evidenceId", rec: (function() { const r = Object.assign({}, baseValid); delete r.evidenceId; return r; })() },
            { desc: "Empty evidenceId", rec: Object.assign({}, baseValid, { evidenceId: "" }) },
            { desc: "Whitespace evidenceId", rec: Object.assign({}, baseValid, { evidenceId: "  evi-001  " }) },
            { desc: "evidenceId equals findingId", rec: Object.assign({}, baseValid, { evidenceId: "same-id", findingId: "same-id" }) },
            { desc: "findingId is empty string", rec: Object.assign({}, baseValid, { findingId: "" }) },
            { desc: "findingId is whitespace string", rec: Object.assign({}, baseValid, { findingId: "   " }) },
            { desc: "findingId null when scope is finding", rec: Object.assign({}, baseValid, { appraisalScope: "finding", findingId: null }) },
            { desc: "Invalid appraisalScope", rec: Object.assign({}, baseValid, { appraisalScope: "invalid-scope" }) },
            { desc: "Missing appraisalScope", rec: (function() { const r = Object.assign({}, baseValid); delete r.appraisalScope; return r; })() },
            { desc: "Empty name", rec: Object.assign({}, baseValid, { name: "" }) },
            { desc: "Missing name", rec: (function() { const r = Object.assign({}, baseValid); delete r.name; return r; })() },
            { desc: "Missing studyDesign", rec: (function() { const r = Object.assign({}, baseValid); delete r.studyDesign; return r; })() },
            { desc: "Empty studyDesign string", rec: Object.assign({}, baseValid, { studyDesign: "   " }) },
            { desc: "studyDesign is number", rec: Object.assign({}, baseValid, { studyDesign: 12345 }) },

            // Dimension Rating / Object Negatives
            { desc: "Plain string riskOfBias instead of structured object", rec: Object.assign({}, baseValid, { riskOfBias: "low" }) },
            { desc: "Plain string certainty instead of structured object", rec: Object.assign({}, baseValid, { certainty: "high" }) },
            { desc: "Plain string applicability instead of structured object", rec: Object.assign({}, baseValid, { applicability: "directly-applicable" }) },
            { desc: "Plain string precision instead of structured object", rec: Object.assign({}, baseValid, { precision: "high" }) },
            { desc: "Plain string consistency instead of structured object", rec: Object.assign({}, baseValid, { consistency: "consistent" }) },
            { desc: "Plain string directness instead of structured object", rec: Object.assign({}, baseValid, { directness: "direct" }) },
            { desc: "Plain string overallAssessment instead of structured object", rec: Object.assign({}, baseValid, { overallAssessment: "strong" }) },
            { desc: "Plain string confidence instead of structured object", rec: Object.assign({}, baseValid, { confidence: "high" }) },
            { desc: "Invalid riskOfBias vocabulary rating", rec: Object.assign({}, baseValid, { riskOfBias: { rating: "no-bias-at-all" } }) },
            { desc: "Invalid certainty vocabulary rating", rec: Object.assign({}, baseValid, { certainty: { rating: "absolute-certainty" } }) },
            { desc: "Invalid applicability vocabulary rating", rec: Object.assign({}, baseValid, { applicability: { rating: "universal" } }) },
            { desc: "Invalid precision vocabulary rating", rec: Object.assign({}, baseValid, { precision: { rating: "exact" } }) },
            { desc: "Invalid consistency vocabulary rating", rec: Object.assign({}, baseValid, { consistency: { rating: "perfect" } }) },
            { desc: "Invalid directness vocabulary rating", rec: Object.assign({}, baseValid, { directness: { rating: "super-direct" } }) },
            { desc: "Invalid overallAssessment vocabulary rating", rec: Object.assign({}, baseValid, { overallAssessment: { rating: "flawless" } }) },
            { desc: "Invalid confidence vocabulary rating", rec: Object.assign({}, baseValid, { confidence: { rating: "100-percent" } }) },

            // Unexpected property in structured dimensions
            { desc: "Nested riskOfBias with unexpected property", rec: Object.assign({}, baseValid, { riskOfBias: { rating: "low", unexpectedBadProp: 123 } }) },
            { desc: "Empty riskOfBias object missing rating", rec: Object.assign({}, baseValid, { riskOfBias: {} }) },
            { desc: "Nested certainty with unexpected property", rec: Object.assign({}, baseValid, { certainty: { rating: "high", invalidKey: 99 } }) },
            { desc: "Empty certainty object missing rating", rec: Object.assign({}, baseValid, { certainty: {} }) },
            { desc: "Certainty incorrectly represented as study design string", rec: Object.assign({}, baseValid, { certainty: "Randomized controlled trial" }) },
            { desc: "Certainty collapsed into studyDesign", rec: Object.assign({}, baseValid, { certainty: baseValid.studyDesign }) },
            { desc: "Certainty identical to riskOfBias structured object", rec: Object.assign({}, baseValid, { certainty: { rating: "low", rationale: "identical" }, riskOfBias: { rating: "low", rationale: "identical" } }) },
            { desc: "Nested applicability with unexpected property", rec: Object.assign({}, baseValid, { applicability: { rating: "directly-applicable", unknownProp: true } }) },
            { desc: "Empty applicability object missing rating", rec: Object.assign({}, baseValid, { applicability: {} }) },
            { desc: "Nested precision with unexpected property", rec: Object.assign({}, baseValid, { precision: { rating: "high", badField: 1 } }) },
            { desc: "Empty precision object missing rating", rec: Object.assign({}, baseValid, { precision: {} }) },
            { desc: "Nested consistency with unexpected property", rec: Object.assign({}, baseValid, { consistency: { rating: "consistent", badProp: 2 } }) },
            { desc: "Empty consistency object missing rating", rec: Object.assign({}, baseValid, { consistency: {} }) },
            { desc: "Nested directness with unexpected property", rec: Object.assign({}, baseValid, { directness: { rating: "direct", badProp: 3 } }) },
            { desc: "Empty directness object missing rating", rec: Object.assign({}, baseValid, { directness: {} }) },
            { desc: "Nested overallAssessment with unexpected property", rec: Object.assign({}, baseValid, { overallAssessment: { rating: "strong", badField: 5 } }) },
            { desc: "Empty overallAssessment object", rec: Object.assign({}, baseValid, { overallAssessment: {} }) },
            { desc: "Nested confidence with unexpected property", rec: Object.assign({}, baseValid, { confidence: { rating: "high", badField: 6 } }) },
            { desc: "Empty confidence object", rec: Object.assign({}, baseValid, { confidence: {} }) },

            // Secondary array / string type negatives
            { desc: "Malformed limitations string instead of array", rec: Object.assign({}, baseValid, { limitations: "Single-center academic setting with 12-week duration." }) },
            { desc: "Malformed limitations number", rec: Object.assign({}, baseValid, { limitations: 12345 }) },
            { desc: "Malformed limitations boolean", rec: Object.assign({}, baseValid, { limitations: true }) },
            { desc: "Malformed missingInformation string instead of array", rec: Object.assign({}, baseValid, { missingInformation: "Unreported data point" }) },
            { desc: "Malformed missingInformation number", rec: Object.assign({}, baseValid, { missingInformation: 999 }) },
            { desc: "Malformed missingInformation boolean", rec: Object.assign({}, baseValid, { missingInformation: false }) },
            { desc: "Malformed methodologicalConcerns string instead of array", rec: Object.assign({}, baseValid, { methodologicalConcerns: "Deviation in protocol" }) },
            { desc: "Malformed methodologicalConcerns number", rec: Object.assign({}, baseValid, { methodologicalConcerns: 42 }) },
            { desc: "Malformed interpretationConcerns string instead of array", rec: Object.assign({}, baseValid, { interpretationConcerns: "Extrapolation concern" }) },
            { desc: "Malformed interpretationConcerns boolean", rec: Object.assign({}, baseValid, { interpretationConcerns: true }) },
            { desc: "Malformed references string instead of array", rec: Object.assign({}, baseValid, { references: "string-instead-of-array" }) },
            { desc: "Null references array", rec: Object.assign({}, baseValid, { references: null }) },
            { desc: "Empty references array", rec: Object.assign({}, baseValid, { references: [] }) },
            { desc: "Empty appraisalRationale", rec: Object.assign({}, baseValid, { appraisalRationale: "" }) },
            { desc: "Whitespace-only appraisalRationale", rec: Object.assign({}, baseValid, { appraisalRationale: "   " }) },
            { desc: "Number appraisalRationale", rec: Object.assign({}, baseValid, { appraisalRationale: 789 }) },
            { desc: "Null appraisalRationale", rec: Object.assign({}, baseValid, { appraisalRationale: null }) },

            // Strict date negatives
            { desc: "Malformed created date (text)", rec: Object.assign({}, baseValid, { created: "not-a-valid-date" }) },
            { desc: "Impossible created calendar date (Feb 30)", rec: Object.assign({}, baseValid, { created: "2026-02-30T12:00:00Z" }) },
            { desc: "Whitespace-padded created date", rec: Object.assign({}, baseValid, { created: "  2026-03-01T12:00:00Z  " }) },
            { desc: "Null created date", rec: Object.assign({}, baseValid, { created: null }) },
            { desc: "Malformed lastReviewed date (text)", rec: Object.assign({}, baseValid, { lastReviewed: "invalid-date" }) },
            { desc: "Impossible lastReviewed date (Nov 31)", rec: Object.assign({}, baseValid, { lastReviewed: "2026-11-31T12:00:00Z" }) },
            { desc: "Boolean lastReviewed", rec: Object.assign({}, baseValid, { lastReviewed: true }) },

            // Extra / Unknown / Replacement fields
            { desc: "23 fields missing notes", rec: (function() { const r = Object.assign({}, baseValid); delete r.notes; return r; })() },
            { desc: "25 fields with extra field", rec: Object.assign({}, baseValid, { unexpectedExtraField: "bad" }) },
            { desc: "26 fields with 2 extra fields", rec: Object.assign({}, baseValid, { extraOne: 1, extraTwo: 2 }) },
            { desc: "24 fields with 1 unknown field replacing limitations", rec: (function() { const r = Object.assign({}, baseValid); delete r.limitations; r.unknownField = "test"; return r; })() },
            { desc: "Invalid notes type (number)", rec: Object.assign({}, baseValid, { notes: 12345 }) },

            // Explicit Section 14 Nested Property Type Tests (20 tests)
            { desc: "[S14-1] riskOfBias.rating wrong type", rec: Object.assign({}, baseValid, { riskOfBias: { rating: 12345 } }) },
            { desc: "[S14-2] riskOfBias.domains wrong type", rec: Object.assign({}, baseValid, { riskOfBias: { rating: "low", domains: "not-an-array" } }) },
            { desc: "[S14-3] riskOfBias.domains containing invalid item", rec: Object.assign({}, baseValid, { riskOfBias: { rating: "low", domains: ["randomization-string-only"] } }) },
            { desc: "[S14-4] certainty.rating wrong type", rec: Object.assign({}, baseValid, { certainty: { rating: true } }) },
            { desc: "[S14-5] certainty.factors wrong type", rec: Object.assign({}, baseValid, { certainty: { rating: "high", factors: 123 } }) },
            { desc: "[S14-6] applicability.populationRelevance wrong type", rec: Object.assign({}, baseValid, { applicability: { rating: "directly-applicable", populationRelevance: [1, 2, 3] } }) },
            { desc: "[S14-7] precision.sampleAdequacy wrong type", rec: Object.assign({}, baseValid, { precision: { rating: "high", sampleAdequacy: 999 } }) },
            { desc: "[S14-8] precision.confidenceIntervalAdequacy wrong type", rec: Object.assign({}, baseValid, { precision: { rating: "high", confidenceIntervalAdequacy: false } }) },
            { desc: "[S14-9] consistency.heterogeneity wrong type", rec: Object.assign({}, baseValid, { consistency: { rating: "consistent", heterogeneity: { bad: "obj" } } }) },
            { desc: "[S14-10] directness.pathway wrong type", rec: Object.assign({}, baseValid, { directness: { rating: "direct", pathway: 456 } }) },
            { desc: "[S14-11] overallAssessment.summary wrong type", rec: Object.assign({}, baseValid, { overallAssessment: { rating: "strong", summary: 888 } }) },
            { desc: "[S14-12] confidence.appraiserAgreement wrong type", rec: Object.assign({}, baseValid, { confidence: { rating: "high", appraiserAgreement: true } }) },
            { desc: "[S14-13] appraisalRationale wrong nested shape", rec: Object.assign({}, baseValid, { appraisalRationale: { invalid: "object-shape" } }) },
            { desc: "[S14-14] dates.created malformed", rec: Object.assign({}, baseValid, { created: "2026-02-31T00:00:00Z" }) },
            { desc: "[S14-15] dates.lastReviewed malformed", rec: Object.assign({}, baseValid, { lastReviewed: "invalid-iso-date" }) },
            { desc: "[S14-16] references malformed item", rec: Object.assign({}, baseValid, { references: ["Valid Citation", 12345] }) },
            { desc: "[S14-17] limitations malformed item", rec: Object.assign({}, baseValid, { limitations: ["Valid limitation", null] }) },
            { desc: "[S14-18] missingInformation malformed item", rec: Object.assign({}, baseValid, { missingInformation: ["Valid missing", { not: "a string" }] }) },
            { desc: "[S14-19] methodologicalConcerns malformed item", rec: Object.assign({}, baseValid, { methodologicalConcerns: ["Valid concern", ""] }) },
            { desc: "[S14-20] interpretationConcerns malformed item", rec: Object.assign({}, baseValid, { interpretationConcerns: [true] }) }
        ];

        let nestedTestsCount = 0;
        for (let i = 0; i < negativeCases.length; i++) {
            const item = negativeCases[i];
            const vRes = window.validateVERAEvidenceAppraisalRecord(item.rec);
            if (vRes.valid) {
                console.error(`Negative test '${item.desc}' unexpectedly passed validation!`);
                throw new Error(`Negative test '${item.desc}' unexpectedly passed`);
            }
            results.negativeTests++;
            if (item.desc.startsWith("[S14-")) {
                nestedTestsCount++;
            }
        }
        results.nestedModelTests = nestedTestsCount;
        console.log(`✓ All ${results.negativeTests} Negative Appraisal Record Tests Passed (${results.nestedModelTests} nested-model tests)`);

        // 4. Systematic Missing-Field Tests (one per canonical field = 24 tests)
        for (const field of window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE.canonicalFields) {
            const clone = Object.assign({}, baseValid);
            delete clone[field];
            const missingRes = window.validateVERAEvidenceAppraisalRecord(clone);
            if (missingRes.valid) {
                throw new Error(`Record missing required canonical field '${field}' unexpectedly passed validation!`);
            }
            results.missingFieldTests++;
        }
        console.log(`✓ All ${results.missingFieldTests} Missing-Field Tests Passed (24/24)`);

        // 5. Exact Field-Count Tests (A through G)
        const exactCountTests = [
            { name: "A: 23 fields (missing notes)", rec: (function() { const r = Object.assign({}, baseValid); delete r.notes; return r; })() },
            { name: "B: 25 fields (extra unknownField)", rec: Object.assign({}, baseValid, { extraField1: "bad" }) },
            { name: "C: 22 fields (missing 2 fields)", rec: (function() { const r = Object.assign({}, baseValid); delete r.notes; delete r.created; return r; })() },
            { name: "D: 26 fields (extra 2 fields)", rec: Object.assign({}, baseValid, { extra1: 1, extra2: 2 }) },
            { name: "E: 0 fields (empty record)", rec: {} },
            { name: "F: 24 fields with 1 unknown replacing findingId", rec: (function() { const r = Object.assign({}, baseValid); delete r.findingId; r.unknownFinding = "fnd"; return r; })() },
            { name: "G: 24 canonical fields intact (baseValid)", rec: baseValid, expectedValid: true }
        ];

        for (const ect of exactCountTests) {
            const ectRes = window.validateVERAEvidenceAppraisalRecord(ect.rec);
            if (ect.expectedValid) {
                if (!ectRes.valid) throw new Error(`Exact field count test '${ect.name}' expected valid but failed: ` + ectRes.errors.join("; "));
            } else {
                if (ectRes.valid) throw new Error(`Exact field count test '${ect.name}' expected invalid but passed!`);
            }
        }
        results.exactFieldCountTestsPassed = true;
        console.log("✓ All 7 Exact Field-Count Tests Passed (A-G)");

        // 6. Null-vs-Missing Tests
        const nullVsMissingCases = [
            // findingId null is allowed for study scope
            { desc: "findingId explicitly null for study scope", rec: Object.assign({}, baseValid, { appraisalScope: "study", findingId: null }), shouldPass: true },
            // findingId omitted is NOT allowed
            { desc: "findingId omitted", rec: (function() { const r = Object.assign({}, baseValid); delete r.findingId; return r; })(), shouldPass: false },
            // lastReviewed null is allowed
            { desc: "lastReviewed explicitly null", rec: Object.assign({}, baseValid, { lastReviewed: null }), shouldPass: true },
            // lastReviewed omitted is NOT allowed
            { desc: "lastReviewed omitted", rec: (function() { const r = Object.assign({}, baseValid); delete r.lastReviewed; return r; })(), shouldPass: false },
            // notes null is allowed
            { desc: "notes explicitly null", rec: Object.assign({}, baseValid, { notes: null }), shouldPass: true },
            // notes omitted is NOT allowed
            { desc: "notes omitted", rec: (function() { const r = Object.assign({}, baseValid); delete r.notes; return r; })(), shouldPass: false },
            // limitations null is allowed
            { desc: "limitations explicitly null", rec: Object.assign({}, baseValid, { limitations: null }), shouldPass: true },
            // limitations omitted is NOT allowed
            { desc: "limitations omitted", rec: (function() { const r = Object.assign({}, baseValid); delete r.limitations; return r; })(), shouldPass: false }
        ];

        for (const nvm of nullVsMissingCases) {
            const nvmRes = window.validateVERAEvidenceAppraisalRecord(nvm.rec);
            if (nvm.shouldPass && !nvmRes.valid) {
                throw new Error(`Null-vs-missing test '${nvm.desc}' expected valid but failed: ` + nvmRes.errors.join("; "));
            }
            if (!nvm.shouldPass && nvmRes.valid) {
                throw new Error(`Null-vs-missing test '${nvm.desc}' expected invalid but passed!`);
            }
        }
        results.nullVsMissingTestsPassed = true;
        console.log("✓ All Null-vs-Missing Tests Passed");

        // 7. Input Immutability Verification
        const originalValidJson = JSON.stringify(baseValid);
        window.validateVERAEvidenceAppraisalRecord(baseValid);
        if (JSON.stringify(baseValid) !== originalValidJson) {
            throw new Error("Input immutability violation: validateVERAEvidenceAppraisalRecord mutated a valid record!");
        }

        const malformedRec = { id: "test", unexpected: true, riskOfBias: { rating: "invalid" } };
        const originalMalformedJson = JSON.stringify(malformedRec);
        window.validateVERAEvidenceAppraisalRecord(malformedRec);
        if (JSON.stringify(malformedRec) !== originalMalformedJson) {
            throw new Error("Input immutability violation: validateVERAEvidenceAppraisalRecord mutated a malformed record!");
        }
        results.recordImmutabilityPassed = true;
        console.log("✓ Input Immutability Verified (valid and malformed records)");

        // 8. Architecture Corruption Tests (95 tests)
        function cloneAppraisalArchitecture() {
            return JSON.parse(JSON.stringify(window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE));
        }

        const corruptionTests = [
            // Original 45 tests
            { name: "remove appraisal type", fn: (c) => { c.canonicalAppraisalTypes.pop(); } },
            { name: "add appraisal type", fn: (c) => { c.canonicalAppraisalTypes.push({ id: "extra-type", name: "Extra", description: "Desc" }); } },
            { name: "duplicate appraisal type", fn: (c) => { c.canonicalAppraisalTypes.push(c.canonicalAppraisalTypes[0]); } },
            { name: "rename appraisal type", fn: (c) => { c.canonicalAppraisalTypes[0].id = "renamed-appraisal-type"; } },
            { name: "remove canonical field", fn: (c) => { c.canonicalFields.pop(); } },
            { name: "add canonical field", fn: (c) => { c.canonicalFields.push("extraCanonicalField"); } },
            { name: "duplicate canonical field", fn: (c) => { c.canonicalFields.push(c.canonicalFields[0]); } },
            { name: "rename canonical field", fn: (c) => { c.canonicalFields[0] = "renamedField"; } },
            { name: "remove vocabulary", fn: (c) => { delete c.controlledVocabularies.certainty; } },
            { name: "add vocabulary", fn: (c) => { c.controlledVocabularies.extraVocab = ["a", "b"]; } },
            { name: "remove vocabulary value", fn: (c) => { c.controlledVocabularies.riskOfBias.pop(); } },
            { name: "add vocabulary value", fn: (c) => { c.controlledVocabularies.riskOfBias.push("extra-vocab-val"); } },
            { name: "duplicate vocabulary value", fn: (c) => { c.controlledVocabularies.riskOfBias.push(c.controlledVocabularies.riskOfBias[0]); } },
            { name: "alter vocabulary value", fn: (c) => { c.controlledVocabularies.riskOfBias[0] = "altered-val"; } },
            { name: "remove fieldSemantics entry", fn: (c) => { delete c.fieldSemantics.notes; } },
            { name: "add fieldSemantics entry", fn: (c) => { c.fieldSemantics.extraField = "Semantic description for extra field"; } },
            { name: "duplicate semantic definition", fn: (c) => { c.fieldSemantics.evidenceId = c.fieldSemantics.findingId; } },
            { name: "empty semantic definition", fn: (c) => { c.fieldSemantics.id = ""; } },
            { name: "remove structural model", fn: (c) => { delete c.structuralModels.dates; } },
            { name: "corrupt structural model", fn: (c) => { c.structuralModels.riskOfBias = "invalid"; } },
            { name: "remove appraisal dimension", fn: (c) => { delete c.appraisalDimensions.directness; } },
            { name: "corrupt appraisal dimension", fn: (c) => { c.appraisalDimensions.riskOfBias.domains = []; } },
            { name: "remove validation rule", fn: (c) => { delete c.validationRules.exactFieldsRequired; } },
            { name: "add validation rule", fn: (c) => { c.validationRules.extraRule = true; } },
            { name: "disable validation rule", fn: (c) => { c.validationRules.recordMustBeObject = false; } },
            { name: "remove interpretation principle", fn: (c) => { c.interpretationPrinciples.pop(); } },
            { name: "duplicate interpretation principle", fn: (c) => { c.interpretationPrinciples[1] = c.interpretationPrinciples[0]; } },
            { name: "alter interpretation principle", fn: (c) => { c.interpretationPrinciples[0] = "Study design is equivalent to certainty."; } },
            { name: "corrupt risk-of-bias model", fn: (c) => { delete c.biasModel; } },
            { name: "corrupt certainty model", fn: (c) => { delete c.certaintyModel; } },
            { name: "corrupt applicability model", fn: (c) => { delete c.applicabilityModel; } },
            { name: "corrupt precision model", fn: (c) => { delete c.precisionModel; } },
            { name: "corrupt consistency model", fn: (c) => { delete c.consistencyModel; } },
            { name: "corrupt directness model", fn: (c) => { delete c.structuralModels.directness; } },
            { name: "corrupt limitation model", fn: (c) => { delete c.limitationModel; } },
            { name: "corrupt missing-information model", fn: (c) => { delete c.structuralModels.missingInformation; } },
            { name: "corrupt methodological-concerns model", fn: (c) => { delete c.structuralModels.methodologicalConcerns; } },
            { name: "corrupt interpretation-concerns model", fn: (c) => { delete c.structuralModels.interpretationConcerns; } },
            { name: "corrupt overall-assessment model", fn: (c) => { delete c.structuralModels.overallAssessment; } },
            { name: "corrupt confidence model", fn: (c) => { delete c.structuralModels.confidence; } },
            { name: "corrupt references model", fn: (c) => { delete c.structuralModels.references; } },
            { name: "corrupt date model", fn: (c) => { c.structuralModels.dates = null; } },
            { name: "break evidence/finding linkage semantics", fn: (c) => { c.fieldSemantics.evidenceId = "Just a general identifier"; } },
            { name: "break study-design dependency semantics", fn: (c) => { c.appraisalDimensions.riskOfBias.designDependent = false; } },
            { name: "break scientific safeguard semantics", fn: (c) => { c.fieldSemantics.certainty = c.fieldSemantics.studyDesign; } },

            // Additional 25 hardened corruption tests (Tests 46-70)
            { name: "corrupt dates model: remove requiredProperties", fn: (c) => { delete c.structuralModels.dates.requiredProperties; } },
            { name: "remove required date property from dates model", fn: (c) => { c.structuralModels.dates.requiredProperties = []; } },
            { name: "corrupt riskOfBias requiredProperties", fn: (c) => { c.structuralModels.riskOfBias.requiredProperties = ["invalidProp"]; } },
            { name: "remove riskOfBias rating requirement", fn: (c) => { c.structuralModels.riskOfBias.requiredProperties = []; } },
            { name: "corrupt certainty requiredProperties", fn: (c) => { c.structuralModels.certainty.requiredProperties = ["foo"]; } },
            { name: "collapse certainty semantics into study design", fn: (c) => { c.fieldSemantics.certainty = c.fieldSemantics.studyDesign; } },
            { name: "corrupt applicability model requiredProperties", fn: (c) => { c.structuralModels.applicability.requiredProperties = []; } },
            { name: "corrupt precision model requiredProperties", fn: (c) => { c.structuralModels.precision.requiredProperties = []; } },
            { name: "corrupt consistency model requiredProperties", fn: (c) => { c.structuralModels.consistency.requiredProperties = []; } },
            { name: "corrupt directness model requiredProperties", fn: (c) => { c.structuralModels.directness.requiredProperties = []; } },
            { name: "corrupt limitations model itemType", fn: (c) => { delete c.structuralModels.limitations.itemType; } },
            { name: "corrupt missingInformation model itemType", fn: (c) => { c.structuralModels.missingInformation.itemType = 123; } },
            { name: "corrupt methodologicalConcerns model type", fn: (c) => { c.structuralModels.methodologicalConcerns.type = "invalid-type"; } },
            { name: "corrupt interpretationConcerns model type", fn: (c) => { c.structuralModels.interpretationConcerns.type = null; } },
            { name: "corrupt overallAssessment model rating requirement", fn: (c) => { c.structuralModels.overallAssessment.requiredProperties = ["summary"]; } },
            { name: "corrupt confidence model rating requirement", fn: (c) => { c.structuralModels.confidence.requiredProperties = ["rationale"]; } },
            { name: "corrupt appraisalRationale model type", fn: (c) => { delete c.structuralModels.appraisalRationale.type; } },
            { name: "corrupt references model itemType", fn: (c) => { delete c.structuralModels.references.itemType; } },
            { name: "corrupt evidenceId semantics (generic identifier)", fn: (c) => { c.fieldSemantics.evidenceId = "Just a generic database key without parent reference"; } },
            { name: "corrupt findingId semantics (remove finding distinction)", fn: (c) => { c.fieldSemantics.findingId = "Generic child key"; } },
            { name: "corrupt certainty distinctFrom in appraisalDimensions", fn: (c) => { c.appraisalDimensions.certainty.distinctFrom = []; } },
            { name: "corrupt directness pathway in appraisalDimensions", fn: (c) => { c.appraisalDimensions.directness.pathway = "arbitrary text without arrows"; } },
            { name: "corrupt strict date semantics in fieldSemantics", fn: (c) => { c.fieldSemantics.created = "Creation date in any format"; } },
            { name: "corrupt top-level biasModel ratingField", fn: (c) => { delete c.biasModel.ratingField; } },
            { name: "corrupt precisionModel confidenceIntervalAdequacyField", fn: (c) => { delete c.precisionModel.confidenceIntervalAdequacyField; } },

            // 25 New Architecture Corruption Tests (Tests 71-95)
            { name: "corrupt riskOfBias propertyTypes definition", fn: (c) => { delete c.structuralModels.riskOfBias.propertyTypes; } },
            { name: "corrupt riskOfBias propertyTypes rating type", fn: (c) => { c.structuralModels.riskOfBias.propertyTypes.rating = "number"; } },
            { name: "corrupt riskOfBias domainItemModel definition", fn: (c) => { delete c.structuralModels.riskOfBias.domainItemModel; } },
            { name: "corrupt riskOfBias domainItemModel requiredProperties", fn: (c) => { c.structuralModels.riskOfBias.domainItemModel.requiredProperties = []; } },
            { name: "corrupt certainty propertyTypes definition", fn: (c) => { delete c.structuralModels.certainty.propertyTypes; } },
            { name: "corrupt certainty propertyTypes factors", fn: (c) => { c.structuralModels.certainty.propertyTypes.factors = "boolean"; } },
            { name: "corrupt applicability propertyTypes definition", fn: (c) => { delete c.structuralModels.applicability.propertyTypes; } },
            { name: "corrupt applicability propertyTypes populationRelevance", fn: (c) => { c.structuralModels.applicability.propertyTypes.populationRelevance = "number"; } },
            { name: "corrupt precision propertyTypes definition", fn: (c) => { delete c.structuralModels.precision.propertyTypes; } },
            { name: "corrupt precision propertyTypes sampleSize", fn: (c) => { c.structuralModels.precision.propertyTypes.sampleSize = "boolean"; } },
            { name: "corrupt consistency propertyTypes definition", fn: (c) => { delete c.structuralModels.consistency.propertyTypes; } },
            { name: "corrupt consistency propertyTypes heterogeneity", fn: (c) => { c.structuralModels.consistency.propertyTypes.heterogeneity = "array"; } },
            { name: "corrupt directness propertyTypes definition", fn: (c) => { delete c.structuralModels.directness.propertyTypes; } },
            { name: "corrupt directness propertyTypes pathway", fn: (c) => { c.structuralModels.directness.propertyTypes.pathway = "number"; } },
            { name: "corrupt overallAssessment propertyTypes definition", fn: (c) => { delete c.structuralModels.overallAssessment.propertyTypes; } },
            { name: "corrupt overallAssessment propertyTypes summary", fn: (c) => { c.structuralModels.overallAssessment.propertyTypes.summary = "boolean"; } },
            { name: "corrupt confidence propertyTypes definition", fn: (c) => { delete c.structuralModels.confidence.propertyTypes; } },
            { name: "corrupt confidence propertyTypes appraiserAgreement", fn: (c) => { c.structuralModels.confidence.propertyTypes.appraiserAgreement = "number"; } },
            { name: "corrupt limitations nullable declaration", fn: (c) => { c.structuralModels.limitations.nullable = "not-a-boolean"; } },
            { name: "corrupt missingInformation nullable declaration", fn: (c) => { c.structuralModels.missingInformation.nullable = 123; } },
            { name: "corrupt dates nullableProperties", fn: (c) => { c.structuralModels.dates.nullableProperties = ["invalidProp"]; } },
            { name: "corrupt dates propertyTypes created", fn: (c) => { c.structuralModels.dates.propertyTypes.created = "number"; } },
            { name: "corrupt dates propertyTypes lastReviewed", fn: (c) => { delete c.structuralModels.dates.propertyTypes.lastReviewed; } },
            { name: "corrupt references nullable declaration", fn: (c) => { c.structuralModels.references.nullable = true; } },
            { name: "corrupt appraisalRationale nullable declaration", fn: (c) => { c.structuralModels.appraisalRationale.nullable = true; } }
        ];

        for (let i = 0; i < corruptionTests.length; i++) {
            const test = corruptionTests[i];
            const clone = cloneAppraisalArchitecture();
            test.fn(clone);
            const corRes = window.validateVERAEvidenceAppraisalArchitecture(clone);
            if (corRes.pass) {
                console.error(`Architecture corruption test #${i+1} '${test.name}' unexpectedly passed!`);
                throw new Error(`Corruption test #${i+1} '${test.name}' failed to detect structural corruption.`);
            }
            results.corruptionTests++;
        }
        console.log(`✓ All ${results.corruptionTests} Architecture Corruption Tests Passed`);

        // 9. Architecture Immutability Verification
        const archBefore = JSON.stringify(window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE);
        window.validateVERAEvidenceAppraisalArchitecture();
        const archAfter = JSON.stringify(window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE);
        if (archBefore !== archAfter) {
            throw new Error("Architecture immutability violation! VERA_EVIDENCE_APPRAISAL_ARCHITECTURE was mutated.");
        }
        results.archImmutabilityPassed = true;
        console.log("✓ Architecture Immutability Verified");

        // 10. Final real architecture verification
        const finalArchCheck = window.validateVERAEvidenceAppraisalArchitecture();
        if (!finalArchCheck.pass) {
            throw new Error("Final real architecture check failed after corruption tests! Mutation detected: " + finalArchCheck.errors.join("; "));
        }
        console.log("✓ Real Architecture Uncorrupted and Intact");

        results.allPassed = true;
        window.VERA_STEP13_TEST_RESULTS = results;
        console.log("--- All Step 13 Universal Evidence Appraisal Architecture Tests Completed Successfully ---");
        return results;
    };

        // Auto-execute tests on load
    if (typeof document !== 'undefined' && document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.runStep13SanityTests);
    } else {
        window.runStep13SanityTests();
    }

})(typeof window !== 'undefined'
    ? window
    : (typeof global !== 'undefined' ? global : this));
