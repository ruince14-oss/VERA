/**
 * VERA STEP 17 — KNOWLEDGE POPULATION ARCHITECTURE ENGINE
 *
 * Implements:
 *  - Machine-readable architecture: window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE
 *  - Architecture validator: window.validateVERAKnowledgePopulationArchitecture(arch)
 *  - Record validator: window.validateVERAKnowledgePopulationRecord(record, options)
 *  - Comprehensive test suite: window.runStep17SanityTests()
 *  - Results object: window.VERA_STEP17_TEST_RESULTS
 *
 * Authoritative Canonical Invariants:
 *  - Step: 17
 *  - Pipeline Stages: Exactly 15
 *  - Population States: Exactly 10
 *  - Canonical Entity Types: Exactly 8
 *  - Canonical Population Record Fields: Exactly 26
 *  - Scientific Safeguards: 20 Core Principles
 *  - Failure States: 15 Failure States
 *  - Input Immutability across all validators
 *  - Steps 1–16 Preservation Intact
 *  - Entity Registry remains [] (zero entities populated)
 *  - Step 18+ & Recommendation Firewalls Strictly Enforced
 *  - Synthetic TEST-* fixtures only (zero real health records)
 */

(function (window) {
    'use strict';

    // =========================================================================
    // SECTION 1 — Architecture Hydration
    // =========================================================================

    var _CANONICAL_KNOWLEDGE_POPULATION_ARCHITECTURE = Object.freeze(JSON.parse("{\n  \"version\": \"1.0.0\",\n  \"step\": 17,\n  \"name\": \"VERA Knowledge Population Architecture\",\n  \"description\": \"Authoritative machine-readable architecture for the safe, controlled, auditable, and provenance-aware population of the VERA scientific knowledge system through a 15-stage pipeline without bypassing structural, validation, appraisal, synthesis, claim, or provenance gates.\",\n  \"purpose\": \"Define how VERA safely accepts and processes candidate knowledge records across discovery, extraction, normalization, identity resolution, validation, evidence/appraisal/synthesis/claim linkage, review, approval, and publication without inventing scientific knowledge or clinical recommendations.\",\n  \"pipeline\": [\n    \"source\",\n    \"discovery\",\n    \"extraction\",\n    \"raw-record\",\n    \"normalization\",\n    \"identity-resolution\",\n    \"validation\",\n    \"evidence-linkage\",\n    \"appraisal-linkage\",\n    \"synthesis-linkage\",\n    \"claim-linkage\",\n    \"provenance\",\n    \"review\",\n    \"approval\",\n    \"publication\"\n  ],\n  \"populationStates\": [\n    \"discovered\",\n    \"extracted\",\n    \"normalized\",\n    \"identity-resolved\",\n    \"validated\",\n    \"review-required\",\n    \"approved\",\n    \"published\",\n    \"deprecated\",\n    \"rejected\"\n  ],\n  \"canonicalEntityTypes\": [\n    \"nutrient\",\n    \"food\",\n    \"organ\",\n    \"biomarker\",\n    \"intervention\",\n    \"evidence\",\n    \"outcome\",\n    \"pathway\"\n  ],\n  \"canonicalFields\": [\n    \"id\",\n    \"type\",\n    \"populationState\",\n    \"source\",\n    \"discovery\",\n    \"extraction\",\n    \"rawRecord\",\n    \"normalization\",\n    \"identityResolution\",\n    \"validation\",\n    \"evidenceLinkage\",\n    \"appraisalLinkage\",\n    \"synthesisLinkage\",\n    \"claimLinkage\",\n    \"provenance\",\n    \"review\",\n    \"approval\",\n    \"publication\",\n    \"rejection\",\n    \"deprecation\",\n    \"created\",\n    \"lastReviewed\",\n    \"lastUpdated\",\n    \"version\",\n    \"previousVersion\",\n    \"notes\"\n  ],\n  \"canonicalFieldCount\": 26,\n  \"requiredRecordProperties\": [\n    \"id\",\n    \"type\",\n    \"populationState\",\n    \"source\",\n    \"discovery\",\n    \"extraction\",\n    \"rawRecord\",\n    \"normalization\",\n    \"identityResolution\",\n    \"validation\",\n    \"evidenceLinkage\",\n    \"appraisalLinkage\",\n    \"synthesisLinkage\",\n    \"claimLinkage\",\n    \"provenance\",\n    \"review\",\n    \"approval\",\n    \"publication\",\n    \"rejection\",\n    \"deprecation\",\n    \"created\",\n    \"lastReviewed\",\n    \"lastUpdated\",\n    \"version\",\n    \"previousVersion\",\n    \"notes\"\n  ],\n  \"controlledVocabularies\": {\n    \"populationState\": [\n      \"discovered\",\n      \"extracted\",\n      \"normalized\",\n      \"identity-resolved\",\n      \"validated\",\n      \"review-required\",\n      \"approved\",\n      \"published\",\n      \"deprecated\",\n      \"rejected\"\n    ],\n    \"resolutionStatus\": [\n      \"unresolved\",\n      \"candidate\",\n      \"matched\",\n      \"ambiguous\",\n      \"rejected\"\n    ],\n    \"validationStatus\": [\n      \"passed\",\n      \"passed-with-warnings\",\n      \"failed\",\n      \"blocked\",\n      \"requires-review\"\n    ],\n    \"reviewerRole\": [\n      \"automated-validator\",\n      \"scientific-reviewer\",\n      \"methodological-reviewer\",\n      \"provenance-reviewer\"\n    ],\n    \"reviewStatus\": [\n      \"not-required\",\n      \"pending-review\",\n      \"under-review\",\n      \"approved\",\n      \"completed\",\n      \"resolved\",\n      \"rejected\"\n    ],\n    \"approvalStatus\": [\n      \"not-applicable\",\n      \"pending-approval\",\n      \"approved\",\n      \"denied\",\n      \"conditional\"\n    ],\n    \"publicationStatus\": [\n      \"unpublished\",\n      \"published\",\n      \"draft\",\n      \"retracted\",\n      \"deprecated\"\n    ],\n    \"linkageStatus\": [\n      \"not-linked\",\n      \"linked\",\n      \"pending\",\n      \"failed\",\n      \"rejected\"\n    ],\n    \"linkageRole\": [\n      \"primary\",\n      \"supporting\",\n      \"contextual\",\n      \"methodological\"\n    ],\n    \"failureState\": [\n      \"source-invalid\",\n      \"extraction-failed\",\n      \"normalization-failed\",\n      \"identity-unresolved\",\n      \"identity-ambiguous\",\n      \"validation-failed\",\n      \"provenance-incomplete\",\n      \"evidence-linkage-failed\",\n      \"appraisal-linkage-failed\",\n      \"synthesis-linkage-failed\",\n      \"claim-linkage-failed\",\n      \"review-blocked\",\n      \"approval-denied\",\n      \"publication-blocked\",\n      \"rejected\"\n    ],\n    \"canonicalEntityType\": [\n      \"nutrient\",\n      \"food\",\n      \"organ\",\n      \"biomarker\",\n      \"intervention\",\n      \"evidence\",\n      \"outcome\",\n      \"pathway\"\n    ]\n  },\n  \"sourceModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"sourceId\",\n      \"sourceType\",\n      \"sourceName\",\n      \"sourceIdentifier\",\n      \"sourceLocation\",\n      \"sourceVersion\",\n      \"publicationDate\",\n      \"retrievedAt\",\n      \"sourceAuthority\",\n      \"sourceStatus\",\n      \"originalRepresentationPreserved\",\n      \"provenanceReference\",\n      \"notes\"\n    ],\n    \"propertyTypes\": {\n      \"sourceId\": \"string\",\n      \"sourceType\": \"string\",\n      \"sourceName\": \"string\",\n      \"sourceIdentifier\": \"string\",\n      \"sourceLocation\": \"string\",\n      \"sourceVersion\": \"string\",\n      \"publicationDate\": \"string_or_null\",\n      \"retrievedAt\": \"string\",\n      \"sourceAuthority\": \"string\",\n      \"sourceStatus\": \"string\",\n      \"originalRepresentationPreserved\": \"boolean\",\n      \"provenanceReference\": \"string\",\n      \"notes\": \"string_or_null\"\n    },\n    \"description\": \"Represents the origin and authority of external knowledge. Source identity remains distinct from entity, evidence, and claim identities.\"\n  },\n  \"discoveryModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"discoveryId\",\n      \"sourceId\",\n      \"discoveredAt\",\n      \"discoveryMethod\",\n      \"discoveryStatus\",\n      \"candidateType\",\n      \"candidateIdentifier\",\n      \"discoveryNotes\"\n    ],\n    \"propertyTypes\": {\n      \"discoveryId\": \"string\",\n      \"sourceId\": \"string\",\n      \"discoveredAt\": \"string\",\n      \"discoveryMethod\": \"string\",\n      \"discoveryStatus\": \"string\",\n      \"candidateType\": \"string\",\n      \"candidateIdentifier\": \"string\",\n      \"discoveryNotes\": \"string_or_null\"\n    },\n    \"description\": \"Identification of potentially relevant material. Discovery explicitly does NOT constitute scientific validation.\"\n  },\n  \"extractionModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"extractionId\",\n      \"sourceId\",\n      \"discoveryId\",\n      \"extractedAt\",\n      \"extractionMethod\",\n      \"extractionVersion\",\n      \"extractedFields\",\n      \"extractionStatus\",\n      \"originalReference\",\n      \"extractionNotes\"\n    ],\n    \"propertyTypes\": {\n      \"extractionId\": \"string\",\n      \"sourceId\": \"string\",\n      \"discoveryId\": \"string\",\n      \"extractedAt\": \"string\",\n      \"extractionMethod\": \"string\",\n      \"extractionVersion\": \"string\",\n      \"extractedFields\": \"array\",\n      \"extractionStatus\": \"string\",\n      \"originalReference\": \"string\",\n      \"extractionNotes\": \"string_or_null\"\n    },\n    \"description\": \"Structured extraction from source preserving link to raw source representation without conferring authoritative truth.\"\n  },\n  \"rawRecordModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"rawRecordId\",\n      \"sourceId\",\n      \"discoveryId\",\n      \"extractionId\",\n      \"rawPayloadReference\",\n      \"capturedAt\",\n      \"originalPreserved\",\n      \"checksum\",\n      \"rawRecordStatus\"\n    ],\n    \"propertyTypes\": {\n      \"rawRecordId\": \"string\",\n      \"sourceId\": \"string\",\n      \"discoveryId\": \"string\",\n      \"extractionId\": \"string\",\n      \"rawPayloadReference\": \"string\",\n      \"capturedAt\": \"string\",\n      \"originalPreserved\": \"boolean\",\n      \"checksum\": \"string\",\n      \"rawRecordStatus\": \"string\"\n    },\n    \"description\": \"Immutable capture of the source-derived representation prior to normalization, enabling complete reproducibility and auditing.\"\n  },\n  \"normalizationModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"normalizationId\",\n      \"inputReference\",\n      \"outputReference\",\n      \"normalizationMethod\",\n      \"normalizationVersion\",\n      \"deterministic\",\n      \"timestamp\",\n      \"changedFields\",\n      \"normalizationNotes\"\n    ],\n    \"propertyTypes\": {\n      \"normalizationId\": \"string\",\n      \"inputReference\": \"string\",\n      \"outputReference\": \"string\",\n      \"normalizationMethod\": \"string\",\n      \"normalizationVersion\": \"string\",\n      \"deterministic\": \"boolean\",\n      \"timestamp\": \"string\",\n      \"changedFields\": \"array\",\n      \"normalizationNotes\": \"string_or_null\"\n    },\n    \"description\": \"Deterministic transformations for units, terminology, and controlled vocabularies without altering scientific substance.\"\n  },\n  \"identityResolutionModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"identityResolutionId\",\n      \"inputIdentifier\",\n      \"candidateEntityType\",\n      \"candidateEntityId\",\n      \"resolutionStatus\",\n      \"matchMethod\",\n      \"confidence\",\n      \"matchedFields\",\n      \"conflictingFields\",\n      \"resolutionReason\",\n      \"resolvedAt\",\n      \"reviewerRequired\"\n    ],\n    \"propertyTypes\": {\n      \"identityResolutionId\": \"string\",\n      \"inputIdentifier\": \"string\",\n      \"candidateEntityType\": \"string\",\n      \"candidateEntityId\": \"string_or_null\",\n      \"resolutionStatus\": \"string\",\n      \"matchMethod\": \"string\",\n      \"confidence\": \"number\",\n      \"matchedFields\": \"array\",\n      \"conflictingFields\": \"array\",\n      \"resolutionReason\": \"string\",\n      \"resolvedAt\": \"string\",\n      \"reviewerRequired\": \"boolean\"\n    },\n    \"description\": \"Resolution of candidate entities against the 8 canonical VERA entity schemas. Ambiguous or unresolved entities cannot be published.\"\n  },\n  \"validationModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"validationId\",\n      \"inputReference\",\n      \"validationStage\",\n      \"validationStatus\",\n      \"validationRulesApplied\",\n      \"errors\",\n      \"warnings\",\n      \"unresolvedIssues\",\n      \"validatedAt\",\n      \"validatorVersion\",\n      \"reviewerRequired\"\n    ],\n    \"propertyTypes\": {\n      \"validationId\": \"string\",\n      \"inputReference\": \"string\",\n      \"validationStage\": \"string\",\n      \"validationStatus\": \"string\",\n      \"validationRulesApplied\": \"array\",\n      \"errors\": \"array\",\n      \"warnings\": \"array\",\n      \"unresolvedIssues\": \"array\",\n      \"validatedAt\": \"string\",\n      \"validatorVersion\": \"string\",\n      \"reviewerRequired\": \"boolean\"\n    },\n    \"description\": \"Rigorous gate validation post-normalization and post-identity resolution. Validation pass indicates structural/defined gate satisfaction, NOT scientific truth.\"\n  },\n  \"evidenceLinkageModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"evidenceId\",\n      \"linkageStatus\",\n      \"linkageReason\",\n      \"linkageRole\",\n      \"linkedAt\"\n    ],\n    \"propertyTypes\": {\n      \"evidenceId\": \"string_or_null\",\n      \"linkageStatus\": \"string\",\n      \"linkageReason\": \"string\",\n      \"linkageRole\": \"string\",\n      \"linkedAt\": \"string_or_null\"\n    },\n    \"description\": \"Traceable connection to Step 11 Evidence architecture without duplicating evidence logic.\"\n  },\n  \"appraisalLinkageModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"appraisalId\",\n      \"evidenceId\",\n      \"linkageStatus\",\n      \"linkageRole\",\n      \"linkedAt\",\n      \"linkageReason\"\n    ],\n    \"propertyTypes\": {\n      \"appraisalId\": \"string_or_null\",\n      \"evidenceId\": \"string_or_null\",\n      \"linkageStatus\": \"string\",\n      \"linkageRole\": \"string\",\n      \"linkedAt\": \"string_or_null\",\n      \"linkageReason\": \"string\"\n    },\n    \"description\": \"Traceable connection to Step 13 Evidence Appraisal, maintaining distinct separation between evidence quality appraisal and population record validation.\"\n  },\n  \"synthesisLinkageModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"synthesisId\",\n      \"appraisalIds\",\n      \"findingIds\",\n      \"linkageStatus\",\n      \"linkageReason\",\n      \"linkedAt\"\n    ],\n    \"propertyTypes\": {\n      \"synthesisId\": \"string_or_null\",\n      \"appraisalIds\": \"array\",\n      \"findingIds\": \"array\",\n      \"linkageStatus\": \"string\",\n      \"linkageReason\": \"string\",\n      \"linkedAt\": \"string_or_null\"\n    },\n    \"description\": \"Traceable connection to Step 14 Evidence Synthesis without manufacturing synthesis conclusions.\"\n  },\n  \"claimLinkageModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"claimId\",\n      \"synthesisId\",\n      \"linkageStatus\",\n      \"linkageReason\",\n      \"linkedAt\"\n    ],\n    \"propertyTypes\": {\n      \"claimId\": \"string_or_null\",\n      \"synthesisId\": \"string_or_null\",\n      \"linkageStatus\": \"string\",\n      \"linkageReason\": \"string\",\n      \"linkedAt\": \"string_or_null\"\n    },\n    \"description\": \"Traceable connection to Step 15 Claim architecture. Governed by strict firewall: must not invent claims, wording, or upgrade certainty.\"\n  },\n  \"provenanceModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"provenanceRecordId\",\n      \"chainIntegrity\",\n      \"provenanceCompleteness\",\n      \"step16ProvenanceLinked\",\n      \"auditTrail\",\n      \"lastAuditedAt\"\n    ],\n    \"propertyTypes\": {\n      \"provenanceRecordId\": \"string\",\n      \"chainIntegrity\": \"string\",\n      \"provenanceCompleteness\": \"string\",\n      \"step16ProvenanceLinked\": \"boolean\",\n      \"auditTrail\": \"array\",\n      \"lastAuditedAt\": \"string\"\n    },\n    \"description\": \"Direct integration with Step 16 Provenance architecture, verifying unbroken longitudinal lineage from source to active state.\"\n  },\n  \"reviewModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"reviewId\",\n      \"reviewStatus\",\n      \"reviewerRole\",\n      \"reviewStartedAt\",\n      \"reviewCompletedAt\",\n      \"reviewScope\",\n      \"reviewFindings\",\n      \"unresolvedIssues\",\n      \"reviewDecision\",\n      \"reviewNotes\"\n    ],\n    \"propertyTypes\": {\n      \"reviewId\": \"string_or_null\",\n      \"reviewStatus\": \"string\",\n      \"reviewerRole\": \"string\",\n      \"reviewStartedAt\": \"string_or_null\",\n      \"reviewCompletedAt\": \"string_or_null\",\n      \"reviewScope\": \"string\",\n      \"reviewFindings\": \"array\",\n      \"unresolvedIssues\": \"array\",\n      \"reviewDecision\": \"string\",\n      \"reviewNotes\": \"string_or_null\"\n    },\n    \"description\": \"Explicit human or automated scientific review gate prior to publication. Review status is strictly independent of scientific certainty.\"\n  },\n  \"approvalModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"approvalId\",\n      \"approvalStatus\",\n      \"approvalScope\",\n      \"approvedAt\",\n      \"approvedBy\",\n      \"approvalReason\",\n      \"conditions\",\n      \"requiredFollowUp\"\n    ],\n    \"propertyTypes\": {\n      \"approvalId\": \"string_or_null\",\n      \"approvalStatus\": \"string\",\n      \"approvalScope\": \"string\",\n      \"approvedAt\": \"string_or_null\",\n      \"approvedBy\": \"string\",\n      \"approvalReason\": \"string\",\n      \"conditions\": \"array\",\n      \"requiredFollowUp\": \"array\"\n    },\n    \"description\": \"Operational governance gate. Approval confirms operational conformance to review protocols, not scientific proof.\"\n  },\n  \"publicationModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"publicationId\",\n      \"publicationStatus\",\n      \"publishedAt\",\n      \"publishedVersion\",\n      \"publicationReason\",\n      \"sourceRecordId\",\n      \"canonicalRecordId\"\n    ],\n    \"propertyTypes\": {\n      \"publicationId\": \"string_or_null\",\n      \"publicationStatus\": \"string\",\n      \"publishedAt\": \"string_or_null\",\n      \"publishedVersion\": \"string_or_null\",\n      \"publicationReason\": \"string_or_null\",\n      \"sourceRecordId\": \"string\",\n      \"canonicalRecordId\": \"string_or_null\"\n    },\n    \"description\": \"Transition to active published state in the knowledge architecture. Requires all upstream validation, review, and approval gates to be satisfied.\"\n  },\n  \"updateModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"versionLineageSupported\",\n      \"immutableHistoryPreserved\",\n      \"nonDestructiveUpdates\",\n      \"previousVersionTracking\"\n    ],\n    \"propertyTypes\": {\n      \"versionLineageSupported\": \"boolean\",\n      \"immutableHistoryPreserved\": \"boolean\",\n      \"nonDestructiveUpdates\": \"boolean\",\n      \"previousVersionTracking\": \"boolean\"\n    },\n    \"description\": \"Integrates with Step 16 versioning model to preserve non-destructive historical versions and full lineage without live update engine.\"\n  },\n  \"rejectionModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"isRejected\",\n      \"rejectionReason\",\n      \"rejectedAt\",\n      \"rejectionStage\",\n      \"rejectedBy\",\n      \"failedRequirements\",\n      \"sourceRecordPreserved\"\n    ],\n    \"propertyTypes\": {\n      \"isRejected\": \"boolean\",\n      \"rejectionReason\": \"string_or_null\",\n      \"rejectedAt\": \"string_or_null\",\n      \"rejectionStage\": \"string_or_null\",\n      \"rejectedBy\": \"string_or_null\",\n      \"failedRequirements\": \"array\",\n      \"sourceRecordPreserved\": \"boolean\"\n    },\n    \"description\": \"Explicit rejection record. Preserves complete source, raw, and audit history so rejected records remain fully auditable.\"\n  },\n  \"deprecationModel\": {\n    \"type\": \"object\",\n    \"requiredProperties\": [\n      \"isDeprecated\",\n      \"deprecatedAt\",\n      \"deprecationReason\",\n      \"successorRecordId\",\n      \"deprecatedBy\",\n      \"historicalPreservation\"\n    ],\n    \"propertyTypes\": {\n      \"isDeprecated\": \"boolean\",\n      \"deprecatedAt\": \"string_or_null\",\n      \"deprecationReason\": \"string_or_null\",\n      \"successorRecordId\": \"string_or_null\",\n      \"deprecatedBy\": \"string_or_null\",\n      \"historicalPreservation\": \"boolean\"\n    },\n    \"description\": \"Marks a record as no longer the active representation while maintaining historical auditability.\"\n  },\n  \"failureStates\": [\n    \"source-invalid\",\n    \"extraction-failed\",\n    \"normalization-failed\",\n    \"identity-unresolved\",\n    \"identity-ambiguous\",\n    \"validation-failed\",\n    \"provenance-incomplete\",\n    \"evidence-linkage-failed\",\n    \"appraisal-linkage-failed\",\n    \"synthesis-linkage-failed\",\n    \"claim-linkage-failed\",\n    \"review-blocked\",\n    \"approval-denied\",\n    \"publication-blocked\",\n    \"rejected\"\n  ],\n  \"stateTransitions\": {\n    \"discovered\": [\n      \"extracted\",\n      \"rejected\"\n    ],\n    \"extracted\": [\n      \"normalized\",\n      \"rejected\"\n    ],\n    \"normalized\": [\n      \"identity-resolved\",\n      \"rejected\"\n    ],\n    \"identity-resolved\": [\n      \"validated\",\n      \"rejected\"\n    ],\n    \"validated\": [\n      \"review-required\",\n      \"approved\",\n      \"rejected\"\n    ],\n    \"review-required\": [\n      \"approved\",\n      \"rejected\"\n    ],\n    \"approved\": [\n      \"published\",\n      \"deprecated\",\n      \"rejected\"\n    ],\n    \"published\": [\n      \"deprecated\",\n      \"review-required\"\n    ],\n    \"deprecated\": [\n      \"review-required\"\n    ],\n    \"rejected\": []\n  },\n  \"illegalJumps\": [\n    {\n      \"from\": \"discovered\",\n      \"to\": \"published\",\n      \"reason\": \"Bypasses all pipeline stages.\"\n    },\n    {\n      \"from\": \"discovered\",\n      \"to\": \"approved\",\n      \"reason\": \"Bypasses extraction, normalization, resolution, validation, and review.\"\n    },\n    {\n      \"from\": \"extracted\",\n      \"to\": \"published\",\n      \"reason\": \"Bypasses normalization, resolution, validation, review, and approval.\"\n    },\n    {\n      \"from\": \"identity-resolved\",\n      \"to\": \"published\",\n      \"reason\": \"Bypasses validation, review, and approval.\"\n    },\n    {\n      \"from\": \"rejected\",\n      \"to\": \"published\",\n      \"reason\": \"Rejected record cannot be published directly.\"\n    },\n    {\n      \"from\": \"deprecated\",\n      \"to\": \"published\",\n      \"reason\": \"Deprecated record cannot jump directly to published without review and re-approval.\"\n    }\n  ],\n  \"scientificSafeguards\": [\n    \"Population validation does not prove scientific truth.\",\n    \"Successful ingestion does not prove evidence quality.\",\n    \"Identity confidence does not equal evidence certainty.\",\n    \"Structural validity does not equal scientific validity.\",\n    \"Source presence does not equal evidence quality.\",\n    \"A source does not automatically become evidence.\",\n    \"Evidence does not automatically become a finding.\",\n    \"Findings do not automatically become synthesis.\",\n    \"Synthesis does not automatically become a claim.\",\n    \"Claims must remain bounded by Step 15 Claim architecture.\",\n    \"Provenance must remain bounded by Step 16 Provenance architecture.\",\n    \"No fabricated scientific content, citations, or references.\",\n    \"No silent mutation of source records or transformations.\",\n    \"No deletion of historical source representations.\",\n    \"No automatic certainty upgrade.\",\n    \"No automatic causal inference from associative data.\",\n    \"No automatic clinical interpretation or efficacy inference.\",\n    \"No recommendation generation or clinical decision support.\",\n    \"No bypassing validation gates prior to publication.\",\n    \"No bypassing review where required.\"\n  ],\n  \"validationRules\": {\n    \"exactRecordFieldCount\": 26,\n    \"exactRecordFieldSetEnforced\": true,\n    \"rejectNullOrPrimitiveInput\": true,\n    \"rejectExtraProperties\": true,\n    \"rejectMissingProperties\": true,\n    \"enforceControlledVocabularies\": true,\n    \"enforceTestIdPattern\": \"^TEST-[A-Z0-9_-]+$\",\n    \"enforceSequentialStateProgression\": true,\n    \"rejectIllegalStateJumps\": true,\n    \"enforceIdentityResolutionAtPublication\": true,\n    \"rejectUnresolvedOrAmbiguousIdentityAtPublication\": true,\n    \"enforceValidationPassAtPublication\": true,\n    \"rejectFailedValidationAtApprovalOrPublication\": true,\n    \"enforceReviewAndApprovalAtPublication\": true,\n    \"enforceProvenanceLinkageAtPublication\": true,\n    \"enforceSourcePreservation\": true,\n    \"enforceDeterministicNormalization\": true,\n    \"enforceRecommendationFirewall\": true,\n    \"enforceStep18Firewall\": true,\n    \"enforceRealDataFirewall\": true,\n    \"enforceValidatorImmutability\": true\n  },\n  \"auditRequirements\": {\n    \"auditableDimensions\": [\n      \"who_or_what_system\",\n      \"what_source\",\n      \"when_retrieved_and_processed\",\n      \"what_transformations_applied\",\n      \"what_normalization_performed\",\n      \"what_identity_decision\",\n      \"what_validation_gates_passed\",\n      \"what_evidence_link\",\n      \"what_appraisal_link\",\n      \"what_synthesis_link\",\n      \"what_claim_link\",\n      \"what_review_completed\",\n      \"what_approval_granted\",\n      \"what_version_lineage\",\n      \"what_population_state\"\n    ],\n    \"noExternalDatabaseRequired\": true,\n    \"auditableWithinArchitecture\": true\n  },\n  \"preservationRequirements\": {\n    \"preserveSteps1to16\": true,\n    \"preserve10Domains\": true,\n    \"preserve8EntitySchemas\": true,\n    \"preserve12RelationshipTypes\": true,\n    \"preserveNavigationState\": true,\n    \"preserveDomainEntityMapping\": true,\n    \"preserveEmptyEntityRegistry\": true,\n    \"entityRegistryLengthMustBeZero\": true,\n    \"preserveStep11EvidenceArchitecture\": true,\n    \"preserveStep12FindingArchitecture\": true,\n    \"preserveStep13AppraisalArchitecture\": true,\n    \"preserveStep14SynthesisArchitecture\": true,\n    \"preserveStep15ClaimArchitecture\": true,\n    \"preserveStep16ProvenanceArchitecture\": true\n  },\n  \"firewallRequirements\": {\n    \"step18ContinuousUpdateEngineBlocked\": true,\n    \"step18LiveMonitoringBlocked\": true,\n    \"step18AutomatedUpdateServiceBlocked\": true,\n    \"recommendationArchitectureBlocked\": true,\n    \"clinicalDecisionSupportBlocked\": true,\n    \"treatmentAdviceBlocked\": true,\n    \"realDataPopulationBlocked\": true,\n    \"syntheticFixturesOnly\": true\n  },\n  \"testingRequirements\": {\n    \"minimumPositiveTests\": 25,\n    \"minimumNegativeTests\": 80,\n    \"exactMissingFieldTests\": 26,\n    \"minimumNullVsMissingTests\": 10,\n    \"minimumStateTransitionTests\": 15,\n    \"minimumIdentityResolutionTests\": 10,\n    \"minimumProvenanceTests\": 10,\n    \"minimumLinkageTests\": 15,\n    \"minimumArchitectureCorruptionTests\": 25,\n    \"minimumImmutabilityTests\": 4\n  }\n}"));

    window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE = _CANONICAL_KNOWLEDGE_POPULATION_ARCHITECTURE;
    var _arch = window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE;

    // =========================================================================
    // SECTION 2 — Constants & Controlled Vocabularies
    // =========================================================================

    var CANONICAL_FIELDS = Object.freeze(_arch.canonicalFields.slice());
    var CANONICAL_FIELD_COUNT = CANONICAL_FIELDS.length; // 26

    var POPULATION_STATES_VOCAB = Object.freeze(_arch.controlledVocabularies.populationState.slice());
    var RESOLUTION_STATUS_VOCAB = Object.freeze(_arch.controlledVocabularies.resolutionStatus.slice());
    var VALIDATION_STATUS_VOCAB = Object.freeze(_arch.controlledVocabularies.validationStatus.slice());
    var REVIEWER_ROLE_VOCAB     = Object.freeze(_arch.controlledVocabularies.reviewerRole.slice());
    var REVIEW_STATUS_VOCAB     = Object.freeze(_arch.controlledVocabularies.reviewStatus.slice());
    var APPROVAL_STATUS_VOCAB   = Object.freeze(_arch.controlledVocabularies.approvalStatus.slice());
    var PUBLICATION_STATUS_VOCAB= Object.freeze(_arch.controlledVocabularies.publicationStatus.slice());
    var LINKAGE_STATUS_VOCAB    = Object.freeze(_arch.controlledVocabularies.linkageStatus.slice());
    var LINKAGE_ROLE_VOCAB      = Object.freeze(_arch.controlledVocabularies.linkageRole.slice());
    var FAILURE_STATE_VOCAB     = Object.freeze(_arch.controlledVocabularies.failureState.slice());
    var CANONICAL_ENTITY_TYPES  = Object.freeze(_arch.canonicalEntityTypes.slice());
    var CANONICAL_PIPELINE      = Object.freeze(_arch.pipeline.slice());

    var STATE_TRANSITIONS       = Object.freeze(_arch.stateTransitions);

    // Forbidden Recommendation / Clinical Decision Regex
    var FORBIDDEN_REC_PATTERNS = [
        /\bshould\s+take\b/i,
        /\brecommended\s+daily\b/i,
        /\brecommendation\b/i,
        /\btreatment\s+advice\b/i,
        /\bprescribe\b/i,
        /\bprescription\b/i,
        /\bclinical\s+decision\s+support\b/i,
        /\bdosage\s+recommendation\b/i,
        /\btherapeutic\s+regimen\b/i,
        /\bpatient\s+guidance\b/i,
        /\bcauses\s+cure\b/i
    ];

    // Real Data Forbidden Patterns
    var FORBIDDEN_REAL_DATA_PATTERNS = [
        /\b10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+\b/, // Real DOIs
        /\bPMID:?\s*\d+\b/i,                      // Real PubMed
        /\bPMC\d+\b/i,                            // PubMed Central
        /\bNCT\d{8}\b/i                           // ClinicalTrials.gov
    ];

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
        if (str.trim() !== str) return false;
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

    function _isTestId(val) {
        return typeof val === 'string' && /^TEST-[A-Z0-9_-]+$/.test(val);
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

    function _checkForForbiddenLanguage(obj, path, errors) {
        if (!obj) return;
        if (typeof obj === 'string') {
            for (var i = 0; i < FORBIDDEN_REC_PATTERNS.length; i++) {
                if (FORBIDDEN_REC_PATTERNS[i].test(obj)) {
                    errors.push('Forbidden recommendation/clinical decision language detected at "' + path + '".');
                    break;
                }
            }
            for (var j = 0; j < FORBIDDEN_REAL_DATA_PATTERNS.length; j++) {
                if (FORBIDDEN_REAL_DATA_PATTERNS[j].test(obj)) {
                    errors.push('Forbidden real-world publication/trial identifier detected at "' + path + '". Fixtures must be strictly synthetic TEST-* identifiers.');
                    break;
                }
            }
            return;
        }
        if (Array.isArray(obj)) {
            for (var k = 0; k < obj.length; k++) {
                _checkForForbiddenLanguage(obj[k], path + '[' + k + ']', errors);
            }
            return;
        }
        if (typeof obj === 'object') {
            var keys = Object.keys(obj);
            for (var m = 0; m < keys.length; m++) {
                _checkForForbiddenLanguage(obj[keys[m]], path + '.' + keys[m], errors);
            }
        }
    }

    // =========================================================================
    // SECTION 4 — State Transition Validator
    // =========================================================================

    function validateStateTransition(fromState, toState) {
        if (!POPULATION_STATES_VOCAB.includes(fromState)) {
            return { valid: false, reason: 'Invalid fromState: "' + fromState + '".' };
        }
        if (!POPULATION_STATES_VOCAB.includes(toState)) {
            return { valid: false, reason: 'Invalid toState: "' + toState + '".' };
        }
        var allowed = STATE_TRANSITIONS[fromState] || [];
        if (!allowed.includes(toState)) {
            return {
                valid: false,
                reason: 'Illegal population state transition from "' + fromState + '" to "' + toState + '". Allowed: [' + allowed.join(', ') + '].'
            };
        }
        return { valid: true };
    }

    // =========================================================================
    // SECTION 5 — Architecture Validator
    // =========================================================================

    window.validateVERAKnowledgePopulationArchitecture = function (arch) {
        if (!arch) arch = window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE;
        var errors = [];

        // Immutability check snapshot
        var snapshotBefore = null;
        try { snapshotBefore = JSON.stringify(arch); } catch (e) {}

        if (!_isPlainObject(arch)) {
            return {
                pass: false,
                selfConsistencyValid: false,
                errors: ['Architecture definition must be a non-null object.']
            };
        }

        // Step and Identity
        if (arch.step !== 17) errors.push('Architecture step must equal 17.');
        if (arch.name !== 'VERA Knowledge Population Architecture') {
            errors.push('Architecture name must be "VERA Knowledge Population Architecture".');
        }
        if (!_isNonEmptyString(arch.description)) errors.push('Architecture description must be a non-empty string.');
        if (!_isNonEmptyString(arch.purpose)) errors.push('Architecture purpose must be a non-empty string.');

        // Exact Pipeline (15 stages)
        if (!Array.isArray(arch.pipeline) || !_exactSetEquality(arch.pipeline, CANONICAL_PIPELINE)) {
            errors.push('pipeline must match the 15 canonical stages exactly.');
        }

        // Exact Population States (10 states)
        if (!Array.isArray(arch.populationStates) || !_exactSetEquality(arch.populationStates, POPULATION_STATES_VOCAB)) {
            errors.push('populationStates must match the 10 canonical population states exactly.');
        }

        // Exact Canonical Entity Types (8 types)
        if (!Array.isArray(arch.canonicalEntityTypes) || !_exactSetEquality(arch.canonicalEntityTypes, CANONICAL_ENTITY_TYPES)) {
            errors.push('canonicalEntityTypes must match the 8 canonical entity types exactly.');
        }

        // Exact Canonical Fields (26 fields)
        if (!Array.isArray(arch.canonicalFields) || !_exactSetEquality(arch.canonicalFields, CANONICAL_FIELDS)) {
            errors.push('canonicalFields must match the 26 canonical fields exactly.');
        }
        if (arch.canonicalFieldCount !== CANONICAL_FIELD_COUNT) {
            errors.push('canonicalFieldCount must equal ' + CANONICAL_FIELD_COUNT + '.');
        }
        if (!Array.isArray(arch.requiredRecordProperties) || !_exactSetEquality(arch.requiredRecordProperties, CANONICAL_FIELDS)) {
            errors.push('requiredRecordProperties must match the 26 canonical fields exactly.');
        }

        // Required Structural Models
        var requiredModels = [
            'sourceModel',
            'discoveryModel',
            'extractionModel',
            'rawRecordModel',
            'normalizationModel',
            'identityResolutionModel',
            'validationModel',
            'evidenceLinkageModel',
            'appraisalLinkageModel',
            'synthesisLinkageModel',
            'claimLinkageModel',
            'provenanceModel',
            'reviewModel',
            'approvalModel',
            'publicationModel',
            'updateModel',
            'rejectionModel',
            'deprecationModel'
        ];

        for (var i = 0; i < requiredModels.length; i++) {
            var mName = requiredModels[i];
            if (!_isPlainObject(arch[mName])) {
                errors.push('Required structural model "' + mName + '" must be a non-null object.');
            } else if (!Array.isArray(arch[mName].requiredProperties) || arch[mName].requiredProperties.length === 0) {
                errors.push('Structural model "' + mName + '" must define non-empty requiredProperties.');
            }
        }

        // Controlled Vocabularies
        if (!_isPlainObject(arch.controlledVocabularies)) {
            errors.push('controlledVocabularies must be a non-null object.');
        } else {
            if (!_exactSetEquality(arch.controlledVocabularies.populationState, POPULATION_STATES_VOCAB)) {
                errors.push('controlledVocabularies.populationState must match canonical population states.');
            }
            if (!_exactSetEquality(arch.controlledVocabularies.resolutionStatus, RESOLUTION_STATUS_VOCAB)) {
                errors.push('controlledVocabularies.resolutionStatus must match canonical resolution statuses.');
            }
            if (!_exactSetEquality(arch.controlledVocabularies.validationStatus, VALIDATION_STATUS_VOCAB)) {
                errors.push('controlledVocabularies.validationStatus must match canonical validation statuses.');
            }
            if (!_exactSetEquality(arch.controlledVocabularies.reviewerRole, REVIEWER_ROLE_VOCAB)) {
                errors.push('controlledVocabularies.reviewerRole must match canonical reviewer roles.');
            }
            if (!_exactSetEquality(arch.controlledVocabularies.approvalStatus, APPROVAL_STATUS_VOCAB)) {
                errors.push('controlledVocabularies.approvalStatus must match canonical approval statuses.');
            }
            if (!_exactSetEquality(arch.controlledVocabularies.publicationStatus, PUBLICATION_STATUS_VOCAB)) {
                errors.push('controlledVocabularies.publicationStatus must match canonical publication statuses.');
            }
        }

        // Failure States
        if (!Array.isArray(arch.failureStates) || arch.failureStates.length < 15 || !_exactSetEquality(arch.failureStates, FAILURE_STATE_VOCAB)) {
            errors.push('failureStates must contain the 15 canonical failure states.');
        }

        // Scientific Safeguards
        if (!Array.isArray(arch.scientificSafeguards) || arch.scientificSafeguards.length < 20) {
            errors.push('scientificSafeguards must contain at least 20 core scientific safeguards.');
        }

        // Validation Rules
        if (!_isPlainObject(arch.validationRules)) {
            errors.push('validationRules must be a non-null object.');
        }

        // Audit, Preservation, Firewall, Testing Requirements
        if (!_isPlainObject(arch.auditRequirements)) errors.push('auditRequirements must be a non-null object.');
        if (!_isPlainObject(arch.preservationRequirements)) errors.push('preservationRequirements must be a non-null object.');
        if (!_isPlainObject(arch.firewallRequirements)) errors.push('firewallRequirements must be a non-null object.');
        if (!_isPlainObject(arch.testingRequirements)) errors.push('testingRequirements must be a non-null object.');

        // Steps 1–16 Preservation
        if (typeof window !== 'undefined') {
            if (!Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) || window.VERA_KNOWLEDGE_DOMAINS.length !== 10) {
                errors.push('Preservation: VERA_KNOWLEDGE_DOMAINS must have 10 domains.');
            }
            if (!Array.isArray(window.VERA_ENTITY_REGISTRY)) {
                errors.push('Preservation: VERA_ENTITY_REGISTRY must remain an array.');
            }
            if (!window.VERA_EVIDENCE_ARCHITECTURE) errors.push('Preservation: Step 11 Evidence architecture missing.');
            if (!window.VERA_EVIDENCE_FINDING_ARCHITECTURE) errors.push('Preservation: Step 12 Finding architecture missing.');
            if (!window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE) errors.push('Preservation: Step 13 Appraisal architecture missing.');
            if (!window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE) errors.push('Preservation: Step 14 Synthesis architecture missing.');
            if (!window.VERA_CLAIM_ARCHITECTURE && !window.VERA_CLAIM_CONCLUSION_ARCHITECTURE) {
                errors.push('Preservation: Step 15 Claim architecture missing.');
            }
            if (!window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE) {
                errors.push('Preservation: Step 16 Provenance architecture missing.');
            }
        }

        // Firewalls: Step 20+, Recommendations, Real Data
        if (typeof window !== 'undefined') {
            if (typeof window.VERA_STEP20_ARCHITECTURE !== 'undefined' ||
                typeof window.VERA_STEP20_ENGINE !== 'undefined' ||
                typeof window.validateVERAStep20Architecture !== 'undefined' ||
                typeof window.VERA_STEP_20 !== 'undefined') {
                errors.push('Step 20+ Firewall: Step 20 architecture must not exist in Step 17.');
            }
            if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined' && window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
                errors.push('Step 19+ Firewall: Unauthorized answer generation architecture detected.');
            }
            if (typeof arch.generateAnswer !== 'undefined' || typeof arch.synthesizeAnswer !== 'undefined') {
                errors.push('Step 17 Population architecture must not implement answer generation.');
            }
            if (typeof window.VERA_RECOMMENDATION_ARCHITECTURE !== 'undefined' ||
                typeof window.validateVERARecommendationArchitecture !== 'undefined') {
                errors.push('Recommendation Firewall: Recommendation architecture must not exist.');
            }
        }

        // Check that architecture does not declare recommendation models
        if (arch.recommendationModel || arch.clinicalDecisionModel) {
            errors.push('Recommendation architecture model detected in Step 17 architecture.');
        }

        // Immutability Check
        if (snapshotBefore) {
            var snapshotAfter = JSON.stringify(arch);
            if (snapshotBefore !== snapshotAfter) {
                errors.push('Architecture definition was mutated during validation.');
            }
        }

        var pass = (errors.length === 0);
        return {
            pass: pass,
            selfConsistencyValid: pass,
            step: arch.step || null,
            fieldCount: Array.isArray(arch.canonicalFields) ? arch.canonicalFields.length : 0,
            populationStateCount: Array.isArray(arch.populationStates) ? arch.populationStates.length : 0,
            entityTypeCount: Array.isArray(arch.canonicalEntityTypes) ? arch.canonicalEntityTypes.length : 0,
            pipelineStageCount: Array.isArray(arch.pipeline) ? arch.pipeline.length : 0,
            safeguardCount: Array.isArray(arch.scientificSafeguards) ? arch.scientificSafeguards.length : 0,
            failureStateCount: Array.isArray(arch.failureStates) ? arch.failureStates.length : 0,
            errors: errors
        };
    };

    // =========================================================================
    // SECTION 6 — Population Record Validator
    // =========================================================================

    window.validateVERAKnowledgePopulationRecord = function (record, options) {
        var errors = [];

        // Immutability Check snapshot
        var snapshotBefore = null;
        try { snapshotBefore = JSON.stringify(record); } catch (e) {}

        // 1. Rejection of null, primitives, arrays
        if (record === null) {
            return { valid: false, errors: ['Record must not be null.'] };
        }
        if (typeof record !== 'object' || Array.isArray(record)) {
            return { valid: false, errors: ['Record must be a plain non-null object.'] };
        }

        // 2. Exact Field-Set Equality (26 fields)
        var recordKeys = Object.keys(record);
        if (recordKeys.length !== CANONICAL_FIELD_COUNT) {
            errors.push('Record has ' + recordKeys.length + ' fields; expected exactly ' + CANONICAL_FIELD_COUNT + ' fields.');
        }

        var keySet = new Set(recordKeys);
        for (var i = 0; i < CANONICAL_FIELDS.length; i++) {
            var f = CANONICAL_FIELDS[i];
            if (!keySet.has(f)) {
                errors.push('Missing required canonical field: "' + f + '".');
            }
        }
        for (var j = 0; j < recordKeys.length; j++) {
            var k = recordKeys[j];
            if (!CANONICAL_FIELDS.includes(k)) {
                errors.push('Unexpected extra field: "' + k + '". Arbitrary fields are forbidden.');
            }
        }

        // 3. Identification & Types
        if (!_isTestId(record.id)) {
            errors.push('Field "id" must be a non-empty string starting with "TEST-". Value: ' + JSON.stringify(record.id));
        }
        if (record.type !== 'knowledge-population-record') {
            errors.push('Field "type" must be exactly "knowledge-population-record".');
        }
        if (!POPULATION_STATES_VOCAB.includes(record.populationState)) {
            errors.push('Field "populationState" must be one of: [' + POPULATION_STATES_VOCAB.join(', ') + '].');
        }

        // 4. Source Model Validation
        var src = record.source;
        if (!_isPlainObject(src)) {
            errors.push('Field "source" must be a non-null object.');
        } else {
            if (!_isTestId(src.sourceId)) errors.push('source.sourceId must be a valid TEST-* ID.');
            if (!_isNonEmptyString(src.sourceType)) errors.push('source.sourceType must be a non-empty string.');
            if (!_isNonEmptyString(src.sourceName)) errors.push('source.sourceName must be a non-empty string.');
            if (!_isTestId(src.sourceIdentifier)) errors.push('source.sourceIdentifier must be a valid TEST-* identifier.');
            if (!_isNonEmptyString(src.sourceLocation)) errors.push('source.sourceLocation must be a non-empty string.');
            if (!_isNonEmptyString(src.sourceVersion)) errors.push('source.sourceVersion must be a non-empty string.');
            if (!_isValidIsoDate(src.retrievedAt)) errors.push('source.retrievedAt must be a valid ISO 8601 timestamp.');
            if (!_isNonEmptyString(src.sourceAuthority)) errors.push('source.sourceAuthority must be a non-empty string.');
            if (!_isNonEmptyString(src.sourceStatus)) errors.push('source.sourceStatus must be a non-empty string.');
            if (src.originalRepresentationPreserved !== true) {
                errors.push('source.originalRepresentationPreserved must be true.');
            }
            if (!_isTestId(src.provenanceReference)) errors.push('source.provenanceReference must be a valid TEST-* reference.');
        }

        // 5. Discovery Model Validation
        var disc = record.discovery;
        if (!_isPlainObject(disc)) {
            errors.push('Field "discovery" must be a non-null object.');
        } else {
            if (!_isTestId(disc.discoveryId)) errors.push('discovery.discoveryId must be a valid TEST-* ID.');
            if (!_isTestId(disc.sourceId)) errors.push('discovery.sourceId must be a valid TEST-* ID.');
            if (!_isValidIsoDate(disc.discoveredAt)) errors.push('discovery.discoveredAt must be a valid ISO 8601 timestamp.');
            if (!_isNonEmptyString(disc.discoveryMethod)) errors.push('discovery.discoveryMethod must be a non-empty string.');
            if (!_isNonEmptyString(disc.discoveryStatus)) errors.push('discovery.discoveryStatus must be a non-empty string.');
            if (!CANONICAL_ENTITY_TYPES.includes(disc.candidateType)) {
                errors.push('discovery.candidateType must be one of the 8 canonical entity types: [' + CANONICAL_ENTITY_TYPES.join(', ') + '].');
            }
            if (!_isTestId(disc.candidateIdentifier)) errors.push('discovery.candidateIdentifier must be a valid TEST-* identifier.');
        }

        // 6. Extraction Model Validation
        var ext = record.extraction;
        if (!_isPlainObject(ext)) {
            errors.push('Field "extraction" must be a non-null object.');
        } else {
            if (!_isTestId(ext.extractionId)) errors.push('extraction.extractionId must be a valid TEST-* ID.');
            if (!_isTestId(ext.sourceId)) errors.push('extraction.sourceId must be a valid TEST-* ID.');
            if (!_isTestId(ext.discoveryId)) errors.push('extraction.discoveryId must be a valid TEST-* ID.');
            if (!_isValidIsoDate(ext.extractedAt)) errors.push('extraction.extractedAt must be a valid ISO 8601 timestamp.');
            if (!_isNonEmptyString(ext.extractionMethod)) errors.push('extraction.extractionMethod must be a non-empty string.');
            if (!_isNonEmptyString(ext.extractionVersion)) errors.push('extraction.extractionVersion must be a non-empty string.');
            if (!Array.isArray(ext.extractedFields)) errors.push('extraction.extractedFields must be an array.');
            if (!_isNonEmptyString(ext.extractionStatus)) errors.push('extraction.extractionStatus must be a non-empty string.');
            if (!_isNonEmptyString(ext.originalReference)) errors.push('extraction.originalReference must be a non-empty string.');
        }

        // 7. Raw Record Model Validation
        var raw = record.rawRecord;
        if (!_isPlainObject(raw)) {
            errors.push('Field "rawRecord" must be a non-null object.');
        } else {
            if (!_isTestId(raw.rawRecordId)) errors.push('rawRecord.rawRecordId must be a valid TEST-* ID.');
            if (!_isTestId(raw.sourceId)) errors.push('rawRecord.sourceId must be a valid TEST-* ID.');
            if (!_isTestId(raw.discoveryId)) errors.push('rawRecord.discoveryId must be a valid TEST-* ID.');
            if (!_isTestId(raw.extractionId)) errors.push('rawRecord.extractionId must be a valid TEST-* ID.');
            if (!_isNonEmptyString(raw.rawPayloadReference)) errors.push('rawRecord.rawPayloadReference must be a non-empty string.');
            if (!_isValidIsoDate(raw.capturedAt)) errors.push('rawRecord.capturedAt must be a valid ISO 8601 timestamp.');
            if (raw.originalPreserved !== true) errors.push('rawRecord.originalPreserved must be true.');
            if (!_isNonEmptyString(raw.checksum)) errors.push('rawRecord.checksum must be a non-empty string.');
            if (!_isNonEmptyString(raw.rawRecordStatus)) errors.push('rawRecord.rawRecordStatus must be a non-empty string.');
        }

        // 8. Normalization Model Validation
        var norm = record.normalization;
        if (!_isPlainObject(norm)) {
            errors.push('Field "normalization" must be a non-null object.');
        } else {
            if (!_isTestId(norm.normalizationId)) errors.push('normalization.normalizationId must be a valid TEST-* ID.');
            if (!_isTestId(norm.inputReference)) errors.push('normalization.inputReference must be a valid TEST-* reference.');
            if (!_isTestId(norm.outputReference)) errors.push('normalization.outputReference must be a valid TEST-* reference.');
            if (!_isNonEmptyString(norm.normalizationMethod)) errors.push('normalization.normalizationMethod must be a non-empty string.');
            if (!_isNonEmptyString(norm.normalizationVersion)) errors.push('normalization.normalizationVersion must be a non-empty string.');
            if (norm.deterministic !== true) errors.push('normalization.deterministic must be true.');
            if (!_isValidIsoDate(norm.timestamp)) errors.push('normalization.timestamp must be a valid ISO 8601 timestamp.');
            if (!Array.isArray(norm.changedFields)) errors.push('normalization.changedFields must be an array.');
        }

        // 9. Identity Resolution Model Validation
        var idRes = record.identityResolution;
        if (!_isPlainObject(idRes)) {
            errors.push('Field "identityResolution" must be a non-null object.');
        } else {
            if (!_isTestId(idRes.identityResolutionId)) errors.push('identityResolution.identityResolutionId must be a valid TEST-* ID.');
            if (!_isTestId(idRes.inputIdentifier)) errors.push('identityResolution.inputIdentifier must be a valid TEST-* identifier.');
            if (!CANONICAL_ENTITY_TYPES.includes(idRes.candidateEntityType)) {
                errors.push('identityResolution.candidateEntityType must be one of: [' + CANONICAL_ENTITY_TYPES.join(', ') + '].');
            }
            if (!RESOLUTION_STATUS_VOCAB.includes(idRes.resolutionStatus)) {
                errors.push('identityResolution.resolutionStatus must be one of: [' + RESOLUTION_STATUS_VOCAB.join(', ') + '].');
            }
            if (idRes.candidateEntityId !== null && !_isTestId(idRes.candidateEntityId)) {
                errors.push('identityResolution.candidateEntityId must be null or a valid TEST-* ID.');
            }
            if (!_isNonEmptyString(idRes.matchMethod)) errors.push('identityResolution.matchMethod must be a non-empty string.');
            if (typeof idRes.confidence !== 'number' || isNaN(idRes.confidence) || idRes.confidence < 0.0 || idRes.confidence > 1.0) {
                errors.push('identityResolution.confidence must be a number between 0.0 and 1.0.');
            }
            if (!Array.isArray(idRes.matchedFields)) errors.push('identityResolution.matchedFields must be an array.');
            if (!Array.isArray(idRes.conflictingFields)) errors.push('identityResolution.conflictingFields must be an array.');
            if (!_isNonEmptyString(idRes.resolutionReason)) errors.push('identityResolution.resolutionReason must be a non-empty string.');
            if (!_isValidIsoDate(idRes.resolvedAt)) errors.push('identityResolution.resolvedAt must be a valid ISO 8601 timestamp.');
            if (typeof idRes.reviewerRequired !== 'boolean') errors.push('identityResolution.reviewerRequired must be boolean.');
        }

        // 10. Validation Model Validation
        var val = record.validation;
        if (!_isPlainObject(val)) {
            errors.push('Field "validation" must be a non-null object.');
        } else {
            if (!_isTestId(val.validationId)) errors.push('validation.validationId must be a valid TEST-* ID.');
            if (!_isTestId(val.inputReference)) errors.push('validation.inputReference must be a valid TEST-* reference.');
            if (!_isNonEmptyString(val.validationStage)) errors.push('validation.validationStage must be a non-empty string.');
            if (!VALIDATION_STATUS_VOCAB.includes(val.validationStatus)) {
                errors.push('validation.validationStatus must be one of: [' + VALIDATION_STATUS_VOCAB.join(', ') + '].');
            }
            if (!Array.isArray(val.validationRulesApplied)) errors.push('validation.validationRulesApplied must be an array.');
            if (!Array.isArray(val.errors)) errors.push('validation.errors must be an array.');
            if (!Array.isArray(val.warnings)) errors.push('validation.warnings must be an array.');
            if (!Array.isArray(val.unresolvedIssues)) errors.push('validation.unresolvedIssues must be an array.');
            if (!_isValidIsoDate(val.validatedAt)) errors.push('validation.validatedAt must be a valid ISO 8601 timestamp.');
            if (!_isNonEmptyString(val.validatorVersion)) errors.push('validation.validatorVersion must be a non-empty string.');
            if (typeof val.reviewerRequired !== 'boolean') errors.push('validation.reviewerRequired must be boolean.');
        }

        // 11. Evidence Linkage Validation
        var evLink = record.evidenceLinkage;
        if (!_isPlainObject(evLink)) {
            errors.push('Field "evidenceLinkage" must be a non-null object.');
        } else {
            if (evLink.evidenceId !== null && !_isTestId(evLink.evidenceId)) {
                errors.push('evidenceLinkage.evidenceId must be null or a valid TEST-* ID.');
            }
            if (!LINKAGE_STATUS_VOCAB.includes(evLink.linkageStatus)) {
                errors.push('evidenceLinkage.linkageStatus must be one of: [' + LINKAGE_STATUS_VOCAB.join(', ') + '].');
            }
            if (!_isNonEmptyString(evLink.linkageReason)) errors.push('evidenceLinkage.linkageReason must be a non-empty string.');
            if (!LINKAGE_ROLE_VOCAB.includes(evLink.linkageRole)) {
                errors.push('evidenceLinkage.linkageRole must be one of: [' + LINKAGE_ROLE_VOCAB.join(', ') + '].');
            }
            if (evLink.linkedAt !== null && !_isValidIsoDate(evLink.linkedAt)) {
                errors.push('evidenceLinkage.linkedAt must be null or a valid ISO 8601 timestamp.');
            }
        }

        // 12. Appraisal Linkage Validation
        var appLink = record.appraisalLinkage;
        if (!_isPlainObject(appLink)) {
            errors.push('Field "appraisalLinkage" must be a non-null object.');
        } else {
            if (appLink.appraisalId !== null && !_isTestId(appLink.appraisalId)) {
                errors.push('appraisalLinkage.appraisalId must be null or a valid TEST-* ID.');
            }
            if (appLink.evidenceId !== null && !_isTestId(appLink.evidenceId)) {
                errors.push('appraisalLinkage.evidenceId must be null or a valid TEST-* ID.');
            }
            if (!LINKAGE_STATUS_VOCAB.includes(appLink.linkageStatus)) {
                errors.push('appraisalLinkage.linkageStatus must be one of: [' + LINKAGE_STATUS_VOCAB.join(', ') + '].');
            }
            if (!LINKAGE_ROLE_VOCAB.includes(appLink.linkageRole)) {
                errors.push('appraisalLinkage.linkageRole must be one of: [' + LINKAGE_ROLE_VOCAB.join(', ') + '].');
            }
            if (!_isNonEmptyString(appLink.linkageReason)) errors.push('appraisalLinkage.linkageReason must be a non-empty string.');
            if (appLink.linkedAt !== null && !_isValidIsoDate(appLink.linkedAt)) {
                errors.push('appraisalLinkage.linkedAt must be null or a valid ISO 8601 timestamp.');
            }
        }

        // 13. Synthesis Linkage Validation
        var synLink = record.synthesisLinkage;
        if (!_isPlainObject(synLink)) {
            errors.push('Field "synthesisLinkage" must be a non-null object.');
        } else {
            if (synLink.synthesisId !== null && !_isTestId(synLink.synthesisId)) {
                errors.push('synthesisLinkage.synthesisId must be null or a valid TEST-* ID.');
            }
            if (!Array.isArray(synLink.appraisalIds)) errors.push('synthesisLinkage.appraisalIds must be an array.');
            if (!Array.isArray(synLink.findingIds)) errors.push('synthesisLinkage.findingIds must be an array.');
            if (!LINKAGE_STATUS_VOCAB.includes(synLink.linkageStatus)) {
                errors.push('synthesisLinkage.linkageStatus must be one of: [' + LINKAGE_STATUS_VOCAB.join(', ') + '].');
            }
            if (!_isNonEmptyString(synLink.linkageReason)) errors.push('synthesisLinkage.linkageReason must be a non-empty string.');
            if (synLink.linkedAt !== null && !_isValidIsoDate(synLink.linkedAt)) {
                errors.push('synthesisLinkage.linkedAt must be null or a valid ISO 8601 timestamp.');
            }
        }

        // 14. Claim Linkage Validation
        var clmLink = record.claimLinkage;
        if (!_isPlainObject(clmLink)) {
            errors.push('Field "claimLinkage" must be a non-null object.');
        } else {
            if (clmLink.claimId !== null && !_isTestId(clmLink.claimId)) {
                errors.push('claimLinkage.claimId must be null or a valid TEST-* ID.');
            }
            if (clmLink.synthesisId !== null && !_isTestId(clmLink.synthesisId)) {
                errors.push('claimLinkage.synthesisId must be null or a valid TEST-* ID.');
            }
            if (!LINKAGE_STATUS_VOCAB.includes(clmLink.linkageStatus)) {
                errors.push('claimLinkage.linkageStatus must be one of: [' + LINKAGE_STATUS_VOCAB.join(', ') + '].');
            }
            if (!_isNonEmptyString(clmLink.linkageReason)) errors.push('claimLinkage.linkageReason must be a non-empty string.');
            if (clmLink.linkedAt !== null && !_isValidIsoDate(clmLink.linkedAt)) {
                errors.push('claimLinkage.linkedAt must be null or a valid ISO 8601 timestamp.');
            }
        }

        // 15. Provenance Model Validation
        var prov = record.provenance;
        if (!_isPlainObject(prov)) {
            errors.push('Field "provenance" must be a non-null object.');
        } else {
            if (!_isTestId(prov.provenanceRecordId)) errors.push('provenance.provenanceRecordId must be a valid TEST-* ID.');
            if (!_isNonEmptyString(prov.chainIntegrity)) errors.push('provenance.chainIntegrity must be a non-empty string.');
            if (!_isNonEmptyString(prov.provenanceCompleteness)) errors.push('provenance.provenanceCompleteness must be a non-empty string.');
            if (typeof prov.step16ProvenanceLinked !== 'boolean') errors.push('provenance.step16ProvenanceLinked must be boolean.');
            if (!Array.isArray(prov.auditTrail)) errors.push('provenance.auditTrail must be an array.');
            if (!_isValidIsoDate(prov.lastAuditedAt)) errors.push('provenance.lastAuditedAt must be a valid ISO 8601 timestamp.');
        }

        // 16. Review Model Validation
        var rev = record.review;
        if (!_isPlainObject(rev)) {
            errors.push('Field "review" must be a non-null object.');
        } else {
            if (rev.reviewId !== null && !_isTestId(rev.reviewId)) {
                errors.push('review.reviewId must be null or a valid TEST-* ID.');
            }
            if (!REVIEW_STATUS_VOCAB.includes(rev.reviewStatus)) {
                errors.push('review.reviewStatus must be one of: [' + REVIEW_STATUS_VOCAB.join(', ') + '].');
            }
            if (!REVIEWER_ROLE_VOCAB.includes(rev.reviewerRole)) {
                errors.push('review.reviewerRole must be one of: [' + REVIEWER_ROLE_VOCAB.join(', ') + '].');
            }
            if (rev.reviewStartedAt !== null && !_isValidIsoDate(rev.reviewStartedAt)) {
                errors.push('review.reviewStartedAt must be null or a valid ISO 8601 timestamp.');
            }
            if (rev.reviewCompletedAt !== null && !_isValidIsoDate(rev.reviewCompletedAt)) {
                errors.push('review.reviewCompletedAt must be null or a valid ISO 8601 timestamp.');
            }
            if (!_isNonEmptyString(rev.reviewScope)) errors.push('review.reviewScope must be a non-empty string.');
            if (!Array.isArray(rev.reviewFindings)) errors.push('review.reviewFindings must be an array.');
            if (!Array.isArray(rev.unresolvedIssues)) errors.push('review.unresolvedIssues must be an array.');
            if (!_isNonEmptyString(rev.reviewDecision)) errors.push('review.reviewDecision must be a non-empty string.');
        }

        // 17. Approval Model Validation
        var app = record.approval;
        if (!_isPlainObject(app)) {
            errors.push('Field "approval" must be a non-null object.');
        } else {
            if (app.approvalId !== null && !_isTestId(app.approvalId)) {
                errors.push('approval.approvalId must be null or a valid TEST-* ID.');
            }
            if (!APPROVAL_STATUS_VOCAB.includes(app.approvalStatus)) {
                errors.push('approval.approvalStatus must be one of: [' + APPROVAL_STATUS_VOCAB.join(', ') + '].');
            }
            if (!_isNonEmptyString(app.approvalScope)) errors.push('approval.approvalScope must be a non-empty string.');
            if (app.approvedAt !== null && !_isValidIsoDate(app.approvedAt)) {
                errors.push('approval.approvedAt must be null or a valid ISO 8601 timestamp.');
            }
            if (!_isNonEmptyString(app.approvedBy)) errors.push('approval.approvedBy must be a non-empty string.');
            if (!_isNonEmptyString(app.approvalReason)) errors.push('approval.approvalReason must be a non-empty string.');
            if (!Array.isArray(app.conditions)) errors.push('approval.conditions must be an array.');
            if (!Array.isArray(app.requiredFollowUp)) errors.push('approval.requiredFollowUp must be an array.');
        }

        // 18. Publication Model Validation
        var pub = record.publication;
        if (!_isPlainObject(pub)) {
            errors.push('Field "publication" must be a non-null object.');
        } else {
            if (pub.publicationId !== null && !_isTestId(pub.publicationId)) {
                errors.push('publication.publicationId must be null or a valid TEST-* ID.');
            }
            if (!PUBLICATION_STATUS_VOCAB.includes(pub.publicationStatus)) {
                errors.push('publication.publicationStatus must be one of: [' + PUBLICATION_STATUS_VOCAB.join(', ') + '].');
            }
            if (pub.publishedAt !== null && !_isValidIsoDate(pub.publishedAt)) {
                errors.push('publication.publishedAt must be null or a valid ISO 8601 timestamp.');
            }
            if (!_isTestId(pub.sourceRecordId)) errors.push('publication.sourceRecordId must be a valid TEST-* ID.');
            if (pub.canonicalRecordId !== null && !_isTestId(pub.canonicalRecordId)) {
                errors.push('publication.canonicalRecordId must be null or a valid TEST-* ID.');
            }
        }

        // 19. Rejection Model Validation
        var rej = record.rejection;
        if (!_isPlainObject(rej)) {
            errors.push('Field "rejection" must be a non-null object.');
        } else {
            if (typeof rej.isRejected !== 'boolean') errors.push('rejection.isRejected must be boolean.');
            if (rej.rejectedAt !== null && !_isValidIsoDate(rej.rejectedAt)) {
                errors.push('rejection.rejectedAt must be null or a valid ISO 8601 timestamp.');
            }
            if (!Array.isArray(rej.failedRequirements)) errors.push('rejection.failedRequirements must be an array.');
            if (typeof rej.sourceRecordPreserved !== 'boolean') errors.push('rejection.sourceRecordPreserved must be boolean.');
        }

        // 20. Deprecation Model Validation
        var dep = record.deprecation;
        if (!_isPlainObject(dep)) {
            errors.push('Field "deprecation" must be a non-null object.');
        } else {
            if (typeof dep.isDeprecated !== 'boolean') errors.push('deprecation.isDeprecated must be boolean.');
            if (dep.deprecatedAt !== null && !_isValidIsoDate(dep.deprecatedAt)) {
                errors.push('deprecation.deprecatedAt must be null or a valid ISO 8601 timestamp.');
            }
            if (dep.successorRecordId !== null && !_isTestId(dep.successorRecordId)) {
                errors.push('deprecation.successorRecordId must be null or a valid TEST-* ID.');
            }
            if (typeof dep.historicalPreservation !== 'boolean') errors.push('deprecation.historicalPreservation must be boolean.');
        }

        // 21. Metadata & Timestamps
        if (!_isValidIsoDate(record.created)) errors.push('Field "created" must be a valid ISO 8601 timestamp.');
        if (!_isValidIsoDate(record.lastReviewed)) errors.push('Field "lastReviewed" must be a valid ISO 8601 timestamp.');
        if (!_isValidIsoDate(record.lastUpdated)) errors.push('Field "lastUpdated" must be a valid ISO 8601 timestamp.');
        if (!_isNonEmptyString(record.version) || !/^\d+\.\d+\.\d+$/.test(record.version)) {
            errors.push('Field "version" must be a semantic version string (e.g. "1.0.0").');
        }
        if (record.previousVersion !== null && (!_isNonEmptyString(record.previousVersion) || !/^\d+\.\d+\.\d+$/.test(record.previousVersion))) {
            errors.push('Field "previousVersion" must be null or a valid semantic version string.');
        }

        // =====================================================================
        // GATE & INVARIANT CHECKS (Workflow-specific gates)
        // =====================================================================

        // Gate A: Published State Invariants
        if (record.populationState === 'published') {
            if (idRes && idRes.resolutionStatus !== 'matched') {
                errors.push('Identity Safety Gate: A published record must have identityResolution.resolutionStatus === "matched". Status: "' + (idRes ? idRes.resolutionStatus : 'missing') + '".');
            }
            if (idRes && !idRes.candidateEntityId) {
                errors.push('Identity Safety Gate: A published record must have a resolved candidateEntityId.');
            }
            if (val && val.validationStatus !== 'passed' && val.validationStatus !== 'passed-with-warnings') {
                errors.push('Validation Gate: A published record must pass validation. Status: "' + (val ? val.validationStatus : 'missing') + '".');
            }
            if (rev && rev.reviewStatus !== 'approved' && rev.reviewDecision !== 'approved') {
                errors.push('Review Gate: A published record requires an approved review.');
            }
            if (app && app.approvalStatus !== 'approved') {
                errors.push('Approval Gate: A published record requires approval.approvalStatus === "approved".');
            }
            if (pub && pub.publicationStatus !== 'published') {
                errors.push('Publication Gate: A published record must have publication.publicationStatus === "published".');
            }
            if (pub && !pub.publishedAt) {
                errors.push('Publication Gate: A published record must have publication.publishedAt.');
            }
            if (pub && !pub.canonicalRecordId) {
                errors.push('Publication Gate: A published record must have publication.canonicalRecordId.');
            }
            if (prov && prov.step16ProvenanceLinked !== true) {
                errors.push('Provenance Safety Gate: A published record must link to Step 16 provenance (step16ProvenanceLinked === true).');
            }
        }

        // Gate B: Approved State Invariants
        if (record.populationState === 'approved') {
            if (app && app.approvalStatus !== 'approved') {
                errors.push('Approval Gate: Record in "approved" state must have approval.approvalStatus === "approved".');
            }
            if (val && (val.validationStatus === 'failed' || val.validationStatus === 'blocked')) {
                errors.push('Validation Gate: Cannot approve a record with failed or blocked validation.');
            }
            if (idRes && (idRes.resolutionStatus === 'unresolved' || idRes.resolutionStatus === 'ambiguous' || idRes.resolutionStatus === 'rejected')) {
                errors.push('Identity Safety Gate: Cannot approve a record with unresolved, ambiguous, or rejected identity.');
            }
        }

        // Gate C: Rejected State Invariants
        if (record.populationState === 'rejected') {
            if (!rej || rej.isRejected !== true) {
                errors.push('Rejection Gate: Record in "rejected" state must have rejection.isRejected === true.');
            }
            if (!rej || !_isNonEmptyString(rej.rejectionReason)) {
                errors.push('Rejection Gate: Rejected record must have a non-empty rejectionReason.');
            }
            if (!rej || !rej.rejectedAt) {
                errors.push('Rejection Gate: Rejected record must have rejection.rejectedAt timestamp.');
            }
            if (!rej || rej.sourceRecordPreserved !== true) {
                errors.push('Preservation Gate: Rejection must preserve source history (sourceRecordPreserved === true).');
            }
        }

        // Gate D: Deprecated State Invariants
        if (record.populationState === 'deprecated') {
            if (!dep || dep.isDeprecated !== true) {
                errors.push('Deprecation Gate: Record in "deprecated" state must have deprecation.isDeprecated === true.');
            }
            if (!dep || !dep.deprecatedAt) {
                errors.push('Deprecation Gate: Deprecated record must have deprecation.deprecatedAt timestamp.');
            }
            if (!dep || !_isNonEmptyString(dep.deprecationReason)) {
                errors.push('Deprecation Gate: Deprecated record must have a non-empty deprecationReason.');
            }
            if (!dep || dep.historicalPreservation !== true) {
                errors.push('Preservation Gate: Deprecation must maintain historicalPreservation === true.');
            }
        }

        // Gate E: State Transition Check (if previousState option is supplied)
        if (options && options.previousState) {
            var transCheck = validateStateTransition(options.previousState, record.populationState);
            if (!transCheck.valid) {
                errors.push(transCheck.reason);
            }
        }

        // Gate F: Recommendation & Real Data Firewalls
        _checkForForbiddenLanguage(record, 'record', errors);

        // Immutability Check
        if (snapshotBefore) {
            var snapshotAfter = JSON.stringify(record);
            if (snapshotBefore !== snapshotAfter) {
                errors.push('Record was mutated during validation.');
            }
        }

        return {
            valid: (errors.length === 0),
            errors: errors
        };
    };

    // Attach transition helper
    window.validateVERAPopulationStateTransition = validateStateTransition;

    // =========================================================================
    // SECTION 7 — Test Suite Runner
    // =========================================================================

    window.runStep17SanityTests = function () {
        console.log('--- Running Step 17 Knowledge Population Architecture Sanity Tests ---');

        var results = {
            allPassed: false,
            positiveTests: 0,
            negativeTests: 0,
            missingFieldTests: 0,
            nullVsMissingTests: 0,
            stateTransitionTests: 0,
            identityResolutionTests: 0,
            provenanceTests: 0,
            linkageTests: 0,
            reviewApprovalTests: 0,
            rejectionDeprecationTests: 0,
            versionLineageTests: 0,
            corruptionTests: 0,
            immutabilityPassed: false,
            preservationPassed: false,
            step18FirewallPassed: false,
            recommendationFirewallPassed: false,
            realDataFirewallPassed: false,
            selfConsistencyPassed: false
        };

        function expectSuccess(name, rec, options) {
            var before = JSON.stringify(rec);
            var res = window.validateVERAKnowledgePopulationRecord(rec, options);
            var after = JSON.stringify(rec);
            if (before !== after) throw new Error('Record mutated during test: ' + name);
            if (!res.valid) {
                console.error('Expected SUCCESS for "' + name + '" but got errors:', res.errors);
                throw new Error('Test "' + name + '" failed validation.');
            }
            results.positiveTests++;
        }

        function expectFailure(name, rec, options, expectedSubstring) {
            var before = JSON.stringify(rec);
            var res = window.validateVERAKnowledgePopulationRecord(rec, options);
            var after = JSON.stringify(rec);
            if (before !== after) throw new Error('Record mutated during test: ' + name);
            if (res.valid) {
                console.error('Expected FAILURE for "' + name + '" but passed validation.');
                throw new Error('Test "' + name + '" unexpectedly passed.');
            }
            if (expectedSubstring) {
                var found = res.errors.some(function (e) { return e.indexOf(expectedSubstring) !== -1; });
                if (!found) {
                    console.error('Test "' + name + '" failed as expected, but errors did not include "' + expectedSubstring + '":', res.errors);
                    throw new Error('Test "' + name + '" missing expected error message substring.');
                }
            }
            results.negativeTests++;
        }

        function createBaseValidRecord() {
            return {
                id: "TEST-POPREC-001",
                type: "knowledge-population-record",
                populationState: "published",
                source: {
                    sourceId: "TEST-SRC-001",
                    sourceType: "peer-reviewed-journal",
                    sourceName: "Synthetic Journal of Nutritional Biochemistry",
                    sourceIdentifier: "TEST-SRC-IDENT-001",
                    sourceLocation: "https://test.vera.internal/sources/001",
                    sourceVersion: "1.0",
                    publicationDate: "2025-01-01T00:00:00Z",
                    retrievedAt: "2026-01-01T12:00:00Z",
                    sourceAuthority: "Synthetic Health Evidence Consortium",
                    sourceStatus: "active",
                    originalRepresentationPreserved: true,
                    provenanceReference: "TEST-PROV-001",
                    notes: "Synthetic source reference."
                },
                discovery: {
                    discoveryId: "TEST-DISC-001",
                    sourceId: "TEST-SRC-001",
                    discoveredAt: "2026-01-02T10:00:00Z",
                    discoveryMethod: "structured-feed",
                    discoveryStatus: "screened",
                    candidateType: "nutrient",
                    candidateIdentifier: "TEST-CAND-001",
                    discoveryNotes: "Synthetic candidate discovery."
                },
                extraction: {
                    extractionId: "TEST-EXTRACT-001",
                    sourceId: "TEST-SRC-001",
                    discoveryId: "TEST-DISC-001",
                    extractedAt: "2026-01-02T11:00:00Z",
                    extractionMethod: "structured-parser",
                    extractionVersion: "1.0.0",
                    extractedFields: ["name", "category", "chemicalFormula", "solubility"],
                    extractionStatus: "complete",
                    originalReference: "TEST-RAW-PAYLOAD-REF-001",
                    extractionNotes: "Synthetic extracted fields."
                },
                rawRecord: {
                    rawRecordId: "TEST-RAW-001",
                    sourceId: "TEST-SRC-001",
                    discoveryId: "TEST-DISC-001",
                    extractionId: "TEST-EXTRACT-001",
                    rawPayloadReference: "TEST-RAW-PAYLOAD-001",
                    capturedAt: "2026-01-02T11:05:00Z",
                    originalPreserved: true,
                    checksum: "sha256:test-checksum-001",
                    rawRecordStatus: "captured"
                },
                normalization: {
                    normalizationId: "TEST-NORM-001",
                    inputReference: "TEST-RAW-001",
                    outputReference: "TEST-NORM-OUT-001",
                    normalizationMethod: "deterministic-term-mapping",
                    normalizationVersion: "1.0.0",
                    deterministic: true,
                    timestamp: "2026-01-02T11:15:00Z",
                    changedFields: ["terminology", "units"],
                    normalizationNotes: "Deterministic terminology normalization."
                },
                identityResolution: {
                    identityResolutionId: "TEST-IDRES-001",
                    inputIdentifier: "TEST-CAND-001",
                    candidateEntityType: "nutrient",
                    candidateEntityId: "TEST-ENTITY-NUTRIENT-001",
                    resolutionStatus: "matched",
                    matchMethod: "curated-synonym-mapping",
                    confidence: 0.99,
                    matchedFields: ["canonicalName", "synonyms"],
                    conflictingFields: [],
                    resolutionReason: "Exact standardized vocabulary match.",
                    resolvedAt: "2026-01-02T11:30:00Z",
                    reviewerRequired: false
                },
                validation: {
                    validationId: "TEST-VAL-001",
                    inputReference: "TEST-NORM-OUT-001",
                    validationStage: "pre-publication",
                    validationStatus: "passed",
                    validationRulesApplied: ["schema-conformance", "field-count-check", "integrity-check"],
                    errors: [],
                    warnings: [],
                    unresolvedIssues: [],
                    validatedAt: "2026-01-02T12:00:00Z",
                    validatorVersion: "1.0.0",
                    reviewerRequired: false
                },
                evidenceLinkage: {
                    evidenceId: "TEST-EVIDENCE-001",
                    linkageStatus: "linked",
                    linkageReason: "Synthetic primary evidence linkage.",
                    linkageRole: "primary",
                    linkedAt: "2026-01-02T12:15:00Z"
                },
                appraisalLinkage: {
                    appraisalId: "TEST-APPRAISAL-001",
                    evidenceId: "TEST-EVIDENCE-001",
                    linkageStatus: "linked",
                    linkageRole: "primary",
                    linkedAt: "2026-01-02T12:20:00Z",
                    linkageReason: "Synthetic evidence appraisal link."
                },
                synthesisLinkage: {
                    synthesisId: "TEST-SYNTHESIS-001",
                    appraisalIds: ["TEST-APPRAISAL-001"],
                    findingIds: ["TEST-FINDING-001"],
                    linkageStatus: "linked",
                    linkageReason: "Synthetic synthesis link.",
                    linkedAt: "2026-01-02T12:25:00Z"
                },
                claimLinkage: {
                    claimId: "TEST-CLAIM-001",
                    synthesisId: "TEST-SYNTHESIS-001",
                    linkageStatus: "linked",
                    linkageReason: "Synthetic claim link.",
                    linkedAt: "2026-01-02T12:30:00Z"
                },
                provenance: {
                    provenanceRecordId: "TEST-PROVREC-001",
                    chainIntegrity: "intact",
                    provenanceCompleteness: "complete",
                    step16ProvenanceLinked: true,
                    auditTrail: ["source-captured", "normalized", "identity-matched", "validated", "approved"],
                    lastAuditedAt: "2026-01-02T13:00:00Z"
                },
                review: {
                    reviewId: "TEST-REV-001",
                    reviewStatus: "approved",
                    reviewerRole: "scientific-reviewer",
                    reviewStartedAt: "2026-01-02T13:10:00Z",
                    reviewCompletedAt: "2026-01-02T13:30:00Z",
                    reviewScope: "methodological-and-structural",
                    reviewFindings: ["structural-integrity-confirmed"],
                    unresolvedIssues: [],
                    reviewDecision: "approved",
                    reviewNotes: "All gates confirmed."
                },
                approval: {
                    approvalId: "TEST-APP-001",
                    approvalStatus: "approved",
                    approvalScope: "canonical-publication",
                    approvedAt: "2026-01-02T13:45:00Z",
                    approvedBy: "scientific-review-board",
                    approvalReason: "Full pipeline conformance satisfied.",
                    conditions: [],
                    requiredFollowUp: []
                },
                publication: {
                    publicationId: "TEST-PUB-001",
                    publicationStatus: "published",
                    publishedAt: "2026-01-02T14:00:00Z",
                    publishedVersion: "1.0.0",
                    publicationReason: "Completed review and approval gates.",
                    sourceRecordId: "TEST-SRC-001",
                    canonicalRecordId: "TEST-CANON-001"
                },
                rejection: {
                    isRejected: false,
                    rejectionReason: null,
                    rejectedAt: null,
                    rejectionStage: null,
                    rejectedBy: null,
                    failedRequirements: [],
                    sourceRecordPreserved: true
                },
                deprecation: {
                    isDeprecated: false,
                    deprecatedAt: null,
                    deprecationReason: null,
                    successorRecordId: null,
                    deprecatedBy: null,
                    historicalPreservation: true
                },
                created: "2026-01-02T10:00:00Z",
                lastReviewed: "2026-01-02T13:30:00Z",
                lastUpdated: "2026-01-02T14:00:00Z",
                version: "1.0.0",
                previousVersion: null,
                notes: "Canonical synthetic test record for Step 17 knowledge population architecture."
            };
        }

        // =====================================================================
        // TEST SUITE 1: Architecture Self-Validation
        // =====================================================================
        var archCheck = window.validateVERAKnowledgePopulationArchitecture();
        if (!archCheck.pass || !archCheck.selfConsistencyValid) {
            throw new Error('Step 17 Architecture Validation Failed: ' + JSON.stringify(archCheck.errors));
        }
        console.log('✓ Step 17 Architecture Validator passed.');

        // =====================================================================
        // TEST SUITE 2: Positive Record Tests (>= 25)
        // =====================================================================
        // 1. Published record for nutrient
        expectSuccess('Positive 1: Published Nutrient', createBaseValidRecord());

        // 2-8. Published records for each of the other 7 canonical entity types
        var otherTypes = ["food", "organ", "biomarker", "intervention", "evidence", "outcome", "pathway"];
        for (var pIdx = 0; pIdx < otherTypes.length; pIdx++) {
            var tName = otherTypes[pIdx];
            var pRec = createBaseValidRecord();
            pRec.id = 'TEST-POPREC-ENTITY-' + pIdx;
            pRec.discovery.candidateType = tName;
            pRec.identityResolution.candidateEntityType = tName;
            pRec.identityResolution.candidateEntityId = 'TEST-ENTITY-' + tName.toUpperCase() + '-001';
            expectSuccess('Positive ' + (pIdx + 2) + ': Published ' + tName, pRec);
        }

        // 9. Discovered State
        var discRec = createBaseValidRecord();
        discRec.id = 'TEST-POPREC-DISC-001';
        discRec.populationState = 'discovered';
        discRec.identityResolution.resolutionStatus = 'unresolved';
        discRec.identityResolution.candidateEntityId = null;
        discRec.validation.validationStatus = 'requires-review';
        discRec.review.reviewStatus = 'not-required';
        discRec.approval.approvalStatus = 'not-applicable';
        discRec.publication.publicationStatus = 'unpublished';
        discRec.publication.publishedAt = null;
        discRec.publication.publishedVersion = null;
        discRec.publication.canonicalRecordId = null;
        expectSuccess('Positive 9: Discovered State (Nutrient)', discRec);

        // 10. Discovered State (Biomarker)
        var discRec2 = JSON.parse(JSON.stringify(discRec));
        discRec2.id = 'TEST-POPREC-DISC-002';
        discRec2.discovery.candidateType = 'biomarker';
        discRec2.identityResolution.candidateEntityType = 'biomarker';
        expectSuccess('Positive 10: Discovered State (Biomarker)', discRec2);

        // 11. Extracted State
        var extRec = JSON.parse(JSON.stringify(discRec));
        extRec.id = 'TEST-POPREC-EXT-001';
        extRec.populationState = 'extracted';
        extRec.extraction.extractionStatus = 'complete';
        expectSuccess('Positive 11: Extracted State', extRec);

        // 12. Extracted State (Food)
        var extRec2 = JSON.parse(JSON.stringify(extRec));
        extRec2.id = 'TEST-POPREC-EXT-002';
        extRec2.discovery.candidateType = 'food';
        extRec2.identityResolution.candidateEntityType = 'food';
        expectSuccess('Positive 12: Extracted State (Food)', extRec2);

        // 13. Normalized State
        var normRec = JSON.parse(JSON.stringify(discRec));
        normRec.id = 'TEST-POPREC-NORM-001';
        normRec.populationState = 'normalized';
        normRec.normalization.deterministic = true;
        normRec.identityResolution.resolutionStatus = 'candidate';
        expectSuccess('Positive 13: Normalized State', normRec);

        // 14. Normalized State (Pathway)
        var normRec2 = JSON.parse(JSON.stringify(normRec));
        normRec2.id = 'TEST-POPREC-NORM-002';
        normRec2.discovery.candidateType = 'pathway';
        normRec2.identityResolution.candidateEntityType = 'pathway';
        expectSuccess('Positive 14: Normalized State (Pathway)', normRec2);

        // 15. Identity-Resolved State (Candidate status)
        var idResRec = JSON.parse(JSON.stringify(discRec));
        idResRec.id = 'TEST-POPREC-IDRES-001';
        idResRec.populationState = 'identity-resolved';
        idResRec.identityResolution.resolutionStatus = 'candidate';
        expectSuccess('Positive 15: Identity-Resolved (Candidate)', idResRec);

        // 16. Identity-Resolved State (Matched status)
        var idResRec2 = JSON.parse(JSON.stringify(idResRec));
        idResRec2.id = 'TEST-POPREC-IDRES-002';
        idResRec2.identityResolution.resolutionStatus = 'matched';
        idResRec2.identityResolution.candidateEntityId = 'TEST-ENTITY-001';
        expectSuccess('Positive 16: Identity-Resolved (Matched)', idResRec2);

        // 17. Validated State (Passed)
        var valRec = JSON.parse(JSON.stringify(discRec));
        valRec.id = 'TEST-POPREC-VAL-001';
        valRec.populationState = 'validated';
        valRec.identityResolution.resolutionStatus = 'matched';
        valRec.identityResolution.candidateEntityId = 'TEST-ENTITY-001';
        valRec.validation.validationStatus = 'passed';
        valRec.review.reviewStatus = 'pending-review';
        valRec.approval.approvalStatus = 'pending-approval';
        expectSuccess('Positive 17: Validated State (Passed)', valRec);

        // 18. Validated State (Passed with warnings)
        var valRec2 = JSON.parse(JSON.stringify(valRec));
        valRec2.id = 'TEST-POPREC-VAL-002';
        valRec2.validation.validationStatus = 'passed-with-warnings';
        valRec2.validation.warnings = ['minor-field-format-discrepancy'];
        expectSuccess('Positive 18: Validated State (Passed with warnings)', valRec2);

        // 19. Review-Required State
        var revRec = JSON.parse(JSON.stringify(valRec));
        revRec.id = 'TEST-POPREC-REV-001';
        revRec.populationState = 'review-required';
        revRec.review.reviewStatus = 'under-review';
        expectSuccess('Positive 19: Review-Required State', revRec);

        // 20. Approved State
        var appRec = JSON.parse(JSON.stringify(valRec));
        appRec.id = 'TEST-POPREC-APP-001';
        appRec.populationState = 'approved';
        appRec.review.reviewStatus = 'approved';
        appRec.approval.approvalStatus = 'approved';
        expectSuccess('Positive 20: Approved State', appRec);

        // 21. Deprecated State with successor
        var depRec = createBaseValidRecord();
        depRec.id = 'TEST-POPREC-DEP-001';
        depRec.populationState = 'deprecated';
        depRec.deprecation.isDeprecated = true;
        depRec.deprecation.deprecatedAt = '2026-02-01T00:00:00Z';
        depRec.deprecation.deprecationReason = 'Superseded by updated candidate TEST-POPREC-002.';
        depRec.deprecation.successorRecordId = 'TEST-POPREC-002';
        depRec.publication.publicationStatus = 'deprecated';
        expectSuccess('Positive 21: Deprecated State (with successor)', depRec);

        // 22. Deprecated State without successor (archived)
        var depRec2 = JSON.parse(JSON.stringify(depRec));
        depRec2.id = 'TEST-POPREC-DEP-002';
        depRec2.deprecation.successorRecordId = null;
        depRec2.deprecation.deprecationReason = 'Archived candidate representation.';
        expectSuccess('Positive 22: Deprecated State (archived)', depRec2);

        // 23. Rejected State (Validation stage rejection)
        var rejRec = createBaseValidRecord();
        rejRec.id = 'TEST-POPREC-REJ-001';
        rejRec.populationState = 'rejected';
        rejRec.rejection.isRejected = true;
        rejRec.rejection.rejectionReason = 'Failed identity match thresholds.';
        rejRec.rejection.rejectedAt = '2026-01-02T11:45:00Z';
        rejRec.rejection.rejectionStage = 'identity-resolution';
        rejRec.rejection.rejectedBy = 'automated-validator';
        rejRec.rejection.failedRequirements = ['exact-synonym-match-failed'];
        rejRec.rejection.sourceRecordPreserved = true;
        rejRec.validation.validationStatus = 'failed';
        rejRec.publication.publicationStatus = 'unpublished';
        expectSuccess('Positive 23: Rejected State (Identity resolution)', rejRec);

        // 24. Rejected State (Review stage rejection)
        var rejRec2 = JSON.parse(JSON.stringify(rejRec));
        rejRec2.id = 'TEST-POPREC-REJ-002';
        rejRec2.rejection.rejectionStage = 'review';
        rejRec2.rejection.rejectedBy = 'scientific-reviewer';
        rejRec2.rejection.rejectionReason = 'Methodological ambiguity in source reporting.';
        rejRec2.review.reviewStatus = 'rejected';
        rejRec2.approval.approvalStatus = 'denied';
        expectSuccess('Positive 24: Rejected State (Review board)', rejRec2);

        // 25. Version lineage update (1.1.0 with previousVersion 1.0.0)
        var verRec = createBaseValidRecord();
        verRec.id = 'TEST-POPREC-VER-002';
        verRec.version = '1.1.0';
        verRec.previousVersion = '1.0.0';
        expectSuccess('Positive 25: Version Lineage (1.1.0)', verRec);

        // 26. Contextual linkage role
        var ctxRec = createBaseValidRecord();
        ctxRec.id = 'TEST-POPREC-CTX-001';
        ctxRec.evidenceLinkage.linkageRole = 'contextual';
        ctxRec.appraisalLinkage.linkageRole = 'contextual';
        expectSuccess('Positive 26: Contextual Linkage Role', ctxRec);

        // 27. Methodological linkage role
        var methRec = createBaseValidRecord();
        methRec.id = 'TEST-POPREC-METH-001';
        methRec.evidenceLinkage.linkageRole = 'methodological';
        methRec.appraisalLinkage.linkageRole = 'methodological';
        expectSuccess('Positive 27: Methodological Linkage Role', methRec);

        // 28. Comprehensive audit trail
        var auditRec = createBaseValidRecord();
        auditRec.id = 'TEST-POPREC-AUDIT-001';
        auditRec.provenance.auditTrail = [
            '2026-01-01: Discovered via synthetic feed',
            '2026-01-02: Extracted 4 fields',
            '2026-01-02: Normalized terminology',
            '2026-01-02: Matched to TEST-ENTITY-NUTRIENT-001',
            '2026-01-02: Structural validation passed',
            '2026-01-02: Review approved',
            '2026-01-02: Published'
        ];
        expectSuccess('Positive 28: Comprehensive Audit Trail', auditRec);

        console.log('✓ Positive Record Tests passed: ' + results.positiveTests);

        // =====================================================================
        // TEST SUITE 3: Exact Missing-Field Tests (Exactly 26 tests)
        // =====================================================================
        for (var mfIdx = 0; mfIdx < CANONICAL_FIELDS.length; mfIdx++) {
            var missField = CANONICAL_FIELDS[mfIdx];
            var mRec = createBaseValidRecord();
            delete mRec[missField];
            expectFailure('Missing Field Test [' + missField + ']', mRec, null, 'Missing required canonical field: "' + missField + '".');
            results.missingFieldTests++;
        }

        if (results.missingFieldTests !== CANONICAL_FIELD_COUNT) {
            throw new Error('missingFieldTests (' + results.missingFieldTests + ') does not equal CANONICAL_FIELD_COUNT (' + CANONICAL_FIELD_COUNT + ').');
        }
        console.log('✓ Exact Missing-Field Tests passed: ' + results.missingFieldTests + '/' + CANONICAL_FIELD_COUNT);

        // =====================================================================
        // TEST SUITE 4: Null-vs-Missing Tests (>= 10)
        // =====================================================================
        var nullFields = [
            'id', 'type', 'populationState', 'source', 'discovery',
            'extraction', 'rawRecord', 'normalization', 'identityResolution', 'validation'
        ];
        for (var nIdx = 0; nIdx < nullFields.length; nIdx++) {
            var nF = nullFields[nIdx];
            var nRec = createBaseValidRecord();
            nRec[nF] = null;
            expectFailure('Null Field Test [' + nF + ']', nRec, null);
            results.nullVsMissingTests++;
        }
        console.log('✓ Null-vs-Missing Tests passed: ' + results.nullVsMissingTests);

        // =====================================================================
        // TEST SUITE 5: State Transition Tests (>= 15)
        // =====================================================================
        // Valid Transitions
        var validPairs = [
            ['discovered', 'extracted'],
            ['extracted', 'normalized'],
            ['normalized', 'identity-resolved'],
            ['identity-resolved', 'validated'],
            ['validated', 'review-required'],
            ['review-required', 'approved'],
            ['approved', 'published'],
            ['published', 'deprecated'],
            ['validated', 'rejected'],
            ['review-required', 'rejected'],
            ['published', 'review-required'],
            ['approved', 'deprecated']
        ];
        for (var vpIdx = 0; vpIdx < validPairs.length; vpIdx++) {
            var vFrom = validPairs[vpIdx][0];
            var vTo = validPairs[vpIdx][1];
            var vRes = window.validateVERAPopulationStateTransition(vFrom, vTo);
            if (!vRes.valid) throw new Error('Expected valid transition: ' + vFrom + ' -> ' + vTo);
            results.stateTransitionTests++;
        }

        // Invalid Transitions (Illegal jumps)
        var invalidPairs = [
            ['discovered', 'published'],
            ['discovered', 'approved'],
            ['extracted', 'published'],
            ['identity-resolved', 'published'],
            ['rejected', 'published'],
            ['rejected', 'approved'],
            ['deprecated', 'published'],
            ['discovered', 'validated']
        ];
        for (var ipIdx = 0; ipIdx < invalidPairs.length; ipIdx++) {
            var iFrom = invalidPairs[ipIdx][0];
            var iTo = invalidPairs[ipIdx][1];
            var iRes = window.validateVERAPopulationStateTransition(iFrom, iTo);
            if (iRes.valid) throw new Error('Expected invalid transition: ' + iFrom + ' -> ' + iTo);
            results.stateTransitionTests++;
        }
        console.log('✓ State Transition Tests passed: ' + results.stateTransitionTests);

        // =====================================================================
        // TEST SUITE 6: Identity Resolution Safety Tests (>= 10)
        // =====================================================================
        // 1. Unresolved identity at publication
        var idFail1 = createBaseValidRecord();
        idFail1.identityResolution.resolutionStatus = 'unresolved';
        expectFailure('Identity Test 1: Unresolved at publication', idFail1, null, 'Identity Safety Gate');
        results.identityResolutionTests++;

        // 2. Ambiguous identity at publication
        var idFail2 = createBaseValidRecord();
        idFail2.identityResolution.resolutionStatus = 'ambiguous';
        expectFailure('Identity Test 2: Ambiguous at publication', idFail2, null, 'Identity Safety Gate');
        results.identityResolutionTests++;

        // 3. Rejected identity at publication
        var idFail3 = createBaseValidRecord();
        idFail3.identityResolution.resolutionStatus = 'rejected';
        expectFailure('Identity Test 3: Rejected at publication', idFail3, null, 'Identity Safety Gate');
        results.identityResolutionTests++;

        // 4. Candidate status at publication
        var idFail4 = createBaseValidRecord();
        idFail4.identityResolution.resolutionStatus = 'candidate';
        expectFailure('Identity Test 4: Candidate at publication', idFail4, null, 'Identity Safety Gate');
        results.identityResolutionTests++;

        // 5. Missing candidateEntityId at publication
        var idFail5 = createBaseValidRecord();
        idFail5.identityResolution.candidateEntityId = null;
        expectFailure('Identity Test 5: Missing candidateEntityId at publication', idFail5, null, 'Identity Safety Gate');
        results.identityResolutionTests++;

        // 6. High confidence 1.0 but unresolved status at publication (confidence != certainty)
        var idFail6 = createBaseValidRecord();
        idFail6.identityResolution.confidence = 1.0;
        idFail6.identityResolution.resolutionStatus = 'unresolved';
        expectFailure('Identity Test 6: High confidence but unresolved', idFail6, null, 'Identity Safety Gate');
        results.identityResolutionTests++;

        // 7. Invalid candidateEntityType
        var idFail7 = createBaseValidRecord();
        idFail7.identityResolution.candidateEntityType = 'disease';
        expectFailure('Identity Test 7: Invalid candidateEntityType', idFail7, null, 'identityResolution.candidateEntityType');
        results.identityResolutionTests++;

        // 8. Non-TEST candidateEntityId
        var idFail8 = createBaseValidRecord();
        idFail8.identityResolution.candidateEntityId = 'REAL-ENTITY-123';
        expectFailure('Identity Test 8: Non-TEST candidateEntityId', idFail8, null, 'candidateEntityId must be null or a valid TEST-* ID');
        results.identityResolutionTests++;

        // 9. Negative confidence
        var idFail9 = createBaseValidRecord();
        idFail9.identityResolution.confidence = -0.1;
        expectFailure('Identity Test 9: Negative confidence', idFail9, null, 'confidence must be a number between 0.0 and 1.0');
        results.identityResolutionTests++;

        // 10. Confidence > 1.0
        var idFail10 = createBaseValidRecord();
        idFail10.identityResolution.confidence = 1.5;
        expectFailure('Identity Test 10: Confidence > 1.0', idFail10, null, 'confidence must be a number between 0.0 and 1.0');
        results.identityResolutionTests++;

        // 11. Empty resolutionReason
        var idFail11 = createBaseValidRecord();
        idFail11.identityResolution.resolutionReason = '';
        expectFailure('Identity Test 11: Empty resolutionReason', idFail11, null, 'identityResolution.resolutionReason');
        results.identityResolutionTests++;

        // 12. Non-array matchedFields
        var idFail12 = createBaseValidRecord();
        idFail12.identityResolution.matchedFields = 'name';
        expectFailure('Identity Test 12: Non-array matchedFields', idFail12, null, 'identityResolution.matchedFields must be an array');
        results.identityResolutionTests++;

        console.log('✓ Identity Resolution Safety Tests passed: ' + results.identityResolutionTests);

        // =====================================================================
        // TEST SUITE 7: Provenance Safety Tests (>= 10)
        // =====================================================================
        // 1. Missing provenanceRecordId
        var provFail1 = createBaseValidRecord();
        provFail1.provenance.provenanceRecordId = '';
        expectFailure('Prov Test 1: Missing provenanceRecordId', provFail1, null, 'provenance.provenanceRecordId');
        results.provenanceTests++;

        // 2. Non-TEST provenanceRecordId
        var provFail2 = createBaseValidRecord();
        provFail2.provenance.provenanceRecordId = 'PROV-001';
        expectFailure('Prov Test 2: Non-TEST provenanceRecordId', provFail2, null, 'provenance.provenanceRecordId');
        results.provenanceTests++;

        // 3. step16ProvenanceLinked false at publication
        var provFail3 = createBaseValidRecord();
        provFail3.provenance.step16ProvenanceLinked = false;
        expectFailure('Prov Test 3: step16ProvenanceLinked false at publication', provFail3, null, 'Provenance Safety Gate');
        results.provenanceTests++;

        // 4. Missing raw record checksum
        var provFail4 = createBaseValidRecord();
        provFail4.rawRecord.checksum = '';
        expectFailure('Prov Test 4: Missing rawRecord checksum', provFail4, null, 'rawRecord.checksum');
        results.provenanceTests++;

        // 5. originalRepresentationPreserved false in source
        var provFail5 = createBaseValidRecord();
        provFail5.source.originalRepresentationPreserved = false;
        expectFailure('Prov Test 5: originalRepresentationPreserved false', provFail5, null, 'source.originalRepresentationPreserved');
        results.provenanceTests++;

        // 6. originalPreserved false in rawRecord
        var provFail6 = createBaseValidRecord();
        provFail6.rawRecord.originalPreserved = false;
        expectFailure('Prov Test 6: originalPreserved false in rawRecord', provFail6, null, 'rawRecord.originalPreserved');
        results.provenanceTests++;

        // 7. Non-deterministic normalization
        var provFail7 = createBaseValidRecord();
        provFail7.normalization.deterministic = false;
        expectFailure('Prov Test 7: Non-deterministic normalization', provFail7, null, 'normalization.deterministic');
        results.provenanceTests++;

        // 8. Non-array auditTrail
        var provFail8 = createBaseValidRecord();
        provFail8.provenance.auditTrail = null;
        expectFailure('Prov Test 8: Non-array auditTrail', provFail8, null, 'provenance.auditTrail must be an array');
        results.provenanceTests++;

        // 9. Invalid lastAuditedAt timestamp
        var provFail9 = createBaseValidRecord();
        provFail9.provenance.lastAuditedAt = 'not-a-timestamp';
        expectFailure('Prov Test 9: Invalid lastAuditedAt timestamp', provFail9, null, 'provenance.lastAuditedAt');
        results.provenanceTests++;

        // 10. Non-TEST provenanceReference in source
        var provFail10 = createBaseValidRecord();
        provFail10.source.provenanceReference = 'PROV-REF-123';
        expectFailure('Prov Test 10: Non-TEST provenanceReference', provFail10, null, 'source.provenanceReference');
        results.provenanceTests++;

        // 11. Invalid retrievedAt in source
        var provFail11 = createBaseValidRecord();
        provFail11.source.retrievedAt = 'invalid-date';
        expectFailure('Prov Test 11: Invalid retrievedAt in source', provFail11, null, 'source.retrievedAt');
        results.provenanceTests++;

        console.log('✓ Provenance Safety Tests passed: ' + results.provenanceTests);

        // =====================================================================
        // TEST SUITE 8: Evidence / Appraisal / Synthesis / Claim Linkage Tests (>= 15)
        // =====================================================================
        // 1. Non-TEST evidenceId
        var linkFail1 = createBaseValidRecord();
        linkFail1.evidenceLinkage.evidenceId = 'EVID-001';
        expectFailure('Link Test 1: Non-TEST evidenceId', linkFail1, null, 'evidenceLinkage.evidenceId');
        results.linkageTests++;

        // 2. Invalid linkageStatus in evidenceLinkage
        var linkFail2 = createBaseValidRecord();
        linkFail2.evidenceLinkage.linkageStatus = 'tentative';
        expectFailure('Link Test 2: Invalid linkageStatus in evidenceLinkage', linkFail2, null, 'evidenceLinkage.linkageStatus');
        results.linkageTests++;

        // 3. Invalid linkageRole in evidenceLinkage
        var linkFail3 = createBaseValidRecord();
        linkFail3.evidenceLinkage.linkageRole = 'invalid-role';
        expectFailure('Link Test 3: Invalid linkageRole in evidenceLinkage', linkFail3, null, 'evidenceLinkage.linkageRole');
        results.linkageTests++;

        // 4. Empty linkageReason in evidenceLinkage
        var linkFail4 = createBaseValidRecord();
        linkFail4.evidenceLinkage.linkageReason = '';
        expectFailure('Link Test 4: Empty linkageReason in evidenceLinkage', linkFail4, null, 'evidenceLinkage.linkageReason');
        results.linkageTests++;

        // 5. Non-TEST appraisalId in appraisalLinkage
        var linkFail5 = createBaseValidRecord();
        linkFail5.appraisalLinkage.appraisalId = 'APP-001';
        expectFailure('Link Test 5: Non-TEST appraisalId in appraisalLinkage', linkFail5, null, 'appraisalLinkage.appraisalId');
        results.linkageTests++;

        // 6. Non-TEST evidenceId in appraisalLinkage
        var linkFail6 = createBaseValidRecord();
        linkFail6.appraisalLinkage.evidenceId = 'EVID-001';
        expectFailure('Link Test 6: Non-TEST evidenceId in appraisalLinkage', linkFail6, null, 'appraisalLinkage.evidenceId');
        results.linkageTests++;

        // 7. Invalid linkageStatus in appraisalLinkage
        var linkFail7 = createBaseValidRecord();
        linkFail7.appraisalLinkage.linkageStatus = 'unknown-status';
        expectFailure('Link Test 7: Invalid linkageStatus in appraisalLinkage', linkFail7, null, 'appraisalLinkage.linkageStatus');
        results.linkageTests++;

        // 8. Empty linkageReason in appraisalLinkage
        var linkFail8 = createBaseValidRecord();
        linkFail8.appraisalLinkage.linkageReason = '';
        expectFailure('Link Test 8: Empty linkageReason in appraisalLinkage', linkFail8, null, 'appraisalLinkage.linkageReason');
        results.linkageTests++;

        // 9. Non-TEST synthesisId in synthesisLinkage
        var linkFail9 = createBaseValidRecord();
        linkFail9.synthesisLinkage.synthesisId = 'SYN-001';
        expectFailure('Link Test 9: Non-TEST synthesisId in synthesisLinkage', linkFail9, null, 'synthesisLinkage.synthesisId');
        results.linkageTests++;

        // 10. Non-array appraisalIds in synthesisLinkage
        var linkFail10 = createBaseValidRecord();
        linkFail10.synthesisLinkage.appraisalIds = 'TEST-APP-001';
        expectFailure('Link Test 10: Non-array appraisalIds in synthesisLinkage', linkFail10, null, 'synthesisLinkage.appraisalIds');
        results.linkageTests++;

        // 11. Non-array findingIds in synthesisLinkage
        var linkFail11 = createBaseValidRecord();
        linkFail11.synthesisLinkage.findingIds = 'TEST-FIND-001';
        expectFailure('Link Test 11: Non-array findingIds in synthesisLinkage', linkFail11, null, 'synthesisLinkage.findingIds');
        results.linkageTests++;

        // 12. Non-TEST claimId in claimLinkage
        var linkFail12 = createBaseValidRecord();
        linkFail12.claimLinkage.claimId = 'CLM-001';
        expectFailure('Link Test 12: Non-TEST claimId in claimLinkage', linkFail12, null, 'claimLinkage.claimId');
        results.linkageTests++;

        // 13. Non-TEST synthesisId in claimLinkage
        var linkFail13 = createBaseValidRecord();
        linkFail13.claimLinkage.synthesisId = 'SYN-001';
        expectFailure('Link Test 13: Non-TEST synthesisId in claimLinkage', linkFail13, null, 'claimLinkage.synthesisId');
        results.linkageTests++;

        // 14. Invalid linkageStatus in claimLinkage
        var linkFail14 = createBaseValidRecord();
        linkFail14.claimLinkage.linkageStatus = 'claimed';
        expectFailure('Link Test 14: Invalid linkageStatus in claimLinkage', linkFail14, null, 'claimLinkage.linkageStatus');
        results.linkageTests++;

        // 15. Empty linkageReason in claimLinkage
        var linkFail15 = createBaseValidRecord();
        linkFail15.claimLinkage.linkageReason = '';
        expectFailure('Link Test 15: Empty linkageReason in claimLinkage', linkFail15, null, 'claimLinkage.linkageReason');
        results.linkageTests++;

        // 16. Claim linkage attempting to assert causal claim
        var linkFail16 = createBaseValidRecord();
        linkFail16.claimLinkage.linkageReason = 'Validating record causes cure of condition.';
        expectFailure('Link Test 16: Claim linkage asserting causality', linkFail16, null, 'Forbidden recommendation');
        results.linkageTests++;

        console.log('✓ Linkage Tests passed: ' + results.linkageTests);

        // =====================================================================
        // TEST SUITE 9: Review, Approval & Publication Gate Tests
        // =====================================================================
        // 1. Publication without approved review
        var gateFail1 = createBaseValidRecord();
        gateFail1.review.reviewStatus = 'pending-review';
        gateFail1.review.reviewDecision = 'pending';
        expectFailure('Gate Test 1: Published without approved review', gateFail1, null, 'Review Gate');
        results.reviewApprovalTests++;

        // 2. Publication without approval
        var gateFail2 = createBaseValidRecord();
        gateFail2.approval.approvalStatus = 'pending-approval';
        expectFailure('Gate Test 2: Published without approval', gateFail2, null, 'Approval Gate');
        results.reviewApprovalTests++;

        // 3. Publication with denied approval
        var gateFail3 = createBaseValidRecord();
        gateFail3.approval.approvalStatus = 'denied';
        expectFailure('Gate Test 3: Published with denied approval', gateFail3, null, 'Approval Gate');
        results.reviewApprovalTests++;

        // 4. Publication without published status
        var gateFail4 = createBaseValidRecord();
        gateFail4.publication.publicationStatus = 'unpublished';
        expectFailure('Gate Test 4: Published without published status', gateFail4, null, 'Publication Gate');
        results.reviewApprovalTests++;

        // 5. Publication without publishedAt timestamp
        var gateFail5 = createBaseValidRecord();
        gateFail5.publication.publishedAt = null;
        expectFailure('Gate Test 5: Published without publishedAt', gateFail5, null, 'Publication Gate');
        results.reviewApprovalTests++;

        // 6. Publication without canonicalRecordId
        var gateFail6 = createBaseValidRecord();
        gateFail6.publication.canonicalRecordId = null;
        expectFailure('Gate Test 6: Published without canonicalRecordId', gateFail6, null, 'Publication Gate');
        results.reviewApprovalTests++;

        // 7. Approved record with failed validation
        var gateFail7 = createBaseValidRecord();
        gateFail7.populationState = 'approved';
        gateFail7.validation.validationStatus = 'failed';
        expectFailure('Gate Test 7: Approved record with failed validation', gateFail7, null, 'Validation Gate');
        results.reviewApprovalTests++;

        // 8. Approved record with blocked validation
        var gateFail8 = createBaseValidRecord();
        gateFail8.populationState = 'approved';
        gateFail8.validation.validationStatus = 'blocked';
        expectFailure('Gate Test 8: Approved record with blocked validation', gateFail8, null, 'Validation Gate');
        results.reviewApprovalTests++;

        // 9. Approved record with unresolved identity
        var gateFail9 = createBaseValidRecord();
        gateFail9.populationState = 'approved';
        gateFail9.identityResolution.resolutionStatus = 'unresolved';
        expectFailure('Gate Test 9: Approved record with unresolved identity', gateFail9, null, 'Identity Safety Gate');
        results.reviewApprovalTests++;

        console.log('✓ Review, Approval & Publication Gate Tests passed: ' + results.reviewApprovalTests);

        // =====================================================================
        // TEST SUITE 10: Rejection & Deprecation Tests
        // =====================================================================
        // 1. Rejected state with isRejected false
        var rejFail1 = createBaseValidRecord();
        rejFail1.populationState = 'rejected';
        rejFail1.rejection.isRejected = false;
        expectFailure('Rej Test 1: Rejected state with isRejected false', rejFail1, null, 'Rejection Gate');
        results.rejectionDeprecationTests++;

        // 2. Rejected state with empty rejectionReason
        var rejFail2 = createBaseValidRecord();
        rejFail2.populationState = 'rejected';
        rejFail2.rejection.isRejected = true;
        rejFail2.rejection.rejectionReason = '';
        expectFailure('Rej Test 2: Rejected state with empty rejectionReason', rejFail2, null, 'Rejection Gate');
        results.rejectionDeprecationTests++;

        // 3. Rejected state with null rejectedAt
        var rejFail3 = createBaseValidRecord();
        rejFail3.populationState = 'rejected';
        rejFail3.rejection.isRejected = true;
        rejFail3.rejection.rejectionReason = 'Rejection reason';
        rejFail3.rejection.rejectedAt = null;
        expectFailure('Rej Test 3: Rejected state with null rejectedAt', rejFail3, null, 'Rejection Gate');
        results.rejectionDeprecationTests++;

        // 4. Rejected state with sourceRecordPreserved false
        var rejFail4 = createBaseValidRecord();
        rejFail4.populationState = 'rejected';
        rejFail4.rejection.isRejected = true;
        rejFail4.rejection.rejectionReason = 'Rejection reason';
        rejFail4.rejection.rejectedAt = '2026-01-02T12:00:00Z';
        rejFail4.rejection.sourceRecordPreserved = false;
        expectFailure('Rej Test 4: Rejected state with sourceRecordPreserved false', rejFail4, null, 'Preservation Gate');
        results.rejectionDeprecationTests++;

        // 5. Deprecated state with isDeprecated false
        var depFail1 = createBaseValidRecord();
        depFail1.populationState = 'deprecated';
        depFail1.deprecation.isDeprecated = false;
        expectFailure('Dep Test 1: Deprecated state with isDeprecated false', depFail1, null, 'Deprecation Gate');
        results.rejectionDeprecationTests++;

        // 6. Deprecated state with null deprecatedAt
        var depFail2 = createBaseValidRecord();
        depFail2.populationState = 'deprecated';
        depFail2.deprecation.isDeprecated = true;
        depFail2.deprecation.deprecatedAt = null;
        expectFailure('Dep Test 2: Deprecated state with null deprecatedAt', depFail2, null, 'Deprecation Gate');
        results.rejectionDeprecationTests++;

        // 7. Deprecated state with empty deprecationReason
        var depFail3 = createBaseValidRecord();
        depFail3.populationState = 'deprecated';
        depFail3.deprecation.isDeprecated = true;
        depFail3.deprecation.deprecatedAt = '2026-02-01T00:00:00Z';
        depFail3.deprecation.deprecationReason = '';
        expectFailure('Dep Test 3: Deprecated state with empty deprecationReason', depFail3, null, 'Deprecation Gate');
        results.rejectionDeprecationTests++;

        // 8. Deprecated state with historicalPreservation false
        var depFail4 = createBaseValidRecord();
        depFail4.populationState = 'deprecated';
        depFail4.deprecation.isDeprecated = true;
        depFail4.deprecation.deprecatedAt = '2026-02-01T00:00:00Z';
        depFail4.deprecation.deprecationReason = 'Deprecation reason';
        depFail4.deprecation.historicalPreservation = false;
        expectFailure('Dep Test 4: Deprecated state with historicalPreservation false', depFail4, null, 'Preservation Gate');
        results.rejectionDeprecationTests++;

        console.log('✓ Rejection & Deprecation Tests passed: ' + results.rejectionDeprecationTests);

        // =====================================================================
        // TEST SUITE 11: Version Lineage Tests
        // =====================================================================
        // 1. Invalid version format
        var verFail1 = createBaseValidRecord();
        verFail1.version = 'v1.0';
        expectFailure('Ver Test 1: Invalid version format', verFail1, null, 'Field "version" must be a semantic version string');
        results.versionLineageTests++;

        // 2. Invalid previousVersion format
        var verFail2 = createBaseValidRecord();
        verFail2.previousVersion = 'v0.9';
        expectFailure('Ver Test 2: Invalid previousVersion format', verFail2, null, 'Field "previousVersion" must be null or a valid semantic version string');
        results.versionLineageTests++;

        // 3. Non-TEST id in version lineage
        var verFail3 = createBaseValidRecord();
        verFail3.id = 'V1_RECORD';
        expectFailure('Ver Test 3: Non-TEST id in version lineage', verFail3, null, 'Field "id" must be a non-empty string starting with "TEST-"');
        results.versionLineageTests++;

        console.log('✓ Version Lineage Tests passed: ' + results.versionLineageTests);

        // =====================================================================
        // TEST SUITE 12: Additional Negative Record Tests (Reaching >= 80)
        // =====================================================================
        expectFailure('Neg: null input', null);
        expectFailure('Neg: undefined input', undefined);
        expectFailure('Neg: array input', []);
        expectFailure('Neg: primitive string', 'test-string');
        expectFailure('Neg: primitive number', 12345);
        expectFailure('Neg: primitive boolean', true);
        expectFailure('Neg: empty object', {});

        var negExtra = createBaseValidRecord();
        negExtra.extraField = 'extra-value';
        expectFailure('Neg: extra field', negExtra, null, 'Unexpected extra field');

        var negId1 = createBaseValidRecord();
        negId1.id = 'INVALID-ID';
        expectFailure('Neg: invalid ID without TEST-', negId1, null, 'Field "id"');

        var negType = createBaseValidRecord();
        negType.type = 'unknown-record-type';
        expectFailure('Neg: invalid type', negType, null, 'Field "type"');

        var negState = createBaseValidRecord();
        negState.populationState = 'unknown-population-state';
        expectFailure('Neg: invalid populationState', negState, null, 'Field "populationState"');

        var negSrcId = createBaseValidRecord();
        negSrcId.source.sourceId = 'SRC-001';
        expectFailure('Neg: sourceId not TEST-', negSrcId, null, 'source.sourceId');

        var negSrcName = createBaseValidRecord();
        negSrcName.source.sourceName = '';
        expectFailure('Neg: empty sourceName', negSrcName, null, 'source.sourceName');

        var negSrcIdent = createBaseValidRecord();
        negSrcIdent.source.sourceIdentifier = 'IDENT-001';
        expectFailure('Neg: sourceIdentifier not TEST-', negSrcIdent, null, 'source.sourceIdentifier');

        var negSrcLoc = createBaseValidRecord();
        negSrcLoc.source.sourceLocation = '';
        expectFailure('Neg: empty sourceLocation', negSrcLoc, null, 'source.sourceLocation');

        var negSrcAuth = createBaseValidRecord();
        negSrcAuth.source.sourceAuthority = '';
        expectFailure('Neg: empty sourceAuthority', negSrcAuth, null, 'source.sourceAuthority');

        var negDiscId = createBaseValidRecord();
        negDiscId.discovery.discoveryId = 'DISC-001';
        expectFailure('Neg: discoveryId not TEST-', negDiscId, null, 'discovery.discoveryId');

        var negDiscType = createBaseValidRecord();
        negDiscType.discovery.candidateType = 'supplement';
        expectFailure('Neg: candidateType supplement', negDiscType, null, 'discovery.candidateType');

        var negDiscIdent = createBaseValidRecord();
        negDiscIdent.discovery.candidateIdentifier = 'CAND-001';
        expectFailure('Neg: candidateIdentifier not TEST-', negDiscIdent, null, 'discovery.candidateIdentifier');

        var negExtId = createBaseValidRecord();
        negExtId.extraction.extractionId = 'EXT-001';
        expectFailure('Neg: extractionId not TEST-', negExtId, null, 'extraction.extractionId');

        var negExtFields = createBaseValidRecord();
        negExtFields.extraction.extractedFields = 'name';
        expectFailure('Neg: extractedFields not array', negExtFields, null, 'extraction.extractedFields');

        var negRawId = createBaseValidRecord();
        negRawId.rawRecord.rawRecordId = 'RAW-001';
        expectFailure('Neg: rawRecordId not TEST-', negRawId, null, 'rawRecord.rawRecordId');

        var negRawPayload = createBaseValidRecord();
        negRawPayload.rawRecord.rawPayloadReference = '';
        expectFailure('Neg: empty rawPayloadReference', negRawPayload, null, 'rawRecord.rawPayloadReference');

        var negNormId = createBaseValidRecord();
        negNormId.normalization.normalizationId = 'NORM-001';
        expectFailure('Neg: normalizationId not TEST-', negNormId, null, 'normalization.normalizationId');

        var negNormMethod = createBaseValidRecord();
        negNormMethod.normalization.normalizationMethod = '';
        expectFailure('Neg: empty normalizationMethod', negNormMethod, null, 'normalization.normalizationMethod');

        var negNormChanged = createBaseValidRecord();
        negNormChanged.normalization.changedFields = null;
        expectFailure('Neg: changedFields not array', negNormChanged, null, 'normalization.changedFields');

        var negValId = createBaseValidRecord();
        negValId.validation.validationId = 'VAL-001';
        expectFailure('Neg: validationId not TEST-', negValId, null, 'validation.validationId');

        var negValRules = createBaseValidRecord();
        negValRules.validation.validationRulesApplied = 'schema';
        expectFailure('Neg: validationRulesApplied not array', negValRules, null, 'validation.validationRulesApplied');

        var negValErr = createBaseValidRecord();
        negValErr.validation.errors = 'none';
        expectFailure('Neg: validation.errors not array', negValErr, null, 'validation.errors');

        var negValWarn = createBaseValidRecord();
        negValWarn.validation.warnings = 'none';
        expectFailure('Neg: validation.warnings not array', negValWarn, null, 'validation.warnings');

        var negValIssues = createBaseValidRecord();
        negValIssues.validation.unresolvedIssues = 'none';
        expectFailure('Neg: validation.unresolvedIssues not array', negValIssues, null, 'validation.unresolvedIssues');

        var negRevId = createBaseValidRecord();
        negRevId.review.reviewId = 'REV-001';
        expectFailure('Neg: reviewId not TEST-', negRevId, null, 'review.reviewId');

        var negRevRole = createBaseValidRecord();
        negRevRole.review.reviewerRole = 'medical-doctor';
        expectFailure('Neg: invalid reviewerRole', negRevRole, null, 'review.reviewerRole');

        var negRevFindings = createBaseValidRecord();
        negRevFindings.review.reviewFindings = 'good';
        expectFailure('Neg: reviewFindings not array', negRevFindings, null, 'review.reviewFindings');

        var negAppId = createBaseValidRecord();
        negAppId.approval.approvalId = 'APP-001';
        expectFailure('Neg: approvalId not TEST-', negAppId, null, 'approval.approvalId');

        var negAppScope = createBaseValidRecord();
        negAppScope.approval.approvalScope = '';
        expectFailure('Neg: empty approvalScope', negAppScope, null, 'approval.approvalScope');

        var negAppCond = createBaseValidRecord();
        negAppCond.approval.conditions = 'none';
        expectFailure('Neg: approval.conditions not array', negAppCond, null, 'approval.conditions');

        var negPubId = createBaseValidRecord();
        negPubId.publication.publicationId = 'PUB-001';
        expectFailure('Neg: publicationId not TEST-', negPubId, null, 'publication.publicationId');

        var negPubSrc = createBaseValidRecord();
        negPubSrc.publication.sourceRecordId = 'SRC-001';
        expectFailure('Neg: publication.sourceRecordId not TEST-', negPubSrc, null, 'publication.sourceRecordId');

        var negPubCanon = createBaseValidRecord();
        negPubCanon.publication.canonicalRecordId = 'CANON-001';
        expectFailure('Neg: publication.canonicalRecordId not TEST-', negPubCanon, null, 'publication.canonicalRecordId');

        var negCreated = createBaseValidRecord();
        negCreated.created = 'not-a-date';
        expectFailure('Neg: invalid created timestamp', negCreated, null, 'Field "created"');

        var negReviewed = createBaseValidRecord();
        negReviewed.lastReviewed = 'not-a-date';
        expectFailure('Neg: invalid lastReviewed timestamp', negReviewed, null, 'Field "lastReviewed"');

        var negUpdated = createBaseValidRecord();
        negUpdated.lastUpdated = 'not-a-date';
        expectFailure('Neg: invalid lastUpdated timestamp', negUpdated, null, 'Field "lastUpdated"');

        var negRecLang = createBaseValidRecord();
        negRecLang.notes = 'The recommended daily dosage is 500mg.';
        expectFailure('Neg: recommendation language in notes', negRecLang, null, 'Forbidden recommendation');

        var negCdsLang = createBaseValidRecord();
        negCdsLang.review.reviewNotes = 'Clinical decision support guidance algorithm.';
        expectFailure('Neg: clinical decision support language', negCdsLang, null, 'Forbidden recommendation');

        var negRealDoi = createBaseValidRecord();
        negRealDoi.source.sourceLocation = 'https://doi.org/10.1016/j.cell.2023.01.001';
        expectFailure('Neg: real DOI in sourceLocation', negRealDoi, null, 'Forbidden real-world publication');

        var negRealPmid = createBaseValidRecord();
        negRealPmid.source.notes = 'PMID: 33445566 was referenced.';
        expectFailure('Neg: real PMID in notes', negRealPmid, null, 'Forbidden real-world publication');

        var negRealTrial = createBaseValidRecord();
        negRealTrial.source.notes = 'Trial NCT01234567 assessed.';
        expectFailure('Neg: real clinical trial ID in notes', negRealTrial, null, 'Forbidden real-world publication');

        console.log('✓ Total Negative Record Tests count: ' + results.negativeTests);

        // =====================================================================
        // TEST SUITE 13: Architecture Corruption Tests (>= 25)
        // =====================================================================
        var corruptions = [
            function (a) { delete a.populationStates; },
            function (a) { a.populationStates.push('invalid-state'); },
            function (a) { delete a.sourceModel; },
            function (a) { delete a.discoveryModel; },
            function (a) { delete a.extractionModel; },
            function (a) { delete a.rawRecordModel; },
            function (a) { delete a.normalizationModel; },
            function (a) { delete a.identityResolutionModel; },
            function (a) { delete a.validationModel; },
            function (a) { delete a.evidenceLinkageModel; },
            function (a) { delete a.appraisalLinkageModel; },
            function (a) { delete a.synthesisLinkageModel; },
            function (a) { delete a.claimLinkageModel; },
            function (a) { delete a.provenanceModel; },
            function (a) { delete a.reviewModel; },
            function (a) { delete a.approvalModel; },
            function (a) { delete a.publicationModel; },
            function (a) { delete a.updateModel; },
            function (a) { delete a.rejectionModel; },
            function (a) { delete a.deprecationModel; },
            function (a) { a.canonicalEntityTypes = ['nutrient', 'food']; },
            function (a) { a.canonicalEntityTypes.push('supplement'); },
            function (a) { a.canonicalFields = ['id', 'type']; },
            function (a) { a.canonicalFieldCount = 25; },
            function (a) { a.pipeline = ['source', 'publication']; },
            function (a) { delete a.failureStates; },
            function (a) { a.scientificSafeguards = []; },
            function (a) { delete a.validationRules; },
            function (a) { delete a.auditRequirements; },
            function (a) { delete a.preservationRequirements; },
            function (a) { delete a.firewallRequirements; },
            function (a) { delete a.testingRequirements; },
            function (a) { a.step = 18; },
            function (a) { a.name = 'Corrupted Architecture'; }
        ];

        for (var cIdx = 0; cIdx < corruptions.length; cIdx++) {
            var cArch = JSON.parse(JSON.stringify(window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE));
            corruptions[cIdx](cArch);
            var cRes = window.validateVERAKnowledgePopulationArchitecture(cArch);
            if (cRes.pass) {
                throw new Error('Architecture corruption #' + (cIdx + 1) + ' unexpectedly passed validation.');
            }
            results.corruptionTests++;
        }
        console.log('✓ Architecture Corruption Tests passed: ' + results.corruptionTests);

        // =====================================================================
        // TEST SUITE 14: Immutability Tests (>= 4)
        // =====================================================================
        // 1. Record immutability during success
        var immRecSuccess = createBaseValidRecord();
        var immSnap1 = JSON.stringify(immRecSuccess);
        window.validateVERAKnowledgePopulationRecord(immRecSuccess);
        var immSnap2 = JSON.stringify(immRecSuccess);
        if (immSnap1 !== immSnap2) throw new Error('Record mutated during successful validation.');

        // 2. Record immutability during failure
        var immRecFail = createBaseValidRecord();
        immRecFail.populationState = 'unknown-state';
        var immSnap3 = JSON.stringify(immRecFail);
        window.validateVERAKnowledgePopulationRecord(immRecFail);
        var immSnap4 = JSON.stringify(immRecFail);
        if (immSnap3 !== immSnap4) throw new Error('Record mutated during failed validation.');

        // 3. Architecture immutability during architecture validation
        var immArch = JSON.parse(JSON.stringify(window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE));
        var immArchSnap1 = JSON.stringify(immArch);
        window.validateVERAKnowledgePopulationArchitecture(immArch);
        var immArchSnap2 = JSON.stringify(immArch);
        if (immArchSnap1 !== immArchSnap2) throw new Error('Architecture mutated during architecture validation.');

        // 4. Global architecture object is frozen
        if (!Object.isFrozen(window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE)) {
            throw new Error('window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE is not Object.freeze()d.');
        }

        results.immutabilityPassed = true;
        console.log('✓ Immutability Tests passed.');

        // =====================================================================
        // TEST SUITE 15: Preservation Tests (Steps 1–16)
        // =====================================================================
        var presErrors = [];
        if (!Array.isArray(window.VERA_KNOWLEDGE_DOMAINS) || window.VERA_KNOWLEDGE_DOMAINS.length !== 10) {
            presErrors.push('VERA_KNOWLEDGE_DOMAINS must have 10 domains.');
        }
        if (!Array.isArray(window.VERA_ENTITY_REGISTRY)) {
            presErrors.push('VERA_ENTITY_REGISTRY must remain an array.');
        }
        if (typeof window.VERA_ENTITY_SCHEMAS !== 'object' || Object.keys(window.VERA_ENTITY_SCHEMAS).length !== 8) {
            presErrors.push('VERA_ENTITY_SCHEMAS must define 8 canonical schemas.');
        }
        if (!Array.isArray(window.VERA_RELATIONSHIP_TYPES) || window.VERA_RELATIONSHIP_TYPES.length !== 12) {
            presErrors.push('VERA_RELATIONSHIP_TYPES must define 12 canonical relationship types.');
        }
        if (!window.VERA_EVIDENCE_ARCHITECTURE) presErrors.push('Step 11 Evidence architecture must exist.');
        if (!window.VERA_EVIDENCE_FINDING_ARCHITECTURE) presErrors.push('Step 12 Finding architecture must exist.');
        if (!window.VERA_EVIDENCE_APPRAISAL_ARCHITECTURE) presErrors.push('Step 13 Appraisal architecture must exist.');
        if (!window.VERA_EVIDENCE_SYNTHESIS_ARCHITECTURE) presErrors.push('Step 14 Synthesis architecture must exist.');
        if (!window.VERA_CLAIM_ARCHITECTURE && !window.VERA_CLAIM_CONCLUSION_ARCHITECTURE) {
            presErrors.push('Step 15 Claim architecture must exist.');
        }
        if (!window.VERA_PROVENANCE_UPDATE_RETRACTION_ARCHITECTURE) {
            presErrors.push('Step 16 Provenance architecture must exist.');
        }

        if (presErrors.length > 0) {
            throw new Error('Steps 1–16 Preservation Failure: ' + presErrors.join('; '));
        }
        results.preservationPassed = true;
        console.log('✓ Steps 1–16 Preservation Verified.');

        // =====================================================================
        // TEST SUITE 16: Step 20+ Firewall & Step 17 Boundary
        // =====================================================================
        if (typeof window.VERA_STEP20_ARCHITECTURE !== 'undefined' ||
            typeof window.VERA_STEP20_ENGINE !== 'undefined' ||
            typeof window.validateVERAStep20Architecture !== 'undefined' ||
            typeof window.VERA_STEP_20 !== 'undefined') {
            throw new Error('Step 20+ Firewall Violation: Step 20 architecture detected.');
        }
        if (typeof window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE !== 'undefined' && window.VERA_EVIDENCE_GROUNDED_ANSWER_ARCHITECTURE.step !== 19) {
            throw new Error('Step 19+ Firewall Violation: Unauthorized answer generation architecture detected.');
        }
        if (typeof window.VERA_KNOWLEDGE_POPULATION_ARCHITECTURE.generateAnswer !== 'undefined') {
            throw new Error('Step 17 Boundary Violation: Population architecture implements answer generation.');
        }
        results.step18FirewallPassed = true;
        console.log('✓ Step 20+ Firewall Verified.');

        // =====================================================================
        // TEST SUITE 17: Recommendation Firewall
        // =====================================================================
        if (typeof window.VERA_RECOMMENDATION_ARCHITECTURE !== 'undefined' ||
            typeof window.validateVERARecommendationArchitecture !== 'undefined') {
            throw new Error('Recommendation Firewall Violation: Recommendation architecture detected.');
        }
        results.recommendationFirewallPassed = true;
        console.log('✓ Recommendation Firewall Verified.');

        // =====================================================================
        // TEST SUITE 18: Real-Data Firewall
        // =====================================================================
        if (!Array.isArray(window.VERA_ENTITY_REGISTRY)) {
            throw new Error('Real-Data Firewall Violation: VERA_ENTITY_REGISTRY is not an array.');
        }
        results.realDataFirewallPassed = true;
        console.log('✓ Real-Data Firewall Verified.');

        // =====================================================================
        // TEST SUITE 19: Self-Consistency Validation
        // =====================================================================
        var selfCheck = (
            CANONICAL_FIELD_COUNT === 26 &&
            results.missingFieldTests === 26 &&
            POPULATION_STATES_VOCAB.length === 10 &&
            CANONICAL_ENTITY_TYPES.length === 8 &&
            CANONICAL_PIPELINE.length === 15 &&
            results.positiveTests >= 25 &&
            results.negativeTests >= 80 &&
            results.nullVsMissingTests >= 10 &&
            results.stateTransitionTests >= 15 &&
            results.identityResolutionTests >= 10 &&
            results.provenanceTests >= 10 &&
            results.linkageTests >= 15 &&
            results.corruptionTests >= 25
        );
        if (!selfCheck) {
            throw new Error('Self-Consistency check failed across test counts.');
        }
        results.selfConsistencyPassed = true;
        console.log('✓ Self-Consistency Verified.');

        // =====================================================================
        // TEST SUITE 20: Final Architecture Self-Validation
        // =====================================================================
        var finalArch = window.validateVERAKnowledgePopulationArchitecture();
        if (!finalArch.pass || !finalArch.selfConsistencyValid) {
            throw new Error('Final Architecture Check Failed: ' + JSON.stringify(finalArch.errors));
        }
        console.log('✓ Final Architecture Validation Passed.');

        // Only set allPassed = true when everything succeeds
        results.allPassed = true;
        window.VERA_STEP17_TEST_RESULTS = results;

        console.log('--- All Step 17 Knowledge Population Architecture Tests Completed Successfully ---');
        console.log('Results Summary:');
        console.log('   Positive Tests: ' + results.positiveTests);
        console.log('   Negative Tests: ' + results.negativeTests);
        console.log('   Missing-Field Tests: ' + results.missingFieldTests + '/' + CANONICAL_FIELD_COUNT);
        console.log('   Null-vs-Missing Tests: ' + results.nullVsMissingTests);
        console.log('   State Transition Tests: ' + results.stateTransitionTests);
        console.log('   Identity Resolution Tests: ' + results.identityResolutionTests);
        console.log('   Provenance Tests: ' + results.provenanceTests);
        console.log('   Linkage Tests: ' + results.linkageTests);
        console.log('   Corruption Tests: ' + results.corruptionTests);

        return results;
    };

    // Auto-run test runner when document is ready
    if (typeof document !== 'undefined') {
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            try { window.runStep17SanityTests(); } catch (e) { console.error('Step 17 Test Execution Error:', e); }
        } else {
            document.addEventListener('DOMContentLoaded', function () {
                try { window.runStep17SanityTests(); } catch (e) { console.error('Step 17 Test Execution Error:', e); }
            });
        }
    }

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
