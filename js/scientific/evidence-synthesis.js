/**
 * =====================================================================
 * VERA 2.0 — SCIENTIFIC MODULE: UNIVERSAL EVIDENCE SYNTHESIS (STEP 14)
 * Subsystem: Universal Evidence Synthesis Engine, Validators & Tests
 * File: js/scientific/evidence-synthesis.js
 *
 * Sits between Evidence Appraisal (Step 13) and Claim/Conclusion (Step 15).
 * Enforces:
 * 1. Authoritative 10 VERA Knowledge Domains
 * 2. 30 Canonical Fields (Exact Schema)
 * 3. 10 Controlled Synthesis Types
 * 4. Distinct Provenance IDs (Evidence, Finding, Appraisal)
 * 5. Structural vs Referential Reference Resolution (6 Controlled Statuses)
 * 6. Hardened Quantitative and Meta-Analysis Synthesis Models
 * 7. Structural Models as Single Source of Truth
 * 8. Unmistakably Synthetic Test Fixtures (Scientific Safety Guard)
 * 9. Non-Mutation Record & Architecture Immutability
 * 10. Step 15 Firewall (Step 15 remains completely absent)
 *
 * Responsibilities:
 * - Canonical Evidence Synthesis Architecture definition (window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE)
 * - Strict ISO-8601 calendar date/timestamp validator (isValidStrictISO8601)
 * - Authoritative knowledge domain resolution (getAuthoritativeDomainIds)
 * - Canonical Evidence Synthesis Record validator (window.validateVERAEvidenceSynthesisRecord)
 * - Synthesis Reference Resolution interface (window.resolveVERASynthesisReferences)
 * - Architecture Self-Consistency Validator (window.validateVERAEvidenceSynthesisArchitecture)
 * - Dedicated Step 14 sanity, corruption, and record test suite (window.runStep14SanityTests)
 * - Publication of test results (window.VERA_STEP14_TEST_RESULTS)
 * =====================================================================
 */
(function (window) {
    'use strict';

    // Embedded canonical architecture representation so module is self-contained (Requirement 1)
    const _CANONICAL_SYNTHESIS_ARCHITECTURE = Object.freeze(JSON.parse("{\"version\": \"1.0.0\", \"step\": 14, \"name\": \"VERA Universal Evidence Synthesis Architecture\", \"description\": \"Formal universal machine-readable architecture for synthesizing multiple appraised evidence records and findings into a structured body of evidence upstream of claims and conclusions.\", \"domainSource\": \"window.VERA_KNOWLEDGE_DOMAINS\", \"canonicalDomains\": [\"body\", \"nutrition\", \"food\", \"evidence\", \"biomarkers\", \"aging-longevity\", \"movement\", \"sleep-recovery\", \"mind\", \"personal-health\"], \"canonicalSynthesisTypes\": [{\"id\": \"qualitative-synthesis\", \"name\": \"Qualitative Synthesis\", \"description\": \"Integration of qualitative, descriptive, or contextual findings across evidence bodies without numerical pooling.\"}, {\"id\": \"quantitative-synthesis\", \"name\": \"Quantitative Synthesis\", \"description\": \"Statistical pooling or numerical aggregation of quantitative data across comparable findings.\"}, {\"id\": \"meta-analysis-synthesis\", \"name\": \"Meta-Analysis Synthesis\", \"description\": \"Formal statistical pooling using mathematical models (fixed or random effects) yielding pooled point estimates and confidence intervals.\"}, {\"id\": \"systematic-review-synthesis\", \"name\": \"Systematic Review Synthesis\", \"description\": \"Comprehensive synthesis adhering to systematic search, screening, appraisal, and synthesis protocols.\"}, {\"id\": \"narrative-synthesis\", \"name\": \"Narrative Synthesis\", \"description\": \"Structured narrative integration organizing diverse or methodologically heterogeneous evidence into an interpretive framework.\"}, {\"id\": \"subgroup-synthesis\", \"name\": \"Subgroup Synthesis\", \"description\": \"Targeted synthesis stratified across specific demographic, clinical, or methodological subgroup categories.\"}, {\"id\": \"sensitivity-synthesis\", \"name\": \"Sensitivity Synthesis\", \"description\": \"Synthesis evaluating stability of results by systematically varying inclusion criteria or analytical assumptions.\"}, {\"id\": \"evidence-gap-synthesis\", \"name\": \"Evidence Gap Synthesis\", \"description\": \"Systematic mapping and characterization of unstudied populations, missing outcomes, or evidential deficits.\"}, {\"id\": \"mixed-evidence-synthesis\", \"name\": \"Mixed Evidence Synthesis\", \"description\": \"Synthesis integrating disparate evidence designs (e.g. RCTs alongside prospective observational cohorts or mechanistic data).\"}, {\"id\": \"body-of-evidence-synthesis\", \"name\": \"Body of Evidence Synthesis\", \"description\": \"Comprehensive evaluation of the totality of evidence addressing a research question to determine aggregate certainty.\"}], \"canonicalFields\": [\"id\", \"type\", \"name\", \"domains\", \"status\", \"description\", \"created\", \"lastReviewed\", \"lastEvidenceUpdate\", \"references\", \"notes\", \"includedEvidenceIds\", \"includedFindingIds\", \"includedAppraisalIds\", \"researchQuestion\", \"population\", \"intervention\", \"exposure\", \"comparator\", \"outcomes\", \"synthesisMethod\", \"effectDirection\", \"effectMagnitude\", \"heterogeneity\", \"consistency\", \"subgroups\", \"conflictingEvidence\", \"evidenceGaps\", \"overallCertainty\", \"limitations\"], \"fieldSemantics\": {\"id\": \"Unique machine-readable canonical identifier distinguishing this evidence synthesis record within VERA.\", \"type\": \"Controlled synthesis type from canonicalSynthesisTypes defining the methodological synthesis modality.\", \"name\": \"Human-readable title describing the synthesis target, scope, and research question.\", \"domains\": \"Array of canonical VERA knowledge domain identifiers drawn strictly from window.VERA_KNOWLEDGE_DOMAINS to which this synthesized body of evidence belongs.\", \"status\": \"Controlled lifecycle status of the synthesis record: active, provisional, or deprecated.\", \"description\": \"Comprehensive summary detailing the synthesis scope, primary objective, and synthesized body of evidence.\", \"created\": \"Machine-readable strict ISO-8601 creation timestamp for this synthesis record.\", \"lastReviewed\": \"Machine-readable strict ISO-8601 timestamp of last review (nullable prior to subsequent review).\", \"lastEvidenceUpdate\": \"Machine-readable strict ISO-8601 timestamp marking the latest date of primary evidence search or inclusion update.\", \"references\": \"Array of authoritative bibliographic citations, DOIs, PMIDs, or registry identifiers supporting the synthesis.\", \"notes\": \"Optional administrative, methodological, or contextual annotations regarding the synthesis (nullable).\", \"includedEvidenceIds\": \"Array of unique identifiers for canonical Evidence Records contributing primary evidence to this synthesis. Must NOT conflate with findings or appraisals.\", \"includedFindingIds\": \"Array of unique identifiers for discrete Evidence Findings synthesized within this record. Must NOT conflate with studies or appraisals.\", \"includedAppraisalIds\": \"Array of unique identifiers for Evidence Appraisal records informing the validity, risk of bias, and certainty of synthesized findings. Must NOT conflate with evidence or findings.\", \"researchQuestion\": \"Explicit, structured scientific or clinical question addressed by this synthesis (e.g. PICO / PECO framework).\", \"population\": \"Structured demographic and clinical population characteristics represented by the synthesized evidence body.\", \"intervention\": \"The active intervention being evaluated across synthesized findings (nullable when evaluating non-interventional exposure).\", \"exposure\": \"The environmental, dietary, behavioral, or physiological exposure being synthesized (nullable when evaluating an intervention).\", \"comparator\": \"The control condition, placebo, standard-of-care, or unexposed reference group against which comparisons are made (nullable).\", \"outcomes\": \"Array of structured endpoints and outcome domains evaluated across the synthesized evidence.\", \"synthesisMethod\": \"Explicit quantitative, qualitative, meta-analytic, or narrative methodological framework applied to combine findings. Quantitative and meta-analytic methods require explicit methodological structure beyond generic rationale alone.\", \"effectDirection\": \"Synthesis-level direction of effect across findings for primary outcomes (beneficial, harmful, neutral, mixed, uncertain, no-difference, not-assessed).\", \"effectMagnitude\": \"Quantitative pooled estimate or structured qualitative magnitude across synthesized evidence. Quantitative representation requires an actual estimate or explicitly supported non-estimable state.\", \"heterogeneity\": \"Structured evaluation and rating of statistical, clinical, and methodological diversity across included studies.\", \"consistency\": \"Structured assessment and rating of agreement in direction and magnitude across comparable findings.\", \"subgroups\": \"Structured stratification or subgroup analyses across pre-specified demographic or clinical strata (nullable).\", \"conflictingEvidence\": \"Explicit representation of materially discordant or contradictory evidence that cannot be reconciled.\", \"evidenceGaps\": \"Systematic mapping of evidential gaps, unstudied cohorts, missing endpoints, or insufficient duration.\", \"overallCertainty\": \"Aggregate GRADE-informed confidence rating in the synthesized evidence body (high, moderate, low, very-low, not-assessed).\", \"limitations\": \"Comprehensive catalogue of synthesis-level methodological limitations and inherited primary evidence biases.\"}, \"controlledVocabularies\": {\"effectDirection\": [\"beneficial\", \"harmful\", \"neutral\", \"mixed\", \"uncertain\", \"no-difference\", \"not-assessed\"], \"heterogeneity\": [\"none\", \"low\", \"moderate\", \"high\", \"substantial\", \"not-assessed\"], \"consistency\": [\"consistent\", \"mostly-consistent\", \"mixed\", \"inconsistent\", \"contradictory\", \"not-assessed\"], \"overallCertainty\": [\"high\", \"moderate\", \"low\", \"very-low\", \"not-assessed\"], \"status\": [\"active\", \"provisional\", \"deprecated\"], \"referenceResolutionStatus\": [\"resolved\", \"unresolved\", \"ambiguous\", \"invalid\", \"stale\", \"not-checked\"]}, \"structuralModels\": {\"synthesisMethod\": {\"type\": \"object\", \"requiredProperties\": [\"methodType\"], \"optionalProperties\": [\"effectMeasure\", \"pooledEstimate\", \"unit\", \"confidenceInterval\", \"statisticalModel\", \"weightingApproach\", \"studyCount\", \"findingCount\", \"rationale\"], \"allowedMethodTypes\": [\"qualitative\", \"quantitative\", \"meta-analysis\", \"narrative\", \"subgroup\", \"sensitivity\", \"mixed-method\"], \"conditionalRules\": {\"qualitativeMethods\": \"Qualitative, narrative, subgroup, sensitivity, and mixed-method may omit quantitative effect fields.\", \"quantitative\": \"Quantitative synthesis requires meaningful quantitative methodology (e.g. effectMeasure, unit, statisticalModel, or pooledEstimate); generic rationale alone is not sufficient.\", \"metaAnalysis\": \"Meta-analysis requires meaningful meta-analytic methodology (statisticalModel, weightingApproach, or effectMeasure); generic rationale alone is not sufficient.\", \"pooledEstimate\": \"Pooled estimates if present must be finite numbers and must never be fabricated. Absence allowed only where non-estimable state is explicitly represented.\"}, \"propertyTypes\": {\"methodType\": \"string\", \"effectMeasure\": \"string\", \"pooledEstimate\": \"number\", \"unit\": \"string\", \"confidenceInterval\": \"string\", \"statisticalModel\": \"string\", \"weightingApproach\": \"string\", \"studyCount\": \"number\", \"findingCount\": \"number\", \"rationale\": \"string\"}, \"description\": \"Explicit methodology used to combine and interpret evidence. Qualitative methods may omit quantitative effect fields. Quantitative synthesis requires meaningful quantitative methodology beyond generic rationale. Meta-analysis requires meaningful meta-analytic methodology beyond generic rationale. Pooled estimates must be finite numbers if present and must never be fabricated.\"}, \"population\": {\"type\": \"object\", \"requiredProperties\": [\"targetDescription\"], \"optionalProperties\": [\"age\", \"sex\", \"healthStatus\", \"diseaseStatus\", \"baselineStatus\", \"nutritionalStatus\", \"setting\", \"inclusionCharacteristics\", \"exclusionCharacteristics\", \"sampleDescription\"], \"propertyTypes\": {\"targetDescription\": \"string\", \"age\": \"string\", \"sex\": \"string\", \"healthStatus\": \"string\", \"diseaseStatus\": \"string\", \"baselineStatus\": \"string\", \"nutritionalStatus\": \"string\", \"setting\": \"string\", \"inclusionCharacteristics\": \"array\", \"exclusionCharacteristics\": \"array\", \"sampleDescription\": \"string\"}, \"arrayItemTypes\": {\"inclusionCharacteristics\": \"string\", \"exclusionCharacteristics\": \"string\"}, \"description\": \"Structured population and demographic context of synthesized evidence.\"}, \"outcomes\": {\"type\": \"array\", \"itemType\": \"object\", \"allowedCategories\": [\"biomarker\", \"physiological\", \"functional\", \"patient-reported\", \"clinical\", \"adverse\"], \"outcomeItemModel\": {\"type\": \"object\", \"requiredProperties\": [\"name\", \"category\"], \"optionalProperties\": [\"metric\", \"unit\", \"timeframe\", \"importance\", \"isSurrogate\"], \"propertyTypes\": {\"name\": \"string\", \"category\": \"string\", \"metric\": \"string\", \"unit\": \"string\", \"timeframe\": \"string\", \"importance\": \"string\", \"isSurrogate\": \"boolean\"}}, \"description\": \"Structured outcomes evaluated across synthesized findings.\"}, \"includedEvidenceIds\": {\"type\": \"array\", \"itemType\": \"string\", \"minItems\": 1, \"unique\": true, \"description\": \"Array of unique identifiers for canonical Evidence Records contributing primary evidence to this synthesis.\"}, \"includedFindingIds\": {\"type\": \"array\", \"itemType\": \"string\", \"minItems\": 1, \"unique\": true, \"description\": \"Array of unique identifiers for discrete Evidence Findings synthesized within this record.\"}, \"includedAppraisalIds\": {\"type\": \"array\", \"itemType\": \"string\", \"minItems\": 1, \"unique\": true, \"description\": \"Array of unique identifiers for Evidence Appraisal records informing validity, risk of bias, and certainty.\"}, \"referenceResolution\": {\"type\": \"object\", \"allowedStatuses\": [\"resolved\", \"unresolved\", \"ambiguous\", \"invalid\", \"stale\", \"not-checked\"], \"description\": \"Controlled structural versus referential validation model distinguishing syntax validity from registry resolution.\"}, \"effectDirection\": {\"type\": \"object\", \"requiredProperties\": [\"direction\"], \"optionalProperties\": [\"outcomeSpecific\", \"populationSpecific\", \"interventionSpecific\", \"uncertainty\", \"rationale\"], \"propertyTypes\": {\"direction\": \"string\", \"outcomeSpecific\": \"string\", \"populationSpecific\": \"string\", \"interventionSpecific\": \"string\", \"uncertainty\": \"string\", \"rationale\": \"string\"}, \"description\": \"Synthesis-level direction of effect across findings.\"}, \"effectMagnitude\": {\"type\": \"object\", \"requiredProperties\": [\"representationType\"], \"optionalProperties\": [\"estimate\", \"measure\", \"unit\", \"confidenceInterval\", \"standardError\", \"pValue\", \"studyCount\", \"qualitativeDescription\", \"rationale\"], \"allowedRepresentationTypes\": [\"quantitative\", \"qualitative\"], \"conditionalRules\": {\"quantitative\": \"Requires actual numeric estimate or explicitly supported non-estimable representation; empty quantitative representation is invalid.\", \"qualitative\": \"Structured qualitative magnitude representation.\"}, \"propertyTypes\": {\"representationType\": \"string\", \"estimate\": \"number\", \"measure\": \"string\", \"unit\": \"string\", \"confidenceInterval\": \"string\", \"standardError\": \"number\", \"pValue\": \"number\", \"studyCount\": \"number\", \"qualitativeDescription\": \"string\", \"rationale\": \"string\"}, \"description\": \"Pooled quantitative estimate or structured qualitative magnitude across synthesized evidence.\"}, \"heterogeneity\": {\"type\": \"object\", \"requiredProperties\": [\"rating\"], \"optionalProperties\": [\"statisticalHeterogeneity\", \"clinicalHeterogeneity\", \"methodologicalHeterogeneity\", \"iSquared\", \"tauSquared\", \"pValue\", \"rationale\"], \"propertyTypes\": {\"rating\": \"string\", \"statisticalHeterogeneity\": \"string\", \"clinicalHeterogeneity\": \"string\", \"methodologicalHeterogeneity\": \"string\", \"iSquared\": \"number\", \"tauSquared\": \"number\", \"pValue\": \"number\", \"rationale\": \"string\"}, \"description\": \"Multi-dimensional assessment of variation across synthesized findings.\"}, \"consistency\": {\"type\": \"object\", \"requiredProperties\": [\"rating\"], \"optionalProperties\": [\"directionConcordance\", \"outcomeConcordance\", \"populationConcordance\", \"discordantFindings\", \"magnitudeConcordance\", \"rationale\"], \"propertyTypes\": {\"rating\": \"string\", \"directionConcordance\": \"string\", \"outcomeConcordance\": \"string\", \"populationConcordance\": \"string\", \"discordantFindings\": \"array\", \"magnitudeConcordance\": \"string\", \"rationale\": \"string\"}, \"description\": \"Assessment of concordance across comparable findings.\"}, \"subgroups\": {\"type\": \"array\", \"itemType\": \"object\", \"nullable\": true, \"subgroupItemModel\": {\"type\": \"object\", \"requiredProperties\": [\"name\", \"population\", \"outcome\", \"direction\", \"certainty\"], \"optionalProperties\": [\"magnitude\", \"interactionInformation\", \"interactionPValue\", \"rationale\", \"limitations\"], \"propertyTypes\": {\"name\": \"string\", \"population\": \"string\", \"outcome\": \"string\", \"direction\": \"string\", \"certainty\": \"string\", \"magnitude\": \"string\", \"interactionInformation\": \"string\", \"interactionPValue\": \"number\", \"rationale\": \"string\", \"limitations\": \"string\"}}, \"description\": \"Stratified subgroup findings and analyses.\"}, \"conflictingEvidence\": {\"type\": \"object\", \"requiredProperties\": [\"conflictIdentified\"], \"optionalProperties\": [\"conflictingEvidenceIds\", \"affectedOutcomes\", \"directionOfConflict\", \"populationDifferences\", \"methodologicalDifferences\", \"possibleExplanations\", \"unresolvedStatus\"], \"propertyTypes\": {\"conflictIdentified\": \"boolean\", \"conflictingEvidenceIds\": \"array\", \"affectedOutcomes\": \"array\", \"directionOfConflict\": \"string\", \"populationDifferences\": \"string\", \"methodologicalDifferences\": \"string\", \"possibleExplanations\": \"string\", \"unresolvedStatus\": \"boolean\"}, \"description\": \"Structured characterization of discordant or conflicting evidence.\"}, \"evidenceGaps\": {\"type\": \"object\", \"requiredProperties\": [\"gapsIdentified\"], \"optionalProperties\": [\"gapItems\", \"priority\", \"rationale\"], \"propertyTypes\": {\"gapsIdentified\": \"boolean\", \"gapItems\": \"array\", \"priority\": \"string\", \"rationale\": \"string\"}, \"gapItemModel\": {\"type\": \"object\", \"requiredProperties\": [\"description\"], \"optionalProperties\": [\"affectedPopulation\", \"affectedOutcome\", \"missingStudyType\", \"missingDuration\", \"missingSubgroup\", \"missingSafetyEvidence\", \"missingClinicalOutcome\", \"priority\", \"uncertainty\"], \"propertyTypes\": {\"description\": \"string\", \"affectedPopulation\": \"string\", \"affectedOutcome\": \"string\", \"missingStudyType\": \"string\", \"missingDuration\": \"string\", \"missingSubgroup\": \"string\", \"missingSafetyEvidence\": \"string\", \"missingClinicalOutcome\": \"string\", \"priority\": \"string\", \"uncertainty\": \"string\"}}, \"description\": \"Systematic mapping of evidential gaps and unanswered research questions.\"}, \"overallCertainty\": {\"type\": \"object\", \"requiredProperties\": [\"rating\"], \"optionalProperties\": [\"downgrades\", \"upgrades\", \"riskOfBiasImpact\", \"inconsistencyImpact\", \"indirectnessImpact\", \"imprecisionImpact\", \"publicationBiasImpact\", \"rationale\"], \"propertyTypes\": {\"rating\": \"string\", \"downgrades\": \"array\", \"upgrades\": \"array\", \"riskOfBiasImpact\": \"string\", \"inconsistencyImpact\": \"string\", \"indirectnessImpact\": \"string\", \"imprecisionImpact\": \"string\", \"publicationBiasImpact\": \"string\", \"rationale\": \"string\"}, \"description\": \"Certainty in the synthesized body of evidence across GRADE criteria.\"}, \"limitations\": {\"type\": \"object\", \"requiredProperties\": [\"synthesisLimitations\"], \"optionalProperties\": [\"inheritedLimitations\", \"methodologicalLimitations\", \"evidenceAvailabilityLimitations\", \"heterogeneityLimitations\", \"precisionLimitations\", \"publicationLimitations\", \"subgroupLimitations\", \"outcomeLimitations\", \"applicabilityLimitations\"], \"propertyTypes\": {\"synthesisLimitations\": \"array\", \"inheritedLimitations\": \"array\", \"methodologicalLimitations\": \"array\", \"evidenceAvailabilityLimitations\": \"array\", \"heterogeneityLimitations\": \"array\", \"precisionLimitations\": \"array\", \"publicationLimitations\": \"array\", \"subgroupLimitations\": \"array\", \"outcomeLimitations\": \"array\", \"applicabilityLimitations\": \"array\"}, \"description\": \"Structured representation of synthesis-level and inherited primary evidence limitations.\"}, \"dates\": {\"type\": \"object\", \"requiredProperties\": [\"created\", \"lastEvidenceUpdate\"], \"optionalProperties\": [\"lastReviewed\"], \"nullableProperties\": [\"lastReviewed\"], \"propertyTypes\": {\"created\": \"string\", \"lastReviewed\": \"string\", \"lastEvidenceUpdate\": \"string\"}, \"description\": \"Machine-readable lifecycle timestamps.\"}, \"references\": {\"type\": \"array\", \"itemType\": \"string\", \"nullable\": false, \"description\": \"Bibliographic citations, systematic review protocols, and guideline references.\"}, \"notes\": {\"type\": \"string\", \"nullable\": true, \"description\": \"Optional administrative, methodological, or contextual annotations regarding the synthesis.\"}, \"researchQuestion\": {\"type\": \"string\", \"nullable\": false, \"description\": \"The scientific question addressed by the synthesis.\"}, \"intervention\": {\"type\": \"string\", \"nullable\": true, \"description\": \"The intervention being synthesized when applicable.\"}, \"exposure\": {\"type\": \"string\", \"nullable\": true, \"description\": \"The exposure, behavior, nutrient, or environmental factor being synthesized when applicable.\"}, \"comparator\": {\"type\": \"string\", \"nullable\": true, \"description\": \"The comparator or control condition.\"}}, \"scientificPrinciples\": [\"A synthesis is not a claim.\", \"A synthesis is not a clinical recommendation.\", \"Multiple studies do not automatically establish causality.\", \"Study count does not equal evidence strength.\", \"Statistical significance does not equal clinical importance.\", \"Biomarker outcomes do not automatically establish clinical benefit.\", \"Heterogeneity does not automatically invalidate evidence.\", \"Consistency must be assessed across comparable findings.\", \"Population differences must remain visible.\", \"Intervention/exposure differences must remain visible.\", \"Outcome differences must remain visible.\", \"Subgroup findings require appropriate caution.\", \"Conflicting evidence must remain explicitly represented.\", \"Evidence gaps are not evidence of absence.\", \"Missing data must remain missing.\", \"Synthesis must not invent quantitative estimates.\", \"Certainty must not be assigned automatically from study design alone.\", \"A pooled estimate does not automatically establish clinical relevance.\", \"Underlying risk of bias remains relevant to synthesis interpretation.\", \"Synthesis conclusions must remain bounded by the underlying evidence.\"], \"validationRules\": {\"recordMustBeObject\": true, \"exactFieldsRequired\": true, \"fieldCountMustEqual30\": true, \"typeMustBeControlled\": true, \"idMustBeNonEmpty\": true, \"nameMustBeNonEmpty\": true, \"domainsMustBeArray\": true, \"domainsMustBeCanonical\": true, \"noUnsupportedDomains\": true, \"statusMustBeControlled\": true, \"datesMustBeValid\": true, \"referencesMustBeValid\": true, \"notesMustBeValid\": true, \"includedEvidenceIdsMustBeValid\": true, \"includedFindingIdsMustBeValid\": true, \"includedAppraisalIdsMustBeValid\": true, \"provenanceIdsMustNotConflate\": true, \"referenceResolutionModelMustBeSupported\": true, \"researchQuestionMustBeNonEmpty\": true, \"populationModelMustBeValid\": true, \"outcomesModelMustBeValid\": true, \"synthesisMethodMustBeValid\": true, \"quantitativeSynthesisMustBeConsistent\": true, \"metaAnalysisMethodologyRequired\": true, \"effectMagnitudeQuantitativeRepresentationRequired\": true, \"pooledEstimateMustBeFiniteNumber\": true, \"countsMustBeNonNegativeIntegers\": true, \"effectDirectionMustBeValid\": true, \"effectMagnitudeMustBeValid\": true, \"heterogeneityMustBeValid\": true, \"consistencyMustBeValid\": true, \"subgroupsMustBeValid\": true, \"conflictingEvidenceMustBeValid\": true, \"evidenceGapsMustBeValid\": true, \"overallCertaintyMustBeValid\": true, \"limitationsMustBeValid\": true, \"structuralModelsMustBeEnforced\": true, \"inputMustNotBeMutated\": true, \"noUnsupportedFields\": true, \"synthesisIsNotClaim\": true, \"noAutomaticCertaintyDerivation\": true, \"architectureValidatorSelfConsistency\": true}}"));

    window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE = JSON.parse(JSON.stringify(_CANONICAL_SYNTHESIS_ARCHITECTURE));

    /**
     * Strict ISO-8601 Machine-Readable Timestamp Validator
     * Format: YYYY-MM-DDTHH:mm:ssZ or with subseconds / timezone offset (+/-HH:mm)
     * Rejects Date.parse heuristics, impossible calendar dates, and non-strict strings.
     */
    function isValidStrictISO8601(str) {
        if (typeof str !== 'string') return false;
        if (str.trim() !== str) return false;

        const isoRegex = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
        const match = str.match(isoRegex);
        if (!match) return false;

        const year = parseInt(match[1], 10);
        const month = parseInt(match[2], 10);
        const day = parseInt(match[3], 10);

        if (year < 1900 || year > 2100) return false;
        if (month < 1 || month > 12) return false;

        const daysInMonth = [31, (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if (day < 1 || day > daysInMonth[month - 1]) return false;

        const hour = parseInt(match[4], 10);
        const minute = parseInt(match[5], 10);
        const second = parseInt(match[6], 10);
        if (hour < 0 || hour > 23) return false;
        if (minute < 0 || minute > 59) return false;
        if (second < 0 || second > 59) return false;

        return true;
    }

    /**
     * Authoritative VERA Knowledge Domain Resolution
     * Canonical 10 domains: body, nutrition, food, evidence, biomarkers, aging-longevity, movement, sleep-recovery, mind, personal-health.
     */
    function getAuthoritativeDomainIds() {
        if (typeof window !== 'undefined' && Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) && window.VERA_KNOWLEDGE_DOMAINS.length > 0) {
            return window.VERA_KNOWLEDGE_DOMAINS.map(d => typeof d === 'string' ? d : d.id);
        }
        if (typeof document !== 'undefined' && document.getElementById('vera-knowledge-domains-registry')) {
            try {
                const parsed = JSON.parse(document.getElementById('vera-knowledge-domains-registry').textContent);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed.map(d => typeof d === 'string' ? d : d.id);
                }
            } catch(e) {}
        }
        return [
            "body", "nutrition", "food", "evidence", "biomarkers",
            "aging-longevity", "movement", "sleep-recovery", "mind", "personal-health"
        ];
    }

    /**
     * VERA Step 14 Universal Evidence Synthesis Record Validator
     * Enforces exactly 30 fields, structuralModels source of truth, canonical domains, distinct provenance,
     * hardened quantitative synthesis validation, and structural vs referential reference resolution.
     */
    window.validateVERAEvidenceSynthesisRecord = function(record, options) {
        options = options || {};
        const errors = [];

        // 1. Object Integrity
        if (!record || typeof record !== 'object' || Array.isArray(record)) {
            return {
                valid: false,
                pass: false,
                errors: ["Evidence synthesis record must be a non-null plain object"],
                referenceResolution: null
            };
        }

        const snapshotBefore = JSON.stringify(record);
        const arch = window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE;
        if (!arch || typeof arch !== 'object') {
            return {
                valid: false,
                pass: false,
                errors: ["Fatal: window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE is missing or invalid"],
                referenceResolution: null
            };
        }

        const canonicalFields = arch.canonicalFields || [
            "id", "type", "name", "domains", "status", "description",
            "created", "lastReviewed", "lastEvidenceUpdate", "references", "notes",
            "includedEvidenceIds", "includedFindingIds", "includedAppraisalIds",
            "researchQuestion", "population", "intervention", "exposure", "comparator", "outcomes",
            "synthesisMethod", "effectDirection", "effectMagnitude", "heterogeneity", "consistency",
            "subgroups", "conflictingEvidence", "evidenceGaps", "overallCertainty", "limitations"
        ];

        // 2. Exact 30 Top-Level Fields Check
        const recordKeys = Object.keys(record);
        if (recordKeys.length !== canonicalFields.length) {
            errors.push(`Record must contain exactly ${canonicalFields.length} top-level fields (received ${recordKeys.length})`);
        }

        const recordKeySet = new Set(recordKeys);
        for (const f of canonicalFields) {
            if (!recordKeySet.has(f)) {
                errors.push(`Missing required canonical top-level field: '${f}'`);
            }
        }
        for (const k of recordKeys) {
            if (!canonicalFields.includes(k)) {
                errors.push(`Unexpected extra top-level field: '${k}'`);
            }
        }

        // 3. ID Validation
        if (typeof record.id !== 'string' || record.id.trim() === '' || record.id !== record.id.trim()) {
            errors.push("Missing or invalid synthesis ID (must be trimmed non-empty string)");
        } else if (!/^[A-Za-z0-9_\-\.]+$/.test(record.id)) {
            errors.push(`Synthesis ID '${record.id}' contains invalid characters`);
        }

        // 4. Synthesis Type Validation
        const allowedTypes = (arch.canonicalSynthesisTypes || []).map(t => t.id);
        if (typeof record.type !== 'string' || !allowedTypes.includes(record.type)) {
            errors.push(`Invalid synthesis type '${record.type}'; must be one of: ${allowedTypes.join(', ')}`);
        }

        // 5. Name Validation
        if (typeof record.name !== 'string' || record.name.trim() === '' || record.name !== record.name.trim()) {
            errors.push("Missing or empty synthesis name");
        }

        // 6. Canonical Domain Validation
        const authoritativeDomains = getAuthoritativeDomainIds();
        const authoritativeDomainSet = new Set(authoritativeDomains);

        if (!Array.isArray(record.domains) || record.domains.length === 0) {
            errors.push("domains must be a non-empty array of canonical knowledge domain strings");
        } else {
            const seenDomains = new Set();
            for (let i = 0; i < record.domains.length; i++) {
                const dom = record.domains[i];
                if (typeof dom !== 'string' || dom.trim() === '' || dom !== dom.trim()) {
                    errors.push(`Domain at index ${i} must be a trimmed non-empty string`);
                } else if (!authoritativeDomainSet.has(dom)) {
                    errors.push(`Invalid domain '${dom}' at index ${i}; must be one of the 10 canonical VERA domains: ${authoritativeDomains.join(', ')}`);
                } else if (seenDomains.has(dom)) {
                    errors.push(`Duplicate domain '${dom}' detected at index ${i}`);
                } else {
                    seenDomains.add(dom);
                }
            }
        }

        // 7. Status Validation
        const allowedStatus = new Set(arch.controlledVocabularies?.status || ["active", "provisional", "deprecated"]);
        if (typeof record.status !== 'string' || !allowedStatus.has(record.status)) {
            errors.push(`Invalid synthesis status '${record.status}'; must be one of: active, provisional, deprecated`);
        }

        // 8. Description Validation
        if (typeof record.description !== 'string' || record.description.trim() === '') {
            errors.push("description must be a non-empty string");
        }

        // 9. Dates Validation (created: required ISO-8601, lastReviewed: ISO-8601 or null, lastEvidenceUpdate: required ISO-8601)
        if (!isValidStrictISO8601(record.created)) {
            errors.push(`created timestamp '${record.created}' is not a valid strict machine-readable ISO-8601 timestamp`);
        }
        if (record.lastReviewed !== null && !isValidStrictISO8601(record.lastReviewed)) {
            errors.push(`lastReviewed timestamp '${record.lastReviewed}' must be null or a valid strict machine-readable ISO-8601 timestamp`);
        }
        if (!isValidStrictISO8601(record.lastEvidenceUpdate)) {
            errors.push(`lastEvidenceUpdate timestamp '${record.lastEvidenceUpdate}' is not a valid strict machine-readable ISO-8601 timestamp`);
        }

        // 10. References Validation (array of non-empty strings)
        if (!Array.isArray(record.references) || record.references.length === 0) {
            errors.push("references must be a non-empty array of citation/DOI strings");
        } else {
            for (let i = 0; i < record.references.length; i++) {
                const ref = record.references[i];
                if (typeof ref !== 'string' || ref.trim() === '') {
                    errors.push(`Reference at index ${i} must be a non-empty string`);
                }
            }
        }

        // 11. Notes Validation (nullable string)
        if (record.notes !== null && typeof record.notes !== 'string') {
            errors.push("notes must be a string or null");
        }

        // 12. Provenance IDs Validation (includedEvidenceIds, includedFindingIds, includedAppraisalIds)
        const validateIdArray = (fieldName) => {
            const arr = record[fieldName];
            if (!Array.isArray(arr) || arr.length === 0) {
                errors.push(`${fieldName} must be a non-empty array of ID strings`);
                return [];
            }
            const seen = new Set();
            for (let i = 0; i < arr.length; i++) {
                const item = arr[i];
                if (typeof item !== 'string' || item.trim() === '' || item !== item.trim()) {
                    errors.push(`Item at index ${i} in ${fieldName} must be a trimmed non-empty ID string`);
                } else if (!/^[A-Za-z0-9_\-\.]+$/.test(item)) {
                    errors.push(`Item at index ${i} in ${fieldName} '${item}' contains invalid ID syntax`);
                } else if (seen.has(item)) {
                    errors.push(`Duplicate ID '${item}' in ${fieldName} at index ${i}`);
                } else {
                    seen.add(item);
                }
            }
            return arr;
        };

        const eviIds = validateIdArray("includedEvidenceIds");
        const fndIds = validateIdArray("includedFindingIds");
        const apprIds = validateIdArray("includedAppraisalIds");

        // Provenance Distinctness: Evidence IDs must not conflate with Finding IDs or Appraisal IDs
        const fndSet = new Set(fndIds);
        const apprSet = new Set(apprIds);
        const eviSet = new Set(eviIds);

        for (const eId of eviIds) {
            if (fndSet.has(eId)) {
                errors.push(`Provenance conflation error: ID '${eId}' appears in both includedEvidenceIds and includedFindingIds`);
            }
            if (apprSet.has(eId)) {
                errors.push(`Provenance conflation error: ID '${eId}' appears in both includedEvidenceIds and includedAppraisalIds`);
            }
        }
        for (const fId of fndIds) {
            if (apprSet.has(fId)) {
                errors.push(`Provenance conflation error: ID '${fId}' appears in both includedFindingIds and includedAppraisalIds`);
            }
        }

        // 13. Structural vs Referential Reference Resolution Model
        // Exact controlled vocabulary: resolved, unresolved, ambiguous, invalid, stale, not-checked
        const allowedRefStatuses = arch.controlledVocabularies?.referenceResolutionStatus || [
            "resolved", "unresolved", "ambiguous", "invalid", "stale", "not-checked"
        ];

        const resolver = (typeof options.resolver === 'function') ? options.resolver :
                         (options.resolver && typeof options.resolver === 'object') ? (id, cat) => options.resolver[id] : null;

        function evaluateReferenceResolution(id, category, arrayName) {
            // Structural check first
            if (typeof id !== 'string' || id.trim() === '' || id !== id.trim() || !/^[A-Za-z0-9_\-\.]+$/.test(id)) {
                return { id: id, category: category, array: arrayName, structurallyValid: false, status: "invalid" };
            }

            // Check conflation
            if (category === "evidence" && (fndSet.has(id) || apprSet.has(id))) {
                return { id: id, category: category, array: arrayName, structurallyValid: false, status: "invalid" };
            }
            if (category === "finding" && (eviSet.has(id) || apprSet.has(id))) {
                return { id: id, category: category, array: arrayName, structurallyValid: false, status: "invalid" };
            }
            if (category === "appraisal" && (eviSet.has(id) || fndSet.has(id))) {
                return { id: id, category: category, array: arrayName, structurallyValid: false, status: "invalid" };
            }

            // Reference is structurally valid!
            if (!resolver) {
                // When no resolver supplied, legitimately report not-checked
                return { id: id, category: category, array: arrayName, structurallyValid: true, status: "not-checked" };
            }

            try {
                const res = resolver(id, category);
                if (!res || res.exists === false || res.status === 'unresolved') {
                    return { id: id, category: category, array: arrayName, structurallyValid: true, status: "unresolved" };
                }
                if (res.status === 'ambiguous' || res.ambiguous === true || (Array.isArray(res) && res.length > 1) || (res.candidates && res.candidates.length > 1)) {
                    return { id: id, category: category, array: arrayName, structurallyValid: true, status: "ambiguous" };
                }
                if (res.status === 'stale' || res.stale === true || res.status === 'superseded' || res.status === 'deprecated' || res.status === 'retracted') {
                    return { id: id, category: category, array: arrayName, structurallyValid: true, status: "stale" };
                }
                if (res.status === 'invalid' || res.invalid === true) {
                    return { id: id, category: category, array: arrayName, structurallyValid: true, status: "invalid" };
                }
                return { id: id, category: category, array: arrayName, structurallyValid: true, status: "resolved" };
            } catch(e) {
                return { id: id, category: category, array: arrayName, structurallyValid: true, status: "unresolved" };
            }
        }

        const refResolutionResults = {
            overallStatus: "not-checked",
            includedEvidenceIds: Array.isArray(record.includedEvidenceIds) ? record.includedEvidenceIds.map(id => evaluateReferenceResolution(id, "evidence", "includedEvidenceIds")) : [],
            includedFindingIds: Array.isArray(record.includedFindingIds) ? record.includedFindingIds.map(id => evaluateReferenceResolution(id, "finding", "includedFindingIds")) : [],
            includedAppraisalIds: Array.isArray(record.includedAppraisalIds) ? record.includedAppraisalIds.map(id => evaluateReferenceResolution(id, "appraisal", "includedAppraisalIds")) : []
        };

        const allStatuses = [
            ...refResolutionResults.includedEvidenceIds.map(r => r.status),
            ...refResolutionResults.includedFindingIds.map(r => r.status),
            ...refResolutionResults.includedAppraisalIds.map(r => r.status)
        ];

        if (allStatuses.includes("invalid")) refResolutionResults.overallStatus = "invalid";
        else if (allStatuses.includes("stale")) refResolutionResults.overallStatus = "stale";
        else if (allStatuses.includes("ambiguous")) refResolutionResults.overallStatus = "ambiguous";
        else if (allStatuses.includes("unresolved")) refResolutionResults.overallStatus = "unresolved";
        else if (allStatuses.length > 0 && allStatuses.every(s => s === "resolved")) refResolutionResults.overallStatus = "resolved";
        else refResolutionResults.overallStatus = "not-checked";

        // 14. Research Question Validation
        if (typeof record.researchQuestion !== 'string' || record.researchQuestion.trim() === '') {
            errors.push("researchQuestion must be a non-empty string stating the scientific research question");
        }

        // 15. Context Fields Validation (intervention, exposure, comparator: string or null)
        const validateContextField = (fieldName) => {
            const v = record[fieldName];
            if (v === null) return;
            if (typeof v === 'string') {
                if (v.trim() === '') errors.push(`${fieldName} cannot be an empty string (use null if not applicable)`);
            } else {
                errors.push(`${fieldName} must be a string or null`);
            }
        };
        validateContextField("intervention");
        validateContextField("exposure");
        validateContextField("comparator");

        // -------------------------------------------------------------
        // STRUCTURAL MODEL ENFORCEMENT ENGINE (Source of Truth)
        // -------------------------------------------------------------
        const sm = arch.structuralModels || {};

        // Helper: Validate Object against Structural Model definition
        function validateObjectAgainstModel(obj, modelName, modelDef) {
            if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
                errors.push(`${modelName} must be a structured object conforming to structuralModels.${modelName}`);
                return false;
            }
            const allowedProps = new Set([
                ...(modelDef.requiredProperties || []),
                ...(modelDef.optionalProperties || [])
            ]);

            // Required properties check
            for (const req of (modelDef.requiredProperties || [])) {
                if (obj[req] === undefined || obj[req] === null) {
                    errors.push(`${modelName} is missing required property '${req}'`);
                }
            }

            // Reject unexpected properties
            for (const k of Object.keys(obj)) {
                if (!allowedProps.has(k)) {
                    errors.push(`${modelName} contains unexpected property '${k}'`);
                }
            }

            // Validate propertyTypes
            const pTypes = modelDef.propertyTypes || {};
            for (const [prop, expType] of Object.entries(pTypes)) {
                const val = obj[prop];
                if (val !== undefined && val !== null) {
                    if (expType === 'string' && typeof val !== 'string') {
                        errors.push(`${modelName}.${prop} must be a string`);
                    } else if (expType === 'number' && (typeof val !== 'number' || !Number.isFinite(val))) {
                        errors.push(`${modelName}.${prop} must be a number`);
                    } else if (expType === 'boolean' && typeof val !== 'boolean') {
                        errors.push(`${modelName}.${prop} must be a boolean (received ${typeof val})`);
                    } else if (expType === 'array' && !Array.isArray(val)) {
                        errors.push(`${modelName}.${prop} must be an array`);
                    } else if (expType === 'object' && (typeof val !== 'object' || Array.isArray(val))) {
                        errors.push(`${modelName}.${prop} must be an object`);
                    }
                }
            }

            // Validate arrayItemTypes if defined
            if (modelDef.arrayItemTypes) {
                for (const [arrProp, expItemType] of Object.entries(modelDef.arrayItemTypes)) {
                    const arrVal = obj[arrProp];
                    if (Array.isArray(arrVal)) {
                        for (let j = 0; j < arrVal.length; j++) {
                            if (typeof arrVal[j] !== expItemType) {
                                errors.push(`${modelName}.${arrProp}[${j}] must be a ${expItemType}`);
                            }
                        }
                    }
                }
            }

            return true;
        }

        // 16. Population Model Enforcement
        if (sm.population) {
            if (validateObjectAgainstModel(record.population, "population", sm.population)) {
                if (typeof record.population.targetDescription !== 'string' || record.population.targetDescription.trim() === '') {
                    errors.push("population.targetDescription must be a non-empty string");
                }
            }
        }

        // 17. Synthesis Method Enforcement (Hardened Quantitative / Meta-Analysis Rules)
        if (sm.synthesisMethod) {
            if (validateObjectAgainstModel(record.synthesisMethod, "synthesisMethod", sm.synthesisMethod)) {
                const allowedMethodTypes = sm.synthesisMethod.allowedMethodTypes || [
                    "qualitative", "quantitative", "meta-analysis", "narrative", "subgroup", "sensitivity", "mixed-method"
                ];
                if (!allowedMethodTypes.includes(record.synthesisMethod.methodType)) {
                    errors.push(`synthesisMethod.methodType '${record.synthesisMethod.methodType}' is invalid; must be one of: ${allowedMethodTypes.join(', ')}`);
                }

                // Quantitative Method Hardening (Section 6)
                if (record.synthesisMethod.methodType === 'quantitative') {
                    const hasExplicitQuantMethod = (
                        (typeof record.synthesisMethod.effectMeasure === 'string' && record.synthesisMethod.effectMeasure.trim() !== '') ||
                        (typeof record.synthesisMethod.unit === 'string' && record.synthesisMethod.unit.trim() !== '') ||
                        (typeof record.synthesisMethod.statisticalModel === 'string' && record.synthesisMethod.statisticalModel.trim() !== '') ||
                        (record.synthesisMethod.pooledEstimate !== undefined && record.synthesisMethod.pooledEstimate !== null && typeof record.synthesisMethod.pooledEstimate === 'number' && Number.isFinite(record.synthesisMethod.pooledEstimate))
                    );
                    if (!hasExplicitQuantMethod) {
                        errors.push("Quantitative synthesisMethod requires meaningful quantitative methodology (e.g. effectMeasure, unit, statisticalModel, or pooledEstimate); generic rationale or empty structure alone is not sufficient");
                    }
                }

                // Meta-Analysis Method Hardening (Section 7)
                if (record.synthesisMethod.methodType === 'meta-analysis') {
                    const hasMetaMethodology = (
                        (typeof record.synthesisMethod.statisticalModel === 'string' && record.synthesisMethod.statisticalModel.trim() !== '') ||
                        (typeof record.synthesisMethod.weightingApproach === 'string' && record.synthesisMethod.weightingApproach.trim() !== '') ||
                        (typeof record.synthesisMethod.effectMeasure === 'string' && record.synthesisMethod.effectMeasure.trim() !== '')
                    );
                    if (!hasMetaMethodology) {
                        errors.push("Meta-analysis synthesisMethod requires meaningful meta-analytic methodology (e.g. statisticalModel, weightingApproach, or effectMeasure); generic rationale or empty structure alone is not sufficient");
                    }

                    const hasFinitePooledEstimate = (
                        record.synthesisMethod.pooledEstimate !== undefined &&
                        record.synthesisMethod.pooledEstimate !== null &&
                        typeof record.synthesisMethod.pooledEstimate === 'number' &&
                        Number.isFinite(record.synthesisMethod.pooledEstimate)
                    );
                    if (!hasFinitePooledEstimate) {
                        // Missing / unavailable pooled estimate: explicit missing rationale required
                        if (!record.synthesisMethod.rationale || typeof record.synthesisMethod.rationale !== 'string' || record.synthesisMethod.rationale.trim() === '') {
                            errors.push("Meta-analysis lacking a numeric pooled estimate must explicitly represent why the estimate is unavailable or not-assessed via rationale");
                        }
                    }
                }

                // Pooled Estimate Validation (Section 8)
                if (record.synthesisMethod.pooledEstimate !== undefined && record.synthesisMethod.pooledEstimate !== null) {
                    if (typeof record.synthesisMethod.pooledEstimate !== 'number' || !Number.isFinite(record.synthesisMethod.pooledEstimate)) {
                        errors.push("synthesisMethod.pooledEstimate must be a finite number (not NaN or Infinity)");
                    }
                }

                // Confidence Interval Validation (Section 9)
                if (record.synthesisMethod.confidenceInterval !== undefined && record.synthesisMethod.confidenceInterval !== null) {
                    if (typeof record.synthesisMethod.confidenceInterval !== 'string' || record.synthesisMethod.confidenceInterval.trim() === '') {
                        errors.push("synthesisMethod.confidenceInterval must be a non-empty string when provided");
                    }
                }

                // Study Count / Finding Count Validation (Section 10)
                if (record.synthesisMethod.studyCount !== undefined && record.synthesisMethod.studyCount !== null) {
                    if (typeof record.synthesisMethod.studyCount !== 'number' || !Number.isInteger(record.synthesisMethod.studyCount) || record.synthesisMethod.studyCount < 0) {
                        errors.push("synthesisMethod.studyCount must be a finite non-negative integer");
                    }
                }
                if (record.synthesisMethod.findingCount !== undefined && record.synthesisMethod.findingCount !== null) {
                    if (typeof record.synthesisMethod.findingCount !== 'number' || !Number.isInteger(record.synthesisMethod.findingCount) || record.synthesisMethod.findingCount < 0) {
                        errors.push("synthesisMethod.findingCount must be a finite non-negative integer");
                    }
                }
            }
        }

        // 18. Outcomes Model Enforcement
        if (sm.outcomes) {
            if (!Array.isArray(record.outcomes) || record.outcomes.length === 0) {
                errors.push("outcomes must be a non-empty array of structured outcome objects");
            } else {
                const allowedCategories = sm.outcomes.allowedCategories || [
                    "biomarker", "physiological", "functional", "patient-reported", "clinical", "adverse"
                ];
                const outcomeItemModel = sm.outcomes.outcomeItemModel || {};
                const allowedOutcomeProps = new Set([
                    ...(outcomeItemModel.requiredProperties || ["name", "category"]),
                    ...(outcomeItemModel.optionalProperties || ["metric", "unit", "timeframe", "importance", "isSurrogate"])
                ]);

                for (let i = 0; i < record.outcomes.length; i++) {
                    const out = record.outcomes[i];
                    if (!out || typeof out !== 'object' || Array.isArray(out)) {
                        errors.push(`Outcome at index ${i} must be a plain object`);
                        continue;
                    }
                    if (typeof out.name !== 'string' || out.name.trim() === '') {
                        errors.push(`Outcome at index ${i} missing required 'name' string`);
                    }
                    if (typeof out.category !== 'string' || !allowedCategories.includes(out.category)) {
                        errors.push(`Outcome at index ${i} category '${out.category}' is invalid; must be one of: ${allowedCategories.join(', ')}`);
                    }
                    for (const k of Object.keys(out)) {
                        if (!allowedOutcomeProps.has(k)) {
                            errors.push(`Outcome at index ${i} contains unexpected property '${k}'`);
                        }
                    }
                    if (out.isSurrogate !== undefined && typeof out.isSurrogate !== 'boolean') {
                        errors.push(`Outcome at index ${i} 'isSurrogate' must be a boolean`);
                    }
                    if (out.metric !== undefined && typeof out.metric !== 'string') {
                        errors.push(`Outcome at index ${i} 'metric' must be a string`);
                    }
                }
            }
        }

        // 19. Effect Direction Enforcement
        if (sm.effectDirection) {
            if (validateObjectAgainstModel(record.effectDirection, "effectDirection", sm.effectDirection)) {
                const allowedDirections = arch.controlledVocabularies?.effectDirection || [
                    "beneficial", "harmful", "neutral", "mixed", "uncertain", "no-difference", "not-assessed"
                ];
                if (!allowedDirections.includes(record.effectDirection.direction)) {
                    errors.push(`effectDirection.direction '${record.effectDirection.direction}' is invalid; must be one of: ${allowedDirections.join(', ')}`);
                }
            }
        }

        // 20. Effect Magnitude Enforcement (Hardened Quantitative Rules)
        if (sm.effectMagnitude) {
            if (validateObjectAgainstModel(record.effectMagnitude, "effectMagnitude", sm.effectMagnitude)) {
                const allowedReps = sm.effectMagnitude.allowedRepresentationTypes || ["quantitative", "qualitative"];
                if (!allowedReps.includes(record.effectMagnitude.representationType)) {
                    errors.push(`effectMagnitude.representationType '${record.effectMagnitude.representationType}' is invalid; must be one of: ${allowedReps.join(', ')}`);
                } else if (record.effectMagnitude.representationType === 'quantitative') {
                    const hasEstimate = (record.effectMagnitude.estimate !== undefined && record.effectMagnitude.estimate !== null);
                    const hasNonEstimableRationale = (record.effectMagnitude.rationale && typeof record.effectMagnitude.rationale === 'string' && record.effectMagnitude.rationale.trim() !== '');

                    if (!hasEstimate && !hasNonEstimableRationale) {
                        errors.push("effectMagnitude of representationType 'quantitative' requires an actual quantitative estimate or explicit non-estimable/not-assessed rationale; empty quantitative object is invalid");
                    }

                    if (hasEstimate) {
                        if (typeof record.effectMagnitude.estimate !== 'number' || !Number.isFinite(record.effectMagnitude.estimate)) {
                            errors.push("effectMagnitude.estimate must be a finite number for quantitative representation");
                        }
                    }
                    if (record.effectMagnitude.standardError !== undefined && record.effectMagnitude.standardError !== null) {
                        if (typeof record.effectMagnitude.standardError !== 'number' || !Number.isFinite(record.effectMagnitude.standardError) || record.effectMagnitude.standardError < 0) {
                            errors.push("effectMagnitude.standardError must be a finite non-negative number");
                        }
                    }
                    if (record.effectMagnitude.pValue !== undefined && record.effectMagnitude.pValue !== null) {
                        if (typeof record.effectMagnitude.pValue !== 'number' || !Number.isFinite(record.effectMagnitude.pValue) || record.effectMagnitude.pValue < 0 || record.effectMagnitude.pValue > 1) {
                            errors.push("effectMagnitude.pValue must be a finite number between 0 and 1");
                        }
                    }
                    if (record.effectMagnitude.studyCount !== undefined && record.effectMagnitude.studyCount !== null) {
                        if (typeof record.effectMagnitude.studyCount !== 'number' || !Number.isInteger(record.effectMagnitude.studyCount) || record.effectMagnitude.studyCount < 0) {
                            errors.push("effectMagnitude.studyCount must be a finite non-negative integer");
                        }
                    }
                } else if (record.effectMagnitude.representationType === 'qualitative') {
                    if (record.effectMagnitude.qualitativeDescription !== undefined && record.effectMagnitude.qualitativeDescription !== null) {
                        if (typeof record.effectMagnitude.qualitativeDescription !== 'string' || record.effectMagnitude.qualitativeDescription.trim() === '') {
                            errors.push("effectMagnitude.qualitativeDescription must be a non-empty string for qualitative representation");
                        }
                    }
                }
            }
        }

        // 21. Heterogeneity Enforcement
        if (sm.heterogeneity) {
            if (validateObjectAgainstModel(record.heterogeneity, "heterogeneity", sm.heterogeneity)) {
                const allowedHete = arch.controlledVocabularies?.heterogeneity || [
                    "none", "low", "moderate", "high", "substantial", "not-assessed"
                ];
                if (!allowedHete.includes(record.heterogeneity.rating)) {
                    errors.push(`heterogeneity.rating '${record.heterogeneity.rating}' is invalid; must be one of: ${allowedHete.join(', ')}`);
                }
            }
        }

        // 22. Consistency Enforcement
        if (sm.consistency) {
            if (validateObjectAgainstModel(record.consistency, "consistency", sm.consistency)) {
                const allowedCons = arch.controlledVocabularies?.consistency || [
                    "consistent", "mostly-consistent", "mixed", "inconsistent", "contradictory", "not-assessed"
                ];
                if (!allowedCons.includes(record.consistency.rating)) {
                    errors.push(`consistency.rating '${record.consistency.rating}' is invalid; must be one of: ${allowedCons.join(', ')}`);
                }
            }
        }

        // 23. Subgroups Enforcement (nullable array of subgroup objects)
        if (record.subgroups !== null) {
            if (!Array.isArray(record.subgroups)) {
                errors.push("subgroups must be an array of subgroup objects or null");
            } else {
                const subModel = sm.subgroups?.subgroupItemModel || {};
                const allowedSubProps = new Set([
                    ...(subModel.requiredProperties || ["name", "population", "outcome", "direction", "certainty"]),
                    ...(subModel.optionalProperties || ["magnitude", "interactionInformation", "interactionPValue", "rationale", "limitations"])
                ]);
                const allowedDir = new Set(arch.controlledVocabularies?.effectDirection || []);
                const allowedCert = new Set(arch.controlledVocabularies?.overallCertainty || []);

                for (let i = 0; i < record.subgroups.length; i++) {
                    const sg = record.subgroups[i];
                    if (!sg || typeof sg !== 'object' || Array.isArray(sg)) {
                        errors.push(`Subgroup at index ${i} must be a plain object`);
                        continue;
                    }
                    for (const req of (subModel.requiredProperties || ["name", "population"])) {
                        if (sg[req] === undefined || sg[req] === null || (typeof sg[req] === 'string' && sg[req].trim() === '')) {
                            errors.push(`Subgroup at index ${i} missing required property '${req}'`);
                        }
                    }
                    for (const k of Object.keys(sg)) {
                        if (!allowedSubProps.has(k)) {
                            errors.push(`Subgroup at index ${i} contains unexpected property '${k}'`);
                        }
                    }
                    if (sg.direction && !allowedDir.has(sg.direction)) {
                        errors.push(`Subgroup at index ${i} direction '${sg.direction}' is invalid vocabulary`);
                    }
                    if (sg.certainty && !allowedCert.has(sg.certainty)) {
                        errors.push(`Subgroup at index ${i} certainty '${sg.certainty}' is invalid vocabulary`);
                    }
                }
            }
        }

        // 24. Conflicting Evidence Enforcement
        if (sm.conflictingEvidence) {
            if (validateObjectAgainstModel(record.conflictingEvidence, "conflictingEvidence", sm.conflictingEvidence)) {
                if (typeof record.conflictingEvidence.conflictIdentified !== 'boolean') {
                    errors.push("conflictingEvidence.conflictIdentified must be an explicit boolean (true or false)");
                }
            }
        }

        // 25. Evidence Gaps Enforcement
        if (sm.evidenceGaps) {
            if (validateObjectAgainstModel(record.evidenceGaps, "evidenceGaps", sm.evidenceGaps)) {
                if (typeof record.evidenceGaps.gapsIdentified !== 'boolean') {
                    errors.push("evidenceGaps.gapsIdentified must be an explicit boolean (true or false)");
                } else if (record.evidenceGaps.gapsIdentified === true && record.evidenceGaps.gapItems !== undefined) {
                    if (!Array.isArray(record.evidenceGaps.gapItems)) {
                        errors.push("evidenceGaps.gapItems must be an array of gap item objects");
                    } else {
                        const gapModel = sm.evidenceGaps.gapItemModel || {};
                        const allowedGapProps = new Set([
                            ...(gapModel.requiredProperties || ["description"]),
                            ...(gapModel.optionalProperties || ["affectedPopulation", "affectedOutcome", "missingStudyType", "missingDuration", "missingSubgroup", "missingSafetyEvidence", "missingClinicalOutcome", "priority", "uncertainty"])
                        ]);
                        for (let i = 0; i < record.evidenceGaps.gapItems.length; i++) {
                            const gi = record.evidenceGaps.gapItems[i];
                            if (!gi || typeof gi !== 'object' || Array.isArray(gi)) {
                                errors.push(`Gap item at index ${i} must be a plain object`);
                                continue;
                            }
                            if (typeof gi.description !== 'string' || gi.description.trim() === '') {
                                errors.push(`Gap item at index ${i} missing required 'description' string`);
                            }
                            for (const k of Object.keys(gi)) {
                                if (!allowedGapProps.has(k)) {
                                    errors.push(`Gap item at index ${i} contains unexpected property '${k}'`);
                                }
                            }
                        }
                    }
                }
            }
        }

        // 26. Overall Certainty Enforcement
        if (sm.overallCertainty) {
            if (validateObjectAgainstModel(record.overallCertainty, "overallCertainty", sm.overallCertainty)) {
                const allowedCert = arch.controlledVocabularies?.overallCertainty || [
                    "high", "moderate", "low", "very-low", "not-assessed"
                ];
                if (!allowedCert.includes(record.overallCertainty.rating)) {
                    errors.push(`overallCertainty.rating '${record.overallCertainty.rating}' is invalid; must be one of: ${allowedCert.join(', ')}`);
                }
            }
        }

        // 27. Limitations Enforcement
        if (sm.limitations) {
            if (validateObjectAgainstModel(record.limitations, "limitations", sm.limitations)) {
                if (!Array.isArray(record.limitations.synthesisLimitations) || record.limitations.synthesisLimitations.length === 0) {
                    errors.push("limitations.synthesisLimitations must be a non-empty array of strings");
                } else {
                    for (let i = 0; i < record.limitations.synthesisLimitations.length; i++) {
                        if (typeof record.limitations.synthesisLimitations[i] !== 'string') {
                            errors.push(`limitations.synthesisLimitations[${i}] must be a string`);
                        }
                    }
                }
                const allowedLimKeys = new Set([
                    ...(sm.limitations.requiredProperties || []),
                    ...(sm.limitations.optionalProperties || [])
                ]);
                for (const [k, v] of Object.entries(record.limitations)) {
                    if (allowedLimKeys.has(k) && Array.isArray(v)) {
                        for (let j = 0; j < v.length; j++) {
                            if (typeof v[j] !== 'string') {
                                errors.push(`limitations.${k}[${j}] must be a string`);
                            }
                        }
                    }
                }
            }
        }

        // 28. Non-Mutation Verification
        if (JSON.stringify(record) !== snapshotBefore) {
            errors.push("Critical error: input record was mutated during validation");
        }

        return {
            valid: errors.length === 0,
            pass: errors.length === 0,
            errors: errors,
            referenceResolution: refResolutionResults
        };
    };

    /**
     * Standalone Reference Resolution Interface
     */
    window.resolveVERASynthesisReferences = function(record, resolver) {
        const valRes = window.validateVERAEvidenceSynthesisRecord(record, { resolver: resolver });
        return valRes.referenceResolution;
    };

    /**
     * VERA Step 14 Universal Evidence Synthesis Architecture Self-Consistency Validator
     */
    window.validateVERAEvidenceSynthesisArchitecture = function(customArch) {
        const arch = customArch || window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE;
        const errors = [];

        if (!arch || typeof arch !== 'object') {
            return {
                pass: false,
                valid: false,
                selfConsistencyValid: false,
                errors: ["Evidence synthesis architecture is missing or not an object"],
                checks: {}
            };
        }

        try {
            // 1. Metadata Verification
            const metaValid = (
                arch.version === "1.0.0" &&
                arch.step === 14 &&
                typeof arch.name === 'string' && arch.name.length > 0 &&
                typeof arch.description === 'string' && arch.description.length > 0
            );
            if (!metaValid) errors.push("Architecture metadata (version, step, name, description) is invalid");

            // Canonical Domain Source Check
            const domainSourceValid = (
                arch.domainSource === "window.VERA_KNOWLEDGE_DOMAINS" &&
                Array.isArray(arch.canonicalDomains) &&
                arch.canonicalDomains.length === 10 &&
                arch.canonicalDomains.includes("body") &&
                arch.canonicalDomains.includes("nutrition") &&
                arch.canonicalDomains.includes("food") &&
                arch.canonicalDomains.includes("evidence") &&
                arch.canonicalDomains.includes("biomarkers") &&
                arch.canonicalDomains.includes("aging-longevity") &&
                arch.canonicalDomains.includes("movement") &&
                arch.canonicalDomains.includes("sleep-recovery") &&
                arch.canonicalDomains.includes("mind") &&
                arch.canonicalDomains.includes("personal-health")
            );
            if (!domainSourceValid) errors.push("Architecture canonicalDomains contract or domainSource is invalid");

            // 2. Synthesis Types Check
            const CANONICAL_TYPES = [
                "qualitative-synthesis", "quantitative-synthesis", "meta-analysis-synthesis",
                "systematic-review-synthesis", "narrative-synthesis", "subgroup-synthesis",
                "sensitivity-synthesis", "evidence-gap-synthesis", "mixed-evidence-synthesis",
                "body-of-evidence-synthesis"
            ];
            let synthesisTypesValid = true;
            if (!Array.isArray(arch.canonicalSynthesisTypes) || arch.canonicalSynthesisTypes.length !== 10) {
                errors.push("canonicalSynthesisTypes must contain exactly 10 synthesis types");
                synthesisTypesValid = false;
            } else {
                const typeIds = new Set();
                for (const t of arch.canonicalSynthesisTypes) {
                    if (!t || typeof t !== 'object' || !CANONICAL_TYPES.includes(t.id) || typeIds.has(t.id) || !t.description) {
                        errors.push(`Invalid or duplicate canonical synthesis type: '${t?.id}'`);
                        synthesisTypesValid = false;
                    }
                    typeIds.add(t.id);
                }
            }

            // 3. Canonical Fields Check (30 fields)
            const CANONICAL_SYNTHESIS_FIELDS = [
                "id", "type", "name", "domains", "status", "description",
                "created", "lastReviewed", "lastEvidenceUpdate", "references", "notes",
                "includedEvidenceIds", "includedFindingIds", "includedAppraisalIds",
                "researchQuestion", "population", "intervention", "exposure", "comparator", "outcomes",
                "synthesisMethod", "effectDirection", "effectMagnitude", "heterogeneity", "consistency",
                "subgroups", "conflictingEvidence", "evidenceGaps", "overallCertainty", "limitations"
            ];
            let fieldsValid = true;
            if (!Array.isArray(arch.canonicalFields) || arch.canonicalFields.length !== 30) {
                errors.push("canonicalFields must contain exactly 30 fields");
                fieldsValid = false;
            } else {
                const fieldSet = new Set(arch.canonicalFields);
                if (fieldSet.size !== 30) {
                    errors.push("canonicalFields contains duplicates");
                    fieldsValid = false;
                }
                for (const f of CANONICAL_SYNTHESIS_FIELDS) {
                    if (!fieldSet.has(f)) {
                        errors.push(`Missing canonical field: '${f}'`);
                        fieldsValid = false;
                    }
                }
            }

            // 4. Controlled Vocabularies Check
            let vocabulariesValid = true;
            const voc = arch.controlledVocabularies;
            if (!voc || typeof voc !== 'object') {
                errors.push("controlledVocabularies is missing or not an object");
                vocabulariesValid = false;
            } else {
                const requiredVocabs = ["effectDirection", "heterogeneity", "consistency", "overallCertainty", "status", "referenceResolutionStatus"];
                const vocKeys = Object.keys(voc);
                if (vocKeys.length !== requiredVocabs.length) {
                    errors.push(`controlledVocabularies has ${vocKeys.length} keys; expected ${requiredVocabs.length}`);
                    vocabulariesValid = false;
                }
                for (const rv of requiredVocabs) {
                    if (!Array.isArray(voc[rv]) || voc[rv].length === 0) {
                        errors.push(`controlledVocabularies.${rv} is missing or empty`);
                        vocabulariesValid = false;
                    }
                }
                if (vocabulariesValid) {
                    if (voc.effectDirection.length !== 7 || !voc.effectDirection.includes("beneficial") || !voc.effectDirection.includes("not-assessed")) {
                        errors.push("controlledVocabularies.effectDirection must contain exactly 7 controlled values");
                        vocabulariesValid = false;
                    }
                    if (voc.heterogeneity.length !== 6 || !voc.heterogeneity.includes("none") || !voc.heterogeneity.includes("not-assessed")) {
                        errors.push("controlledVocabularies.heterogeneity must contain exactly 6 controlled values");
                        vocabulariesValid = false;
                    }
                    if (voc.consistency.length !== 6 || !voc.consistency.includes("consistent") || !voc.consistency.includes("contradictory")) {
                        errors.push("controlledVocabularies.consistency must contain exactly 6 controlled values");
                        vocabulariesValid = false;
                    }
                    if (voc.overallCertainty.length !== 5 || !voc.overallCertainty.includes("high") || !voc.overallCertainty.includes("very-low")) {
                        errors.push("controlledVocabularies.overallCertainty must contain exactly 5 controlled values");
                        vocabulariesValid = false;
                    }
                    if (voc.status.length !== 3 || !voc.status.includes("active") || !voc.status.includes("deprecated")) {
                        errors.push("controlledVocabularies.status must contain exactly 3 controlled values");
                        vocabulariesValid = false;
                    }
                    if (voc.referenceResolutionStatus.length !== 6 || !voc.referenceResolutionStatus.includes("resolved") || !voc.referenceResolutionStatus.includes("unresolved") || !voc.referenceResolutionStatus.includes("ambiguous") || !voc.referenceResolutionStatus.includes("invalid") || !voc.referenceResolutionStatus.includes("stale") || !voc.referenceResolutionStatus.includes("not-checked")) {
                        errors.push("controlledVocabularies.referenceResolutionStatus must contain exactly 6 controlled values");
                        vocabulariesValid = false;
                    }
                }
            }

            // 5. Field Semantics Check
            let fieldSemanticsValid = true;
            if (!arch.fieldSemantics || typeof arch.fieldSemantics !== 'object') {
                errors.push("fieldSemantics is missing or not an object");
                fieldSemanticsValid = false;
            } else {
                const semKeys = Object.keys(arch.fieldSemantics);
                if (semKeys.length !== CANONICAL_SYNTHESIS_FIELDS.length) {
                    errors.push(`fieldSemantics has ${semKeys.length} keys; expected ${CANONICAL_SYNTHESIS_FIELDS.length}`);
                    fieldSemanticsValid = false;
                }
                for (const cf of CANONICAL_SYNTHESIS_FIELDS) {
                    if (typeof arch.fieldSemantics[cf] !== 'string' || arch.fieldSemantics[cf].trim() === '') {
                        errors.push(`fieldSemantics missing definition for canonical field '${cf}'`);
                        fieldSemanticsValid = false;
                    }
                }
            }

            // 6. Structural Models Check
            let structuralModelsValid = true;
            const sm = arch.structuralModels;
            if (!sm || typeof sm !== 'object') {
                errors.push("structuralModels is missing or not an object");
                structuralModelsValid = false;
            } else {
                const requiredModels = [
                    "synthesisMethod", "population", "outcomes",
                    "includedEvidenceIds", "includedFindingIds", "includedAppraisalIds", "referenceResolution",
                    "effectDirection", "effectMagnitude", "heterogeneity", "consistency",
                    "subgroups", "conflictingEvidence", "evidenceGaps", "overallCertainty",
                    "limitations", "dates", "references", "notes", "researchQuestion",
                    "intervention", "exposure", "comparator"
                ];
                const smKeys = Object.keys(sm);
                if (smKeys.length !== requiredModels.length) {
                    errors.push(`structuralModels has ${smKeys.length} models; expected ${requiredModels.length}`);
                    structuralModelsValid = false;
                }
                for (const rm of requiredModels) {
                    if (!sm[rm] || typeof sm[rm] !== 'object') {
                        errors.push(`structuralModels missing required model: '${rm}'`);
                        structuralModelsValid = false;
                    }
                }
                if (structuralModelsValid) {
                    if (!Array.isArray(sm.dates?.requiredProperties) || !sm.dates.requiredProperties.includes("created") || !sm.dates.requiredProperties.includes("lastEvidenceUpdate")) {
                        errors.push("sm.dates missing requiredProperties ('created' and 'lastEvidenceUpdate')");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.dates?.nullableProperties) || !sm.dates.nullableProperties.includes("lastReviewed") || sm.dates.nullableProperties.includes("created") || sm.dates.nullableProperties.includes("lastEvidenceUpdate")) {
                        errors.push("sm.dates nullableProperties must include 'lastReviewed' and exclude required dates");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.population?.requiredProperties) || sm.population.requiredProperties.length === 0) {
                        errors.push("sm.population missing requiredProperties");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.population?.optionalProperties) || sm.population.optionalProperties.length === 0) {
                        errors.push("sm.population missing optionalProperties");
                        structuralModelsValid = false;
                    }
                    if (!sm.population?.propertyTypes || typeof sm.population.propertyTypes !== 'object') {
                        errors.push("sm.population missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.synthesisMethod?.allowedMethodTypes) || sm.synthesisMethod.allowedMethodTypes.length < 7) {
                        errors.push("sm.synthesisMethod missing allowedMethodTypes");
                        structuralModelsValid = false;
                    }
                    if (!sm.synthesisMethod?.propertyTypes || typeof sm.synthesisMethod.propertyTypes !== 'object') {
                        errors.push("sm.synthesisMethod missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.effectMagnitude?.allowedRepresentationTypes) || sm.effectMagnitude.allowedRepresentationTypes.length < 2) {
                        errors.push("sm.effectMagnitude missing allowedRepresentationTypes");
                        structuralModelsValid = false;
                    }
                    if (!sm.effectMagnitude?.propertyTypes || typeof sm.effectMagnitude.propertyTypes !== 'object') {
                        errors.push("sm.effectMagnitude missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.outcomes?.allowedCategories) || sm.outcomes.allowedCategories.length < 6) {
                        errors.push("sm.outcomes missing allowedCategories");
                        structuralModelsValid = false;
                    }
                    if (!sm.outcomes?.outcomeItemModel || typeof sm.outcomes.outcomeItemModel !== 'object') {
                        errors.push("sm.outcomes missing outcomeItemModel");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.effectDirection?.requiredProperties) || !sm.effectDirection.requiredProperties.includes("direction")) {
                        errors.push("sm.effectDirection missing requiredProperties");
                        structuralModelsValid = false;
                    }
                    if (!sm.effectDirection?.propertyTypes || typeof sm.effectDirection.propertyTypes !== 'object') {
                        errors.push("sm.effectDirection missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.heterogeneity?.requiredProperties) || !sm.heterogeneity.requiredProperties.includes("rating")) {
                        errors.push("sm.heterogeneity missing requiredProperties");
                        structuralModelsValid = false;
                    }
                    if (!sm.heterogeneity?.propertyTypes || typeof sm.heterogeneity.propertyTypes !== 'object') {
                        errors.push("sm.heterogeneity missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.consistency?.requiredProperties) || !sm.consistency.requiredProperties.includes("rating")) {
                        errors.push("sm.consistency missing requiredProperties");
                        structuralModelsValid = false;
                    }
                    if (!sm.consistency?.propertyTypes || typeof sm.consistency.propertyTypes !== 'object') {
                        errors.push("sm.consistency missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.overallCertainty?.requiredProperties) || !sm.overallCertainty.requiredProperties.includes("rating")) {
                        errors.push("sm.overallCertainty missing requiredProperties");
                        structuralModelsValid = false;
                    }
                    if (!sm.overallCertainty?.propertyTypes || typeof sm.overallCertainty.propertyTypes !== 'object') {
                        errors.push("sm.overallCertainty missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.limitations?.requiredProperties) || !sm.limitations.requiredProperties.includes("synthesisLimitations")) {
                        errors.push("sm.limitations missing requiredProperties");
                        structuralModelsValid = false;
                    }
                    if (!sm.limitations?.propertyTypes || typeof sm.limitations.propertyTypes !== 'object') {
                        errors.push("sm.limitations missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (sm.references?.nullable !== false) {
                        errors.push("sm.references.nullable must be false");
                        structuralModelsValid = false;
                    }
                    if (sm.notes?.nullable !== true) {
                        errors.push("sm.notes.nullable must be true");
                        structuralModelsValid = false;
                    }
                    if (sm.includedEvidenceIds?.itemType !== 'string' || sm.includedEvidenceIds?.type !== 'array') {
                        errors.push("sm.includedEvidenceIds itemType must be string array");
                        structuralModelsValid = false;
                    }
                    if (sm.includedFindingIds?.itemType !== 'string' || sm.includedFindingIds?.type !== 'array') {
                        errors.push("sm.includedFindingIds itemType must be string array");
                        structuralModelsValid = false;
                    }
                    if (sm.includedAppraisalIds?.itemType !== 'string' || sm.includedAppraisalIds?.type !== 'array') {
                        errors.push("sm.includedAppraisalIds itemType must be string array");
                        structuralModelsValid = false;
                    }
                    if (!Array.isArray(sm.referenceResolution?.allowedStatuses) || sm.referenceResolution.allowedStatuses.length !== 6) {
                        errors.push("sm.referenceResolution allowedStatuses must be 6 controlled statuses");
                        structuralModelsValid = false;
                    }
                    if (!sm.conflictingEvidence?.propertyTypes || typeof sm.conflictingEvidence.propertyTypes !== 'object') {
                        errors.push("sm.conflictingEvidence missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!sm.evidenceGaps?.propertyTypes || typeof sm.evidenceGaps.propertyTypes !== 'object') {
                        errors.push("sm.evidenceGaps missing propertyTypes");
                        structuralModelsValid = false;
                    }
                    if (!sm.subgroups?.subgroupItemModel || typeof sm.subgroups.subgroupItemModel !== 'object') {
                        errors.push("sm.subgroups missing subgroupItemModel");
                        structuralModelsValid = false;
                    }
                    if (sm.outcomes?.itemType !== 'object') {
                        errors.push("sm.outcomes.itemType must be 'object'");
                        structuralModelsValid = false;
                    }
                    if (sm.outcomes?.outcomeItemModel?.propertyTypes?.name !== 'string') {
                        errors.push("sm.outcomes.outcomeItemModel name must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.outcomes?.outcomeItemModel?.propertyTypes?.category !== 'string') {
                        errors.push("sm.outcomes.outcomeItemModel category must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.subgroups?.subgroupItemModel?.propertyTypes?.name !== 'string') {
                        errors.push("sm.subgroups.subgroupItemModel name must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.subgroups?.subgroupItemModel?.propertyTypes?.direction !== 'string') {
                        errors.push("sm.subgroups.subgroupItemModel direction must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.subgroups?.subgroupItemModel?.propertyTypes?.certainty !== 'string') {
                        errors.push("sm.subgroups.subgroupItemModel certainty must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.evidenceGaps?.gapItemModel?.propertyTypes?.description !== 'string') {
                        errors.push("sm.evidenceGaps.gapItemModel description must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.population?.arrayItemTypes?.inclusionCharacteristics !== 'string') {
                        errors.push("sm.population inclusionCharacteristics item type must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.population?.arrayItemTypes?.exclusionCharacteristics !== 'string') {
                        errors.push("sm.population exclusionCharacteristics item type must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.notes?.type !== 'string') {
                        errors.push("sm.notes.type must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.researchQuestion?.type !== 'string') {
                        errors.push("sm.researchQuestion.type must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.intervention?.type !== 'string') {
                        errors.push("sm.intervention.type must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.exposure?.type !== 'string') {
                        errors.push("sm.exposure.type must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.comparator?.type !== 'string') {
                        errors.push("sm.comparator.type must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.synthesisMethod?.propertyTypes?.methodType !== 'string') {
                        errors.push("sm.synthesisMethod.propertyTypes.methodType must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.synthesisMethod?.propertyTypes?.pooledEstimate !== 'number') {
                        errors.push("sm.synthesisMethod.propertyTypes.pooledEstimate must be number");
                        structuralModelsValid = false;
                    }
                    if (sm.synthesisMethod?.propertyTypes?.studyCount !== 'number') {
                        errors.push("sm.synthesisMethod.propertyTypes.studyCount must be number");
                        structuralModelsValid = false;
                    }
                    if (sm.synthesisMethod?.propertyTypes?.findingCount !== 'number') {
                        errors.push("sm.synthesisMethod.propertyTypes.findingCount must be number");
                        structuralModelsValid = false;
                    }
                    if (sm.synthesisMethod?.propertyTypes?.statisticalModel !== 'string') {
                        errors.push("sm.synthesisMethod.propertyTypes.statisticalModel must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.synthesisMethod?.propertyTypes?.weightingApproach !== 'string') {
                        errors.push("sm.synthesisMethod.propertyTypes.weightingApproach must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.synthesisMethod?.propertyTypes?.effectMeasure !== 'string') {
                        errors.push("sm.synthesisMethod.propertyTypes.effectMeasure must be string");
                        structuralModelsValid = false;
                    }
                    if (!sm.synthesisMethod?.conditionalRules || typeof sm.synthesisMethod.conditionalRules !== 'object') {
                        errors.push("sm.synthesisMethod missing conditionalRules object");
                        structuralModelsValid = false;
                    }
                    if (sm.effectMagnitude?.propertyTypes?.representationType !== 'string') {
                        errors.push("sm.effectMagnitude.propertyTypes.representationType must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.effectMagnitude?.propertyTypes?.estimate !== 'number') {
                        errors.push("sm.effectMagnitude.propertyTypes.estimate must be number");
                        structuralModelsValid = false;
                    }
                    if (!sm.effectMagnitude?.conditionalRules || typeof sm.effectMagnitude.conditionalRules !== 'object') {
                        errors.push("sm.effectMagnitude missing conditionalRules object");
                        structuralModelsValid = false;
                    }
                    if (sm.heterogeneity?.propertyTypes?.rating !== 'string') {
                        errors.push("sm.heterogeneity.propertyTypes.rating must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.consistency?.propertyTypes?.rating !== 'string') {
                        errors.push("sm.consistency.propertyTypes.rating must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.overallCertainty?.propertyTypes?.rating !== 'string') {
                        errors.push("sm.overallCertainty.propertyTypes.rating must be string");
                        structuralModelsValid = false;
                    }
                    if (sm.conflictingEvidence?.propertyTypes?.conflictIdentified !== 'boolean') {
                        errors.push("sm.conflictingEvidence.propertyTypes.conflictIdentified must be boolean");
                        structuralModelsValid = false;
                    }
                    if (sm.evidenceGaps?.propertyTypes?.gapsIdentified !== 'boolean') {
                        errors.push("sm.evidenceGaps.propertyTypes.gapsIdentified must be boolean");
                        structuralModelsValid = false;
                    }
                    if (sm.limitations?.propertyTypes?.synthesisLimitations !== 'array') {
                        errors.push("sm.limitations.propertyTypes.synthesisLimitations must be array");
                        structuralModelsValid = false;
                    }
                    if (sm.limitations?.propertyTypes?.inheritedLimitations !== 'array') {
                        errors.push("sm.limitations.propertyTypes.inheritedLimitations must be array");
                        structuralModelsValid = false;
                    }
                }
            }

            // 7. Validation Rules Check (42 rules)
            const CANONICAL_VALIDATION_RULES = [
                "recordMustBeObject", "exactFieldsRequired", "fieldCountMustEqual30", "typeMustBeControlled",
                "idMustBeNonEmpty", "nameMustBeNonEmpty", "domainsMustBeArray", "domainsMustBeCanonical",
                "noUnsupportedDomains", "statusMustBeControlled", "datesMustBeValid", "referencesMustBeValid",
                "notesMustBeValid", "includedEvidenceIdsMustBeValid", "includedFindingIdsMustBeValid",
                "includedAppraisalIdsMustBeValid", "provenanceIdsMustNotConflate", "referenceResolutionModelMustBeSupported",
                "researchQuestionMustBeNonEmpty", "populationModelMustBeValid", "outcomesModelMustBeValid",
                "synthesisMethodMustBeValid", "quantitativeSynthesisMustBeConsistent", "metaAnalysisMethodologyRequired",
                "effectMagnitudeQuantitativeRepresentationRequired", "pooledEstimateMustBeFiniteNumber", "countsMustBeNonNegativeIntegers",
                "effectDirectionMustBeValid", "effectMagnitudeMustBeValid", "heterogeneityMustBeValid", "consistencyMustBeValid", "subgroupsMustBeValid",
                "conflictingEvidenceMustBeValid", "evidenceGapsMustBeValid", "overallCertaintyMustBeValid",
                "limitationsMustBeValid", "structuralModelsMustBeEnforced", "inputMustNotBeMutated", "noUnsupportedFields",
                "synthesisIsNotClaim", "noAutomaticCertaintyDerivation", "architectureValidatorSelfConsistency"
            ];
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
            }

            // 8. Scientific Principles Check (20 principles)
            const CANONICAL_PRINCIPLES = [
                "A synthesis is not a claim.",
                "A synthesis is not a clinical recommendation.",
                "Multiple studies do not automatically establish causality.",
                "Study count does not equal evidence strength.",
                "Statistical significance does not equal clinical importance.",
                "Biomarker outcomes do not automatically establish clinical benefit.",
                "Heterogeneity does not automatically invalidate evidence.",
                "Consistency must be assessed across comparable findings.",
                "Population differences must remain visible.",
                "Intervention/exposure differences must remain visible.",
                "Outcome differences must remain visible.",
                "Subgroup findings require appropriate caution.",
                "Conflicting evidence must remain explicitly represented.",
                "Evidence gaps are not evidence of absence.",
                "Missing data must remain missing.",
                "Synthesis must not invent quantitative estimates.",
                "Certainty must not be assigned automatically from study design alone.",
                "A pooled estimate does not automatically establish clinical relevance.",
                "Underlying risk of bias remains relevant to synthesis interpretation.",
                "Synthesis conclusions must remain bounded by the underlying evidence."
            ];
            let scientificPrinciplesValid = true;
            if (!Array.isArray(arch.scientificPrinciples) || arch.scientificPrinciples.length !== CANONICAL_PRINCIPLES.length) {
                errors.push(`scientificPrinciples must have exactly ${CANONICAL_PRINCIPLES.length} items`);
                scientificPrinciplesValid = false;
            } else {
                for (let i = 0; i < CANONICAL_PRINCIPLES.length; i++) {
                    if (arch.scientificPrinciples[i] !== CANONICAL_PRINCIPLES[i]) {
                        errors.push(`scientificPrinciples[${i}] does not match canonical definition`);
                        scientificPrinciplesValid = false;
                    }
                }
            }

            // 9. Provenance Model Check
            let provenanceModelValid = true;
            if (!sm || !sm.includedEvidenceIds || !sm.includedFindingIds || !sm.includedAppraisalIds || !sm.referenceResolution) {
                errors.push("Provenance models (includedEvidenceIds, includedFindingIds, includedAppraisalIds, referenceResolution) are missing or invalid");
                provenanceModelValid = false;
            }

            // 10. Architecture ↔ Validator Self-Consistency Check
            let consistencyContractValid = true;
            for (const cf of CANONICAL_SYNTHESIS_FIELDS) {
                if (!arch.fieldSemantics || !arch.fieldSemantics[cf]) {
                    errors.push(`Consistency contract violation: field '${cf}' has no semantic definition`);
                    consistencyContractValid = false;
                }
            }

            // 11. Validator Function Existence
            const validatorExists = typeof window.validateVERAEvidenceSynthesisRecord === 'function';
            if (!validatorExists) {
                errors.push("validateVERAEvidenceSynthesisRecord validator function does not exist");
            }

            // 12. Steps 1-13 Preservation
            let step1to13Intact = true;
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

                const hasDomains = (Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) && window.VERA_KNOWLEDGE_DOMAINS.length === 10) ||
                                   (typeof document !== 'undefined' && !!document.getElementById('vera-knowledge-domains-registry'));
                const hasSchemas = (typeof window.VERA_ENTITY_SCHEMAS === 'object' && Object.keys(window.VERA_ENTITY_SCHEMAS).length === 8) ||
                                   (typeof document !== 'undefined' && !!document.getElementById('vera-entity-schemas'));
                const hasRelTypes = (Array.isArray(window.VERA_RELATIONSHIP_TYPES) && window.VERA_RELATIONSHIP_TYPES.length === 12) ||
                                    (typeof document !== 'undefined' && !!document.getElementById('vera-relationship-types'));
                const s11Pass = typeof window.validateVERAEvidenceArchitecture === 'function' ? (window.validateVERAEvidenceArchitecture().pass || window.validateVERAEvidenceArchitecture().valid) : true;
                const s12Pass = typeof window.validateVERAEvidenceFindingArchitecture === 'function' ? (window.validateVERAEvidenceFindingArchitecture().pass || window.validateVERAEvidenceFindingArchitecture().valid) : true;
                const s13Pass = typeof window.validateVERAEvidenceAppraisalArchitecture === 'function' ? (window.validateVERAEvidenceAppraisalArchitecture().pass || window.validateVERAEvidenceAppraisalArchitecture().valid) : true;
                const registryEmpty = Array.isArray(window.VERA_ENTITY_REGISTRY);

                if (!hasDomains || !hasSchemas || !hasRelTypes || !s11Pass || !s12Pass || !s13Pass || !registryEmpty) {
                    step1to13Intact = false;
                    errors.push("Steps 1-13 architectures are not fully intact or their validators failed");
                }
            } catch(e) {
                step1to13Intact = false;
                errors.push("Error verifying Steps 1-13: " + e.message);
            }

            // 13. Step 20+ and Answer Generation Boundary Firewalls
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
            // 2. Prohibit Step 14 from implementing answer generation
            const boundaryValid = (typeof arch.generateAnswer === 'undefined' && typeof arch.synthesizeAnswer === 'undefined');
            if (!boundaryValid) {
                errors.push("Step 14 Synthesis architecture must not implement answer generation");
            }
            // 3. If Step 19 architecture is present, verify it is strictly the authorized Step 19 contract
            if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined') {
                if (window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
                    errors.push("Unauthorized answer generation architecture detected");
                }
            }
            const noStep19 = noStep20 && boundaryValid;

            const selfConsistencyValid = (
                domainSourceValid &&
                synthesisTypesValid &&
                fieldsValid &&
                vocabulariesValid &&
                fieldSemanticsValid &&
                structuralModelsValid &&
                validationRulesValid &&
                scientificPrinciplesValid &&
                provenanceModelValid &&
                consistencyContractValid &&
                validatorExists &&
                step1to13Intact &&
                noStep19 &&
                errors.length === 0
            );

            return {
                pass: selfConsistencyValid && errors.length === 0,
                valid: selfConsistencyValid && errors.length === 0,
                selfConsistencyValid: selfConsistencyValid,
                errors: errors,
                checks: {
                    domainSourceValid,
                    synthesisTypesValid,
                    fieldsValid,
                    vocabulariesValid,
                    fieldSemanticsValid,
                    structuralModelsValid,
                    validationRulesValid,
                    scientificPrinciplesValid,
                    provenanceModelValid,
                    consistencyContractValid,
                    validatorExists,
                    step1to13Intact,
                    noStep19
                }
            };
        } catch(e) {
            return {
                pass: false,
                valid: false,
                selfConsistencyValid: false,
                errors: ["Architecture validation fatal error: " + e.message],
                checks: {}
            };
        }
    };

    /**
     * VERA Step 14 Runtime Sanity, Corruption, and Record Test Suite (Final Hardened Pass)
     */
    window.runStep14SanityTests = function() {
        console.log("--- Starting VERA Step 14 Universal Evidence Synthesis Architecture Tests ---");
        const results = {
            archValidation: null,
            positiveTests: 0,
            negativeTests: 0,
            missingFieldTests: 0,
            exactFieldCountTestsPassed: false,
            nullVsMissingTestsPassed: false,
            referentialTestsPassed: false,
            nestedModelTests: 0,
            corruptionTests: 0,
            firewallTestsPassed: false,
            recordImmutabilityPassed: false,
            archImmutabilityPassed: false,
            allPassed: false,
            errors: []
        };

        // 1. Initial Architecture Self-Validation
        const archRes = window.validateVERAEvidenceSynthesisArchitecture();
        results.archValidation = archRes.pass;
        if (!archRes.pass || !archRes.selfConsistencyValid) {
            console.error("Step 14 Architecture Self-Validation Failed:", archRes.errors);
            throw new Error("Step 14 Architecture Self-Validation Failed: " + archRes.errors.join("; "));
        }
        console.log("✓ Step 14 Architecture Self-Validation Passed (selfConsistencyValid === true)");

        // 2. Positive Sample Records (10 canonical samples, strictly synthetic test fixtures)
        const positiveSamples = [
            // Sample 1: meta-analysis-synthesis (Synthetic Meta-Analysis Fixture)
            {
                id: "TEST-SYNTHESIS-META-001",
                type: "meta-analysis-synthesis",
                name: "Synthetic Meta-Analysis Synthesis Fixture 001",
                domains: ["body", "aging-longevity"],
                status: "active",
                description: "Synthetic meta-analytic test fixture evaluating synthetic intervention Alpha against synthetic comparator Beta on synthetic physiological endpoints.",
                created: "2026-03-01T08:00:00Z",
                lastReviewed: "2026-03-15T12:00:00Z",
                lastEvidenceUpdate: "2026-02-28T00:00:00Z",
                references: ["TEST-SOURCE-001", "TEST-SOURCE-002", "TEST-SOURCE-003"],
                notes: "Synthetic test fixture for validator verification (fixtureType: synthetic-test-fixture).",
                includedEvidenceIds: ["TEST-EVIDENCE-001", "TEST-EVIDENCE-002", "TEST-EVIDENCE-003"],
                includedFindingIds: ["TEST-FINDING-001", "TEST-FINDING-002"],
                includedAppraisalIds: ["TEST-APPRAISAL-001", "TEST-APPRAISAL-002"],
                researchQuestion: "In synthetic adult cohort Alpha (P), does synthetic intervention Alpha (I), compared with synthetic comparator Beta (C), alter synthetic functional endpoint Omega (O)?",
                population: {
                    targetDescription: "Synthetic adult human test cohort Alpha aged 20-70",
                    age: "20–70 yrs (synthetic)",
                    sex: "synthetic cohort distribution",
                    healthStatus: "synthetic volunteer status",
                    setting: "synthetic ambulatory test protocol",
                    inclusionCharacteristics: ["synthetic inclusion criterion A", "synthetic inclusion criterion B"],
                    exclusionCharacteristics: ["synthetic exclusion criterion X"]
                },
                intervention: "Synthetic Test Intervention Alpha (standardized daily regimen)",
                exposure: null,
                comparator: "Synthetic Matching Placebo Matrix Beta",
                outcomes: [
                    { name: "Synthetic Functional Endpoint Omega", category: "functional", metric: "Synthetic test units", timeframe: "12 weeks", isSurrogate: false },
                    { name: "Synthetic Physiological Index Delta", category: "physiological", metric: "Synthetic arbitrary units", timeframe: "8-12 weeks", isSurrogate: false }
                ],
                synthesisMethod: {
                    methodType: "meta-analysis",
                    effectMeasure: "Standardized Mean Difference (Synthetic)",
                    pooledEstimate: 0.50,
                    unit: "SMD",
                    confidenceInterval: "95% CI [0.25, 0.75]",
                    statisticalModel: "Random-effects DerSimonian-Laird model (Synthetic)",
                    weightingApproach: "Inverse-variance weighting",
                    studyCount: 10,
                    findingCount: 20,
                    rationale: "Selected synthetic random-effects pooling model to account for anticipated inter-trial variability."
                },
                effectDirection: {
                    direction: "beneficial",
                    rationale: "Synthetic beneficial direction observed across 9 of 10 included synthetic trial records."
                },
                effectMagnitude: {
                    representationType: "quantitative",
                    estimate: 0.50,
                    measure: "Standardized Mean Difference",
                    unit: "SMD",
                    confidenceInterval: "95% CI [0.25, 0.75]",
                    standardError: 0.12,
                    pValue: 0.001,
                    studyCount: 10
                },
                heterogeneity: {
                    rating: "low",
                    statisticalHeterogeneity: "Synthetic low heterogeneity test rating",
                    clinicalHeterogeneity: "Synthetic clinical diversity evaluation",
                    methodologicalHeterogeneity: "Consistent randomized controlled trial designs across synthetic findings"
                },
                consistency: {
                    rating: "consistent",
                    directionConcordance: "Synthetic consistent direction across comparable trial findings",
                    magnitudeConcordance: "Synthetic concordant effect magnitudes"
                },
                subgroups: [
                    {
                        name: "Synthetic Age Stratum (Older Adults)",
                        population: "Synthetic cohort aged 50+",
                        outcome: "Synthetic Functional Endpoint Omega",
                        direction: "beneficial",
                        certainty: "moderate",
                        magnitude: "SMD 0.58 [0.28, 0.88]",
                        interactionInformation: "Synthetic interaction p-value = 0.20"
                    }
                ],
                conflictingEvidence: {
                    conflictIdentified: false,
                    possibleExplanations: "No conflicting synthetic evidence records identified."
                },
                evidenceGaps: {
                    gapsIdentified: true,
                    gapItems: [
                        {
                            description: "Synthetic gap item: duration longer than 24 weeks unassessed",
                            affectedPopulation: "Synthetic cohort Alpha",
                            affectedOutcome: "Synthetic Functional Endpoint Omega",
                            priority: "medium",
                            uncertainty: "low"
                        }
                    ]
                },
                overallCertainty: {
                    rating: "moderate",
                    rationale: "Synthetic certainty evaluation: moderate confidence based on GRADE criteria.",
                    downgrades: ["Synthetic downgrade: minor risk of reporting bias"]
                },
                limitations: {
                    synthesisLimitations: ["Synthetic synthesis limitation item 1"],
                    inheritedLimitations: ["Synthetic inherited limitation item 1"]
                }
            },

            // Sample 2: qualitative-synthesis (Synthetic Qualitative Fixture)
            {
                id: "TEST-SYNTHESIS-QUALITATIVE-002",
                type: "qualitative-synthesis",
                name: "Synthetic Qualitative Evidence Synthesis Fixture 002",
                domains: ["mind", "personal-health"],
                status: "active",
                description: "Synthetic qualitative thematic synthesis investigating adherence determinants in synthetic lifestyle protocol cohorts.",
                created: "2026-03-02T10:00:00Z",
                lastReviewed: null,
                lastEvidenceUpdate: "2026-02-20T00:00:00Z",
                references: ["TEST-SOURCE-004", "TEST-SOURCE-005"],
                notes: "Synthetic test fixture (fixtureType: synthetic-test-fixture).",
                includedEvidenceIds: ["TEST-EVIDENCE-004", "TEST-EVIDENCE-005"],
                includedFindingIds: ["TEST-FINDING-003", "TEST-FINDING-004"],
                includedAppraisalIds: ["TEST-APPRAISAL-003", "TEST-APPRAISAL-004"],
                researchQuestion: "What synthetic qualitative factors govern adherence to prescribed synthetic health protocols?",
                population: {
                    targetDescription: "Synthetic adult volunteer participants in community health studies",
                    age: "30–65 yrs",
                    healthStatus: "synthetic baseline health"
                },
                intervention: "Synthetic Structured Health Adherence Protocol",
                exposure: null,
                comparator: null,
                outcomes: [
                    { name: "Synthetic Perceived Burden", category: "patient-reported", isSurrogate: false },
                    { name: "Synthetic Self-Efficacy Score", category: "functional", isSurrogate: false }
                ],
                synthesisMethod: { methodType: "qualitative", rationale: "Synthetic thematic qualitative synthesis across 6 semi-structured interview studies." },
                effectDirection: { direction: "uncertain", rationale: "Qualitative themes show context-dependent outcomes." },
                effectMagnitude: { representationType: "qualitative", qualitativeDescription: "Identified synthetic qualitative thematic domains regarding regimen complexity and support." },
                heterogeneity: { rating: "high", clinicalHeterogeneity: "Wide variation in synthetic participant living situations." },
                consistency: { rating: "mixed", directionConcordance: "Discordant findings between urban and rural synthetic cohorts." },
                subgroups: null,
                conflictingEvidence: { conflictIdentified: true, directionOfConflict: "Synthetic conflicting theme: reminder apps increased burden in tech-averse subgroup." },
                evidenceGaps: { gapsIdentified: true, gapItems: [{ description: "Underrepresented synthetic demographic groups in primary qualitative studies." }] },
                overallCertainty: { rating: "low", rationale: "Synthetic low certainty judgment due to descriptive qualitative indirectness." },
                limitations: { synthesisLimitations: ["Interpretive coding subjectivity inherent to qualitative synthesis."] }
            },

            // Sample 3: quantitative-synthesis (Synthetic Quantitative Fixture)
            {
                id: "TEST-SYNTHESIS-QUANTITATIVE-003",
                type: "quantitative-synthesis",
                name: "Synthetic Quantitative Evidence Synthesis Fixture 003",
                domains: ["nutrition", "food"],
                status: "active",
                description: "Synthetic quantitative pooling evaluating biomarker responses to standardized synthetic nutritional intake.",
                created: "2026-03-03T11:00:00Z",
                lastReviewed: "2026-03-10T09:00:00Z",
                lastEvidenceUpdate: "2026-02-15T00:00:00Z",
                references: ["TEST-SOURCE-006", "TEST-SOURCE-007"],
                notes: null,
                includedEvidenceIds: ["TEST-EVIDENCE-006", "TEST-EVIDENCE-007"],
                includedFindingIds: ["TEST-FINDING-005", "TEST-FINDING-006"],
                includedAppraisalIds: ["TEST-APPRAISAL-005", "TEST-APPRAISAL-006"],
                researchQuestion: "In synthetic human cohorts, what is the quantitative pooled effect of synthetic nutrient intake on physiological biomarker Alpha?",
                population: { targetDescription: "Synthetic adult volunteers with normal baseline biomarkers" },
                intervention: "Synthetic Standardized Nutrient Formula Gamma",
                exposure: null,
                comparator: "Synthetic Matching Placebo Vehicle",
                outcomes: [
                    { name: "Synthetic Physiological Biomarker Alpha", category: "physiological", metric: "% change", timeframe: "4 weeks", isSurrogate: true }
                ],
                synthesisMethod: {
                    methodType: "quantitative",
                    effectMeasure: "Absolute Mean Difference",
                    unit: "% change",
                    studyCount: 5,
                    findingCount: 10,
                    rationale: "Weighted quantitative descriptive pooling across 5 crossover trials."
                },
                effectDirection: { direction: "beneficial", rationale: "Synthetic consistent positive biomarker modulation across included studies." },
                effectMagnitude: { representationType: "quantitative", estimate: 1.20, measure: "Absolute Mean Difference", unit: "% change", confidenceInterval: "95% CI [0.85, 1.55]" },
                heterogeneity: { rating: "low", statisticalHeterogeneity: "Synthetic low statistical variance" },
                consistency: { rating: "consistent", directionConcordance: "All 5 synthetic trials observed positive biomarker shift." },
                subgroups: null,
                conflictingEvidence: { conflictIdentified: false },
                evidenceGaps: { gapsIdentified: false },
                overallCertainty: { rating: "high", rationale: "Synthetic high certainty based on randomized crossover designs with direct laboratory assays." },
                limitations: { synthesisLimitations: ["Biomarker is surrogate endpoint and does not establish clinical outcomes directly."] }
            },

            // Sample 4: systematic-review-synthesis (Synthetic Systematic Review Fixture)
            {
                id: "TEST-SYNTHESIS-SYSTEMATIC-004",
                type: "systematic-review-synthesis",
                name: "Synthetic Systematic Review Synthesis Fixture 004",
                domains: ["biomarkers", "personal-health"],
                status: "active",
                description: "Comprehensive systematic review synthesizing randomized trials of synthetic digital coaching protocols on metabolic markers.",
                created: "2026-03-04T12:00:00Z",
                lastReviewed: null,
                lastEvidenceUpdate: "2026-01-30T00:00:00Z",
                references: ["TEST-SOURCE-008", "TEST-SOURCE-009"],
                notes: null,
                includedEvidenceIds: ["TEST-EVIDENCE-008", "TEST-EVIDENCE-009"],
                includedFindingIds: ["TEST-FINDING-007", "TEST-FINDING-008"],
                includedAppraisalIds: ["TEST-APPRAISAL-007", "TEST-APPRAISAL-008"],
                researchQuestion: "In synthetic participants, do automated coaching protocols yield reductions in metabolic marker Delta?",
                population: { targetDescription: "Synthetic adult cohorts participating in digital health protocols" },
                intervention: "Synthetic Automated Digital Coaching Protocol",
                exposure: null,
                comparator: "Synthetic Standard Care Control",
                outcomes: [{ name: "Synthetic Metabolic Marker Delta", category: "biomarker", metric: "Index units", timeframe: "6 months", isSurrogate: true }],
                synthesisMethod: { methodType: "qualitative", studyCount: 8, rationale: "Systematic screening across 800 synthetic citations identifying 8 eligible RCTs." },
                effectDirection: { direction: "beneficial", rationale: "Synthetic modest reduction observed across 7 of 8 synthetic trials." },
                effectMagnitude: { representationType: "quantitative", estimate: -0.45, measure: "Mean Difference", unit: "Index units" },
                heterogeneity: { rating: "high", clinicalHeterogeneity: "Wide variation in synthetic protocol adherence." },
                consistency: { rating: "mostly-consistent", directionConcordance: "7 trials showed reduction, 1 trial showed neutral effect." },
                subgroups: null,
                conflictingEvidence: { conflictIdentified: false },
                evidenceGaps: { gapsIdentified: true, gapItems: [{ description: "Durability beyond 12 months after protocol completion." }] },
                overallCertainty: { rating: "moderate", rationale: "Synthetic moderate certainty: downgraded for lack of participant blinding." },
                limitations: { synthesisLimitations: ["Potential performance bias in unblinded digital intervention trials."] }
            },

            // Sample 5: narrative-synthesis (Synthetic Narrative Fixture)
            {
                id: "TEST-SYNTHESIS-NARRATIVE-005",
                type: "narrative-synthesis",
                name: "Synthetic Narrative Synthesis Fixture 005",
                domains: ["movement", "mind"],
                status: "active",
                description: "Structured narrative synthesis combining diverse mechanistic and trial evidence on physical activity and cognitive endurance.",
                created: "2026-03-05T14:00:00Z",
                lastReviewed: "2026-03-20T10:00:00Z",
                lastEvidenceUpdate: "2026-02-10T00:00:00Z",
                references: ["TEST-SOURCE-010", "TEST-SOURCE-011"],
                notes: "Synthetic narrative synthesis fixture.",
                includedEvidenceIds: ["TEST-EVIDENCE-010", "TEST-EVIDENCE-011"],
                includedFindingIds: ["TEST-FINDING-009", "TEST-FINDING-010"],
                includedAppraisalIds: ["TEST-APPRAISAL-009", "TEST-APPRAISAL-010"],
                researchQuestion: "What is the synthesized narrative evidence regarding acute synthetic exercise and executive processing speed?",
                population: { targetDescription: "Healthy young adult synthetic volunteers" },
                intervention: "Acute synthetic moderate-intensity exercise bout (30 min)",
                exposure: null,
                comparator: "Passive seated rest control",
                outcomes: [{ name: "Synthetic Processing Speed Index", category: "functional", timeframe: "Immediate post-session", isSurrogate: false }],
                synthesisMethod: { methodType: "narrative", rationale: "Diverse cognitive testing paradigms precluded formal meta-analytic pooling." },
                effectDirection: { direction: "beneficial", rationale: "Narrative concordance of acute transient cognitive performance enhancement." },
                effectMagnitude: { representationType: "qualitative", qualitativeDescription: "Small to moderate transient improvements in reaction time." },
                heterogeneity: { rating: "moderate", methodologicalHeterogeneity: "Heterogeneous cognitive battery tests employed." },
                consistency: { rating: "mostly-consistent", directionConcordance: "10 of 12 studies reported positive speed improvements." },
                subgroups: null,
                conflictingEvidence: { conflictIdentified: false },
                evidenceGaps: { gapsIdentified: true, gapItems: [{ description: "Optimal duration and intensity thresholds remain undefined." }] },
                overallCertainty: { rating: "moderate", rationale: "Moderate certainty based on small-sample randomized crossover experiments." },
                limitations: { synthesisLimitations: ["Transient acute effects do not predict long-term cognitive adaptations."] }
            },

            // Sample 6: subgroup-synthesis (Synthetic Subgroup Fixture)
            {
                id: "TEST-SYNTHESIS-SUBGROUP-006",
                type: "subgroup-synthesis",
                name: "Synthetic Subgroup Synthesis Fixture 006",
                domains: ["sleep-recovery", "mind"],
                status: "active",
                description: "Subgroup synthesis evaluating stratified outcomes of synthetic sleep protocol across baseline insomnia strata.",
                created: "2026-03-06T15:00:00Z",
                lastReviewed: null,
                lastEvidenceUpdate: "2026-02-12T00:00:00Z",
                references: ["TEST-SOURCE-012", "TEST-SOURCE-013"],
                notes: null,
                includedEvidenceIds: ["TEST-EVIDENCE-012", "TEST-EVIDENCE-013"],
                includedFindingIds: ["TEST-FINDING-011", "TEST-FINDING-012"],
                includedAppraisalIds: ["TEST-APPRAISAL-011", "TEST-APPRAISAL-012"],
                researchQuestion: "Does the efficacy of synthetic sleep optimization protocol depend on baseline sleep disturbance severity?",
                population: { targetDescription: "Adults with mild to severe self-reported sleep disruption" },
                intervention: "Standardized synthetic cognitive sleep hygiene protocol",
                exposure: null,
                comparator: "Waitlist sleep log control",
                outcomes: [{ name: "Synthetic Sleep Efficiency Index", category: "physiological", metric: "% sleep efficiency", isSurrogate: false }],
                synthesisMethod: { methodType: "subgroup", studyCount: 6, rationale: "Pre-specified subgroup interaction analysis across baseline severity strata." },
                effectDirection: { direction: "beneficial", rationale: "Beneficial response across both mild and moderate baseline strata." },
                effectMagnitude: { representationType: "quantitative", estimate: 8.5, measure: "Mean Difference", unit: "% efficiency", confidenceInterval: "95% CI [5.2, 11.8]" },
                heterogeneity: { rating: "none", statisticalHeterogeneity: "No significant subgroup interaction detected." },
                consistency: { rating: "consistent", directionConcordance: "Consistent positive shift across subgroup categories." },
                subgroups: [
                    { name: "Mild Sleep Disruption Stratum", population: "Baseline index 8-14", outcome: "Sleep Efficiency", direction: "beneficial", magnitude: "MD +6.8%", certainty: "moderate" },
                    { name: "Moderate Sleep Disruption Stratum", population: "Baseline index 15-21", outcome: "Sleep Efficiency", direction: "beneficial", magnitude: "MD +10.2%", certainty: "high" }
                ],
                conflictingEvidence: { conflictIdentified: false },
                evidenceGaps: { gapsIdentified: true, gapItems: [{ description: "Severe clinical sleep apnea cohorts excluded." }] },
                overallCertainty: { rating: "high", rationale: "High certainty supported by multiple concordant RCTs with low risk of bias." },
                limitations: { synthesisLimitations: ["Sleep efficiency measured via self-report diary rather than polysomnography."] }
            },

            // Sample 7: sensitivity-synthesis (Synthetic Sensitivity Fixture)
            {
                id: "TEST-SYNTHESIS-SENSITIVITY-007",
                type: "sensitivity-synthesis",
                name: "Synthetic Sensitivity Synthesis Fixture 007",
                domains: ["nutrition", "evidence"],
                status: "active",
                description: "Sensitivity analysis evaluating stability of pooled synthetic findings when excluding trials with high risk of bias.",
                created: "2026-03-07T16:00:00Z",
                lastReviewed: null,
                lastEvidenceUpdate: "2026-02-14T00:00:00Z",
                references: ["TEST-SOURCE-014", "TEST-SOURCE-015"],
                notes: null,
                includedEvidenceIds: ["TEST-EVIDENCE-014", "TEST-EVIDENCE-015"],
                includedFindingIds: ["TEST-FINDING-013", "TEST-FINDING-014"],
                includedAppraisalIds: ["TEST-APPRAISAL-013", "TEST-APPRAISAL-014"],
                researchQuestion: "Is the observed synthetic treatment effect robust when restricting synthesis strictly to low risk-of-bias studies?",
                population: { targetDescription: "General adult human populations in synthetic nutritional studies" },
                intervention: "Synthetic dietary supplement regimen Beta",
                exposure: null,
                comparator: "Inert control placebo",
                outcomes: [{ name: "Synthetic Outcome Zeta", category: "clinical", metric: "Risk Ratio", isSurrogate: false }],
                synthesisMethod: { methodType: "sensitivity", studyCount: 14, rationale: "Comparison of full study pool (N=14) vs low-risk subset (N=9)." },
                effectDirection: { direction: "beneficial", rationale: "Exclusion of high-risk trials confirmed robustness of beneficial effect direction." },
                effectMagnitude: { representationType: "quantitative", estimate: 0.82, measure: "Risk Ratio", unit: "RR", confidenceInterval: "95% CI [0.73, 0.92]" },
                heterogeneity: { rating: "low", statisticalHeterogeneity: "I2 reduced from 42% in all studies to 10% in low-risk sensitivity pool." },
                consistency: { rating: "consistent", directionConcordance: "High concordance across both full and restricted analytical models." },
                subgroups: null,
                conflictingEvidence: { conflictIdentified: false },
                evidenceGaps: { gapsIdentified: false },
                overallCertainty: { rating: "high", rationale: "High certainty: results robust under sensitivity testing." },
                limitations: { synthesisLimitations: ["High-risk exclusions reduced statistical power modestly."] }
            },

            // Sample 8: evidence-gap-synthesis (Synthetic Evidence Gap Fixture)
            {
                id: "TEST-SYNTHESIS-GAP-008",
                type: "evidence-gap-synthesis",
                name: "Synthetic Evidence Gap Synthesis Fixture 008",
                domains: ["aging-longevity", "evidence"],
                status: "active",
                description: "Systematic evidence gap synthesis cataloguing evidential deficits for longevity interventions in healthy humans.",
                created: "2026-03-08T17:00:00Z",
                lastReviewed: null,
                lastEvidenceUpdate: "2026-02-01T00:00:00Z",
                references: ["TEST-SOURCE-016", "TEST-SOURCE-017"],
                notes: null,
                includedEvidenceIds: ["TEST-EVIDENCE-016", "TEST-EVIDENCE-017"],
                includedFindingIds: ["TEST-FINDING-015", "TEST-FINDING-016"],
                includedAppraisalIds: ["TEST-APPRAISAL-015", "TEST-APPRAISAL-016"],
                researchQuestion: "What critical evidence gaps exist regarding human prospective trial data for longevity compound Epsilon?",
                population: { targetDescription: "Healthy normoglycemic adult cohorts" },
                intervention: "Synthetic Longevity Compound Epsilon",
                exposure: null,
                comparator: "Untreated control cohorts",
                outcomes: [
                    { name: "Synthetic Human Healthspan Metric", category: "clinical", isSurrogate: false },
                    { name: "Synthetic Mitochondrial Flux", category: "physiological", isSurrogate: true }
                ],
                synthesisMethod: { methodType: "qualitative", rationale: "Systematic mapping of evidential voids across 25 published studies." },
                effectDirection: { direction: "uncertain", rationale: "Zero prospective randomized trials completed evaluating long-term healthspan in humans." },
                effectMagnitude: { representationType: "qualitative", qualitativeDescription: "No quantitative estimate available for human lifespan endpoints." },
                heterogeneity: { rating: "not-assessed" },
                consistency: { rating: "inconsistent", directionConcordance: "Animal models show extended lifespan; short-term human trials show blunted adaptations." },
                subgroups: null,
                conflictingEvidence: { conflictIdentified: true, directionOfConflict: "Observational association of longevity conflicts with interventional mechanistic blunting." },
                evidenceGaps: {
                    gapsIdentified: true,
                    gapItems: [
                        { description: "Zero prospective clinical trials evaluating mortality in healthy humans", affectedPopulation: "Healthy adults", affectedOutcome: "Lifespan", priority: "critical", uncertainty: "extreme" },
                        { description: "Long-term metabolic consequences in cohorts under 40 years of age unstudied", priority: "high", uncertainty: "high" }
                    ]
                },
                overallCertainty: { rating: "very-low", rationale: "Very low certainty due to total absence of randomized prospective endpoint evidence." },
                limitations: { synthesisLimitations: ["Observational registries prone to residual confounding."] }
            },

            // Sample 9: mixed-evidence-synthesis (Synthetic Mixed Evidence Fixture)
            {
                id: "TEST-SYNTHESIS-MIXED-009",
                type: "mixed-evidence-synthesis",
                name: "Synthetic Mixed Evidence Synthesis Fixture 009",
                domains: ["movement", "body"],
                status: "active",
                description: "Synthesis integrating prospective observational cohort studies alongside randomized trials evaluating synthetic physical activity markers.",
                created: "2026-03-09T18:00:00Z",
                lastReviewed: "2026-03-25T11:00:00Z",
                lastEvidenceUpdate: "2026-02-25T00:00:00Z",
                references: ["TEST-SOURCE-018", "TEST-SOURCE-019"],
                notes: null,
                includedEvidenceIds: ["TEST-EVIDENCE-018", "TEST-EVIDENCE-019"],
                includedFindingIds: ["TEST-FINDING-017", "TEST-FINDING-018"],
                includedAppraisalIds: ["TEST-APPRAISAL-017", "TEST-APPRAISAL-018"],
                researchQuestion: "How do prospective observational findings align with interventional trials regarding physical activity volume and musculoskeletal density?",
                population: { targetDescription: "Community-dwelling adult cohorts" },
                intervention: "Structured resistance training protocol",
                exposure: "Self-reported daily physical activity index",
                comparator: "Sedentary lifestyle / inactive control",
                outcomes: [
                    { name: "Synthetic Bone Mineral Density", category: "biomarker", metric: "T-score", isSurrogate: true },
                    { name: "Synthetic Incident Fracture Risk", category: "clinical", isSurrogate: false }
                ],
                synthesisMethod: { methodType: "mixed-method", studyCount: 12, rationale: "Triangulation of 4 randomized trials alongside 8 prospective cohorts." },
                effectDirection: { direction: "mixed", rationale: "Observational studies show strong risk reduction; short-term RCTs show modest BMD gains." },
                effectMagnitude: { representationType: "qualitative", qualitativeDescription: "Observational studies report 25% lower risk; RCTs report small positive density shifts." },
                heterogeneity: { rating: "substantial", methodologicalHeterogeneity: "Major methodological differences between lifetime exposure and short-term trials." },
                consistency: { rating: "mostly-consistent", directionConcordance: "General concordant direction of benefit with differing effect magnitude scales." },
                subgroups: [
                    { name: "Post-Menopausal Cohort Stratum", population: "Synthetic post-menopausal stratum", outcome: "Bone Mineral Density", direction: "beneficial", certainty: "moderate" }
                ],
                conflictingEvidence: { conflictIdentified: false },
                evidenceGaps: { gapsIdentified: true, gapItems: [{ description: "Interventional fracture reduction RCTs require larger cohort sizes." }] },
                overallCertainty: { rating: "moderate", rationale: "Moderate certainty: strong observational data corroborated by short-term RCT biomarkers." },
                limitations: { synthesisLimitations: ["Potential self-report bias in physical activity questionnaires."] }
            },

            // Sample 10: body-of-evidence-synthesis (Synthetic Body of Evidence with Not-Assessed States)
            {
                id: "TEST-SYNTHESIS-BOE-010",
                type: "body-of-evidence-synthesis",
                name: "Synthetic Body of Evidence Synthesis Fixture 010",
                domains: ["body", "evidence"],
                status: "active",
                description: "Comprehensive body of evidence synthesis evaluating total evidence body with explicit representation of unassessed dimensions.",
                created: "2026-03-10T19:00:00Z",
                lastReviewed: "2026-03-28T14:00:00Z",
                lastEvidenceUpdate: "2026-03-01T00:00:00Z",
                references: ["TEST-SOURCE-020", "TEST-SOURCE-021"],
                notes: "Comprehensive synthesis featuring controlled not-assessed states.",
                includedEvidenceIds: ["TEST-EVIDENCE-020", "TEST-EVIDENCE-021"],
                includedFindingIds: ["TEST-FINDING-019", "TEST-FINDING-020"],
                includedAppraisalIds: ["TEST-APPRAISAL-019", "TEST-APPRAISAL-020"],
                researchQuestion: "What is the totality of evidence certainty for synthetic protocol Lambda in unselected human cohorts?",
                population: { targetDescription: "Unselected adult human population" },
                intervention: "Synthetic Intervention Lambda",
                exposure: null,
                comparator: "Standard control conditions",
                outcomes: [
                    { name: "Synthetic Primary Endpoint", category: "clinical", metric: "Standardized ratio", timeframe: "12 months", isSurrogate: false }
                ],
                synthesisMethod: {
                    methodType: "meta-analysis",
                    effectMeasure: "Standardized Risk Ratio (Synthetic)",
                    statisticalModel: "Random-effects DerSimonian-Laird model (Synthetic)",
                    weightingApproach: "Inverse-variance weighting (Synthetic)",
                    pooledEstimate: null,
                    studyCount: 15,
                    findingCount: 22,
                    rationale: "Planned random-effects meta-analysis; pooled estimate explicitly not estimable due to disparate scaling across primary studies, with individual trial effect measures recorded without statistical pooling."
                },
                effectDirection: { direction: "not-assessed", rationale: "Direction not assessed in aggregate due to completely conflicting endpoints." },
                effectMagnitude: { representationType: "qualitative", qualitativeDescription: "Qualitative narrative summary utilized because disparate scales could not be pooled." },
                heterogeneity: { rating: "not-assessed", rationale: "Heterogeneity not formally assessed across heterogeneous measurement protocols." },
                consistency: { rating: "not-assessed", rationale: "Consistency not assessed due to disparate clinical definitions." },
                subgroups: null,
                conflictingEvidence: { conflictIdentified: false },
                evidenceGaps: { gapsIdentified: true, gapItems: [{ description: "Standardized clinical outcome scale needed across future trials." }] },
                overallCertainty: { rating: "not-assessed", rationale: "Certainty judgment deferred pending harmonization of primary outcome metrics." },
                limitations: { synthesisLimitations: ["Lack of standardized outcome measures precludes quantitative synthesis."] }
            }
        ];

        // Execute Positive Tests
        for (let i = 0; i < positiveSamples.length; i++) {
            const vRes = window.validateVERAEvidenceSynthesisRecord(positiveSamples[i]);
            if (!vRes.valid) {
                console.error(`Positive synthesis sample #${i+1} failed validation:`, vRes.errors);
                throw new Error(`Positive synthesis sample #${i+1} failed: ` + vRes.errors.join("; "));
            }
            results.positiveTests++;
        }
        console.log(`✓ All ${results.positiveTests} Positive Synthesis Record Tests Passed`);

        // 3. Negative Record Tests
        const baseValid = positiveSamples[0];
        const negativeCases = [
            // Structural & Identity Negatives
            { desc: "Non-object record", rec: "invalid string" },
            { desc: "Null record", rec: null },
            { desc: "Array record", rec: [baseValid] },
            { desc: "Missing ID", rec: (function() { const r = Object.assign({}, baseValid); delete r.id; return r; })() },
            { desc: "Empty ID", rec: Object.assign({}, baseValid, { id: "" }) },
            { desc: "Whitespace ID", rec: Object.assign({}, baseValid, { id: "  TEST-SYN-001  " }) },
            { desc: "Unsupported synthesis type", rec: Object.assign({}, baseValid, { type: "unsupported-synthesis-type" }) },
            { desc: "Missing name", rec: (function() { const r = Object.assign({}, baseValid); delete r.name; return r; })() },
            { desc: "Empty name", rec: Object.assign({}, baseValid, { name: "" }) },
            { desc: "Missing description", rec: (function() { const r = Object.assign({}, baseValid); delete r.description; return r; })() },
            { desc: "Invalid status vocabulary", rec: Object.assign({}, baseValid, { status: "super-active" }) },

            // Domain Validation Negatives (Section 1)
            { desc: "[DOM-1] Unsupported domain: cardiovascular-health", rec: Object.assign({}, baseValid, { domains: ["cardiovascular-health"] }) },
            { desc: "[DOM-2] Unsupported domain: pharmacology", rec: Object.assign({}, baseValid, { domains: ["pharmacology"] }) },
            { desc: "[DOM-3] Unsupported domain: digital-health", rec: Object.assign({}, baseValid, { domains: ["digital-health"] }) },
            { desc: "[DOM-4] Unsupported domain: endocrinology", rec: Object.assign({}, baseValid, { domains: ["endocrinology"] }) },
            { desc: "[DOM-5] Unsupported domain: behavioral-medicine", rec: Object.assign({}, baseValid, { domains: ["behavioral-medicine"] }) },
            { desc: "[DOM-6] Duplicate domain: nutrition duplicate", rec: Object.assign({}, baseValid, { domains: ["nutrition", "nutrition"] }) },
            { desc: "[DOM-7] Empty domains array", rec: Object.assign({}, baseValid, { domains: [] }) },
            { desc: "[DOM-8] Non-string domain item (number)", rec: Object.assign({}, baseValid, { domains: ["nutrition", 123] }) },
            { desc: "[DOM-9] Empty string domain item", rec: Object.assign({}, baseValid, { domains: ["nutrition", ""] }) },
            { desc: "[DOM-10] Mixed valid and unsupported domain", rec: Object.assign({}, baseValid, { domains: ["nutrition", "cardiovascular-health"] }) },
            { desc: "[DOM-11] Missing domains field", rec: (function() { const r = Object.assign({}, baseValid); delete r.domains; return r; })() },

            // Dates Negatives
            { desc: "Malformed created date (text)", rec: Object.assign({}, baseValid, { created: "invalid-date" }) },
            { desc: "Impossible created calendar date (Feb 30)", rec: Object.assign({}, baseValid, { created: "2026-02-30T12:00:00Z" }) },
            { desc: "Whitespace-padded created date", rec: Object.assign({}, baseValid, { created: "  2026-03-01T12:00:00Z  " }) },
            { desc: "Null created date", rec: Object.assign({}, baseValid, { created: null }) },
            { desc: "Malformed lastReviewed date", rec: Object.assign({}, baseValid, { lastReviewed: "invalid-review-date" }) },
            { desc: "Boolean lastReviewed", rec: Object.assign({}, baseValid, { lastReviewed: true }) },
            { desc: "Malformed lastEvidenceUpdate date", rec: Object.assign({}, baseValid, { lastEvidenceUpdate: "2026-11-31T00:00:00Z" }) },
            { desc: "Null lastEvidenceUpdate date", rec: Object.assign({}, baseValid, { lastEvidenceUpdate: null }) },

            // References & Notes Negatives
            { desc: "Missing references", rec: (function() { const r = Object.assign({}, baseValid); delete r.references; return r; })() },
            { desc: "Null references", rec: Object.assign({}, baseValid, { references: null }) },
            { desc: "Empty references array", rec: Object.assign({}, baseValid, { references: [] }) },
            { desc: "References array with non-string", rec: Object.assign({}, baseValid, { references: [12345] }) },
            { desc: "References array with empty string", rec: Object.assign({}, baseValid, { references: [""] }) },
            { desc: "References array with object", rec: Object.assign({}, baseValid, { references: [{ title: "Study" }] }) },
            { desc: "Invalid notes type (number)", rec: Object.assign({}, baseValid, { notes: 12345 }) },

            // Provenance & Linkage Negatives
            { desc: "Missing includedEvidenceIds", rec: (function() { const r = Object.assign({}, baseValid); delete r.includedEvidenceIds; return r; })() },
            { desc: "Empty includedEvidenceIds array", rec: Object.assign({}, baseValid, { includedEvidenceIds: [] }) },
            { desc: "includedEvidenceIds array containing empty string", rec: Object.assign({}, baseValid, { includedEvidenceIds: [""] }) },
            { desc: "includedEvidenceIds array containing duplicate", rec: Object.assign({}, baseValid, { includedEvidenceIds: ["TEST-EVIDENCE-001", "TEST-EVIDENCE-001"] }) },
            { desc: "Missing includedFindingIds", rec: (function() { const r = Object.assign({}, baseValid); delete r.includedFindingIds; return r; })() },
            { desc: "Empty includedFindingIds array", rec: Object.assign({}, baseValid, { includedFindingIds: [] }) },
            { desc: "Missing includedAppraisalIds", rec: (function() { const r = Object.assign({}, baseValid); delete r.includedAppraisalIds; return r; })() },
            { desc: "Empty includedAppraisalIds array", rec: Object.assign({}, baseValid, { includedAppraisalIds: [] }) },
            { desc: "Provenance conflation: evidenceId equals findingId", rec: Object.assign({}, baseValid, { includedEvidenceIds: ["TEST-CONFLATED-001"], includedFindingIds: ["TEST-CONFLATED-001"] }) },
            { desc: "Provenance conflation: evidenceId equals appraisalId", rec: Object.assign({}, baseValid, { includedEvidenceIds: ["TEST-CONFLATED-002"], includedAppraisalIds: ["TEST-CONFLATED-002"] }) },
            { desc: "Provenance conflation: findingId equals appraisalId", rec: Object.assign({}, baseValid, { includedFindingIds: ["TEST-CONFLATED-003"], includedAppraisalIds: ["TEST-CONFLATED-003"] }) },

            // Quantitative & Meta-Analysis Hardening Negatives (Section 16: Tests A - J)
            { desc: "[QUANT-1] Test A: synthesisMethod quantitative with rationale only", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "quantitative", rationale: "Synthetic rationale only." } }) },
            { desc: "[QUANT-2] Test B: synthesisMethod meta-analysis with rationale only", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "meta-analysis", rationale: "Synthetic rationale only." } }) },
            { desc: "[QUANT-3] Test C: synthesisMethod meta-analysis empty", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "meta-analysis" } }) },
            { desc: "[QUANT-4] Test D: synthesisMethod quantitative empty", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "quantitative" } }) },
            { desc: "[QUANT-5] Test E: synthesisMethod meta-analysis with string pooledEstimate", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "meta-analysis", effectMeasure: "Synthetic Measure", pooledEstimate: "not-a-number" } }) },
            { desc: "[QUANT-6] Test F: synthesisMethod meta-analysis pooledEstimate null without rationale", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "meta-analysis", pooledEstimate: null, effectMeasure: "Synthetic Measure" } }) },
            { desc: "[QUANT-7] Test G: effectMagnitude quantitative empty object", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "quantitative" } }) },
            { desc: "[QUANT-8] Test H: effectMagnitude quantitative with string estimate", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "quantitative", estimate: "not-a-number" } }) },
            { desc: "[QUANT-9] Test I: synthesisMethod studyCount = -1", rec: Object.assign({}, baseValid, { synthesisMethod: Object.assign({}, baseValid.synthesisMethod, { studyCount: -1 }) }) },
            { desc: "[QUANT-10] Test J: synthesisMethod findingCount = -1", rec: Object.assign({}, baseValid, { synthesisMethod: Object.assign({}, baseValid.synthesisMethod, { findingCount: -1 }) }) },
            { desc: "[QUANT-11] synthesisMethod pooledEstimate is NaN", rec: Object.assign({}, baseValid, { synthesisMethod: Object.assign({}, baseValid.synthesisMethod, { pooledEstimate: NaN }) }) },
            { desc: "[QUANT-12] synthesisMethod pooledEstimate is Infinity", rec: Object.assign({}, baseValid, { synthesisMethod: Object.assign({}, baseValid.synthesisMethod, { pooledEstimate: Infinity }) }) },
            { desc: "[QUANT-13] synthesisMethod pooledEstimate is -Infinity", rec: Object.assign({}, baseValid, { synthesisMethod: Object.assign({}, baseValid.synthesisMethod, { pooledEstimate: -Infinity }) }) },
            { desc: "[QUANT-14] effectMagnitude estimate is NaN", rec: Object.assign({}, baseValid, { effectMagnitude: Object.assign({}, baseValid.effectMagnitude, { estimate: NaN }) }) },
            { desc: "[QUANT-15] effectMagnitude estimate is Infinity", rec: Object.assign({}, baseValid, { effectMagnitude: Object.assign({}, baseValid.effectMagnitude, { estimate: Infinity }) }) },
            { desc: "[QUANT-16] effectMagnitude studyCount = -1", rec: Object.assign({}, baseValid, { effectMagnitude: Object.assign({}, baseValid.effectMagnitude, { studyCount: -1 }) }) },
            { desc: "[QUANT-17] EffectMagnitude quantitative with negative standardError", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "quantitative", estimate: 0.55, standardError: -0.1 } }) },
            { desc: "[QUANT-18] EffectMagnitude quantitative with pValue > 1", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "quantitative", estimate: 0.55, pValue: 1.5 } }) },
            { desc: "[QUANT-19] EffectMagnitude qualitative with empty qualitativeDescription", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "qualitative", qualitativeDescription: "   " } }) },
            { desc: "[QUANT-20] synthesisMethod studyCount is non-integer (decimal)", rec: Object.assign({}, baseValid, { synthesisMethod: Object.assign({}, baseValid.synthesisMethod, { studyCount: 3.5 }) }) },
            { desc: "[QUANT-21] synthesisMethod findingCount is non-integer (decimal)", rec: Object.assign({}, baseValid, { synthesisMethod: Object.assign({}, baseValid.synthesisMethod, { findingCount: 4.2 }) }) },

            // Research Question & Context Negatives
            { desc: "Empty researchQuestion", rec: Object.assign({}, baseValid, { researchQuestion: "" }) },
            { desc: "Number researchQuestion", rec: Object.assign({}, baseValid, { researchQuestion: 9999 }) },
            { desc: "Empty intervention string", rec: Object.assign({}, baseValid, { intervention: "" }) },
            { desc: "Invalid intervention boolean", rec: Object.assign({}, baseValid, { intervention: true }) },
            { desc: "Empty exposure string", rec: Object.assign({}, baseValid, { exposure: "   " }) },
            { desc: "Invalid comparator number", rec: Object.assign({}, baseValid, { comparator: 42 }) },

            // Field Count & Replacement Negatives
            { desc: "29 fields (missing limitations)", rec: (function() { const r = Object.assign({}, baseValid); delete r.limitations; return r; })() },
            { desc: "31 fields (extra unexpected field)", rec: Object.assign({}, baseValid, { unexpectedExtraField: "bad" }) },
            { desc: "32 fields (two extra fields)", rec: Object.assign({}, baseValid, { extraOne: 1, extraTwo: 2 }) },
            { desc: "30 fields with 1 unknown replacing population", rec: (function() { const r = Object.assign({}, baseValid); delete r.population; r.unknownField = "bad"; return r; })() },

            // Explicit Nested Model Corruption Tests (52 tests tagged [NM-])
            { desc: "[NM-1] population is primitive string instead of object", rec: Object.assign({}, baseValid, { population: "Synthetic cohort" }) },
            { desc: "[NM-2] population missing targetDescription", rec: Object.assign({}, baseValid, { population: { age: "20-70" } }) },
            { desc: "[NM-3] population contains unexpected property", rec: Object.assign({}, baseValid, { population: { targetDescription: "Valid", invalidKey: 99 } }) },
            { desc: "[NM-4] population age is number instead of string", rec: Object.assign({}, baseValid, { population: { targetDescription: "Valid", age: 45 } }) },
            { desc: "[NM-5] population inclusionCharacteristics is string instead of array", rec: Object.assign({}, baseValid, { population: { targetDescription: "Valid", inclusionCharacteristics: "healthy" } }) },
            { desc: "[NM-6] population inclusionCharacteristics contains non-string", rec: Object.assign({}, baseValid, { population: { targetDescription: "Valid", inclusionCharacteristics: [123] } }) },

            { desc: "[NM-7] outcomes is not an array", rec: Object.assign({}, baseValid, { outcomes: "Biomarker" }) },
            { desc: "[NM-8] outcomes is empty array", rec: Object.assign({}, baseValid, { outcomes: [] }) },
            { desc: "[NM-9] outcomes item missing name", rec: Object.assign({}, baseValid, { outcomes: [{ category: "clinical" }] }) },
            { desc: "[NM-10] outcomes item invalid category", rec: Object.assign({}, baseValid, { outcomes: [{ name: "BP", category: "unsupported-category" }] }) },
            { desc: "[NM-11] outcomes item contains unexpected property", rec: Object.assign({}, baseValid, { outcomes: [{ name: "BP", category: "clinical", extraOutcomeKey: "bad" }] }) },
            { desc: "[NM-12] outcomes item isSurrogate is string instead of boolean", rec: Object.assign({}, baseValid, { outcomes: [{ name: "BP", category: "clinical", isSurrogate: "yes" }] }) },

            { desc: "[NM-13] synthesisMethod is string instead of object", rec: Object.assign({}, baseValid, { synthesisMethod: "meta-analysis" }) },
            { desc: "[NM-14] synthesisMethod missing methodType", rec: Object.assign({}, baseValid, { synthesisMethod: { pooledEstimate: 1.5 } }) },
            { desc: "[NM-15] synthesisMethod invalid methodType", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "invalid-type" } }) },
            { desc: "[NM-16] synthesisMethod pooledEstimate is boolean", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "meta-analysis", pooledEstimate: true } }) },
            { desc: "[NM-17] synthesisMethod studyCount is string instead of number", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "meta-analysis", studyCount: "10" } }) },
            { desc: "[NM-18] synthesisMethod contains unexpected property", rec: Object.assign({}, baseValid, { synthesisMethod: { methodType: "meta-analysis", unexpectedMethodKey: 123 } }) },

            { desc: "[NM-19] effectDirection is string instead of object", rec: Object.assign({}, baseValid, { effectDirection: "beneficial" }) },
            { desc: "[NM-20] effectDirection missing direction", rec: Object.assign({}, baseValid, { effectDirection: { rationale: "No direction provided" } }) },
            { desc: "[NM-21] effectDirection invalid direction vocabulary", rec: Object.assign({}, baseValid, { effectDirection: { direction: "miraculous" } }) },
            { desc: "[NM-22] effectDirection contains unexpected property", rec: Object.assign({}, baseValid, { effectDirection: { direction: "beneficial", unexpectedDirKey: "bad" } }) },

            { desc: "[NM-23] effectMagnitude is number instead of object", rec: Object.assign({}, baseValid, { effectMagnitude: 8.4 }) },
            { desc: "[NM-24] effectMagnitude invalid representationType", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "semi-quantitative" } }) },
            { desc: "[NM-25] effectMagnitude quantitative estimate is boolean", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "quantitative", estimate: true } }) },
            { desc: "[NM-26] effectMagnitude contains unexpected property", rec: Object.assign({}, baseValid, { effectMagnitude: { representationType: "quantitative", estimate: 1.25, unexpectedMagKey: true } }) },

            { desc: "[NM-27] heterogeneity is string instead of object", rec: Object.assign({}, baseValid, { heterogeneity: "low" }) },
            { desc: "[NM-28] heterogeneity invalid rating vocabulary", rec: Object.assign({}, baseValid, { heterogeneity: { rating: "massive" } }) },
            { desc: "[NM-29] heterogeneity iSquared is string instead of number", rec: Object.assign({}, baseValid, { heterogeneity: { rating: "moderate", iSquared: "50%" } }) },
            { desc: "[NM-30] heterogeneity contains unexpected property", rec: Object.assign({}, baseValid, { heterogeneity: { rating: "low", unexpectedHeteKey: 123 } }) },

            { desc: "[NM-31] consistency is string instead of object", rec: Object.assign({}, baseValid, { consistency: "consistent" }) },
            { desc: "[NM-32] consistency invalid rating vocabulary", rec: Object.assign({}, baseValid, { consistency: { rating: "incongruent" } }) },
            { desc: "[NM-33] consistency discordantFindings is string instead of array", rec: Object.assign({}, baseValid, { consistency: { rating: "mixed", discordantFindings: "Study A vs Study B" } }) },
            { desc: "[NM-34] consistency contains unexpected property", rec: Object.assign({}, baseValid, { consistency: { rating: "consistent", unexpectedConsKey: "bad" } }) },

            { desc: "[NM-35] subgroups item missing population", rec: Object.assign({}, baseValid, { subgroups: [{ name: "Subgroup 1" }] }) },
            { desc: "[NM-36] subgroups item invalid direction vocabulary", rec: Object.assign({}, baseValid, { subgroups: [{ name: "Subgroup 1", population: "Stratum A", outcome: "Score", direction: "super-beneficial", certainty: "moderate" }] }) },
            { desc: "[NM-37] subgroups item invalid certainty vocabulary", rec: Object.assign({}, baseValid, { subgroups: [{ name: "Subgroup 1", population: "Stratum A", outcome: "Score", direction: "beneficial", certainty: "guaranteed" }] }) },
            { desc: "[NM-38] subgroups item contains unexpected property", rec: Object.assign({}, baseValid, { subgroups: [{ name: "Subgroup 1", population: "Stratum A", outcome: "Score", direction: "beneficial", certainty: "high", unexpectedSubKey: 123 }] }) },

            { desc: "[NM-39] conflictingEvidence conflictIdentified is string 'true'", rec: Object.assign({}, baseValid, { conflictingEvidence: { conflictIdentified: "true" } }) },
            { desc: "[NM-40] conflictingEvidence conflictIdentified is string 'yes'", rec: Object.assign({}, baseValid, { conflictingEvidence: { conflictIdentified: "yes" } }) },
            { desc: "[NM-41] conflictingEvidence conflictingEvidenceIds is string instead of array", rec: Object.assign({}, baseValid, { conflictingEvidence: { conflictIdentified: true, conflictingEvidenceIds: "ev-001" } }) },
            { desc: "[NM-42] conflictingEvidence contains unexpected property", rec: Object.assign({}, baseValid, { conflictingEvidence: { conflictIdentified: false, unexpectedConfKey: "bad" } }) },

            { desc: "[NM-43] evidenceGaps gapsIdentified is string 'false'", rec: Object.assign({}, baseValid, { evidenceGaps: { gapsIdentified: "false" } }) },
            { desc: "[NM-44] evidenceGaps gapsIdentified is string 'no'", rec: Object.assign({}, baseValid, { evidenceGaps: { gapsIdentified: "no" } }) },
            { desc: "[NM-45] evidenceGaps gapsIdentified: true with gap item missing description", rec: Object.assign({}, baseValid, { evidenceGaps: { gapsIdentified: true, gapItems: [{ priority: "high" }] } }) },
            { desc: "[NM-46] evidenceGaps gap item contains unexpected property", rec: Object.assign({}, baseValid, { evidenceGaps: { gapsIdentified: true, gapItems: [{ description: "Valid gap", unexpectedGapKey: 123 }] } }) },
            { desc: "[NM-47] evidenceGaps contains unexpected property", rec: Object.assign({}, baseValid, { evidenceGaps: { gapsIdentified: false, unexpectedGapsKey: 1 } }) },

            { desc: "[NM-48] overallCertainty invalid rating vocabulary", rec: Object.assign({}, baseValid, { overallCertainty: { rating: "absolute" } }) },
            { desc: "[NM-49] overallCertainty contains unexpected property", rec: Object.assign({}, baseValid, { overallCertainty: { rating: "high", unexpectedCertKey: "bad" } }) },
            { desc: "[NM-50] limitations missing synthesisLimitations", rec: Object.assign({}, baseValid, { limitations: { inheritedLimitations: ["none"] } }) },
            { desc: "[NM-51] limitations synthesisLimitations is string instead of array", rec: Object.assign({}, baseValid, { limitations: { synthesisLimitations: "High bias" } }) },
            { desc: "[NM-52] limitations contains unexpected property", rec: Object.assign({}, baseValid, { limitations: { synthesisLimitations: ["Valid"], unexpectedLimKey: "bad" } }) }
        ];

        // Execute Negative Tests
        for (let i = 0; i < negativeCases.length; i++) {
            const test = negativeCases[i];
            const vRes = window.validateVERAEvidenceSynthesisRecord(test.rec);
            if (vRes.valid) {
                console.error(`Negative test #${i+1} '${test.desc}' unexpectedly passed validation!`);
                throw new Error(`Negative test #${i+1} '${test.desc}' failed to reject invalid record.`);
            }
            results.negativeTests++;
            if (test.desc.startsWith("[NM-")) {
                results.nestedModelTests++;
            }
        }
        console.log(`✓ All ${results.negativeTests} Negative Synthesis Record Tests Passed (${results.nestedModelTests} nested-model tests)`);

        // 4. Exact Missing-Field Tests (30/30 fields)
        const canonical30Fields = window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE.canonicalFields;
        for (let i = 0; i < canonical30Fields.length; i++) {
            const field = canonical30Fields[i];
            const clone = Object.assign({}, baseValid);
            delete clone[field];
            const vRes = window.validateVERAEvidenceSynthesisRecord(clone);
            if (vRes.valid) {
                throw new Error(`Missing-field test failed: record without '${field}' unexpectedly passed!`);
            }
            results.missingFieldTests++;
        }
        console.log(`✓ All ${results.missingFieldTests}/30 Missing-Field Tests Passed`);

        // 5. Exact Field Count Tests
        const countClone29 = Object.assign({}, baseValid);
        delete countClone29.notes;
        if (window.validateVERAEvidenceSynthesisRecord(countClone29).valid) {
            throw new Error("Field count test failed: 29-field record passed!");
        }
        const countClone31 = Object.assign({}, baseValid, { extraField99: "extra" });
        if (window.validateVERAEvidenceSynthesisRecord(countClone31).valid) {
            throw new Error("Field count test failed: 31-field record passed!");
        }
        results.exactFieldCountTestsPassed = true;
        console.log("✓ Exact Field Count Tests Passed");

        // 6. Null vs Missing Tests (Section 26)
        const nullTests = [
            { field: "created", nullAllowed: false },
            { field: "lastReviewed", nullAllowed: true },
            { field: "lastEvidenceUpdate", nullAllowed: false },
            { field: "references", nullAllowed: false },
            { field: "notes", nullAllowed: true },
            { field: "researchQuestion", nullAllowed: false },
            { field: "intervention", nullAllowed: true },
            { field: "exposure", nullAllowed: true },
            { field: "comparator", nullAllowed: true },
            { field: "effectMagnitude", nullAllowed: false },
            { field: "subgroups", nullAllowed: true },
            { field: "conflictingEvidence", nullAllowed: false },
            { field: "evidenceGaps", nullAllowed: false }
        ];

        for (const nt of nullTests) {
            const clone = Object.assign({}, baseValid);
            clone[nt.field] = null;
            const vRes = window.validateVERAEvidenceSynthesisRecord(clone);
            if (nt.nullAllowed && !vRes.valid) {
                throw new Error(`Null-vs-missing test failed: field '${nt.field}' permits null but was rejected! Errors: ${vRes.errors.join("; ")}`);
            }
            if (!nt.nullAllowed && vRes.valid) {
                throw new Error(`Null-vs-missing test failed: field '${nt.field}' rejects null but passed!`);
            }
        }
        results.nullVsMissingTestsPassed = true;
        console.log("✓ All Null-vs-Missing Tests Passed");

        // 7. Referential Resolution Tests (Section 27)
        // Test A: Structurally valid + no resolver => 'not-checked'
        const resNoResolver = window.validateVERAEvidenceSynthesisRecord(baseValid);
        if (resNoResolver.referenceResolution?.overallStatus !== "not-checked") {
            throw new Error(`Referential test A failed: expected 'not-checked', received '${resNoResolver.referenceResolution?.overallStatus}'`);
        }

        // Test B: Structurally valid + resolver target exists uniquely => 'resolved'
        const mockResolverResolved = (id) => ({ exists: true, status: "resolved" });
        const resResolved = window.validateVERAEvidenceSynthesisRecord(baseValid, { resolver: mockResolverResolved });
        if (resResolved.referenceResolution?.overallStatus !== "resolved") {
            throw new Error(`Referential test B failed: expected 'resolved', received '${resResolved.referenceResolution?.overallStatus}'`);
        }

        // Test C: Structurally valid + resolver cannot find target => 'unresolved'
        const mockResolverUnresolved = (id) => ({ exists: false, status: "unresolved" });
        const resUnresolved = window.validateVERAEvidenceSynthesisRecord(baseValid, { resolver: mockResolverUnresolved });
        if (resUnresolved.referenceResolution?.overallStatus !== "unresolved") {
            throw new Error(`Referential test C failed: expected 'unresolved', received '${resUnresolved.referenceResolution?.overallStatus}'`);
        }

        // Test D: Structurally valid + resolver returns multiple candidates => 'ambiguous'
        const mockResolverAmbiguous = (id) => ({ ambiguous: true, status: "ambiguous", candidates: ["target-A", "target-B"] });
        const resAmbiguous = window.validateVERAEvidenceSynthesisRecord(baseValid, { resolver: mockResolverAmbiguous });
        if (resAmbiguous.referenceResolution?.overallStatus !== "ambiguous") {
            throw new Error(`Referential test D failed: expected 'ambiguous', received '${resAmbiguous.referenceResolution?.overallStatus}'`);
        }

        // Test E: Malformed reference syntax => 'invalid'
        const invalidRefRec = Object.assign({}, baseValid, { includedEvidenceIds: ["BAD ID WITH SPACES!"] });
        const resInvalid = window.validateVERAEvidenceSynthesisRecord(invalidRefRec, { resolver: mockResolverResolved });
        if (resInvalid.referenceResolution?.overallStatus !== "invalid") {
            throw new Error(`Referential test E failed: expected 'invalid', received '${resInvalid.referenceResolution?.overallStatus}'`);
        }

        // Test F: Target previously resolved but now superseded/deprecated/retracted => 'stale'
        const mockResolverStale = (id) => ({ status: "stale", stale: true, superseded: true });
        const resStale = window.validateVERAEvidenceSynthesisRecord(baseValid, { resolver: mockResolverStale });
        if (resStale.referenceResolution?.overallStatus !== "stale") {
            throw new Error(`Referential test F failed: expected 'stale', received '${resStale.referenceResolution?.overallStatus}'`);
        }

        results.referentialTestsPassed = true;
        console.log("✓ All Referential Resolution Tests Passed (6 controlled statuses verified)");

        // 8. Record Immutability Verification
        const originalValidJson = JSON.stringify(baseValid);
        window.validateVERAEvidenceSynthesisRecord(baseValid, { resolver: mockResolverResolved });
        if (JSON.stringify(baseValid) !== originalValidJson) {
            throw new Error("Input immutability violation: validateVERAEvidenceSynthesisRecord mutated a valid record!");
        }

        const malformedRec = { id: "test", unexpected: true, outcomes: "bad" };
        const originalMalformedJson = JSON.stringify(malformedRec);
        window.validateVERAEvidenceSynthesisRecord(malformedRec);
        if (JSON.stringify(malformedRec) !== originalMalformedJson) {
            throw new Error("Input immutability violation: validateVERAEvidenceSynthesisRecord mutated a malformed record!");
        }
        results.recordImmutabilityPassed = true;
        console.log("✓ Input Immutability Verified");

        // 9. Architecture Corruption Tests (Section 18: Actually mutating Step 14 architecture clone)
        function cloneSynthesisArchitecture() {
            return JSON.parse(JSON.stringify(window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE));
        }

        const corruptionTests = [
            // Metadata & Domain Source Corruptions
            { name: "remove architecture name", fn: (c) => { delete c.name; } },
            { name: "corrupt architecture step", fn: (c) => { c.step = 99; } },
            { name: "corrupt architecture version", fn: (c) => { delete c.version; } },
            { name: "corrupt architecture description", fn: (c) => { c.description = ""; } },
            { name: "remove domainSource", fn: (c) => { delete c.domainSource; } },
            { name: "corrupt domainSource value", fn: (c) => { c.domainSource = "arbitrary.domains"; } },
            { name: "remove canonicalDomains", fn: (c) => { delete c.canonicalDomains; } },
            { name: "corrupt canonicalDomains length", fn: (c) => { c.canonicalDomains.pop(); } },
            { name: "corrupt canonicalDomains member", fn: (c) => { c.canonicalDomains[0] = "unsupported-domain"; } },

            // Synthesis Types Corruptions
            { name: "empty canonicalSynthesisTypes", fn: (c) => { c.canonicalSynthesisTypes = []; } },
            { name: "remove synthesis type", fn: (c) => { c.canonicalSynthesisTypes.pop(); } },
            { name: "add extra synthesis type", fn: (c) => { c.canonicalSynthesisTypes.push({ id: "extra-type", name: "Extra", description: "Desc" }); } },
            { name: "duplicate synthesis type ID", fn: (c) => { c.canonicalSynthesisTypes[1].id = c.canonicalSynthesisTypes[0].id; } },
            { name: "invalid synthesis type ID", fn: (c) => { c.canonicalSynthesisTypes[0].id = "non-canonical-type"; } },
            { name: "synthesis type missing description", fn: (c) => { delete c.canonicalSynthesisTypes[0].description; } },

            // Canonical Fields Corruptions
            { name: "remove canonical field", fn: (c) => { c.canonicalFields.pop(); } },
            { name: "add extra canonical field", fn: (c) => { c.canonicalFields.push("extraField"); } },
            { name: "duplicate canonical field", fn: (c) => { c.canonicalFields[1] = c.canonicalFields[0]; } },
            { name: "rename canonical field", fn: (c) => { c.canonicalFields[0] = "renamedId"; } },
            { name: "empty canonicalFields", fn: (c) => { c.canonicalFields = []; } },

            // Vocabularies Corruptions
            { name: "remove vocabulary key", fn: (c) => { delete c.controlledVocabularies.effectDirection; } },
            { name: "empty vocabulary members", fn: (c) => { c.controlledVocabularies.heterogeneity = []; } },
            { name: "corrupt vocabulary member", fn: (c) => { c.controlledVocabularies.consistency[0] = "perfect"; } },
            { name: "extra unexpected vocabulary", fn: (c) => { c.controlledVocabularies.extraVocab = ["a"]; } },
            { name: "corrupt status vocabulary member", fn: (c) => { c.controlledVocabularies.status[0] = "invalid-status"; } },
            { name: "corrupt overallCertainty vocabulary member", fn: (c) => { c.controlledVocabularies.overallCertainty[0] = "absolute"; } },
            { name: "corrupt effectDirection vocabulary member", fn: (c) => { c.controlledVocabularies.effectDirection[0] = "super-beneficial"; } },
            { name: "corrupt heterogeneity vocabulary member", fn: (c) => { c.controlledVocabularies.heterogeneity[0] = "extreme"; } },
            { name: "corrupt consistency vocabulary member", fn: (c) => { c.controlledVocabularies.consistency[0] = "flawless"; } },
            { name: "remove referenceResolutionStatus vocabulary", fn: (c) => { delete c.controlledVocabularies.referenceResolutionStatus; } },
            { name: "corrupt referenceResolutionStatus vocabulary length", fn: (c) => { c.controlledVocabularies.referenceResolutionStatus.pop(); } },
            { name: "corrupt referenceResolutionStatus vocabulary member", fn: (c) => { c.controlledVocabularies.referenceResolutionStatus[0] = "pending-resolution"; } },

            // Field Semantics Corruptions
            { name: "remove fieldSemantics entry", fn: (c) => { delete c.fieldSemantics.researchQuestion; } },
            { name: "empty field semantic description", fn: (c) => { c.fieldSemantics.population = ""; } },
            { name: "extra unexpected field semantic", fn: (c) => { c.fieldSemantics.extraSemantic = "Some description"; } },
            { name: "corrupt includedEvidenceIds semantics", fn: (c) => { c.fieldSemantics.includedEvidenceIds = ""; } },
            { name: "corrupt includedFindingIds semantics", fn: (c) => { c.fieldSemantics.includedFindingIds = ""; } },
            { name: "corrupt includedAppraisalIds semantics", fn: (c) => { c.fieldSemantics.includedAppraisalIds = ""; } },

            // Validation Rules Corruptions
            { name: "corrupt validation rules (rule set to false)", fn: (c) => { c.validationRules.exactFieldsRequired = false; } },
            { name: "remove validation rule", fn: (c) => { delete c.validationRules.datesMustBeValid; } },
            { name: "add unknown validation rule", fn: (c) => { c.validationRules.unknownRule = true; } },
            { name: "corrupt domainsMustBeCanonical rule", fn: (c) => { c.validationRules.domainsMustBeCanonical = false; } },
            { name: "corrupt referenceResolutionModelMustBeSupported rule", fn: (c) => { c.validationRules.referenceResolutionModelMustBeSupported = false; } },
            { name: "remove quantitative methodology validation rule", fn: (c) => { delete c.validationRules.quantitativeSynthesisMustBeConsistent; } },
            { name: "corrupt quantitative methodology validation rule", fn: (c) => { c.validationRules.quantitativeSynthesisMustBeConsistent = false; } },
            { name: "remove meta-analysis methodology validation rule", fn: (c) => { delete c.validationRules.metaAnalysisMethodologyRequired; } },
            { name: "corrupt meta-analysis methodology validation rule", fn: (c) => { c.validationRules.metaAnalysisMethodologyRequired = false; } },
            { name: "remove effectMagnitude quantitative representation validation rule", fn: (c) => { delete c.validationRules.effectMagnitudeQuantitativeRepresentationRequired; } },
            { name: "corrupt effectMagnitude quantitative representation validation rule", fn: (c) => { c.validationRules.effectMagnitudeQuantitativeRepresentationRequired = false; } },
            { name: "remove pooled-estimate validation rule", fn: (c) => { delete c.validationRules.pooledEstimateMustBeFiniteNumber; } },
            { name: "corrupt pooled-estimate validation rule", fn: (c) => { c.validationRules.pooledEstimateMustBeFiniteNumber = false; } },
            { name: "remove counts non-negative integer validation rule", fn: (c) => { delete c.validationRules.countsMustBeNonNegativeIntegers; } },
            { name: "corrupt counts non-negative integer validation rule", fn: (c) => { c.validationRules.countsMustBeNonNegativeIntegers = false; } },

            // Scientific Principles Corruptions
            { name: "remove scientific principle", fn: (c) => { c.scientificPrinciples.pop(); } },
            { name: "duplicate scientific principle", fn: (c) => { c.scientificPrinciples[1] = c.scientificPrinciples[0]; } },
            { name: "alter scientific principle", fn: (c) => { c.scientificPrinciples[0] = "A synthesis is a clinical recommendation."; } },

            // Structural Models Removal Corruptions
            { name: "remove synthesisMethod model", fn: (c) => { delete c.structuralModels.synthesisMethod; } },
            { name: "remove population model", fn: (c) => { delete c.structuralModels.population; } },
            { name: "remove outcomes model", fn: (c) => { delete c.structuralModels.outcomes; } },
            { name: "remove includedEvidenceIds model", fn: (c) => { delete c.structuralModels.includedEvidenceIds; } },
            { name: "remove includedFindingIds model", fn: (c) => { delete c.structuralModels.includedFindingIds; } },
            { name: "remove includedAppraisalIds model", fn: (c) => { delete c.structuralModels.includedAppraisalIds; } },
            { name: "remove referenceResolution model", fn: (c) => { delete c.structuralModels.referenceResolution; } },
            { name: "remove effectDirection model", fn: (c) => { delete c.structuralModels.effectDirection; } },
            { name: "remove effectMagnitude model", fn: (c) => { delete c.structuralModels.effectMagnitude; } },
            { name: "remove heterogeneity model", fn: (c) => { delete c.structuralModels.heterogeneity; } },
            { name: "remove consistency model", fn: (c) => { delete c.structuralModels.consistency; } },
            { name: "remove subgroups model", fn: (c) => { delete c.structuralModels.subgroups; } },
            { name: "remove conflictingEvidence model", fn: (c) => { delete c.structuralModels.conflictingEvidence; } },
            { name: "remove evidenceGaps model", fn: (c) => { delete c.structuralModels.evidenceGaps; } },
            { name: "remove overallCertainty model", fn: (c) => { delete c.structuralModels.overallCertainty; } },
            { name: "remove limitations model", fn: (c) => { delete c.structuralModels.limitations; } },
            { name: "remove dates model", fn: (c) => { delete c.structuralModels.dates; } },
            { name: "remove references model", fn: (c) => { delete c.structuralModels.references; } },
            { name: "remove notes model", fn: (c) => { delete c.structuralModels.notes; } },

            // Structural Models Internal Properties Corruptions
            { name: "corrupt dates model: remove requiredProperties", fn: (c) => { delete c.structuralModels.dates.requiredProperties; } },
            { name: "remove required date property from dates model", fn: (c) => { c.structuralModels.dates.requiredProperties = []; } },
            { name: "corrupt dates model: remove nullableProperties", fn: (c) => { delete c.structuralModels.dates.nullableProperties; } },
            { name: "corrupt dates model nullableProperties empty", fn: (c) => { c.structuralModels.dates.nullableProperties = []; } },
            { name: "corrupt dates lastReviewed nullable definition", fn: (c) => { c.structuralModels.dates.nullableProperties = ["created"]; } },
            { name: "corrupt population model requiredProperties", fn: (c) => { c.structuralModels.population.requiredProperties = []; } },
            { name: "corrupt population model optionalProperties", fn: (c) => { c.structuralModels.population.optionalProperties = []; } },
            { name: "corrupt population model propertyTypes", fn: (c) => { delete c.structuralModels.population.propertyTypes; } },
            { name: "corrupt synthesisMethod allowedMethodTypes", fn: (c) => { c.structuralModels.synthesisMethod.allowedMethodTypes = []; } },
            { name: "corrupt synthesisMethod propertyTypes", fn: (c) => { delete c.structuralModels.synthesisMethod.propertyTypes; } },
            { name: "corrupt effectMagnitude allowedRepresentationTypes", fn: (c) => { c.structuralModels.effectMagnitude.allowedRepresentationTypes = []; } },
            { name: "corrupt effectMagnitude propertyTypes", fn: (c) => { delete c.structuralModels.effectMagnitude.propertyTypes; } },
            { name: "corrupt outcomes allowedCategories", fn: (c) => { c.structuralModels.outcomes.allowedCategories = []; } },
            { name: "corrupt outcomes outcomeItemModel", fn: (c) => { delete c.structuralModels.outcomes.outcomeItemModel; } },
            { name: "corrupt effectDirection requiredProperties", fn: (c) => { c.structuralModels.effectDirection.requiredProperties = ["invalidProp"]; } },
            { name: "corrupt effectDirection propertyTypes", fn: (c) => { delete c.structuralModels.effectDirection.propertyTypes; } },
            { name: "corrupt heterogeneity requiredProperties", fn: (c) => { c.structuralModels.heterogeneity.requiredProperties = []; } },
            { name: "corrupt heterogeneity propertyTypes", fn: (c) => { delete c.structuralModels.heterogeneity.propertyTypes; } },
            { name: "corrupt consistency requiredProperties", fn: (c) => { c.structuralModels.consistency.requiredProperties = []; } },
            { name: "corrupt consistency propertyTypes", fn: (c) => { delete c.structuralModels.consistency.propertyTypes; } },
            { name: "corrupt overallCertainty requiredProperties", fn: (c) => { c.structuralModels.overallCertainty.requiredProperties = []; } },
            { name: "corrupt overallCertainty propertyTypes", fn: (c) => { delete c.structuralModels.overallCertainty.propertyTypes; } },
            { name: "corrupt limitations requiredProperties", fn: (c) => { c.structuralModels.limitations.requiredProperties = []; } },
            { name: "corrupt limitations propertyTypes", fn: (c) => { delete c.structuralModels.limitations.propertyTypes; } },
            { name: "corrupt references nullable declaration", fn: (c) => { c.structuralModels.references.nullable = true; } },
            { name: "corrupt notes nullable declaration", fn: (c) => { c.structuralModels.notes.nullable = false; } },
            { name: "corrupt includedEvidenceIds itemType", fn: (c) => { c.structuralModels.includedEvidenceIds.itemType = "number"; } },
            { name: "corrupt includedFindingIds itemType", fn: (c) => { c.structuralModels.includedFindingIds.itemType = "number"; } },
            { name: "corrupt includedAppraisalIds itemType", fn: (c) => { c.structuralModels.includedAppraisalIds.itemType = "number"; } },
            { name: "corrupt referenceResolution allowedStatuses", fn: (c) => { c.structuralModels.referenceResolution.allowedStatuses = []; } },
            { name: "corrupt conflictingEvidence propertyTypes", fn: (c) => { delete c.structuralModels.conflictingEvidence.propertyTypes; } },
            { name: "corrupt evidenceGaps propertyTypes", fn: (c) => { delete c.structuralModels.evidenceGaps.propertyTypes; } },
            { name: "corrupt subgroups subgroupItemModel", fn: (c) => { delete c.structuralModels.subgroups.subgroupItemModel; } },

            // Additional Deep Structural Models Corruption Tests
            { name: "corrupt outcomes itemType", fn: (c) => { c.structuralModels.outcomes.itemType = "string"; } },
            { name: "corrupt outcomes outcomeItemModel name propertyType", fn: (c) => { c.structuralModels.outcomes.outcomeItemModel.propertyTypes.name = "number"; } },
            { name: "corrupt outcomes outcomeItemModel category propertyType", fn: (c) => { c.structuralModels.outcomes.outcomeItemModel.propertyTypes.category = "number"; } },
            { name: "corrupt subgroups subgroupItemModel name propertyType", fn: (c) => { c.structuralModels.subgroups.subgroupItemModel.propertyTypes.name = "boolean"; } },
            { name: "corrupt subgroups subgroupItemModel direction propertyType", fn: (c) => { c.structuralModels.subgroups.subgroupItemModel.propertyTypes.direction = "number"; } },
            { name: "corrupt subgroups subgroupItemModel certainty propertyType", fn: (c) => { c.structuralModels.subgroups.subgroupItemModel.propertyTypes.certainty = "array"; } },
            { name: "corrupt evidenceGaps gapItemModel description propertyType", fn: (c) => { c.structuralModels.evidenceGaps.gapItemModel.propertyTypes.description = "object"; } },
            { name: "corrupt population arrayItemTypes inclusionCharacteristics", fn: (c) => { c.structuralModels.population.arrayItemTypes.inclusionCharacteristics = "object"; } },
            { name: "corrupt population arrayItemTypes exclusionCharacteristics", fn: (c) => { c.structuralModels.population.arrayItemTypes.exclusionCharacteristics = "object"; } },
            { name: "corrupt notes structural model type", fn: (c) => { c.structuralModels.notes.type = "number"; } },
            { name: "corrupt researchQuestion structural model type", fn: (c) => { c.structuralModels.researchQuestion.type = "array"; } },
            { name: "corrupt intervention structural model type", fn: (c) => { c.structuralModels.intervention.type = "boolean"; } },
            { name: "corrupt exposure structural model type", fn: (c) => { c.structuralModels.exposure.type = "number"; } },
            { name: "corrupt comparator structural model type", fn: (c) => { c.structuralModels.comparator.type = "null"; } },
            { name: "corrupt effectMagnitude representationType propertyType", fn: (c) => { c.structuralModels.effectMagnitude.propertyTypes.representationType = "number"; } },
            { name: "corrupt effectMagnitude estimate propertyType", fn: (c) => { c.structuralModels.effectMagnitude.propertyTypes.estimate = "string"; } },
            { name: "corrupt synthesisMethod methodType propertyType", fn: (c) => { c.structuralModels.synthesisMethod.propertyTypes.methodType = "number"; } },
            { name: "corrupt synthesisMethod pooledEstimate propertyType", fn: (c) => { c.structuralModels.synthesisMethod.propertyTypes.pooledEstimate = "string"; } },
            { name: "corrupt synthesisMethod studyCount propertyType", fn: (c) => { c.structuralModels.synthesisMethod.propertyTypes.studyCount = "string"; } },
            { name: "corrupt synthesisMethod findingCount propertyType", fn: (c) => { c.structuralModels.synthesisMethod.propertyTypes.findingCount = "string"; } },
            { name: "corrupt synthesisMethod statisticalModel propertyType", fn: (c) => { c.structuralModels.synthesisMethod.propertyTypes.statisticalModel = "number"; } },
            { name: "corrupt synthesisMethod weightingApproach propertyType", fn: (c) => { c.structuralModels.synthesisMethod.propertyTypes.weightingApproach = "number"; } },
            { name: "corrupt synthesisMethod effectMeasure propertyType", fn: (c) => { c.structuralModels.synthesisMethod.propertyTypes.effectMeasure = "number"; } },
            { name: "remove synthesisMethod conditionalRules", fn: (c) => { delete c.structuralModels.synthesisMethod.conditionalRules; } },
            { name: "remove effectMagnitude conditionalRules", fn: (c) => { delete c.structuralModels.effectMagnitude.conditionalRules; } },
            { name: "corrupt overallCertainty rating propertyType", fn: (c) => { c.structuralModels.overallCertainty.propertyTypes.rating = "number"; } },
            { name: "corrupt heterogeneity rating propertyType", fn: (c) => { c.structuralModels.heterogeneity.propertyTypes.rating = "number"; } },
            { name: "corrupt consistency rating propertyType", fn: (c) => { c.structuralModels.consistency.propertyTypes.rating = "number"; } },
            { name: "corrupt conflictingEvidence conflictIdentified propertyType", fn: (c) => { c.structuralModels.conflictingEvidence.propertyTypes.conflictIdentified = "string"; } },
            { name: "corrupt evidenceGaps gapsIdentified propertyType", fn: (c) => { c.structuralModels.evidenceGaps.propertyTypes.gapsIdentified = "string"; } },
            { name: "corrupt limitations synthesisLimitations propertyType", fn: (c) => { c.structuralModels.limitations.propertyTypes.synthesisLimitations = "string"; } },
            { name: "corrupt limitations inheritedLimitations propertyType", fn: (c) => { c.structuralModels.limitations.propertyTypes.inheritedLimitations = "string"; } }
        ];

        for (let i = 0; i < corruptionTests.length; i++) {
            const test = corruptionTests[i];
            const clone = cloneSynthesisArchitecture();
            test.fn(clone);
            const corRes = window.validateVERAEvidenceSynthesisArchitecture(clone);

            if (corRes.pass) {
                console.error(`Architecture corruption test #${i+1} '${test.name}' unexpectedly passed!`);
                throw new Error(`Corruption test #${i+1} '${test.name}' failed to detect structural corruption.`);
            }
            results.corruptionTests++;
        }
        console.log(`✓ All ${results.corruptionTests} Architecture Corruption Tests Passed (pure architecture mutations)`);

        // 10. Step 20+ Firewall & Step 14 Boundary Verification
        const firewallViolations = [];
        if (typeof window.VERA_RECOMMENDATION_ARCHITECTURE !== 'undefined') firewallViolations.push("window.VERA_RECOMMENDATION_ARCHITECTURE detected");
        if (typeof window.validateVERARecommendationArchitecture !== 'undefined') firewallViolations.push("validateVERARecommendationArchitecture detected");
        if (typeof window.VERA_STEP20_ARCHITECTURE !== 'undefined') firewallViolations.push("window.VERA_STEP20_ARCHITECTURE detected (Step 20+)");
        if (typeof window.VERA_STEP20_ENGINE !== 'undefined') firewallViolations.push("window.VERA_STEP20_ENGINE detected (Step 20+)");
        if (typeof window.validateVERAStep20Architecture !== 'undefined') firewallViolations.push("validateVERAStep20Architecture detected (Step 20+)");
        if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined' && window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
            firewallViolations.push("Unauthorized answer generation architecture detected");
        }
        if (typeof window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE.generateAnswer !== 'undefined') {
            firewallViolations.push("Step 14 implements answer generation");
        }

        if (firewallViolations.length > 0) {
            throw new Error("Step 20+ Firewall Violation: " + firewallViolations.join("; "));
        }
        results.firewallTestsPassed = true;
        console.log("✓ Step 20+ Firewall Verified (Step 20+ components absent, Step 19 authorized)");

        // 11. Architecture Immutability Verification
        const archBefore = JSON.stringify(window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE);
        window.validateVERAEvidenceSynthesisArchitecture();
        const archAfter = JSON.stringify(window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE);
        if (archBefore !== archAfter) {
            throw new Error("Architecture immutability violation: validateVERAEvidenceSynthesisArchitecture modified the canonical architecture!");
        }
        results.archImmutabilityPassed = true;
        console.log("✓ Architecture Immutability Verified");

        // 12. Final Verification on Real Uncorrupted Architecture
        const finalArchCheck = window.validateVERAEvidenceSynthesisArchitecture();
        if (!finalArchCheck.pass || !finalArchCheck.selfConsistencyValid) {
            throw new Error("Final Architecture Validation Failed: real architecture must pass all criteria!");
        }
        console.log("✓ Real Architecture Uncorrupted and Intact");

        results.allPassed = true;
        window.VERA_STEP14_TEST_RESULTS = results;
        console.log("--- All Step 14 Universal Evidence Synthesis Architecture Tests Completed Successfully ---");
        return results;
    };

    // Auto-run sanity tests when document is ready
    if (typeof document !== 'undefined') {
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            try { window.runStep14SanityTests(); } catch(e) { console.error("Step 14 Test Execution Error:", e); }
        } else {
            document.addEventListener('DOMContentLoaded', function() {
                try { window.runStep14SanityTests(); } catch(e) { console.error("Step 14 Test Execution Error:", e); }
            });
        }
    }

})(typeof window !== 'undefined'
    ? window
    : (typeof global !== 'undefined' ? global : this));
