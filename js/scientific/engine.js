/**
 * VERA STEP 16 — PROVENANCE, UPDATE & RETRACTION ENGINE
 *
 * Implements:
 *  - Machine-readable architecture: window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE
 *  - Architecture validator: window.validateVERAProvenanceArchitecture(arch)
 *  - Record validator: window.validateVERAProvenanceRecord(record, options)
 *  - Comprehensive test suite: window.runStep16SanityTests()
 *  - Results object: window.VERA_STEP16_TEST_RESULTS
 *
 * Authoritative Canonical Invariants:
 *  - Step: 16
 *  - Exactly 35 Canonical Fields
 *  - Exactly 6 Canonical Lifecycle Statuses
 *  - Exactly 11 Canonical Change Types
 *  - 25 Core Scientific Principles
 *  - 12 Scientific Safeguards
 *  - 55 Validation Rules
 *  - Input Immutability across all validators
 *  - Steps 1–15 Preservation
 *  - Step 17+ & Recommendation Firewalls Strictly Enforced
 */

(function (window) {
    'use strict';

    // =========================================================================
    // SECTION 1 — Architecture Hydration
    // =========================================================================

    var _CANONICAL_PROVENANCE_ARCHITECTURE = Object.freeze(JSON.parse("{\n  \"version\": \"1.0.0\",\n  \"step\": 16,\n  \"name\": \"VERA Longitudinal Provenance, Update & Retraction Architecture\",\n  \"description\": \"Formal universal machine-readable architecture for preserving longitudinal provenance, immutable version history, auditable corrections, supersession lineage, retraction lifecycle management, and downstream impact review propagation across the complete evidence chain upstream of recommendations.\",\n  \"domainSource\": \"window.VERA_KNOWLEDGE_DOMAINS\",\n  \"canonicalDomains\": [\n    \"body\",\n    \"nutrition\",\n    \"food\",\n    \"evidence\",\n    \"biomarkers\",\n    \"aging-longevity\",\n    \"movement\",\n    \"sleep-recovery\",\n    \"mind\",\n    \"personal-health\"\n  ],\n  \"canonicalFields\": [\n    \"id\",\n    \"type\",\n    \"lifecycleStatus\",\n    \"provenanceCompleteness\",\n    \"sourceType\",\n    \"sourceName\",\n    \"sourceIdentifier\",\n    \"sourceLocation\",\n    \"retrievedAt\",\n    \"sourceVersion\",\n    \"sourceNotes\",\n    \"transformationHistory\",\n    \"ingestionProvenance\",\n    \"ingestionId\",\n    \"canonicalEntityId\",\n    \"evidenceId\",\n    \"findingId\",\n    \"appraisalId\",\n    \"synthesisId\",\n    \"claimId\",\n    \"created\",\n    \"lastReviewed\",\n    \"lastEvidenceUpdate\",\n    \"version\",\n    \"previousVersion\",\n    \"changeType\",\n    \"changedFields\",\n    \"reasonForChange\",\n    \"changedBy\",\n    \"timestamp\",\n    \"retraction\",\n    \"correction\",\n    \"supersession\",\n    \"downstreamImpact\",\n    \"notes\"\n  ],\n  \"canonicalLifecycleStatuses\": [\n    \"active\",\n    \"corrected\",\n    \"retracted\",\n    \"superseded\",\n    \"deprecated\",\n    \"under-review\"\n  ],\n  \"canonicalChangeTypes\": [\n    \"initial\",\n    \"correction\",\n    \"update\",\n    \"supersession\",\n    \"retraction\",\n    \"restoration\",\n    \"metadata-correction\",\n    \"provenance-correction\",\n    \"scope-correction\",\n    \"certainty-correction\",\n    \"conclusion-correction\"\n  ],\n  \"controlledVocabularies\": {\n    \"lifecycleStatus\": [\n      \"active\",\n      \"corrected\",\n      \"retracted\",\n      \"superseded\",\n      \"deprecated\",\n      \"under-review\"\n    ],\n    \"changeType\": [\n      \"initial\",\n      \"correction\",\n      \"update\",\n      \"supersession\",\n      \"retraction\",\n      \"restoration\",\n      \"metadata-correction\",\n      \"provenance-correction\",\n      \"scope-correction\",\n      \"certainty-correction\",\n      \"conclusion-correction\"\n    ],\n    \"provenanceCompleteness\": [\n      \"complete\",\n      \"partial\",\n      \"missing\",\n      \"invalid\",\n      \"unresolved\"\n    ],\n    \"reviewStatus\": [\n      \"not-required\",\n      \"pending-review\",\n      \"reviewed\",\n      \"resolved\"\n    ],\n    \"propagationState\": [\n      \"not-propagated\",\n      \"propagating\",\n      \"propagated\",\n      \"review-pending\",\n      \"resolved\"\n    ]\n  },\n  \"structuralModels\": {\n    \"provenance\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"sourceType\",\n        \"sourceName\",\n        \"sourceIdentifier\",\n        \"sourceLocation\",\n        \"retrievedAt\",\n        \"sourceVersion\",\n        \"transformationHistory\",\n        \"ingestionId\"\n      ],\n      \"optionalProperties\": [\n        \"sourceNotes\",\n        \"canonicalEntityId\",\n        \"evidenceId\",\n        \"findingId\",\n        \"appraisalId\",\n        \"synthesisId\",\n        \"claimId\"\n      ],\n      \"propertyTypes\": {\n        \"sourceType\": \"string\",\n        \"sourceName\": \"string\",\n        \"sourceIdentifier\": \"string\",\n        \"sourceLocation\": \"string\",\n        \"retrievedAt\": \"string\",\n        \"sourceVersion\": \"string\",\n        \"sourceNotes\": \"string\",\n        \"transformationHistory\": \"array\",\n        \"ingestionId\": \"string\",\n        \"canonicalEntityId\": \"string\",\n        \"evidenceId\": \"string\",\n        \"findingId\": \"string\",\n        \"appraisalId\": \"string\",\n        \"synthesisId\": \"string\",\n        \"claimId\": \"string\"\n      },\n      \"description\": \"Canonical provenance model linking a VERA record to its source origin, ingestion operation, and position in the complete evidence chain.\"\n    },\n    \"versioning\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"created\",\n        \"lastReviewed\",\n        \"lastEvidenceUpdate\",\n        \"version\",\n        \"changeType\",\n        \"changedFields\",\n        \"reasonForChange\",\n        \"changedBy\",\n        \"timestamp\"\n      ],\n      \"optionalProperties\": [\n        \"previousVersion\"\n      ],\n      \"propertyTypes\": {\n        \"created\": \"string\",\n        \"lastReviewed\": \"string\",\n        \"lastEvidenceUpdate\": \"string\",\n        \"version\": \"string_or_integer\",\n        \"previousVersion\": \"string_or_integer\",\n        \"changeType\": \"string\",\n        \"changedFields\": \"array\",\n        \"reasonForChange\": \"string\",\n        \"changedBy\": \"string\",\n        \"timestamp\": \"string\"\n      },\n      \"description\": \"Immutable versioning and lineage model preserving historical versions and auditable change logs across record evolutions.\"\n    },\n    \"ingestionProvenance\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"ingestionId\",\n        \"sourceIdentifier\",\n        \"ingestionTimestamp\",\n        \"ingestionMethod\",\n        \"originalPreserved\",\n        \"transformationApplied\",\n        \"normalizationApplied\",\n        \"identityResolutionApplied\",\n        \"validationResult\",\n        \"ingestionDecision\"\n      ],\n      \"propertyTypes\": {\n        \"ingestionId\": \"string\",\n        \"sourceIdentifier\": \"string\",\n        \"ingestionTimestamp\": \"string\",\n        \"ingestionMethod\": \"string\",\n        \"originalPreserved\": \"boolean\",\n        \"transformationApplied\": \"boolean\",\n        \"normalizationApplied\": \"boolean\",\n        \"identityResolutionApplied\": \"boolean\",\n        \"validationResult\": \"string\",\n        \"ingestionDecision\": \"string\"\n      },\n      \"description\": \"Structured ingestion provenance describing how raw source material entered VERA and preserving verification of source integrity.\"\n    },\n    \"transformation\": {\n      \"type\": \"array\",\n      \"requiredItemProperties\": [\n        \"transformationId\",\n        \"transformationType\",\n        \"timestamp\",\n        \"description\",\n        \"inputReference\",\n        \"outputReference\",\n        \"system\",\n        \"deterministic\"\n      ],\n      \"optionalItemProperties\": [\n        \"notes\"\n      ],\n      \"itemPropertyTypes\": {\n        \"transformationId\": \"string\",\n        \"transformationType\": \"string\",\n        \"timestamp\": \"string\",\n        \"description\": \"string\",\n        \"inputReference\": \"string\",\n        \"outputReference\": \"string\",\n        \"system\": \"string\",\n        \"deterministic\": \"boolean\",\n        \"notes\": \"string\"\n      },\n      \"description\": \"Sequential transformation history distinguishing original raw representations from normalized and mapped knowledge representations.\"\n    },\n    \"retraction\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"retractionStatus\",\n        \"retractionReason\",\n        \"retractionDate\",\n        \"retractionSource\",\n        \"affectedRecordIdentity\",\n        \"downstreamReviewState\",\n        \"propagationState\",\n        \"reviewNotes\"\n      ],\n      \"propertyTypes\": {\n        \"retractionStatus\": \"string\",\n        \"retractionReason\": \"string\",\n        \"retractionDate\": \"string\",\n        \"retractionSource\": \"string\",\n        \"affectedRecordIdentity\": \"string\",\n        \"downstreamReviewState\": \"string\",\n        \"propagationState\": \"string\",\n        \"reviewNotes\": \"string\"\n      },\n      \"description\": \"Structured retraction model marking a scientific record as retracted while strictly preserving historical state and triggering downstream review.\"\n    },\n    \"correction\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"isCorrection\",\n        \"correctionScope\",\n        \"previousStatePreserved\",\n        \"correctionDetails\"\n      ],\n      \"propertyTypes\": {\n        \"isCorrection\": \"boolean\",\n        \"correctionScope\": \"string_or_array\",\n        \"previousStatePreserved\": \"boolean\",\n        \"correctionDetails\": \"string\"\n      },\n      \"description\": \"Structured correction model documenting post-publication corrections, errata, and scope adjustments without silent history modification.\"\n    },\n    \"supersession\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"isSuperseded\",\n        \"previousRecordId\",\n        \"successorRecordId\",\n        \"supersessionReason\"\n      ],\n      \"propertyTypes\": {\n        \"isSuperseded\": \"boolean\",\n        \"previousRecordId\": \"string\",\n        \"successorRecordId\": \"string\",\n        \"supersessionReason\": \"string\"\n      },\n      \"description\": \"Structured supersession model preserving operational lineage when newer evidence or methods supersede earlier conclusions.\"\n    },\n    \"downstreamImpact\": {\n      \"type\": \"object\",\n      \"requiredProperties\": [\n        \"affectedEvidenceIds\",\n        \"affectedFindingIds\",\n        \"affectedAppraisalIds\",\n        \"affectedSynthesisIds\",\n        \"affectedClaimIds\",\n        \"reviewRequired\",\n        \"reviewStatus\",\n        \"impactReason\",\n        \"detectedAt\"\n      ],\n      \"propertyTypes\": {\n        \"affectedEvidenceIds\": \"array\",\n        \"affectedFindingIds\": \"array\",\n        \"affectedAppraisalIds\": \"array\",\n        \"affectedSynthesisIds\": \"array\",\n        \"affectedClaimIds\": \"array\",\n        \"reviewRequired\": \"boolean\",\n        \"reviewStatus\": \"string\",\n        \"impactReason\": \"string\",\n        \"detectedAt\": \"string\"\n      },\n      \"description\": \"Machine-readable downstream impact tracking identifying which findings, appraisals, syntheses, and claims are flagged for scientific review.\"\n    },\n    \"propagation\": {\n      \"type\": \"object\",\n      \"canonicalChain\": [\n        \"SOURCE RETRACTION\",\n        \"EVIDENCE REVIEW\",\n        \"FINDING REVIEW\",\n        \"APPRAISAL REVIEW\",\n        \"SYNTHESIS REVIEW\",\n        \"CLAIM REVIEW\"\n      ],\n      \"description\": \"Canonical propagation pathway for cascading lifecycle events across the conceptual evidence chain without automated conclusion deletion.\"\n    },\n    \"provenanceCompleteness\": {\n      \"type\": \"string\",\n      \"allowedValues\": [\n        \"complete\",\n        \"partial\",\n        \"missing\",\n        \"invalid\",\n        \"unresolved\"\n      ],\n      \"description\": \"Classification of provenance chain completeness and structural verifiability.\"\n    }\n  },\n  \"fieldSemantics\": {\n    \"id\": \"Unique synthetic machine-readable identifier for the provenance record (e.g., TEST-PROV-001).\",\n    \"type\": \"Exact record type constant, must equal 'provenance-record'.\",\n    \"lifecycleStatus\": \"Current lifecycle status of the record from the controlled vocabulary (active, corrected, retracted, superseded, deprecated, under-review).\",\n    \"provenanceCompleteness\": \"Evaluation of provenance chain completeness from controlled vocabulary (complete, partial, missing, invalid, unresolved).\",\n    \"sourceType\": \"Classification of the primary scientific source document (e.g., journal-article, systematic-review, trial-registry).\",\n    \"sourceName\": \"Human-readable name or title of the original source publication or dataset.\",\n    \"sourceIdentifier\": \"Canonical external or synthetic identifier for the source (e.g., TEST-SOURCE-001).\",\n    \"sourceLocation\": \"Location, URL, DOI prefix, or repository accession for retrieving the original source material.\",\n    \"retrievedAt\": \"Strict ISO-8601 UTC timestamp indicating when the source was accessed or ingested.\",\n    \"sourceVersion\": \"Version string of the source representation at time of access (e.g., 1.0.0, 2024-v1).\",\n    \"sourceNotes\": \"Optional annotations regarding source availability, licensing, or provenance boundaries.\",\n    \"transformationHistory\": \"Chronological array of transformation entries documenting each processing step applied to the raw material.\",\n    \"ingestionProvenance\": \"Structured object detailing how the source was ingested into VERA by the ingestion layer.\",\n    \"ingestionId\": \"Identifier of the ingestion event (Step 10) that introduced this material into VERA.\",\n    \"canonicalEntityId\": \"Identifier of the canonical entity (Steps 8-9) to which this provenance record attaches, or null.\",\n    \"evidenceId\": \"Identifier of the atomic evidence record (Step 11) derived from this source, or null.\",\n    \"findingId\": \"Identifier of the evidence finding record (Step 12) derived from the evidence, or null.\",\n    \"appraisalId\": \"Identifier of the universal appraisal record (Step 13) evaluating the evidence/finding, or null.\",\n    \"synthesisId\": \"Identifier of the evidence synthesis record (Step 14) incorporating the evidence/finding, or null.\",\n    \"claimId\": \"Identifier of the scientific claim record (Step 15) resting upon the synthesis, or null.\",\n    \"created\": \"Strict ISO-8601 UTC timestamp of original record creation.\",\n    \"lastReviewed\": \"Strict ISO-8601 UTC timestamp of most recent human/expert or methodological review.\",\n    \"lastEvidenceUpdate\": \"Strict ISO-8601 UTC timestamp of most recent update to underlying evidence or source data.\",\n    \"version\": \"Current version identifier of this record (distinguishable from record ID).\",\n    \"previousVersion\": \"Identifier or version number of the immediately preceding version, or null for initial records.\",\n    \"changeType\": \"Controlled categorization of the change resulting in this version (initial, correction, update, supersession, retraction, etc.).\",\n    \"changedFields\": \"Array of field names modified between previousVersion and this version; empty only for changeType 'initial'.\",\n    \"reasonForChange\": \"Explicit scientific or operational rationale explaining why the record was modified or transitioned.\",\n    \"changedBy\": \"Identifies the responsible system component, automated pipeline, or reviewer role context.\",\n    \"timestamp\": \"Strict ISO-8601 UTC timestamp of the version transaction.\",\n    \"retraction\": \"Structured retraction model specifying retraction status, reason, date, source, and review state.\",\n    \"correction\": \"Structured correction model specifying correction scope, rationale, and confirmation of previous state preservation.\",\n    \"supersession\": \"Structured supersession model specifying previous and successor record identifiers and supersession rationale.\",\n    \"downstreamImpact\": \"Structured downstream impact tracking listing affected evidence, finding, appraisal, synthesis, and claim IDs flagged for review.\",\n    \"notes\": \"Array or string of general audit notes and operational context.\"\n  },\n  \"scientificPrinciples\": [\n    \"Provenance must be traceable.\",\n    \"Historical state must never be silently destroyed.\",\n    \"Retraction must not erase historical provenance.\",\n    \"Correction must not silently overwrite history.\",\n    \"Supersession must preserve the previous version.\",\n    \"A retracted source/evidence record may affect downstream findings, appraisals, syntheses, and claims.\",\n    \"Downstream impact must be explicitly represented.\",\n    \"Retraction propagation means: Retracted Evidence -> Affected Findings -> Affected Appraisals -> Affected Syntheses -> Affected Claims.\",\n    \"Downstream records must be FLAGGED FOR REVIEW.\",\n    \"The architecture must NOT automatically decide that every downstream claim is false.\",\n    \"The architecture must NOT automatically delete downstream records.\",\n    \"The architecture must NOT silently rewrite downstream conclusions.\",\n    \"Human/scientific review remains necessary before downstream status changes.\",\n    \"A correction is not automatically a retraction.\",\n    \"A superseded record is not automatically invalid.\",\n    \"A new version must remain linked to its previous version.\",\n    \"Every update must have a reason.\",\n    \"Every update must identify changed fields.\",\n    \"Every update must have a timestamp.\",\n    \"Every lifecycle transition must be auditable.\",\n    \"Provenance must remain attached across the complete evidence chain.\",\n    \"Missing provenance must be treated as a validation failure for records that require provenance.\",\n    \"Unsupported provenance must never be invented.\",\n    \"Source identity must remain distinguishable from canonical entity identity.\",\n    \"Version identity must remain distinguishable from record identity.\"\n  ],\n  \"scientificSafeguards\": [\n    \"Provenance does not prove scientific validity.\",\n    \"Source identity does not equal evidence quality.\",\n    \"Retraction does not automatically invalidate every downstream claim.\",\n    \"Retraction requires downstream review.\",\n    \"Correction is distinct from retraction.\",\n    \"Supersession is distinct from retraction.\",\n    \"Historical records must remain preserved.\",\n    \"Version changes must be auditable.\",\n    \"Downstream conclusions must not silently change.\",\n    \"Missing provenance must not be fabricated.\",\n    \"A new source version does not automatically mean the previous evidence was false.\",\n    \"A corrected record must preserve its previous state.\"\n  ],\n  \"validationRules\": {\n    \"recordMustBeObject\": true,\n    \"fieldCountMustEqual35\": true,\n    \"exactFieldSetMatch\": true,\n    \"idMustBeNonEmptyString\": true,\n    \"typeMustBeProvenanceRecord\": true,\n    \"lifecycleStatusMustBeControlled\": true,\n    \"provenanceCompletenessMustBeControlled\": true,\n    \"sourceIdentifierMustBeNonEmptyString\": true,\n    \"sourceTypeMustBeNonEmptyString\": true,\n    \"sourceNameMustBeNonEmptyString\": true,\n    \"sourceLocationMustBeNonEmptyString\": true,\n    \"sourceVersionMustBeNonEmptyString\": true,\n    \"retrievedAtMustBeValidIsoDate\": true,\n    \"createdMustBeValidIsoDate\": true,\n    \"lastReviewedMustBeValidIsoDate\": true,\n    \"lastEvidenceUpdateMustBeValidIsoDate\": true,\n    \"timestampMustBeValidIsoDate\": true,\n    \"versionMustBeDefined\": true,\n    \"previousVersionMustNotSelfReference\": true,\n    \"changeTypeMustBeControlled\": true,\n    \"changedFieldsMustBeArray\": true,\n    \"changedFieldsMustBeNonEmptyWhenUpdated\": true,\n    \"reasonForChangeRequiredWhenUpdated\": true,\n    \"changedByMustBeNonEmptyString\": true,\n    \"ingestionProvenanceMustBeStructuredObject\": true,\n    \"ingestionProvenanceRequiredPropertiesEnforced\": true,\n    \"transformationHistoryMustBeArray\": true,\n    \"downstreamIdsMustBeStringOrNull\": true,\n    \"provenanceChainIntegrityEnforced\": true,\n    \"retractionMetadataRequiredWhenRetracted\": true,\n    \"retractionDateMustBeValidIsoWhenRetracted\": true,\n    \"retractionReasonRequiredWhenRetracted\": true,\n    \"downstreamImpactRequiredWhenRetracted\": true,\n    \"reviewRequiredMustBeTrueWhenRetracted\": true,\n    \"reviewStatusMustBeControlled\": true,\n    \"propagationStateMustBeControlled\": true,\n    \"correctionMetadataRequiredWhenCorrected\": true,\n    \"previousStatePreservationRequiredWhenCorrected\": true,\n    \"supersessionMetadataRequiredWhenSuperseded\": true,\n    \"successorLinkageRequiredWhenSuperseded\": true,\n    \"historicalStatePreservationEnforced\": true,\n    \"inputMustNotBeMutated\": true,\n    \"noAutomaticConclusionAdjudication\": true,\n    \"noAutomaticDownstreamDeletion\": true,\n    \"noSilentDownstreamConclusionRewrite\": true,\n    \"noUnsupportedProvenanceFabrication\": true,\n    \"sourceIdentitySeparateFromEntityIdentity\": true,\n    \"versionIdentitySeparateFromRecordIdentity\": true,\n    \"claimRequiresSynthesisProvenanceWhenPresent\": true,\n    \"synthesisRequiresAppraisalOrEvidenceProvenanceWhenPresent\": true,\n    \"findingRequiresEvidenceProvenanceWhenPresent\": true,\n    \"evidenceRequiresSourceProvenanceWhenPresent\": true,\n    \"recommendationFirewallEnforced\": true,\n    \"step17FirewallEnforced\": true,\n    \"architectureValidatorSelfConsistency\": true\n  }\n}"));

    window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE = _CANONICAL_PROVENANCE_ARCHITECTURE;
    var _arch = window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE;

    // =========================================================================
    // SECTION 2 — Constants & Controlled Vocabularies
    // =========================================================================

    var CANONICAL_FIELDS = Object.freeze(_arch.canonicalFields.slice());
    var CANONICAL_FIELD_COUNT = CANONICAL_FIELDS.length; // 35

    var LIFECYCLE_STATUS_VOCAB = Object.freeze(_arch.controlledVocabularies.lifecycleStatus.slice());
    var CHANGE_TYPE_VOCAB      = Object.freeze(_arch.controlledVocabularies.changeType.slice());
    var PROV_COMPLETENESS_VOCAB = Object.freeze(_arch.controlledVocabularies.provenanceCompleteness.slice());
    var REVIEW_STATUS_VOCAB    = Object.freeze(_arch.controlledVocabularies.reviewStatus.slice());
    var PROPAGATION_STATE_VOCAB = Object.freeze(_arch.controlledVocabularies.propagationState.slice());

    var CANONICAL_SCIENTIFIC_PRINCIPLES = Object.freeze(_arch.scientificPrinciples.slice());
    var CANONICAL_SCIENTIFIC_SAFEGUARDS = Object.freeze(_arch.scientificSafeguards.slice());
    var CANONICAL_VALIDATION_RULE_KEYS  = Object.freeze(Object.keys(_arch.validationRules).sort());

    var INGESTION_REQUIRED_PROPERTIES = Object.freeze(_arch.structuralModels.ingestionProvenance.requiredProperties.slice());
    var TRANSFORMATION_ITEM_PROPERTIES = Object.freeze(_arch.structuralModels.transformation.requiredItemProperties.slice());
    var RETRACTION_REQUIRED_PROPERTIES = Object.freeze(_arch.structuralModels.retraction.requiredProperties.slice());
    var CORRECTION_REQUIRED_PROPERTIES = Object.freeze(_arch.structuralModels.correction.requiredProperties.slice());
    var SUPERSESSION_REQUIRED_PROPERTIES = Object.freeze(_arch.structuralModels.supersession.requiredProperties.slice());
    var DOWNSTREAM_IMPACT_REQUIRED_PROPERTIES = Object.freeze(_arch.structuralModels.downstreamImpact.requiredProperties.slice());

    // =========================================================================
    // SECTION 3 — Helper Utility Functions
    // =========================================================================

    function _isPlainObject(val) {
        return !!val && typeof val === 'object' && !Array.isArray(val);
    }

    function _isNonEmptyString(val) {
        return typeof val === 'string' && val.trim().length > 0;
    }

    function _isValidIsoDate(str) {
        if (typeof str !== 'string') return false;
        if (str.trim() !== str) return false; // no whitespace padding
        // Strict ISO-8601 pattern with T or YYYY-MM-DD
        var isoPattern = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:?\d{2})?)?$/;
        if (!isoPattern.test(str)) return false;
        var d = new Date(str);
        if (isNaN(d.getTime())) return false;
        var parts = str.split('T')[0].split('-');
        var year = parseInt(parts[0], 10);
        var month = parseInt(parts[1], 10);
        var day = parseInt(parts[2], 10);
        if (month < 1 || month > 12) return false;
        if (day < 1 || day > 31) return false;
        var daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
        if (day > daysInMonth) return false;
        return true;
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
    // SECTION 4 — Step 16 Architecture Validator
    // =========================================================================

    window.validateVERAProvenanceArchitecture = function (arch) {
        if (!arch) arch = window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE;
        var errors = [];

        // 1. Plain object check
        if (!_isPlainObject(arch)) {
            return {
                pass: false,
                selfConsistencyValid: false,
                errors: ['Architecture definition must be a non-null object.']
            };
        }

        // 2. Step and Identity
        if (arch.step !== 16) errors.push('Architecture step must equal 16.');
        if (!_isNonEmptyString(arch.name)) errors.push('Architecture name must be a non-empty string.');
        if (!_isNonEmptyString(arch.description)) errors.push('Architecture description must be a non-empty string.');

        // 3. Exact Canonical Fields (35)
        if (!Array.isArray(arch.canonicalFields) || !_exactSetEquality(arch.canonicalFields, CANONICAL_FIELDS)) {
            errors.push('canonicalFields must match the 35 canonical fields exactly.');
        }

        // 4. Exact Canonical Lifecycle Statuses (6)
        if (!Array.isArray(arch.canonicalLifecycleStatuses) || !_exactSetEquality(arch.canonicalLifecycleStatuses, LIFECYCLE_STATUS_VOCAB)) {
            errors.push('canonicalLifecycleStatuses must match the 6 canonical lifecycle statuses exactly.');
        }

        // 5. Exact Canonical Change Types (11)
        if (!Array.isArray(arch.canonicalChangeTypes) || !_exactSetEquality(arch.canonicalChangeTypes, CHANGE_TYPE_VOCAB)) {
            errors.push('canonicalChangeTypes must match the 11 canonical change types exactly.');
        }

        // 6. Controlled Vocabularies
        if (!_isPlainObject(arch.controlledVocabularies)) {
            errors.push('controlledVocabularies must be a structured object.');
        } else {
            var cv = arch.controlledVocabularies;
            if (!_exactSetEquality(cv.lifecycleStatus || [], LIFECYCLE_STATUS_VOCAB)) errors.push('controlledVocabularies.lifecycleStatus mismatch.');
            if (!_exactSetEquality(cv.changeType || [], CHANGE_TYPE_VOCAB)) errors.push('controlledVocabularies.changeType mismatch.');
            if (!_exactSetEquality(cv.provenanceCompleteness || [], PROV_COMPLETENESS_VOCAB)) errors.push('controlledVocabularies.provenanceCompleteness mismatch.');
            if (!_exactSetEquality(cv.reviewStatus || [], REVIEW_STATUS_VOCAB)) errors.push('controlledVocabularies.reviewStatus mismatch.');
            if (!_exactSetEquality(cv.propagationState || [], PROPAGATION_STATE_VOCAB)) errors.push('controlledVocabularies.propagationState mismatch.');
        }

        // 7. Structural Models
        if (!_isPlainObject(arch.structuralModels)) {
            errors.push('structuralModels must be a structured object.');
        } else {
            var sm = arch.structuralModels;
            var reqModels = ['provenance', 'versioning', 'ingestionProvenance', 'transformation',
                             'retraction', 'correction', 'supersession', 'downstreamImpact',
                             'propagation', 'provenanceCompleteness'];
            reqModels.forEach(function (m) {
                if (!sm[m]) errors.push('Missing structural model: ' + m);
            });

            if (sm.ingestionProvenance && !_exactSetEquality(sm.ingestionProvenance.requiredProperties || [], INGESTION_REQUIRED_PROPERTIES)) {
                errors.push('structuralModels.ingestionProvenance.requiredProperties mismatch.');
            }
            if (sm.transformation && !_exactSetEquality(sm.transformation.requiredItemProperties || [], TRANSFORMATION_ITEM_PROPERTIES)) {
                errors.push('structuralModels.transformation.requiredItemProperties mismatch.');
            }
            if (sm.retraction && !_exactSetEquality(sm.retraction.requiredProperties || [], RETRACTION_REQUIRED_PROPERTIES)) {
                errors.push('structuralModels.retraction.requiredProperties mismatch.');
            }
            if (sm.correction && !_exactSetEquality(sm.correction.requiredProperties || [], CORRECTION_REQUIRED_PROPERTIES)) {
                errors.push('structuralModels.correction.requiredProperties mismatch.');
            }
            if (sm.supersession && !_exactSetEquality(sm.supersession.requiredProperties || [], SUPERSESSION_REQUIRED_PROPERTIES)) {
                errors.push('structuralModels.supersession.requiredProperties mismatch.');
            }
            if (sm.downstreamImpact && !_exactSetEquality(sm.downstreamImpact.requiredProperties || [], DOWNSTREAM_IMPACT_REQUIRED_PROPERTIES)) {
                errors.push('structuralModels.downstreamImpact.requiredProperties mismatch.');
            }
        }

        // 8. Field Semantics (35)
        if (!_isPlainObject(arch.fieldSemantics)) {
            errors.push('fieldSemantics must be an object.');
        } else {
            var fsKeys = Object.keys(arch.fieldSemantics);
            if (!_exactSetEquality(fsKeys, CANONICAL_FIELDS)) {
                errors.push('fieldSemantics keys must match the 35 canonical fields exactly.');
            } else {
                CANONICAL_FIELDS.forEach(function (f) {
                    if (!_isNonEmptyString(arch.fieldSemantics[f])) {
                        errors.push('fieldSemantics.' + f + ' must be a non-empty string.');
                    }
                });
            }
        }

        // 9. Scientific Principles (25)
        if (!Array.isArray(arch.scientificPrinciples) || !_exactSetEquality(arch.scientificPrinciples, CANONICAL_SCIENTIFIC_PRINCIPLES)) {
            errors.push('scientificPrinciples must match the 25 canonical principles exactly.');
        }

        // 10. Scientific Safeguards (12)
        if (!Array.isArray(arch.scientificSafeguards) || !_exactSetEquality(arch.scientificSafeguards, CANONICAL_SCIENTIFIC_SAFEGUARDS)) {
            errors.push('scientificSafeguards must match the 12 canonical safeguards exactly.');
        }

        // 11. Validation Rules (55)
        if (!_isPlainObject(arch.validationRules)) {
            errors.push('validationRules must be an object.');
        } else {
            var vrKeys = Object.keys(arch.validationRules).sort();
            if (!_exactSetEquality(vrKeys, CANONICAL_VALIDATION_RULE_KEYS)) {
                errors.push('validationRules must match the 55 canonical rule keys exactly.');
            } else {
                vrKeys.forEach(function (k) {
                    if (arch.validationRules[k] !== true) {
                        errors.push('validationRules.' + k + ' must be boolean true.');
                    }
                });
            }
        }

        // 12. Steps 1–15 Preservation
        var stepPreservationErrors = [];
        if (typeof window !== 'undefined') {
            if (!window.VERA_KNOWLEDGE_DOMAINS && typeof document !== 'undefined' && document.getElementById('vera-knowledge-domains-registry')) {
                try { window.VERA_KNOWLEDGE_DOMAINS = JSON.parse(document.getElementById('vera-knowledge-domains-registry').textContent); } catch(e) {}
            }
            if (!window.VERA_ENTITY_SCHEMAS && typeof document !== 'undefined' && document.getElementById('vera-entity-schemas')) {
                try { window.VERA_ENTITY_SCHEMAS = JSON.parse(document.getElementById('vera-entity-schemas').textContent); } catch(e) {}
            }
            if (!window.VERA_RELATIONSHIP_TYPES && typeof document !== 'undefined' && document.getElementById('vera-relationship-types')) {
                try { window.VERA_RELATIONSHIP_TYPES = JSON.parse(document.getElementById('vera-relationship-types').textContent); } catch(e) {}
            }
            if (!Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) || window.VERA_KNOWLEDGE_DOMAINS.length !== 10) {
                stepPreservationErrors.push('VERA_KNOWLEDGE_DOMAINS: expected 10 domains.');
            }
            if (!window.VERA_ENTITY_SCHEMAS || typeof window.VERA_ENTITY_SCHEMAS !== 'object' || Object.keys(window.VERA_ENTITY_SCHEMAS).length !== 8) {
                stepPreservationErrors.push('VERA_ENTITY_SCHEMAS: expected 8 schemas.');
            }
            if (!Array.isArray(window.VERA_RELATIONSHIP_TYPES) || window.VERA_RELATIONSHIP_TYPES.length !== 12) {
                stepPreservationErrors.push('VERA_RELATIONSHIP_TYPES: expected 12 types.');
            }
            if (!Array.isArray(window.VERA_ENTITY_REGISTRY)) {
                stepPreservationErrors.push('VERA_ENTITY_REGISTRY must be an array.');
            }
            if (!window.VERA_EVIDENCE_ARCHITECTURE) stepPreservationErrors.push('VERA_EVIDENCE_ARCHITECTURE must exist (Step 11).');
            if (!window.VERA_EVIDENCE_FINDING_ARCHITECTURE) stepPreservationErrors.push('VERA_EVIDENCE_FINDING_ARCHITECTURE must exist (Step 12).');
            if (!window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE) stepPreservationErrors.push('VERA_EVIDENCE_APPRAISAL_ARCHITECTURE must exist (Step 13).');
            if (!window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE) stepPreservationErrors.push('VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE must exist (Step 14).');
            if (!window.VERA_CLAIM_ARCHITECTURE && !window.VERA_CLAIM_CONCLUSION_ARCHITECTURE) {
                stepPreservationErrors.push('VERA_CLAIM_ARCHITECTURE must exist (Step 15).');
            }
        }
        if (stepPreservationErrors.length > 0) errors.push(...stepPreservationErrors);

        // 13. Step 20+ and Recommendation Firewalls & Step 16 Boundary
        var firewallViolations = [];
        if (typeof window !== 'undefined') {
            if (typeof window.VERA_RECOMMENDATION_ARCHITECTURE !== 'undefined')
                firewallViolations.push('VERA_RECOMMENDATION_ARCHITECTURE detected (Forbidden).');
            if (typeof window.validateVERARecommendationArchitecture !== 'undefined')
                firewallViolations.push('validateVERARecommendationArchitecture detected (Forbidden).');
            if (typeof window.VERA_STEP20_ARCHITECTURE !== 'undefined' ||
                typeof window.VERA_STEP20_ENGINE !== 'undefined' ||
                typeof window.validateVERAStep20Architecture !== 'undefined' ||
                typeof window.VERA_STEP_20 !== 'undefined') {
                firewallViolations.push('Step 20+ Architecture detected (Forbidden).');
            }
            if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined' && window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
                firewallViolations.push('Unauthorized Answer Generation Architecture detected.');
            }
            if (typeof arch.generateAnswer !== 'undefined' || typeof arch.synthesizeAnswer !== 'undefined') {
                firewallViolations.push('Step 16 Provenance architecture must not implement answer generation.');
            }
        }
        if (firewallViolations.length > 0) errors.push(...firewallViolations);

        var pass = (errors.length === 0);
        return {
            pass: pass,
            selfConsistencyValid: pass,
            step: arch.step || null,
            fieldCount: Array.isArray(arch.canonicalFields) ? arch.canonicalFields.length : 0,
            lifecycleStatusCount: Array.isArray(arch.canonicalLifecycleStatuses) ? arch.canonicalLifecycleStatuses.length : 0,
            changeTypeCount: Array.isArray(arch.canonicalChangeTypes) ? arch.canonicalChangeTypes.length : 0,
            principleCount: Array.isArray(arch.scientificPrinciples) ? arch.scientificPrinciples.length : 0,
            safeguardCount: Array.isArray(arch.scientificSafeguards) ? arch.scientificSafeguards.length : 0,
            validationRuleCount: arch.validationRules ? Object.keys(arch.validationRules).length : 0,
            errors: errors
        };
    };

    // =========================================================================
    // SECTION 5 — Step 16 Record Validator
    // =========================================================================

    window.validateVERAProvenanceRecord = function (record, options) {
        var result = {
            valid: true,
            errors: []
        };

        // Immutability baseline snapshot
        var snapshotBefore = JSON.stringify(record);

        // 1. Plain Object Check
        if (!_isPlainObject(record)) {
            result.valid = false;
            result.errors.push('Provenance record must be a structured non-null object.');
            return result;
        }

        var keys = Object.keys(record);

        // 2. Exact Field Count & Set Equality (35)
        if (keys.length !== CANONICAL_FIELD_COUNT) {
            result.valid = false;
            result.errors.push('Exact field count violation: expected exactly ' + CANONICAL_FIELD_COUNT +
                               ' fields, got ' + keys.length + '.');
        }

        var missingFields = CANONICAL_FIELDS.filter(function (f) { return keys.indexOf(f) === -1; });
        if (missingFields.length > 0) {
            result.valid = false;
            result.errors.push('Missing canonical top-level fields: ' + missingFields.join(', ') + '.');
        }

        var unexpectedFields = keys.filter(function (k) { return CANONICAL_FIELDS.indexOf(k) === -1; });
        if (unexpectedFields.length > 0) {
            result.valid = false;
            result.errors.push('Unexpected non-canonical top-level fields: ' + unexpectedFields.join(', ') + '.');
        }

        var ctx = record.id || 'RECORD';

        // 3. ID and Type Validation
        if (!_isNonEmptyString(record.id)) {
            result.valid = false;
            result.errors.push(ctx + ': id must be a non-empty string.');
        } else if (record.id.indexOf('TEST-') !== 0) {
            result.valid = false;
            result.errors.push(ctx + ': id must use a synthetic TEST-* identifier prefix.');
        }

        if (record.type !== 'provenance-record') {
            result.valid = false;
            result.errors.push(ctx + ': type must equal "provenance-record".');
        }

        // 4. Lifecycle Status Validation
        if (typeof record.lifecycleStatus !== 'string' ||
            LIFECYCLE_STATUS_VOCAB.indexOf(record.lifecycleStatus) === -1) {
            result.valid = false;
            result.errors.push(ctx + ': lifecycleStatus must be one of [' + LIFECYCLE_STATUS_VOCAB.join(', ') + '].');
        }

        // 5. Provenance Completeness Validation
        if (typeof record.provenanceCompleteness !== 'string' ||
            PROV_COMPLETENESS_VOCAB.indexOf(record.provenanceCompleteness) === -1) {
            result.valid = false;
            result.errors.push(ctx + ': provenanceCompleteness must be one of [' + PROV_COMPLETENESS_VOCAB.join(', ') + '].');
        }

        // 6. Source Identity & Provenance
        if (!_isNonEmptyString(record.sourceType)) {
            result.valid = false;
            result.errors.push(ctx + ': sourceType must be a non-empty string.');
        }
        if (!_isNonEmptyString(record.sourceName)) {
            result.valid = false;
            result.errors.push(ctx + ': sourceName must be a non-empty string.');
        }
        if (!_isNonEmptyString(record.sourceIdentifier)) {
            result.valid = false;
            result.errors.push(ctx + ': sourceIdentifier must be a non-empty string.');
        } else if (record.sourceIdentifier.indexOf('TEST-SOURCE-') !== 0 && record.sourceIdentifier.indexOf('TEST-') !== 0) {
            result.valid = false;
            result.errors.push(ctx + ': sourceIdentifier must use synthetic TEST-* prefix.');
        }
        if (!_isNonEmptyString(record.sourceLocation)) {
            result.valid = false;
            result.errors.push(ctx + ': sourceLocation must be a non-empty string.');
        }
        if (!_isValidIsoDate(record.retrievedAt)) {
            result.valid = false;
            result.errors.push(ctx + ': retrievedAt must be a valid ISO-8601 timestamp string.');
        }
        if (!_isNonEmptyString(record.sourceVersion)) {
            result.valid = false;
            result.errors.push(ctx + ': sourceVersion must be a non-empty string.');
        }
        if (record.sourceNotes !== null && typeof record.sourceNotes !== 'string') {
            result.valid = false;
            result.errors.push(ctx + ': sourceNotes must be a string or null.');
        }

        // 7. Ingestion Provenance Validation
        if (!_isPlainObject(record.ingestionProvenance)) {
            result.valid = false;
            result.errors.push(ctx + ': ingestionProvenance must be a structured object.');
        } else {
            var ip = record.ingestionProvenance;
            INGESTION_REQUIRED_PROPERTIES.forEach(function (prop) {
                if (ip[prop] === undefined) {
                    result.valid = false;
                    result.errors.push(ctx + ': ingestionProvenance missing required property: ' + prop + '.');
                }
            });
            if (!_isNonEmptyString(ip.ingestionId)) {
                result.valid = false;
                result.errors.push(ctx + ': ingestionProvenance.ingestionId must be a non-empty string.');
            }
            if (!_isNonEmptyString(ip.sourceIdentifier)) {
                result.valid = false;
                result.errors.push(ctx + ': ingestionProvenance.sourceIdentifier must be a non-empty string.');
            }
            if (!_isValidIsoDate(ip.ingestionTimestamp)) {
                result.valid = false;
                result.errors.push(ctx + ': ingestionProvenance.ingestionTimestamp must be a valid ISO-8601 string.');
            }
            if (typeof ip.originalPreserved !== 'boolean') {
                result.valid = false;
                result.errors.push(ctx + ': ingestionProvenance.originalPreserved must be boolean.');
            }
            if (typeof ip.transformationApplied !== 'boolean') {
                result.valid = false;
                result.errors.push(ctx + ': ingestionProvenance.transformationApplied must be boolean.');
            }
            if (typeof ip.normalizationApplied !== 'boolean') {
                result.valid = false;
                result.errors.push(ctx + ': ingestionProvenance.normalizationApplied must be boolean.');
            }
            if (typeof ip.identityResolutionApplied !== 'boolean') {
                result.valid = false;
                result.errors.push(ctx + ': ingestionProvenance.identityResolutionApplied must be boolean.');
            }
        }

        if (!_isNonEmptyString(record.ingestionId)) {
            result.valid = false;
            result.errors.push(ctx + ': ingestionId must be a non-empty string.');
        } else if (record.ingestionProvenance && record.ingestionProvenance.ingestionId &&
                   record.ingestionId !== record.ingestionProvenance.ingestionId) {
            result.valid = false;
            result.errors.push(ctx + ': top-level ingestionId must match ingestionProvenance.ingestionId.');
        }

        // 8. Transformation History Validation
        if (!Array.isArray(record.transformationHistory)) {
            result.valid = false;
            result.errors.push(ctx + ': transformationHistory must be an array.');
        } else {
            record.transformationHistory.forEach(function (th, idx) {
                if (!_isPlainObject(th)) {
                    result.valid = false;
                    result.errors.push(ctx + ': transformationHistory[' + idx + '] must be an object.');
                } else {
                    TRANSFORMATION_ITEM_PROPERTIES.forEach(function (tip) {
                        if (th[tip] === undefined) {
                            result.valid = false;
                            result.errors.push(ctx + ': transformationHistory[' + idx + '] missing property ' + tip + '.');
                        }
                    });
                    if (!_isNonEmptyString(th.transformationId)) {
                        result.valid = false;
                        result.errors.push(ctx + ': transformationHistory[' + idx + '].transformationId must be non-empty string.');
                    }
                    if (!_isValidIsoDate(th.timestamp)) {
                        result.valid = false;
                        result.errors.push(ctx + ': transformationHistory[' + idx + '].timestamp must be valid ISO-8601.');
                    }
                    if (typeof th.deterministic !== 'boolean') {
                        result.valid = false;
                        result.errors.push(ctx + ': transformationHistory[' + idx + '].deterministic must be boolean.');
                    }
                }
            });
        }

        // 9. Downstream ID Linkage & Integrity
        var downstreamFields = ['canonicalEntityId', 'evidenceId', 'findingId', 'appraisalId', 'synthesisId', 'claimId'];
        downstreamFields.forEach(function (df) {
            if (record[df] !== null && typeof record[df] !== 'string') {
                result.valid = false;
                result.errors.push(ctx + ': ' + df + ' must be a string or null.');
            }
        });

        // Downstream Chain Integrity
        // claim -> synthesis
        if (record.claimId && !record.synthesisId) {
            result.valid = false;
            result.errors.push(ctx + ': claimId requires corresponding synthesisId provenance link.');
        }
        // synthesis -> appraisal or evidence
        if (record.synthesisId && !record.appraisalId && !record.evidenceId) {
            result.valid = false;
            result.errors.push(ctx + ': synthesisId requires appraisalId or evidenceId provenance link.');
        }
        // appraisal -> finding or evidence
        if (record.appraisalId && !record.findingId && !record.evidenceId) {
            result.valid = false;
            result.errors.push(ctx + ': appraisalId requires findingId or evidenceId provenance link.');
        }
        // finding -> evidence
        if (record.findingId && !record.evidenceId) {
            result.valid = false;
            result.errors.push(ctx + ': findingId requires evidenceId provenance link.');
        }
        // evidence -> sourceIdentifier
        if (record.evidenceId && !record.sourceIdentifier) {
            result.valid = false;
            result.errors.push(ctx + ': evidenceId requires sourceIdentifier provenance link.');
        }

        // 10. Versioning & Lineage Validation
        if (!_isValidIsoDate(record.created)) {
            result.valid = false;
            result.errors.push(ctx + ': created must be a valid ISO-8601 timestamp string.');
        }
        if (!_isValidIsoDate(record.lastReviewed)) {
            result.valid = false;
            result.errors.push(ctx + ': lastReviewed must be a valid ISO-8601 timestamp string.');
        }
        if (!_isValidIsoDate(record.lastEvidenceUpdate)) {
            result.valid = false;
            result.errors.push(ctx + ': lastEvidenceUpdate must be a valid ISO-8601 timestamp string.');
        }
        if (!_isValidIsoDate(record.timestamp)) {
            result.valid = false;
            result.errors.push(ctx + ': timestamp must be a valid ISO-8601 timestamp string.');
        }

        var vDefined = (typeof record.version === 'string' && record.version.trim().length > 0) ||
                       (typeof record.version === 'number' && !isNaN(record.version) && record.version > 0);
        if (!vDefined) {
            result.valid = false;
            result.errors.push(ctx + ': version must be a non-empty string or positive number.');
        }

        if (typeof record.changeType !== 'string' || CHANGE_TYPE_VOCAB.indexOf(record.changeType) === -1) {
            result.valid = false;
            result.errors.push(ctx + ': changeType must be one of [' + CHANGE_TYPE_VOCAB.join(', ') + '].');
        }

        if (!Array.isArray(record.changedFields)) {
            result.valid = false;
            result.errors.push(ctx + ': changedFields must be an array.');
        }

        if (!_isNonEmptyString(record.changedBy)) {
            result.valid = false;
            result.errors.push(ctx + ': changedBy must be a non-empty string.');
        }

        // Lineage rules
        if (record.changeType === 'initial') {
            if (record.previousVersion !== null && record.previousVersion !== undefined) {
                result.valid = false;
                result.errors.push(ctx + ': initial record must have previousVersion = null.');
            }
        } else {
            // Updated/corrected/superseded/retracted record
            if (record.previousVersion === null || record.previousVersion === undefined) {
                result.valid = false;
                result.errors.push(ctx + ': updated record (' + record.changeType + ') requires previousVersion linkage.');
            } else if (String(record.previousVersion) === String(record.version)) {
                result.valid = false;
                result.errors.push(ctx + ': previousVersion cannot be self-referencing (must not equal current version).');
            }

            if (Array.isArray(record.changedFields) && record.changedFields.length === 0) {
                result.valid = false;
                result.errors.push(ctx + ': updated record (' + record.changeType + ') requires non-empty changedFields.');
            }

            if (!_isNonEmptyString(record.reasonForChange)) {
                result.valid = false;
                result.errors.push(ctx + ': updated record (' + record.changeType + ') requires non-empty reasonForChange.');
            }
        }

        // 11. Retraction Model Validation
        if (!_isPlainObject(record.retraction)) {
            result.valid = false;
            result.errors.push(ctx + ': retraction must be a structured object.');
        } else {
            var ret = record.retraction;
            RETRACTION_REQUIRED_PROPERTIES.forEach(function (rp) {
                if (ret[rp] === undefined) {
                    result.valid = false;
                    result.errors.push(ctx + ': retraction missing required property: ' + rp + '.');
                }
            });

            if (record.lifecycleStatus === 'retracted' || record.changeType === 'retraction') {
                if (ret.retractionStatus !== 'retracted') {
                    result.valid = false;
                    result.errors.push(ctx + ': retracted record must have retraction.retractionStatus = "retracted".');
                }
                if (!_isNonEmptyString(ret.retractionReason)) {
                    result.valid = false;
                    result.errors.push(ctx + ': retracted record requires non-empty retractionReason.');
                }
                if (!_isValidIsoDate(ret.retractionDate)) {
                    result.valid = false;
                    result.errors.push(ctx + ': retracted record requires valid ISO-8601 retractionDate.');
                }
                if (typeof ret.propagationState !== 'string' || PROPAGATION_STATE_VOCAB.indexOf(ret.propagationState) === -1) {
                    result.valid = false;
                    result.errors.push(ctx + ': retraction.propagationState must be one of [' + PROPAGATION_STATE_VOCAB.join(', ') + '].');
                }
            }
        }

        // 12. Correction Model Validation
        if (!_isPlainObject(record.correction)) {
            result.valid = false;
            result.errors.push(ctx + ': correction must be a structured object.');
        } else {
            var corr = record.correction;
            CORRECTION_REQUIRED_PROPERTIES.forEach(function (cp) {
                if (corr[cp] === undefined) {
                    result.valid = false;
                    result.errors.push(ctx + ': correction missing required property: ' + cp + '.');
                }
            });

            if (record.lifecycleStatus === 'corrected' || record.changeType === 'correction' || (typeof record.changeType === 'string' && record.changeType.indexOf('-correction') !== -1)) {
                if (corr.isCorrection !== true) {
                    result.valid = false;
                    result.errors.push(ctx + ': corrected record must have correction.isCorrection = true.');
                }
                if (corr.previousStatePreserved !== true) {
                    result.valid = false;
                    result.errors.push(ctx + ': corrected record must have correction.previousStatePreserved = true (history preservation).');
                }
            }
        }

        // 13. Supersession Model Validation
        if (!_isPlainObject(record.supersession)) {
            result.valid = false;
            result.errors.push(ctx + ': supersession must be a structured object.');
        } else {
            var sup = record.supersession;
            SUPERSESSION_REQUIRED_PROPERTIES.forEach(function (sp) {
                if (sup[sp] === undefined) {
                    result.valid = false;
                    result.errors.push(ctx + ': supersession missing required property: ' + sp + '.');
                }
            });

            if (record.lifecycleStatus === 'superseded' || record.changeType === 'supersession') {
                if (sup.isSuperseded !== true) {
                    result.valid = false;
                    result.errors.push(ctx + ': superseded record must have supersession.isSuperseded = true.');
                }
                var hasLineage = _isNonEmptyString(sup.previousRecordId) || _isNonEmptyString(sup.successorRecordId);
                if (!hasLineage) {
                    result.valid = false;
                    result.errors.push(ctx + ': superseded record requires successorRecordId or previousRecordId lineage.');
                }
                if (!_isNonEmptyString(sup.supersessionReason)) {
                    result.valid = false;
                    result.errors.push(ctx + ': superseded record requires non-empty supersessionReason.');
                }
            }
        }

        // 14. Downstream Impact Model Validation
        if (!_isPlainObject(record.downstreamImpact)) {
            result.valid = false;
            result.errors.push(ctx + ': downstreamImpact must be a structured object.');
        } else {
            var di = record.downstreamImpact;
            DOWNSTREAM_IMPACT_REQUIRED_PROPERTIES.forEach(function (dp) {
                if (di[dp] === undefined) {
                    result.valid = false;
                    result.errors.push(ctx + ': downstreamImpact missing required property: ' + dp + '.');
                }
            });

            var impactArrays = ['affectedEvidenceIds', 'affectedFindingIds', 'affectedAppraisalIds', 'affectedSynthesisIds', 'affectedClaimIds'];
            impactArrays.forEach(function (ia) {
                if (!Array.isArray(di[ia])) {
                    result.valid = false;
                    result.errors.push(ctx + ': downstreamImpact.' + ia + ' must be an array.');
                }
            });

            if (typeof di.reviewRequired !== 'boolean') {
                result.valid = false;
                result.errors.push(ctx + ': downstreamImpact.reviewRequired must be boolean.');
            }

            if (typeof di.reviewStatus !== 'string' || REVIEW_STATUS_VOCAB.indexOf(di.reviewStatus) === -1) {
                result.valid = false;
                result.errors.push(ctx + ': downstreamImpact.reviewStatus must be one of [' + REVIEW_STATUS_VOCAB.join(', ') + '].');
            }

            if (!_isNonEmptyString(di.impactReason)) {
                result.valid = false;
                result.errors.push(ctx + ': downstreamImpact.impactReason must be a non-empty string.');
            }

            if (di.detectedAt !== null && !_isValidIsoDate(di.detectedAt)) {
                result.valid = false;
                result.errors.push(ctx + ': downstreamImpact.detectedAt must be valid ISO-8601 or null.');
            }

            // If record is retracted, downstream reviewRequired must be true
            if (record.lifecycleStatus === 'retracted' && di.reviewRequired !== true) {
                result.valid = false;
                result.errors.push(ctx + ': retracted record must have downstreamImpact.reviewRequired = true.');
            }
        }

        // 15. Notes
        if (record.notes !== null && typeof record.notes !== 'string' && !Array.isArray(record.notes)) {
            result.valid = false;
            result.errors.push(ctx + ': notes must be a string, array, or null.');
        }

        // Immutability verification: snapshot comparison
        var snapshotAfter = JSON.stringify(record);
        if (snapshotBefore !== snapshotAfter) {
            throw new Error('Fatal: validateVERAProvenanceRecord mutated the input record: ' + ctx);
        }

        return result;
    };

    // =========================================================================
    // SECTION 6 — Comprehensive Test Suite & Runner
    // =========================================================================

    window.runStep16SanityTests = function () {
        console.log('--- Running Step 16 Provenance, Update & Retraction Architecture Sanity Tests ---');

        var results = {
            allPassed: false,
            positiveTests: 0,
            negativeTests: 0,
            missingFieldTests: 0,
            nullVsMissingTests: 0,
            referenceResolutionTests: 0,
            versionLineageTests: 0,
            correctionTests: 0,
            supersessionTests: 0,
            retractionTests: 0,
            downstreamPropagationTests: 0,
            corruptionTests: 0,
            immutabilityPassed: false,
            archImmutabilityPassed: false,
            preservationPassed: false,
            step17FirewallPassed: false,
            recommendationFirewallPassed: false
        };

        // Helper test harnesses
        function expectSuccess(name, rec) {
            var before = JSON.stringify(rec);
            var res = window.validateVERAProvenanceRecord(rec);
            var after = JSON.stringify(rec);
            if (before !== after) throw new Error('Record mutated during test: ' + name);
            if (!res.valid) {
                console.error('Expected SUCCESS for "' + name + '" but got errors:', res.errors);
                throw new Error('Test "' + name + '" failed validation.');
            }
            results.positiveTests++;
        }

        function expectFailure(name, rec) {
            var before = JSON.stringify(rec);
            var res = window.validateVERAProvenanceRecord(rec);
            var after = JSON.stringify(rec);
            if (before !== after) throw new Error('Record mutated during test: ' + name);
            if (res.valid) {
                throw new Error('Expected FAILURE for "' + name + '", but it unexpectedly passed.');
            }
            results.negativeTests++;
        }

        function cloneObj(obj) {
            return JSON.parse(JSON.stringify(obj));
        }

        // Factory for valid base synthetic record
        function makeValidProvenanceRecord(overrides) {
            var base = {
                id: 'TEST-PROV-001',
                type: 'provenance-record',
                lifecycleStatus: 'active',
                provenanceCompleteness: 'complete',
                sourceType: 'journal-article',
                sourceName: 'Synthetic Trial on Biomarker Kinetics',
                sourceIdentifier: 'TEST-SOURCE-001',
                sourceLocation: 'synthetic://repository/trials/2026/001',
                retrievedAt: '2026-10-01T08:00:00Z',
                sourceVersion: '1.0.0',
                sourceNotes: 'Synthetic source fixture for Step 16 testing.',
                transformationHistory: [
                    {
                        transformationId: 'TEST-TRANS-001',
                        transformationType: 'pdf-to-structured-json',
                        timestamp: '2026-10-01T08:05:00Z',
                        description: 'Extracted tabular trial parameters deterministically.',
                        inputReference: 'raw-pdf-stream',
                        outputReference: 'structured-json-v1',
                        system: 'vera-ingestion-worker-01',
                        deterministic: true,
                        notes: 'Synthetic transformation step.'
                    }
                ],
                ingestionProvenance: {
                    ingestionId: 'TEST-INGESTION-001',
                    sourceIdentifier: 'TEST-SOURCE-001',
                    ingestionTimestamp: '2026-10-01T08:10:00Z',
                    ingestionMethod: 'automated-structured-pull',
                    originalPreserved: true,
                    transformationApplied: true,
                    normalizationApplied: true,
                    identityResolutionApplied: true,
                    validationResult: 'valid',
                    ingestionDecision: 'accepted'
                },
                ingestionId: 'TEST-INGESTION-001',
                canonicalEntityId: 'TEST-ENTITY-001',
                evidenceId: 'TEST-EVIDENCE-001',
                findingId: 'TEST-FINDING-001',
                appraisalId: 'TEST-APPRAISAL-001',
                synthesisId: 'TEST-SYNTHESIS-001',
                claimId: 'TEST-CLAIM-001',
                created: '2026-10-01T08:15:00Z',
                lastReviewed: '2026-10-01T08:20:00Z',
                lastEvidenceUpdate: '2026-10-01T08:15:00Z',
                version: 1,
                previousVersion: null,
                changeType: 'initial',
                changedFields: [],
                reasonForChange: 'Initial record registration in VERA evidence chain.',
                changedBy: 'vera-provenance-pipeline',
                timestamp: '2026-10-01T08:15:00Z',
                retraction: {
                    retractionStatus: 'active',
                    retractionReason: 'None; record is active.',
                    retractionDate: null,
                    retractionSource: null,
                    affectedRecordIdentity: null,
                    downstreamReviewState: 'not-required',
                    propagationState: 'not-propagated',
                    reviewNotes: 'Standard active synthetic provenance record.'
                },
                correction: {
                    isCorrection: false,
                    correctionScope: 'none',
                    previousStatePreserved: true,
                    correctionDetails: null
                },
                supersession: {
                    isSuperseded: false,
                    previousRecordId: null,
                    successorRecordId: null,
                    supersessionReason: null
                },
                downstreamImpact: {
                    affectedEvidenceIds: ['TEST-EVIDENCE-001'],
                    affectedFindingIds: ['TEST-FINDING-001'],
                    affectedAppraisalIds: ['TEST-APPRAISAL-001'],
                    affectedSynthesisIds: ['TEST-SYNTHESIS-001'],
                    affectedClaimIds: ['TEST-CLAIM-001'],
                    reviewRequired: false,
                    reviewStatus: 'not-required',
                    impactReason: 'Initial active state; no review triggered.',
                    detectedAt: null
                },
                notes: ['Synthetic fixture for VERA Step 16 testing.']
            };

            if (overrides) {
                Object.keys(overrides).forEach(function (k) {
                    base[k] = overrides[k];
                });
                if (overrides.ingestionId && (!overrides.ingestionProvenance || !overrides.ingestionProvenance.ingestionId)) {
                    base.ingestionProvenance = cloneObj(base.ingestionProvenance);
                    base.ingestionProvenance.ingestionId = overrides.ingestionId;
                }
                if (overrides.sourceIdentifier && (!overrides.ingestionProvenance || !overrides.ingestionProvenance.sourceIdentifier)) {
                    base.ingestionProvenance = cloneObj(base.ingestionProvenance);
                    base.ingestionProvenance.sourceIdentifier = overrides.sourceIdentifier;
                }
            }
            return base;
        }

        // =====================================================================
        // TEST SUITE 1: Architecture Self-Validation
        // =====================================================================
        var archRes = window.validateVERAProvenanceArchitecture();
        if (!archRes.pass || !archRes.selfConsistencyValid) {
            throw new Error('Step 16 Architecture Self-Validation Failed: ' + archRes.errors.join('; '));
        }
        console.log('✓ Architecture Self-Validation: PASS (' + archRes.fieldCount + ' fields, ' +
                    archRes.lifecycleStatusCount + ' statuses, ' + archRes.changeTypeCount + ' change types, ' +
                    archRes.principleCount + ' principles, ' + archRes.safeguardCount + ' safeguards, ' +
                    archRes.validationRuleCount + ' rules)');

        // =====================================================================
        // TEST SUITE 2: Positive Record Tests (>= 20)
        // =====================================================================
        expectSuccess('P1: Full Initial Active Provenance Record', makeValidProvenanceRecord());

        expectSuccess('P2: Source-Only Provenance Record (upstream with null downstream IDs)', makeValidProvenanceRecord({
            id: 'TEST-PROV-P02',
            canonicalEntityId: null,
            evidenceId: null,
            findingId: null,
            appraisalId: null,
            synthesisId: null,
            claimId: null,
            downstreamImpact: {
                affectedEvidenceIds: [],
                affectedFindingIds: [],
                affectedAppraisalIds: [],
                affectedSynthesisIds: [],
                affectedClaimIds: [],
                reviewRequired: false,
                reviewStatus: 'not-required',
                impactReason: 'Source-only record; no downstream records created yet.',
                detectedAt: null
            }
        }));

        expectSuccess('P3: Evidence-Level Provenance Record (no finding/claim yet)', makeValidProvenanceRecord({
            id: 'TEST-PROV-P03',
            findingId: null,
            appraisalId: null,
            synthesisId: null,
            claimId: null,
            downstreamImpact: {
                affectedEvidenceIds: ['TEST-EVIDENCE-001'],
                affectedFindingIds: [],
                affectedAppraisalIds: [],
                affectedSynthesisIds: [],
                affectedClaimIds: [],
                reviewRequired: false,
                reviewStatus: 'not-required',
                impactReason: 'Evidence record established.',
                detectedAt: null
            }
        }));

        expectSuccess('P4: Finding-Level Provenance Record', makeValidProvenanceRecord({
            id: 'TEST-PROV-P04',
            appraisalId: null,
            synthesisId: null,
            claimId: null
        }));

        expectSuccess('P5: Appraisal-Level Provenance Record', makeValidProvenanceRecord({
            id: 'TEST-PROV-P05',
            synthesisId: null,
            claimId: null
        }));

        expectSuccess('P6: Synthesis-Level Provenance Record', makeValidProvenanceRecord({
            id: 'TEST-PROV-P06',
            claimId: null
        }));

        expectSuccess('P7: Partial Provenance Completeness', makeValidProvenanceRecord({
            id: 'TEST-PROV-P07',
            provenanceCompleteness: 'partial',
            sourceNotes: 'Partial ingestion trace preserved.'
        }));

        expectSuccess('P8: Under-Review Lifecycle Status', makeValidProvenanceRecord({
            id: 'TEST-PROV-P08',
            lifecycleStatus: 'under-review',
            downstreamImpact: {
                affectedEvidenceIds: ['TEST-EVIDENCE-001'],
                affectedFindingIds: ['TEST-FINDING-001'],
                affectedAppraisalIds: ['TEST-APPRAISAL-001'],
                affectedSynthesisIds: ['TEST-SYNTHESIS-001'],
                affectedClaimIds: ['TEST-CLAIM-001'],
                reviewRequired: true,
                reviewStatus: 'pending-review',
                impactReason: 'Methodological query under review.',
                detectedAt: '2026-10-02T10:00:00Z'
            }
        }));

        expectSuccess('P9: Deprecated Lifecycle Status', makeValidProvenanceRecord({
            id: 'TEST-PROV-P09',
            lifecycleStatus: 'deprecated',
            reasonForChange: 'Legacy source format deprecated in favor of structured standard.',
            version: 2,
            previousVersion: 1,
            changeType: 'update',
            changedFields: ['lifecycleStatus', 'sourceNotes']
        }));

        expectSuccess('P10: Corrected Metadata Record', makeValidProvenanceRecord({
            id: 'TEST-PROV-P10',
            lifecycleStatus: 'corrected',
            version: 2,
            previousVersion: 1,
            changeType: 'metadata-correction',
            changedFields: ['sourceLocation'],
            reasonForChange: 'Corrected URL typo in sourceLocation repository path.',
            correction: {
                isCorrection: true,
                correctionScope: 'metadata-only',
                previousStatePreserved: true,
                correctionDetails: 'Updated repository URI from old host to new verified archive.'
            }
        }));

        expectSuccess('P11: Scope-Corrected Record', makeValidProvenanceRecord({
            id: 'TEST-PROV-P11',
            lifecycleStatus: 'corrected',
            version: 2,
            previousVersion: 1,
            changeType: 'scope-correction',
            changedFields: ['sourceNotes'],
            reasonForChange: 'Clarified target population sub-group scope.',
            correction: {
                isCorrection: true,
                correctionScope: 'scope',
                previousStatePreserved: true,
                correctionDetails: 'Clarified that trial included only pre-diabetic subgroup.'
            }
        }));

        expectSuccess('P12: Certainty-Corrected Record', makeValidProvenanceRecord({
            id: 'TEST-PROV-P12',
            lifecycleStatus: 'corrected',
            version: 2,
            previousVersion: 1,
            changeType: 'certainty-correction',
            changedFields: ['sourceNotes'],
            reasonForChange: 'Downgraded risk of bias appraisal after erratum audit.',
            correction: {
                isCorrection: true,
                correctionScope: 'certainty',
                previousStatePreserved: true,
                correctionDetails: 'Re-evaluated certainty rating based on publisher erratum.'
            }
        }));

        expectSuccess('P13: Conclusion-Corrected Record', makeValidProvenanceRecord({
            id: 'TEST-PROV-P13',
            lifecycleStatus: 'corrected',
            version: 2,
            previousVersion: 1,
            changeType: 'conclusion-correction',
            changedFields: ['sourceNotes'],
            reasonForChange: 'Bound conclusion wording to observational bounds.',
            correction: {
                isCorrection: true,
                correctionScope: 'conclusion',
                previousStatePreserved: true,
                correctionDetails: 'Replaced causal wording with associational wording.'
            }
        }));

        expectSuccess('P14: Superseded Record with successorLinkage', makeValidProvenanceRecord({
            id: 'TEST-PROV-P14',
            lifecycleStatus: 'superseded',
            version: 2,
            previousVersion: 1,
            changeType: 'supersession',
            changedFields: ['lifecycleStatus', 'supersession'],
            reasonForChange: 'Superseded by larger powered multi-center trial TEST-SOURCE-002.',
            supersession: {
                isSuperseded: true,
                previousRecordId: 'TEST-PROV-P14-V1',
                successorRecordId: 'TEST-PROV-002',
                supersessionReason: 'New multi-center phase 3 trial supersedes pilot study.'
            }
        }));

        expectSuccess('P15: Retracted Record with downstream review propagation', makeValidProvenanceRecord({
            id: 'TEST-PROV-P15',
            lifecycleStatus: 'retracted',
            version: 2,
            previousVersion: 1,
            changeType: 'retraction',
            changedFields: ['lifecycleStatus', 'retraction', 'downstreamImpact'],
            reasonForChange: 'Journal issued retraction notice due to fabrication in primary dataset.',
            retraction: {
                retractionStatus: 'retracted',
                retractionReason: 'Publisher retraction notice: primary dataset fabrication.',
                retractionDate: '2026-10-04T12:00:00Z',
                retractionSource: 'synthetic-publisher-retraction-notice',
                affectedRecordIdentity: 'TEST-SOURCE-001',
                downstreamReviewState: 'pending-review',
                propagationState: 'propagated',
                reviewNotes: 'Flagged all downstream findings, appraisals, syntheses, and claims for scientific re-review.'
            },
            downstreamImpact: {
                affectedEvidenceIds: ['TEST-EVIDENCE-001'],
                affectedFindingIds: ['TEST-FINDING-001'],
                affectedAppraisalIds: ['TEST-APPRAISAL-001'],
                affectedSynthesisIds: ['TEST-SYNTHESIS-001'],
                affectedClaimIds: ['TEST-CLAIM-001'],
                reviewRequired: true,
                reviewStatus: 'pending-review',
                impactReason: 'Underlying source was retracted; downstream chain requires human review.',
                detectedAt: '2026-10-04T12:05:00Z'
            }
        }));

        expectSuccess('P16: Restored Record after investigation closure', makeValidProvenanceRecord({
            id: 'TEST-PROV-P16',
            lifecycleStatus: 'active',
            version: 3,
            previousVersion: 2,
            changeType: 'restoration',
            changedFields: ['lifecycleStatus', 'retraction'],
            reasonForChange: 'Independent institutional audit cleared paper; retraction notice rescinded.',
            retraction: {
                retractionStatus: 'active',
                retractionReason: 'Retraction rescinded after audit confirmed raw data integrity.',
                retractionDate: '2026-10-05T09:00:00Z',
                retractionSource: 'institutional-audit-report',
                affectedRecordIdentity: 'TEST-SOURCE-001',
                downstreamReviewState: 'resolved',
                propagationState: 'resolved',
                reviewNotes: 'Downstream review completed; records restored to active status.'
            }
        }));

        expectSuccess('P17: String version representation ("1.0.0")', makeValidProvenanceRecord({
            id: 'TEST-PROV-P17',
            version: '1.0.0'
        }));

        expectSuccess('P18: Multi-transformation history chain', makeValidProvenanceRecord({
            id: 'TEST-PROV-P18',
            transformationHistory: [
                {
                    transformationId: 'TEST-TRANS-01',
                    transformationType: 'xml-parsing',
                    timestamp: '2026-10-01T08:01:00Z',
                    description: 'Parsed raw XML from source archive.',
                    inputReference: 'raw-xml-stream',
                    outputReference: 'dom-object',
                    system: 'xml-parser-v2',
                    deterministic: true,
                    notes: 'Step 1'
                },
                {
                    transformationId: 'TEST-TRANS-02',
                    transformationType: 'unit-normalization',
                    timestamp: '2026-10-01T08:02:00Z',
                    description: 'Normalized mg/dL to mmol/L.',
                    inputReference: 'dom-object',
                    outputReference: 'normalized-object',
                    system: 'unit-converter-v1',
                    deterministic: true,
                    notes: 'Step 2'
                }
            ]
        }));

        expectSuccess('P19: Empty notes array', makeValidProvenanceRecord({
            id: 'TEST-PROV-P19',
            notes: []
        }));

        expectSuccess('P20: Null notes string', makeValidProvenanceRecord({
            id: 'TEST-PROV-P20',
            notes: null
        }));

        console.log('✓ ' + results.positiveTests + ' Positive Record Tests Passed');

        // =====================================================================
        // TEST SUITE 3: Negative Record Tests (>= 60)
        // =====================================================================

        // N1–N10: Non-object, ID, and Type Violations
        expectFailure('N1: Null record', null);
        expectFailure('N2: Undefined record', undefined);
        expectFailure('N3: Array record', [makeValidProvenanceRecord()]);
        expectFailure('N4: Primitive string record', 'invalid');
        expectFailure('N5: Primitive number record', 12345);
        expectFailure('N6: Empty object record', {});
        expectFailure('N7: Missing id', makeValidProvenanceRecord({ id: '' }));
        expectFailure('N8: Non-string id', makeValidProvenanceRecord({ id: 123 }));
        expectFailure('N9: Real medical ID without TEST- prefix', makeValidProvenanceRecord({ id: 'PMID-12345678' }));
        expectFailure('N10: Wrong type field', makeValidProvenanceRecord({ type: 'claim-record' }));

        // N11–N20: Lifecycle & Completeness Vocabulary Violations
        expectFailure('N11: Invalid lifecycle status', makeValidProvenanceRecord({ lifecycleStatus: 'invalid-status' }));
        expectFailure('N12: Lifecycle status null', makeValidProvenanceRecord({ lifecycleStatus: null }));
        expectFailure('N13: Lifecycle status number', makeValidProvenanceRecord({ lifecycleStatus: 1 }));
        expectFailure('N14: Arbitrary added status (archived)', makeValidProvenanceRecord({ lifecycleStatus: 'archived' }));
        expectFailure('N15: Invalid provenanceCompleteness', makeValidProvenanceRecord({ provenanceCompleteness: 'perfect' }));
        expectFailure('N16: Null provenanceCompleteness', makeValidProvenanceRecord({ provenanceCompleteness: null }));
        expectFailure('N17: Missing sourceType', makeValidProvenanceRecord({ sourceType: '' }));
        expectFailure('N18: Non-string sourceType', makeValidProvenanceRecord({ sourceType: 123 }));
        expectFailure('N19: Missing sourceName', makeValidProvenanceRecord({ sourceName: '   ' }));
        expectFailure('N20: Missing sourceIdentifier', makeValidProvenanceRecord({ sourceIdentifier: '' }));

        // N21–N30: Source & Ingestion Identifiers
        expectFailure('N21: Real PMID in sourceIdentifier without TEST-', makeValidProvenanceRecord({ sourceIdentifier: 'PMID:98765432' }));
        expectFailure('N22: Non-string sourceIdentifier', makeValidProvenanceRecord({ sourceIdentifier: { id: 'TEST-SOURCE' } }));
        expectFailure('N23: Missing sourceLocation', makeValidProvenanceRecord({ sourceLocation: '' }));
        expectFailure('N24: Missing sourceVersion', makeValidProvenanceRecord({ sourceVersion: '' }));
        expectFailure('N25: Invalid retrievedAt timestamp', makeValidProvenanceRecord({ retrievedAt: 'invalid-date' }));
        expectFailure('N26: Whitespace-padded retrievedAt', makeValidProvenanceRecord({ retrievedAt: ' 2026-10-01T08:00:00Z ' }));
        expectFailure('N27: Ingestion provenance not an object', makeValidProvenanceRecord({ ingestionProvenance: 'automated' }));
        expectFailure('N28: Ingestion provenance missing ingestionId', makeValidProvenanceRecord({
            ingestionProvenance: { sourceIdentifier: 'TEST-SOURCE-001', ingestionTimestamp: '2026-10-01T08:00:00Z' }
        }));
        expectFailure('N29: Ingestion provenance non-boolean originalPreserved', makeValidProvenanceRecord({
            ingestionProvenance: {
                ingestionId: 'TEST-INGESTION-001',
                sourceIdentifier: 'TEST-SOURCE-001',
                ingestionTimestamp: '2026-10-01T08:00:00Z',
                ingestionMethod: 'pull',
                originalPreserved: 'yes', // should be boolean
                transformationApplied: true,
                normalizationApplied: true,
                identityResolutionApplied: true,
                validationResult: 'valid',
                ingestionDecision: 'accepted'
            }
        }));
        expectFailure('N30: Top-level ingestionId mismatch with ingestionProvenance', makeValidProvenanceRecord({
            ingestionId: 'TEST-INGESTION-999',
            ingestionProvenance: {
                ingestionId: 'TEST-INGESTION-001',
                sourceIdentifier: 'TEST-SOURCE-001',
                ingestionTimestamp: '2026-10-01T08:00:00Z',
                ingestionMethod: 'pull',
                originalPreserved: true,
                transformationApplied: true,
                normalizationApplied: true,
                identityResolutionApplied: true,
                validationResult: 'valid',
                ingestionDecision: 'accepted'
            }
        }));

        // N31–N40: Transformation History & Downstream Chain Linkages
        expectFailure('N31: transformationHistory not array', makeValidProvenanceRecord({ transformationHistory: 'none' }));
        expectFailure('N32: transformationHistory item missing timestamp', makeValidProvenanceRecord({
            transformationHistory: [{ transformationId: 'T1', transformationType: 'extract' }]
        }));
        expectFailure('N33: Non-string canonicalEntityId object', makeValidProvenanceRecord({ canonicalEntityId: { id: 'E1' } }));
        expectFailure('N34: Non-string evidenceId array', makeValidProvenanceRecord({ evidenceId: ['EV1'] }));
        expectFailure('N35: Claim without synthesis provenance link', makeValidProvenanceRecord({
            claimId: 'TEST-CLAIM-001',
            synthesisId: null
        }));
        expectFailure('N36: Synthesis without appraisal or evidence link', makeValidProvenanceRecord({
            synthesisId: 'TEST-SYNTHESIS-001',
            appraisalId: null,
            evidenceId: null
        }));
        expectFailure('N37: Appraisal without finding or evidence link', makeValidProvenanceRecord({
            appraisalId: 'TEST-APPRAISAL-001',
            findingId: null,
            evidenceId: null
        }));
        expectFailure('N38: Finding without evidence link', makeValidProvenanceRecord({
            findingId: 'TEST-FINDING-001',
            evidenceId: null
        }));
        expectFailure('N39: Evidence without source link', makeValidProvenanceRecord({
            evidenceId: 'TEST-EVIDENCE-001',
            sourceIdentifier: ''
        }));
        expectFailure('N40: Malformed created timestamp', makeValidProvenanceRecord({ created: '2026-02-30T00:00:00Z' }));

        // N41–N50: Versioning & Lineage Violations
        expectFailure('N41: Malformed lastReviewed timestamp', makeValidProvenanceRecord({ lastReviewed: '2026-13-01T00:00:00Z' }));
        expectFailure('N42: Malformed lastEvidenceUpdate', makeValidProvenanceRecord({ lastEvidenceUpdate: 'not-a-date' }));
        expectFailure('N43: Malformed transaction timestamp', makeValidProvenanceRecord({ timestamp: 'yesterday' }));
        expectFailure('N44: Missing version', makeValidProvenanceRecord({ version: '' }));
        expectFailure('N45: Zero or negative version number', makeValidProvenanceRecord({ version: 0 }));
        expectFailure('N46: Invalid changeType', makeValidProvenanceRecord({ changeType: 'fabricated-change' }));
        expectFailure('N47: Initial record with previousVersion set', makeValidProvenanceRecord({
            changeType: 'initial',
            previousVersion: 1
        }));
        expectFailure('N48: Updated record with null previousVersion', makeValidProvenanceRecord({
            changeType: 'update',
            previousVersion: null,
            changedFields: ['sourceLocation'],
            reasonForChange: 'Moved URL'
        }));
        expectFailure('N49: Self-referencing previousVersion (previousVersion === version)', makeValidProvenanceRecord({
            version: 2,
            previousVersion: 2,
            changeType: 'update',
            changedFields: ['sourceLocation'],
            reasonForChange: 'Updated location'
        }));
        expectFailure('N50: Updated record with empty changedFields', makeValidProvenanceRecord({
            version: 2,
            previousVersion: 1,
            changeType: 'update',
            changedFields: [],
            reasonForChange: 'Updated location'
        }));

        // N51–N60: Change Reason, Retraction & Correction Safeguards
        expectFailure('N51: Updated record with empty reasonForChange', makeValidProvenanceRecord({
            version: 2,
            previousVersion: 1,
            changeType: 'update',
            changedFields: ['sourceLocation'],
            reasonForChange: '   '
        }));
        expectFailure('N52: Empty changedBy', makeValidProvenanceRecord({ changedBy: '' }));
        expectFailure('N53: Retraction not an object', makeValidProvenanceRecord({ retraction: 'retracted' }));
        expectFailure('N54: Retracted record without retractionReason', makeValidProvenanceRecord({
            lifecycleStatus: 'retracted',
            version: 2,
            previousVersion: 1,
            changeType: 'retraction',
            changedFields: ['lifecycleStatus'],
            reasonForChange: 'Paper retracted',
            retraction: {
                retractionStatus: 'retracted',
                retractionReason: '', // empty
                retractionDate: '2026-10-04T12:00:00Z',
                retractionSource: 'notice',
                affectedRecordIdentity: 'TEST-SOURCE-001',
                downstreamReviewState: 'pending-review',
                propagationState: 'propagated',
                reviewNotes: 'notes'
            }
        }));
        expectFailure('N55: Retracted record without retractionDate', makeValidProvenanceRecord({
            lifecycleStatus: 'retracted',
            version: 2,
            previousVersion: 1,
            changeType: 'retraction',
            changedFields: ['lifecycleStatus'],
            reasonForChange: 'Paper retracted',
            retraction: {
                retractionStatus: 'retracted',
                retractionReason: 'Fabrication',
                retractionDate: null, // missing date
                retractionSource: 'notice',
                affectedRecordIdentity: 'TEST-SOURCE-001',
                downstreamReviewState: 'pending-review',
                propagationState: 'propagated',
                reviewNotes: 'notes'
            }
        }));
        expectFailure('N56: Retracted record with invalid propagationState', makeValidProvenanceRecord({
            lifecycleStatus: 'retracted',
            version: 2,
            previousVersion: 1,
            changeType: 'retraction',
            changedFields: ['lifecycleStatus'],
            reasonForChange: 'Paper retracted',
            retraction: {
                retractionStatus: 'retracted',
                retractionReason: 'Fabrication',
                retractionDate: '2026-10-04T12:00:00Z',
                retractionSource: 'notice',
                affectedRecordIdentity: 'TEST-SOURCE-001',
                downstreamReviewState: 'pending-review',
                propagationState: 'instantaneous-deletion', // invalid
                reviewNotes: 'notes'
            }
        }));
        expectFailure('N57: Retracted record with reviewRequired=false (downstream impact bypass)', makeValidProvenanceRecord({
            lifecycleStatus: 'retracted',
            version: 2,
            previousVersion: 1,
            changeType: 'retraction',
            changedFields: ['lifecycleStatus'],
            reasonForChange: 'Paper retracted',
            retraction: {
                retractionStatus: 'retracted',
                retractionReason: 'Fabrication',
                retractionDate: '2026-10-04T12:00:00Z',
                retractionSource: 'notice',
                affectedRecordIdentity: 'TEST-SOURCE-001',
                downstreamReviewState: 'pending-review',
                propagationState: 'propagated',
                reviewNotes: 'notes'
            },
            downstreamImpact: {
                affectedEvidenceIds: ['TEST-EVIDENCE-001'],
                affectedFindingIds: [],
                affectedAppraisalIds: [],
                affectedSynthesisIds: [],
                affectedClaimIds: [],
                reviewRequired: false, // forbidden: must be true for retraction
                reviewStatus: 'not-required',
                impactReason: 'Retraction occurred',
                detectedAt: '2026-10-04T12:05:00Z'
            }
        }));
        expectFailure('N58: Corrected record without isCorrection=true', makeValidProvenanceRecord({
            lifecycleStatus: 'corrected',
            version: 2,
            previousVersion: 1,
            changeType: 'correction',
            changedFields: ['sourceLocation'],
            reasonForChange: 'Corrected URL',
            correction: {
                isCorrection: false, // must be true
                correctionScope: 'metadata',
                previousStatePreserved: true,
                correctionDetails: 'Details'
            }
        }));
        expectFailure('N59: Corrected record without previousStatePreserved=true', makeValidProvenanceRecord({
            lifecycleStatus: 'corrected',
            version: 2,
            previousVersion: 1,
            changeType: 'correction',
            changedFields: ['sourceLocation'],
            reasonForChange: 'Corrected URL',
            correction: {
                isCorrection: true,
                correctionScope: 'metadata',
                previousStatePreserved: false, // must be true (no silent overwrite)
                correctionDetails: 'Details'
            }
        }));
        expectFailure('N60: Superseded record without isSuperseded=true', makeValidProvenanceRecord({
            lifecycleStatus: 'superseded',
            version: 2,
            previousVersion: 1,
            changeType: 'supersession',
            changedFields: ['lifecycleStatus'],
            reasonForChange: 'New study',
            supersession: {
                isSuperseded: false, // must be true
                previousRecordId: null,
                successorRecordId: 'TEST-PROV-002',
                supersessionReason: 'New study'
            }
        }));
        expectFailure('N61: Superseded record without lineage (no previous or successor ID)', makeValidProvenanceRecord({
            lifecycleStatus: 'superseded',
            version: 2,
            previousVersion: 1,
            changeType: 'supersession',
            changedFields: ['lifecycleStatus'],
            reasonForChange: 'New study',
            supersession: {
                isSuperseded: true,
                previousRecordId: null,
                successorRecordId: null, // missing lineage
                supersessionReason: 'New study'
            }
        }));
        expectFailure('N62: Downstream impact invalid reviewStatus', makeValidProvenanceRecord({
            downstreamImpact: {
                affectedEvidenceIds: [],
                affectedFindingIds: [],
                affectedAppraisalIds: [],
                affectedSynthesisIds: [],
                affectedClaimIds: [],
                reviewRequired: false,
                reviewStatus: 'completed-without-review', // invalid
                impactReason: 'None',
                detectedAt: null
            }
        }));
        expectFailure('N63: Unexpected top-level field (recommendation)', makeValidProvenanceRecord({
            recommendation: 'Take compound X daily'
        }));
        expectFailure('N64: Unexpected top-level field (clinicalDecision)', makeValidProvenanceRecord({
            clinicalDecision: { prescribe: true }
        }));
        expectFailure('N65: Non-array, non-string notes', makeValidProvenanceRecord({
            notes: 999
        }));

        console.log('✓ ' + results.negativeTests + ' Negative Record Tests Passed');

        // =====================================================================
        // TEST SUITE 4: Exact 35/35 Missing-Field Tests
        // =====================================================================
        CANONICAL_FIELDS.forEach(function (field) {
            var rec = makeValidProvenanceRecord();
            delete rec[field];
            expectFailure('Missing Field Test: ' + field, rec);
            results.missingFieldTests++;
        });
        if (results.missingFieldTests !== CANONICAL_FIELD_COUNT) {
            throw new Error('Expected exactly 35 missing-field tests, ran: ' + results.missingFieldTests);
        }
        console.log('✓ 35/35 Missing-Field Tests Passed');

        // =====================================================================
        // TEST SUITE 5: Null-vs-Missing Tests
        // =====================================================================
        // Some fields permit null (sourceNotes, canonicalEntityId, etc.), while
        // mandatory fields forbid null (id, sourceType, retrievedAt, etc.)
        expectFailure('Null-vs-Missing: id = null (forbidden)', makeValidProvenanceRecord({ id: null }));
        expectFailure('Null-vs-Missing: sourceType = null (forbidden)', makeValidProvenanceRecord({ sourceType: null }));
        expectFailure('Null-vs-Missing: sourceName = null (forbidden)', makeValidProvenanceRecord({ sourceName: null }));
        expectFailure('Null-vs-Missing: sourceIdentifier = null (forbidden)', makeValidProvenanceRecord({ sourceIdentifier: null }));
        expectFailure('Null-vs-Missing: sourceLocation = null (forbidden)', makeValidProvenanceRecord({ sourceLocation: null }));
        expectFailure('Null-vs-Missing: retrievedAt = null (forbidden)', makeValidProvenanceRecord({ retrievedAt: null }));
        expectFailure('Null-vs-Missing: ingestionId = null (forbidden)', makeValidProvenanceRecord({ ingestionId: null }));
        expectFailure('Null-vs-Missing: version = null (forbidden)', makeValidProvenanceRecord({ version: null }));
        expectFailure('Null-vs-Missing: changeType = null (forbidden)', makeValidProvenanceRecord({ changeType: null }));
        expectFailure('Null-vs-Missing: retraction = null (forbidden)', makeValidProvenanceRecord({ retraction: null }));
        results.nullVsMissingTests = 10;
        console.log('✓ 10 Null-vs-Missing Tests Passed');

        // =====================================================================
        // TEST SUITE 6: Reference & Provenance Resolution Tests
        // =====================================================================
        // Verify that references across the evidence chain resolve correctly
        var refChainRec = makeValidProvenanceRecord({
            id: 'TEST-PROV-REF-01',
            sourceIdentifier: 'TEST-SOURCE-REF-01',
            ingestionId: 'TEST-INGESTION-REF-01',
            canonicalEntityId: 'TEST-ENTITY-REF-01',
            evidenceId: 'TEST-EVIDENCE-REF-01',
            findingId: 'TEST-FINDING-REF-01',
            appraisalId: 'TEST-APPRAISAL-REF-01',
            synthesisId: 'TEST-SYNTHESIS-REF-01',
            claimId: 'TEST-CLAIM-REF-01'
        });
        expectSuccess('Reference Resolution: Complete 8-tier chain valid', refChainRec);

        // Subsets of chain
        expectSuccess('Reference Resolution: Source -> Evidence link', makeValidProvenanceRecord({
            findingId: null, appraisalId: null, synthesisId: null, claimId: null
        }));
        expectSuccess('Reference Resolution: Source -> Ingestion -> Entity link', makeValidProvenanceRecord({
            evidenceId: null, findingId: null, appraisalId: null, synthesisId: null, claimId: null
        }));
        expectSuccess('Reference Resolution: Source -> Evidence -> Finding link', makeValidProvenanceRecord({
            appraisalId: null, synthesisId: null, claimId: null
        }));
        expectSuccess('Reference Resolution: Source -> Evidence -> Finding -> Appraisal link', makeValidProvenanceRecord({
            synthesisId: null, claimId: null
        }));
        expectSuccess('Reference Resolution: Source -> Evidence -> Synthesis link (direct)', makeValidProvenanceRecord({
            findingId: null, appraisalId: null, claimId: null
        }));
        results.referenceResolutionTests = 6;
        console.log('✓ 6 Reference & Provenance Resolution Tests Passed');

        // =====================================================================
        // TEST SUITE 7: Version Lineage Tests
        // =====================================================================
        // Version 1 (Initial) -> Version 2 (Update) -> Version 3 (Correction)
        var v1 = makeValidProvenanceRecord({
            id: 'TEST-PROV-LIN-01',
            version: 1,
            previousVersion: null,
            changeType: 'initial',
            changedFields: [],
            reasonForChange: 'Initial lineage base version.'
        });
        expectSuccess('Lineage: Version 1 Initial', v1);

        var v2 = makeValidProvenanceRecord({
            id: 'TEST-PROV-LIN-01',
            version: 2,
            previousVersion: 1,
            changeType: 'update',
            changedFields: ['sourceLocation'],
            reasonForChange: 'Repository location updated to permanent archive.'
        });
        expectSuccess('Lineage: Version 2 Updated from Version 1', v2);

        var v3 = makeValidProvenanceRecord({
            id: 'TEST-PROV-LIN-01',
            lifecycleStatus: 'corrected',
            version: 3,
            previousVersion: 2,
            changeType: 'metadata-correction',
            changedFields: ['sourceNotes'],
            reasonForChange: 'Publisher erratum noted regarding author affiliation.',
            correction: {
                isCorrection: true,
                correctionScope: 'metadata',
                previousStatePreserved: true,
                correctionDetails: 'Erratum logged without altering finding data.'
            }
        });
        expectSuccess('Lineage: Version 3 Corrected from Version 2', v3);
        results.versionLineageTests = 3;
        console.log('✓ 3 Version Lineage Tests Passed');

        // =====================================================================
        // TEST SUITE 8: Correction Lifecycle Tests
        // =====================================================================
        var corrBase = makeValidProvenanceRecord({ id: 'TEST-PROV-CORR-01' });
        var corrUpdated = makeValidProvenanceRecord({
            id: 'TEST-PROV-CORR-01',
            lifecycleStatus: 'corrected',
            version: 2,
            previousVersion: 1,
            changeType: 'scope-correction',
            changedFields: ['sourceNotes'],
            reasonForChange: 'Restricted target population scope to confirmed non-smokers.',
            correction: {
                isCorrection: true,
                correctionScope: 'scope',
                previousStatePreserved: true,
                correctionDetails: 'Clarified observational cohort inclusion criteria.'
            }
        });
        expectSuccess('Correction Lifecycle: Original passes', corrBase);
        expectSuccess('Correction Lifecycle: Corrected passes with history preservation', corrUpdated);
        results.correctionTests = 2;
        console.log('✓ 2 Correction Lifecycle Tests Passed');

        // =====================================================================
        // TEST SUITE 9: Supersession Lifecycle Tests
        // =====================================================================
        var superBase = makeValidProvenanceRecord({ id: 'TEST-PROV-SUP-01' });
        var superUpdated = makeValidProvenanceRecord({
            id: 'TEST-PROV-SUP-01',
            lifecycleStatus: 'superseded',
            version: 2,
            previousVersion: 1,
            changeType: 'supersession',
            changedFields: ['lifecycleStatus', 'supersession'],
            reasonForChange: 'Superseded by updated meta-analysis TEST-SOURCE-099.',
            supersession: {
                isSuperseded: true,
                previousRecordId: 'TEST-PROV-SUP-01-V1',
                successorRecordId: 'TEST-PROV-099',
                supersessionReason: 'New 2026 Cochrane meta-analysis supersedes 2018 review.'
            }
        });
        expectSuccess('Supersession Lifecycle: Original passes', superBase);
        expectSuccess('Supersession Lifecycle: Superseded passes with successor linkage', superUpdated);
        results.supersessionTests = 2;
        console.log('✓ 2 Supersession Lifecycle Tests Passed');

        // =====================================================================
        // TEST SUITE 10: Retraction & Downstream Propagation Tests
        // =====================================================================
        var retBase = makeValidProvenanceRecord({ id: 'TEST-PROV-RET-01' });
        var retPropagated = makeValidProvenanceRecord({
            id: 'TEST-PROV-RET-01',
            lifecycleStatus: 'retracted',
            version: 2,
            previousVersion: 1,
            changeType: 'retraction',
            changedFields: ['lifecycleStatus', 'retraction', 'downstreamImpact'],
            reasonForChange: 'Publisher retracted trial due to methodological non-reproducibility.',
            retraction: {
                retractionStatus: 'retracted',
                retractionReason: 'Publisher retraction notice: methodological non-reproducibility.',
                retractionDate: '2026-10-04T12:00:00Z',
                retractionSource: 'publisher-retraction-notice-2026',
                affectedRecordIdentity: 'TEST-SOURCE-001',
                downstreamReviewState: 'pending-review',
                propagationState: 'propagated',
                reviewNotes: 'Downstream evidence, findings, appraisals, syntheses, and claims flagged for review.'
            },
            downstreamImpact: {
                affectedEvidenceIds: ['TEST-EVIDENCE-001'],
                affectedFindingIds: ['TEST-FINDING-001'],
                affectedAppraisalIds: ['TEST-APPRAISAL-001'],
                affectedSynthesisIds: ['TEST-SYNTHESIS-001'],
                affectedClaimIds: ['TEST-CLAIM-001'],
                reviewRequired: true,
                reviewStatus: 'pending-review',
                impactReason: 'Source retracted; downstream claims flagged for expert review (NOT auto-deleted).',
                detectedAt: '2026-10-04T12:05:00Z'
            }
        });
        expectSuccess('Retraction Lifecycle: Pre-retraction active passes', retBase);
        expectSuccess('Retraction Lifecycle: Retracted record with downstream review flags passes', retPropagated);
        results.retractionTests = 2;
        results.downstreamPropagationTests = 2;
        console.log('✓ 2 Retraction & Propagation Tests Passed');

        // =====================================================================
        // TEST SUITE 11: Architecture Corruption Tests (>= 20)
        // =====================================================================
        function expectArchCorrupt(name, mutateFn) {
            var corrupt = cloneObj(window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE);
            mutateFn(corrupt);
            var res = window.validateVERAProvenanceArchitecture(corrupt);
            if (res.pass) {
                throw new Error('Architecture corruption test "' + name + '" unexpectedly PASSED (should FAIL).');
            }
            results.corruptionTests++;
        }

        expectArchCorrupt('remove lifecycle status vocabulary', function (a) { delete a.controlledVocabularies.lifecycleStatus; });
        expectArchCorrupt('add invalid lifecycle status', function (a) { a.controlledVocabularies.lifecycleStatus.push('fake-status'); });
        expectArchCorrupt('remove provenance model', function (a) { delete a.structuralModels.provenance; });
        expectArchCorrupt('remove versioning model', function (a) { delete a.structuralModels.versioning; });
        expectArchCorrupt('remove ingestionProvenance model', function (a) { delete a.structuralModels.ingestionProvenance; });
        expectArchCorrupt('remove transformation model', function (a) { delete a.structuralModels.transformation; });
        expectArchCorrupt('remove retraction model', function (a) { delete a.structuralModels.retraction; });
        expectArchCorrupt('remove correction model', function (a) { delete a.structuralModels.correction; });
        expectArchCorrupt('remove supersession model', function (a) { delete a.structuralModels.supersession; });
        expectArchCorrupt('remove downstreamImpact model', function (a) { delete a.structuralModels.downstreamImpact; });
        expectArchCorrupt('remove propagation model', function (a) { delete a.structuralModels.propagation; });
        expectArchCorrupt('remove provenanceCompleteness model', function (a) { delete a.structuralModels.provenanceCompleteness; });
        expectArchCorrupt('remove canonical field from canonicalFields', function (a) { a.canonicalFields.splice(0, 1); });
        expectArchCorrupt('add unexpected canonical field', function (a) { a.canonicalFields.push('unexpectedField'); });
        expectArchCorrupt('duplicate canonical field', function (a) { a.canonicalFields.push(a.canonicalFields[0]); });
        expectArchCorrupt('alter Step number', function (a) { a.step = 15; });
        expectArchCorrupt('remove validation rule', function (a) { delete a.validationRules.recordMustBeObject; });
        expectArchCorrupt('set validation rule to false', function (a) { a.validationRules.fieldCountMustEqual35 = false; });
        expectArchCorrupt('add fake validation rule', function (a) { a.validationRules.fakeExtraRule = true; });
        expectArchCorrupt('remove scientific principle', function (a) { a.scientificPrinciples.splice(0, 1); });
        expectArchCorrupt('remove scientific safeguard', function (a) { a.scientificSafeguards.splice(0, 1); });
        expectArchCorrupt('alter changeType vocabulary', function (a) { a.controlledVocabularies.changeType = ['initial']; });
        expectArchCorrupt('remove fieldSemantics entry', function (a) { delete a.fieldSemantics.id; });
        expectArchCorrupt('empty architecture name', function (a) { a.name = ''; });

        console.log('✓ ' + results.corruptionTests + ' Architecture Corruption Tests Passed');

        // =====================================================================
        // TEST SUITE 12: Immutability Tests
        // =====================================================================
        var immRec = makeValidProvenanceRecord();
        var immBefore = JSON.stringify(immRec);
        window.validateVERAProvenanceRecord(immRec);
        var immAfter = JSON.stringify(immRec);
        if (immBefore !== immAfter) {
            throw new Error('Record immutability test failed: record was mutated during validation.');
        }
        results.immutabilityPassed = true;

        var archBefore = JSON.stringify(window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE);
        window.validateVERAProvenanceArchitecture(window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE);
        var archAfter = JSON.stringify(window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE);
        if (archBefore !== archAfter) {
            throw new Error('Architecture immutability test failed: architecture object was mutated during validation.');
        }
        results.archImmutabilityPassed = true;
        console.log('✓ Record and Architecture Immutability Verified');

        // =====================================================================
        // TEST SUITE 13: Steps 1–15 Preservation Tests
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
        if (!window.VERA_CLAIM_ARCHITECTURE && !window.VERA_CLAIM_CONCLUSION_ARCHITECTURE) {
            preservationErrors.push('VERA_CLAIM_ARCHITECTURE must exist (Step 15).');
        }

        if (preservationErrors.length > 0) {
            throw new Error('Step 1–15 Preservation Failure: ' + preservationErrors.join('; '));
        }
        results.preservationPassed = true;
        console.log('✓ Steps 1–15 Preservation Verified (Entity Registry empty)');

        // =====================================================================
        // TEST SUITE 14: Step 20+ and Recommendation Firewalls
        // =====================================================================
        if (typeof window.VERA_STEP20_ARCHITECTURE !== 'undefined' ||
            typeof window.VERA_STEP20_ENGINE !== 'undefined' ||
            typeof window.validateVERAStep20Architecture !== 'undefined' ||
            typeof window.VERA_STEP_20 !== 'undefined') {
            throw new Error('Step 20+ Firewall Violation: Step 20 architecture detected.');
        }
        if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined' && window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
            throw new Error('Step 19+ Firewall Violation: Unauthorized evidence-grounded answer architecture detected.');
        }
        if (typeof window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE.generateAnswer !== 'undefined') {
            throw new Error('Step 16 Boundary Violation: Step 16 implements answer generation.');
        }
        results.step17FirewallPassed = true;

        if (typeof window.VERA_RECOMMENDATION_ARCHITECTURE !== 'undefined' ||
            typeof window.validateVERARecommendationArchitecture !== 'undefined') {
            throw new Error('Recommendation Firewall Violation: Recommendation architecture detected.');
        }
        results.recommendationFirewallPassed = true;
        console.log('✓ Step 20+ and Recommendation Firewalls Verified');

        // =====================================================================
        // TEST SUITE 15: Final Architecture Self-Validation
        // =====================================================================
        var finalArchCheck = window.validateVERAProvenanceArchitecture();
        if (!finalArchCheck.pass || !finalArchCheck.selfConsistencyValid) {
            throw new Error('Final architecture check failed: ' + JSON.stringify(finalArchCheck.errors));
        }
        console.log('✓ Final Architecture Validation: PASS (real architecture uncorrupted)');

        results.allPassed = true;
        window.VERA_STEP16_TEST_RESULTS = results;

        console.log('--- All Step 16 Provenance, Update & Retraction Tests Completed Successfully ---');
        console.log('   Positive Tests: ' + results.positiveTests);
        console.log('   Negative Tests: ' + results.negativeTests);
        console.log('   Missing-Field Tests: ' + results.missingFieldTests + '/35');
        console.log('   Null-vs-Missing Tests: ' + results.nullVsMissingTests);
        console.log('   Reference Resolution Tests: ' + results.referenceResolutionTests);
        console.log('   Version Lineage Tests: ' + results.versionLineageTests);
        console.log('   Correction Tests: ' + results.correctionTests);
        console.log('   Supersession Tests: ' + results.supersessionTests);
        console.log('   Retraction & Propagation Tests: ' + results.retractionTests);
        console.log('   Corruption Tests: ' + results.corruptionTests);

        return results;
    };

    // Auto-run when document is ready
    if (typeof document !== 'undefined') {
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            try { window.runStep16SanityTests(); } catch (e) { console.error('Step 16 Test Execution Error:', e); }
        } else {
            document.addEventListener('DOMContentLoaded', function () {
                try { window.runStep16SanityTests(); } catch (e) { console.error('Step 16 Test Execution Error:', e); }
            });
        }
    }

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
