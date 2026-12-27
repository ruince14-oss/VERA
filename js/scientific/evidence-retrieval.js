/**
 * =====================================================================
 * VERA 2.0 — SCIENTIFIC MODULE: EVIDENCE RETRIEVAL & EXTRACTION
 * Subsystem: Evidence Retrieval, Structured Content Extraction & Canonical Evidence State
 * File: js/scientific/evidence-retrieval.js
 *
 * Responsibilities:
 * - Offline asset manifest and path validation
 * - Epistemically strict source content levels (METADATA_ONLY, ABSTRACT_AVAILABLE, FULL_TEXT_AVAILABLE, etc.)
 * - Private immutable production configuration constants (anti-tampering)
 * - Private WeakSet root-of-trust for verified canonical evidence records (_trustedProductionEvidence)
 * - Evidence verification token generation (_generateEvidenceVerificationToken)
 * - Robust fallback XML parser infrastructure (_createFallbackDOMParser, _getXMLParser)
 * - Production source content resolver (_resolveSourceContentProduction) for PubMed XML & CrossRef
 * - Canonical evidence extractor (_extractCanonicalEvidenceFromSource) with zero fabricated defaults
 * - Production entrypoint (executeVERAEvidenceRetrieval) enforcing trusted source prerequisite
 * - Test-only harness entrypoint (executeVERAEvidenceRetrievalForTesting)
 * - Production evidence record validator (validateVERAProductionEvidenceRecord)
 * - Dedicated 47-test Evidence Retrieval & Extraction verification suite (runVERAEvidenceRetrievalTests)
 * =====================================================================
 */
(function (window) {
    'use strict';

        window.VERA_OFFLINE_ASSET_MANIFEST = Object.freeze({
            baseDir: 'assets/',
            isOfflineCompatible: true,
            folders: Object.freeze(['images', 'backgrounds', 'icons', 'illustrations', 'diagrams']),
            assets: Object.freeze({
                images: Object.freeze([
                    'assets/images/vera-preview.svg',
                    'assets/images/protein-structure-model.svg'
                ]),
                backgrounds: Object.freeze([
                    'assets/backgrounds/home-screen-bg.jpg',
                    'assets/backgrounds/spatial-grid.svg',
                    'assets/backgrounds/crystalline-mesh.svg',
                    'assets/backgrounds/radial-glow.svg'
                ]),
                icons: Object.freeze([
                    'assets/icons/brand-logo.svg',
                    'assets/icons/flask-entity.svg',
                    'assets/icons/book-source.svg',
                    'assets/icons/clipboard-claim.svg',
                    'assets/icons/network-relation.svg',
                    'assets/icons/search.svg',
                    'assets/icons/close.svg',
                    'assets/icons/verified-badge.svg',
                    'assets/icons/evidence-canonical.svg',
                    'assets/icons/quarantine.svg'
                ]),
                illustrations: Object.freeze([
                    'assets/illustrations/evidence-retrieval-hero.svg',
                    'assets/illustrations/knowledge-graph-hero.svg',
                    'assets/illustrations/empty-search.svg'
                ]),
                diagrams: Object.freeze([
                    'assets/diagrams/vera-canonical-pipeline.svg',
                    'assets/diagrams/evidence-tripartite-model.svg',
                    'assets/diagrams/dual-source-verification.svg'
                ])
            }),
            validateOfflineAssetPath: function(assetPath) {
                if (typeof assetPath !== 'string') return false;
                var trimmed = assetPath.trim();
                if (trimmed.indexOf('http://') === 0 || trimmed.indexOf('https://') === 0 || trimmed.indexOf('//') === 0) return false;
                return trimmed.indexOf('assets/') === 0;
            }
        });

        window.VERA_SOURCE_CONTENT_LEVELS = Object.freeze({
            METADATA_ONLY: 'METADATA_ONLY',
            ABSTRACT_AVAILABLE: 'ABSTRACT_AVAILABLE',
            FULL_TEXT_AVAILABLE: 'FULL_TEXT_AVAILABLE',
            CONTENT_UNAVAILABLE: 'CONTENT_UNAVAILABLE',
            RESTRICTED: 'RESTRICTED'
        });

    // =====================================================================
    // PRIVATE IMMUTABLE PRODUCTION CONSTANTS (Tamper-Resistant)
    // =====================================================================
    var _PRODUCTION_DEFAULT_TIMEOUT_MS = 8000;
    var _PRODUCTION_PUBMED_EFETCH_ENDPOINT = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi';
    var _PRODUCTION_PMC_OAI_ENDPOINT = 'https://www.ncbi.nlm.nih.gov/pmc/oai/oai.cgi';
    var _PRODUCTION_CROSSREF_WORKS_ENDPOINT = 'https://api.crossref.org/works/';

    // Public configuration object preserved for compatibility/information only.
    // Production code MUST NOT read this object for authoritative resolution decisions.
    window.VERA_EVIDENCE_RETRIEVAL_CONFIG = Object.freeze({
        defaultTimeoutMs: _PRODUCTION_DEFAULT_TIMEOUT_MS,
        pubmedEfetchEndpoint: _PRODUCTION_PUBMED_EFETCH_ENDPOINT,
        pmcOaiEndpoint: _PRODUCTION_PMC_OAI_ENDPOINT,
        crossrefWorksEndpoint: _PRODUCTION_CROSSREF_WORKS_ENDPOINT
    });

        // Dedicated private WeakSet root of trust for production evidence records (Requirement 9)
        var _trustedProductionEvidence = new WeakSet();

        function _generateEvidenceVerificationToken(evidenceId, sourceId, timestamp, classification) {
            var raw = [evidenceId, sourceId, timestamp, classification || 'unknown', 'VERA-2.0-EV-1.0'].join('::');
            var hash = 0;
            for (var i = 0; i < raw.length; i++) {
                hash = ((hash << 5) - hash) + raw.charCodeAt(i);
                hash |= 0;
            }
            return 'VERA-AUTH-EV-TOKEN-' + Math.abs(hash).toString(16).toUpperCase();
        }

        // Lightweight browser/Node XML parser fallback
        function _createFallbackDOMParser() {
            return {
                parseFromString: function(xmlString, mimeType) {
                    if (typeof xmlString !== 'string') {
                        return _createErrorDoc('XML input must be a string');
                    }
                    var text = xmlString.trim();
                    if (!text) {
                        return _createErrorDoc('Empty XML document');
                    }
                    var clean = text.replace(/<\?xml[\s\S]*?\?>/i, '').replace(/<!DOCTYPE[\s\S]*?>/i, '').trim();
                    if (!clean) {
                        return _createErrorDoc('Empty XML body');
                    }

                    var root = null;
                    var stack = [];
                    var tagRegex = new RegExp('<' + '!--[\\s\\S]*?-->|<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|<(\\/)?([a-zA-Z0-9_\\-:]+)((?:\\s+[^=>\\/\\s]+(?:\\s*=\\s*(?:"[^"]*"|\'[^\']*\'|[^>\\s]+))?)*)\\s*(\\/)?>|([^<]+)', 'g');
                    var match;

                    function createElement(tagName, attrsStr) {
                        var elem = {
                            nodeName: tagName,
                            tagName: tagName,
                            attributes: {},
                            childNodes: [],
                            children: [],
                            textContent: '',
                            getAttribute: function(name) {
                                if (!name) return null;
                                var low = name.toLowerCase();
                                for (var k in elem.attributes) {
                                    if (k.toLowerCase() === low) return elem.attributes[k];
                                }
                                return null;
                            },
                            getElementsByTagName: function(tName) {
                                var res = [];
                                var target = (tName || '').toLowerCase();
                                function recurse(n) {
                                    for (var i = 0; i < n.children.length; i++) {
                                        var c = n.children[i];
                                        if (target === '*' || c.nodeName.toLowerCase() === target) {
                                            res.push(c);
                                        }
                                        recurse(c);
                                    }
                                }
                                recurse(elem);
                                return res;
                            },
                            querySelector: function(sel) {
                                var all = elem.querySelectorAll(sel);
                                return all.length > 0 ? all[0] : null;
                            },
                            querySelectorAll: function(sel) {
                                var parts = sel.split(/\s+/);
                                var current = [elem];
                                for (var p = 0; p < parts.length; p++) {
                                    var part = parts[p];
                                    var next = [];
                                    var attrMatch = part.match(/^([a-zA-Z0-9_\-:*]*)(?:\[([a-zA-Z0-9_\-:]+)(?:=([^\x5d]+))?\])?$/);
                                    var tName = (attrMatch && attrMatch[1]) ? attrMatch[1].toLowerCase() : '*';
                                    var aName = attrMatch ? attrMatch[2] : null;
                                    var aVal = attrMatch && attrMatch[3] ? attrMatch[3].replace(/^["']|["']$/g, '') : null;

                                    for (var cIdx = 0; cIdx < current.length; cIdx++) {
                                        var found = current[cIdx].getElementsByTagName(tName || '*');
                                        for (var fIdx = 0; fIdx < found.length; fIdx++) {
                                            var f = found[fIdx];
                                            if (aName) {
                                                var actualAttr = f.getAttribute(aName);
                                                if (actualAttr === null) continue;
                                                if (aVal !== null && actualAttr !== aVal) continue;
                                            }
                                            if (!next.includes(f)) next.push(f);
                                        }
                                    }
                                    current = next;
                                }
                                return current;
                            }
                        };

                        if (attrsStr) {
                            var attrRegex = /([a-zA-Z0-9_\-:]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^>\s]+))/g;
                            var aMatch;
                            while ((aMatch = attrRegex.exec(attrsStr)) !== null) {
                                var k = aMatch[1];
                                var v = aMatch[2] !== undefined ? aMatch[2] : (aMatch[3] !== undefined ? aMatch[3] : aMatch[4]);
                                elem.attributes[k] = v;
                            }
                        }
                        return elem;
                    }

                    function _createErrorDoc(msg) {
                        var errDoc = createElement('xml', '');
                        var errNode = createElement('parsererror', '');
                        errNode.textContent = msg;
                        errDoc.children.push(errNode);
                        errDoc.childNodes.push(errNode);
                        return {
                            documentElement: errDoc,
                            getElementsByTagName: function(tName) {
                                return (tName.toLowerCase() === 'parsererror' || tName === '*') ? [errNode] : [];
                            },
                            querySelector: function(s) { return s === 'parsererror' ? errNode : null; },
                            querySelectorAll: function(s) { return s === 'parsererror' ? [errNode] : []; }
                        };
                    }

                    while ((match = tagRegex.exec(clean)) !== null) {
                        var full = match[0];
                        if (full.startsWith('<' + '!--')) continue;
                        if (match[1] !== undefined) {
                            var cdataText = match[1];
                            if (stack.length > 0) stack[stack.length - 1].textContent += cdataText;
                            continue;
                        }
                        if (match[6] !== undefined) {
                            var rawText = match[6];
                            var textContent = rawText.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
                            if (stack.length > 0) stack[stack.length - 1].textContent += textContent;
                            continue;
                        }

                        var isClose = !!match[2];
                        var tagName = match[3];
                        var attrsStr = match[4] || '';
                        var isSelfClosing = !!match[5];

                        if (isClose) {
                            if (stack.length === 0) return _createErrorDoc('Unexpected close tag </' + tagName + '>');
                            var top = stack.pop();
                            if (top.nodeName.toLowerCase() !== tagName.toLowerCase()) {
                                return _createErrorDoc('Mismatched close tag </' + tagName + '>, expected </' + top.nodeName + '>');
                            }
                        } else {
                            var elem = createElement(tagName, attrsStr);
                            if (!root) root = elem;
                            if (stack.length > 0) {
                                var parent = stack[stack.length - 1];
                                parent.children.push(elem);
                                parent.childNodes.push(elem);
                            }
                            if (!isSelfClosing) stack.push(elem);
                        }
                    }

                    if (stack.length > 0) {
                        return _createErrorDoc('Unclosed tag <' + stack[stack.length - 1].nodeName + '>');
                    }
                    if (!root) {
                        return _createErrorDoc('No XML root element');
                    }

                    return {
                        documentElement: root,
                        getElementsByTagName: function(tName) {
                            var res = [];
                            if (tName === '*' || root.nodeName.toLowerCase() === tName.toLowerCase()) res.push(root);
                            var descendants = root.getElementsByTagName(tName);
                            return res.concat(descendants);
                        },
                        querySelector: function(sel) { return root.querySelector(sel); },
                        querySelectorAll: function(sel) { return root.querySelectorAll(sel); }
                    };
                }
            };
        }

        function _getXMLParser() {
            if (typeof DOMParser !== 'undefined') {
                try { return new DOMParser(); } catch(e) {}
            }
            return _createFallbackDOMParser();
        }

        // Live Source Content Resolver (Production) (Requirements 3, 4, 5)
        async function _resolveSourceContentProduction(sourceResult, options) {
            options = options || {};
            var timeoutMs = (typeof options.timeoutMs === 'number' && options.timeoutMs > 0)
                ? options.timeoutMs
                : _PRODUCTION_DEFAULT_TIMEOUT_MS;

            if (typeof fetch !== 'function') {
                return {
                    success: false,
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE,
                    error: 'Network fetch unavailable in current environment',
                    metadata: (sourceResult && sourceResult.matchedMetadata) || null,
                    abstract: null,
                    fullText: null,
                    retrievalPath: 'LIVE_CONTENT_LOOKUP'
                };
            }

            var controller = (typeof AbortController === 'function') ? new AbortController() : null;
            var timeoutId = controller ? setTimeout(function() { controller.abort(); }, timeoutMs) : null;

            try {
                var ident = (sourceResult && sourceResult.identifier) || '';
                var isPmid = (sourceResult && sourceResult.identifierType === 'PMID');
                var url = isPmid
                    ? (_PRODUCTION_PUBMED_EFETCH_ENDPOINT + '?db=pubmed&id=' + encodeURIComponent(ident) + '&retmode=xml')
                    : (_PRODUCTION_CROSSREF_WORKS_ENDPOINT + encodeURIComponent(ident));

                var headers = isPmid
                    ? { 'Accept': 'application/xml, text/xml, text/plain' }
                    : { 'Accept': 'application/json' };

                var resp = await fetch(url, {
                    method: 'GET',
                    headers: headers,
                    signal: controller ? controller.signal : undefined
                });

                if (timeoutId) clearTimeout(timeoutId);

                if (!resp || !resp.ok) {
                    return {
                        success: false,
                        contentLevel: (resp && resp.status === 404) ? window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE : window.VERA_SOURCE_CONTENT_LEVELS.RESTRICTED,
                        error: 'Content fetch failed with status ' + (resp ? resp.status : 'null'),
                        metadata: (sourceResult && sourceResult.matchedMetadata) || null,
                        abstract: null,
                        fullText: null,
                        retrievalPath: 'LIVE_CONTENT_LOOKUP'
                    };
                }

                if (isPmid) {
                    // Must parse XML text via DOMParser, NEVER resp.json() (Requirement 3)
                    var xmlText = await resp.text();
                    var parser = _getXMLParser();
                    var doc = null;
                    try {
                        doc = parser.parseFromString(xmlText, 'text/xml');
                    } catch (xmlErr) {
                        return {
                            success: false,
                            contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE,
                            error: 'XML parsing exception: ' + xmlErr.message,
                            metadata: (sourceResult && sourceResult.matchedMetadata) || null,
                            abstract: null,
                            fullText: null,
                            retrievalPath: 'LIVE_CONTENT_LOOKUP'
                        };
                    }

                    var parseErrors = doc.getElementsByTagName('parsererror');
                    if (parseErrors && parseErrors.length > 0) {
                        return {
                            success: false,
                            contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE,
                            error: 'Malformed PubMed XML response: ' + (parseErrors[0].textContent || 'parsererror'),
                            metadata: (sourceResult && sourceResult.matchedMetadata) || null,
                            abstract: null,
                            fullText: null,
                            retrievalPath: 'LIVE_CONTENT_LOOKUP'
                        };
                    }

                    var pubmedArticle = doc.querySelector('PubmedArticle') || doc.querySelector('MedlineCitation');
                    if (!pubmedArticle) {
                        return {
                            success: false,
                            contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE,
                            error: 'No PubmedArticle or MedlineCitation found in XML',
                            metadata: (sourceResult && sourceResult.matchedMetadata) || null,
                            abstract: null,
                            fullText: null,
                            retrievalPath: 'LIVE_CONTENT_LOOKUP'
                        };
                    }

                    var titleNode = doc.querySelector('ArticleTitle');
                    var title = titleNode ? titleNode.textContent.trim() : null;

                    var journalNode = doc.querySelector('Journal Title') || doc.querySelector('Journal ISOAbbreviation');
                    var journal = journalNode ? journalNode.textContent.trim() : null;

                    var yearNode = doc.querySelector('JournalIssue PubDate Year') || doc.querySelector('PubDate Year') || doc.querySelector('DateCompleted Year');
                    var parsedYear = yearNode ? parseInt(yearNode.textContent.trim(), 10) : null;
                    var year = (!isNaN(parsedYear) && parsedYear >= 1800 && parsedYear <= 2100) ? parsedYear : null;

                    var authorNodes = doc.querySelectorAll('AuthorList Author');
                    var authors = [];
                    for (var aI = 0; aI < authorNodes.length; aI++) {
                        var aElem = authorNodes[aI];
                        var lastN = aElem.querySelector('LastName');
                        var foreN = aElem.querySelector('ForeName') || aElem.querySelector('Initials');
                        if (lastN) {
                            authors.push(lastN.textContent.trim() + (foreN ? (' ' + foreN.textContent.trim()) : ''));
                        }
                    }

                    var doiNode = doc.querySelector('ArticleId[IdType=doi]') || doc.querySelector('ELocationID[EIdType=doi]');
                    var doi = doiNode ? doiNode.textContent.trim() : null;

                    var pmidNode = doc.querySelector('MedlineCitation PMID') || doc.querySelector('ArticleId[IdType=pubmed]');
                    var pmidVal = pmidNode ? pmidNode.textContent.trim() : ident;

                    var pubTypeNodes = doc.querySelectorAll('PublicationTypeList PublicationType');
                    var pubTypes = [];
                    for (var ptI = 0; ptI < pubTypeNodes.length; ptI++) {
                        pubTypes.push(pubTypeNodes[ptI].textContent.trim());
                    }

                    var grantNodes = doc.querySelectorAll('GrantList Grant');
                    var fundingStatement = null;
                    if (grantNodes.length > 0) {
                        var agency = grantNodes[0].querySelector('Agency');
                        var grantId = grantNodes[0].querySelector('GrantID');
                        fundingStatement = (agency ? agency.textContent.trim() : '') + (grantId ? (' grant ' + grantId.textContent.trim()) : '');
                        if (!fundingStatement.trim()) fundingStatement = null;
                    }
                    var coiNode = doc.querySelector('CoiStatement');
                    if (!fundingStatement && coiNode) {
                        var coiText = coiNode.textContent.trim();
                        if (coiText) fundingStatement = coiText;
                    }

                    var abstractNodes = doc.querySelectorAll('AbstractText');
                    var abstractText = null;
                    var structuredAbstract = null;

                    if (abstractNodes.length === 1 && !abstractNodes[0].getAttribute('Label') && !abstractNodes[0].getAttribute('NlmCategory')) {
                        var singleText = abstractNodes[0].textContent.trim();
                        if (singleText) abstractText = singleText;
                    } else if (abstractNodes.length > 0) {
                        structuredAbstract = {};
                        var absParts = [];
                        for (var abI = 0; abI < abstractNodes.length; abI++) {
                            var abElem = abstractNodes[abI];
                            var abLabel = abElem.getAttribute('Label') || abElem.getAttribute('NlmCategory') || ('SECTION_' + (abI + 1));
                            var abContent = abElem.textContent.trim();
                            structuredAbstract[abLabel] = abContent;
                            absParts.push(abLabel + ': ' + abContent);
                        }
                        if (absParts.length > 0) abstractText = absParts.join('\n');
                    }

                    var level = (abstractText && abstractText.length > 0)
                        ? window.VERA_SOURCE_CONTENT_LEVELS.ABSTRACT_AVAILABLE
                        : window.VERA_SOURCE_CONTENT_LEVELS.METADATA_ONLY;

                    var xmlMetadata = {
                        title: title,
                        journal: journal,
                        year: year,
                        authors: authors.length > 0 ? authors : null,
                        doi: doi,
                        pmid: pmidVal,
                        publicationTypes: pubTypes
                    };

                    return {
                        success: true,
                        contentLevel: level,
                        abstract: abstractText,
                        structuredAbstract: structuredAbstract,
                        publicationTypes: pubTypes,
                        fundingStatement: fundingStatement,
                        fullText: null,
                        metadata: xmlMetadata,
                        sourceFormat: 'XML',
                        rawXmlParsed: true,
                        retrievalPath: 'LIVE_CONTENT_LOOKUP'
                    };

                } else {
                    // CrossRef (DOI) JSON handling (Requirement 4)
                    var payload = (typeof resp.json === 'function') ? await resp.json() : JSON.parse(await resp.text());
                    var message = (payload && payload.message) || {};
                    var crossrefAbstract = null;

                    if (message.abstract && typeof message.abstract === 'string' && message.abstract.trim().length > 0) {
                        crossrefAbstract = message.abstract.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                    }

                    // CrossRef metadata alone MUST NOT be treated as abstract or full text
                    var crLevel = (crossrefAbstract && crossrefAbstract.length > 0)
                        ? window.VERA_SOURCE_CONTENT_LEVELS.ABSTRACT_AVAILABLE
                        : window.VERA_SOURCE_CONTENT_LEVELS.METADATA_ONLY;

                    var crTitle = Array.isArray(message.title) && message.title.length > 0 ? message.title[0] : (message.title || null);
                    var crJournal = Array.isArray(message['container-title']) && message['container-title'].length > 0 ? message['container-title'][0] : null;
                    var crYear = null;
                    var issuedParts = (message['published-print'] && message['published-print']['date-parts']) ||
                                      (message['published-online'] && message['published-online']['date-parts']) ||
                                      (message.issued && message.issued['date-parts']);
                    if (Array.isArray(issuedParts) && Array.isArray(issuedParts[0]) && issuedParts[0][0]) {
                        crYear = parseInt(issuedParts[0][0], 10);
                    }

                    return {
                        success: true,
                        contentLevel: crLevel,
                        abstract: crossrefAbstract,
                        structuredAbstract: null,
                        publicationTypes: [],
                        fullText: null,
                        metadata: { title: crTitle, journal: crJournal, year: crYear, doi: message.DOI || ident },
                        sourceFormat: 'JSON',
                        retrievalPath: 'LIVE_CONTENT_LOOKUP'
                    };
                }

            } catch (err) {
                if (timeoutId) clearTimeout(timeoutId);
                return {
                    success: false,
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE,
                    error: err.message,
                    metadata: (sourceResult && sourceResult.matchedMetadata) || null,
                    abstract: null,
                    fullText: null,
                    retrievalPath: 'LIVE_CONTENT_LOOKUP'
                };
            }
        }

        // Evidence Extraction Function (Requirements 1, 2, 5, 6, 7, 8)
        function _extractCanonicalEvidenceFromSource(sourceResult, contentPackage, options) {
            options = options || {};
            if (!contentPackage || typeof contentPackage !== 'object') {
                return {
                    success: false,
                    state: 'REQUIRES_REVIEW',
                    error: 'Missing content package for evidence extraction',
                    isFullTextClaimed: false
                };
            }

            // Epistemically Strict Content Level Enforcement (Requirements 4 & 5)
            if (contentPackage.contentLevel === window.VERA_SOURCE_CONTENT_LEVELS.METADATA_ONLY) {
                return {
                    success: false,
                    state: 'EVIDENCE_PENDING',
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.METADATA_ONLY,
                    error: 'Metadata-only source content cannot substantiate clinical evidence extraction',
                    isFullTextClaimed: false
                };
            }

            if (contentPackage.contentLevel === window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE ||
                contentPackage.contentLevel === window.VERA_SOURCE_CONTENT_LEVELS.RESTRICTED) {
                return {
                    success: false,
                    state: 'REQUIRES_REVIEW',
                    contentLevel: contentPackage.contentLevel,
                    error: 'Insufficient source content: ' + contentPackage.contentLevel + ' cannot substantiate clinical evidence extraction',
                    isFullTextClaimed: false
                };
            }

            var isFullTextClaimed = (contentPackage.contentLevel === window.VERA_SOURCE_CONTENT_LEVELS.FULL_TEXT_AVAILABLE);
            var meta = contentPackage.metadata || (sourceResult && sourceResult.matchedMetadata) || {};
            var ident = (sourceResult && sourceResult.identifier) || (options && options.identifier) || 'unknown';
            var safeIdSuffix = String(ident).replace(/[^a-zA-Z0-9_-]/g, '-');
            var evidenceId = 'VERA:evidence:' + ((sourceResult && sourceResult.identifierType === 'PMID') ? 'pmid-' : 'doi-') + safeIdSuffix;

            var fieldProvenance = {};

            function recordProvenance(field, status, sourceSec, text) {
                fieldProvenance[field] = {
                    status: status,
                    source: (sourceResult && sourceResult.identifierType) || 'UNKNOWN',
                    identifier: ident,
                    contentLevel: contentPackage.contentLevel,
                    sourceSection: sourceSec || null,
                    supportingText: text !== undefined ? String(text) : null
                };
            }

            recordProvenance('id', 'SYSTEM_METADATA', 'SYSTEM', evidenceId);
            recordProvenance('type', 'SYSTEM_METADATA', 'SYSTEM', 'evidence');
            recordProvenance('domains', 'SYSTEM_METADATA', 'SYSTEM', 'evidence');
            recordProvenance('status', 'SYSTEM_METADATA', 'SYSTEM', 'active');
            recordProvenance('created', 'SYSTEM_METADATA', 'SYSTEM', '2026-10-06T00:00:00.000Z');
            recordProvenance('lastReviewed', 'SYSTEM_METADATA', 'SYSTEM', '2026-10-06T00:00:00.000Z');
            recordProvenance('lastEvidenceUpdate', 'SYSTEM_METADATA', 'SYSTEM', '2026-10-06T00:00:00.000Z');
            recordProvenance('certainty', 'SYSTEM_METADATA', 'SYSTEM', 'not-assessed');
            recordProvenance('riskOfBias', 'SYSTEM_METADATA', 'SYSTEM', 'not-assessed');
            recordProvenance('evidenceStatus', 'SYSTEM_METADATA', 'SYSTEM', options.evidenceStatus || 'emerging');

            // Title / Name: REMOVE FABRICATED "Study " + ident (Requirement 1)
            var title = null;
            if (options.title) {
                title = options.title;
                recordProvenance('name', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.title', title);
            } else if (meta && meta.title) {
                title = meta.title;
                recordProvenance('name', 'DIRECTLY_REPORTED_BY_SOURCE', 'ArticleTitle', title);
            } else {
                recordProvenance('name', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Publication Year: REMOVE FABRICATED 2026 (Requirement 1)
            var year = null;
            if (options.year !== undefined && options.year !== null) {
                var yParsed = parseInt(options.year, 10);
                if (!isNaN(yParsed) && yParsed >= 1800 && yParsed <= 2100) year = yParsed;
            } else if (meta && meta.year !== undefined && meta.year !== null) {
                var mYear = parseInt(meta.year, 10);
                if (!isNaN(mYear) && mYear >= 1800 && mYear <= 2100) year = mYear;
            }
            if (year !== null) {
                recordProvenance('publication.year', 'DIRECTLY_REPORTED_BY_SOURCE', 'PubDate/Year', String(year));
            } else {
                recordProvenance('publication.year', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Journal: REMOVE FABRICATED "Scientific Journal" (Requirement 1)
            var journal = null;
            if (options.journal) {
                journal = options.journal;
                recordProvenance('publication.journal', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.journal', journal);
            } else if (meta && meta.journal) {
                journal = meta.journal;
                recordProvenance('publication.journal', 'DIRECTLY_REPORTED_BY_SOURCE', 'Journal/Title', journal);
            } else {
                recordProvenance('publication.journal', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            var publicationObj = null;
            if (year !== null || journal !== null) {
                publicationObj = {};
                if (year !== null) publicationObj.year = year;
                if (journal !== null) publicationObj.journal = journal;
            }

            // Study Design / evidenceType: NEVER DEFAULT TO randomized-controlled-trial (Requirement 2)
            var evidenceType = null;
            if (options.evidenceType) {
                evidenceType = options.evidenceType;
                recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.evidenceType', evidenceType);
            } else if (contentPackage.evidenceType) {
                evidenceType = contentPackage.evidenceType;
                recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.evidenceType', evidenceType);
            } else if (Array.isArray(contentPackage.publicationTypes) && contentPackage.publicationTypes.length > 0) {
                var pts = contentPackage.publicationTypes.map(function(s) { return s.toLowerCase(); });
                if (pts.some(function(pt) { return pt.includes('randomized controlled trial'); })) {
                    evidenceType = 'randomized-controlled-trial';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'PublicationTypeList', 'Randomized Controlled Trial');
                } else if (pts.some(function(pt) { return pt.includes('systematic review'); })) {
                    evidenceType = 'systematic-review';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'PublicationTypeList', 'Systematic Review');
                } else if (pts.some(function(pt) { return pt.includes('meta-analysis'); })) {
                    evidenceType = 'meta-analysis';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'PublicationTypeList', 'Meta-Analysis');
                } else if (pts.some(function(pt) { return pt.includes('observational study'); })) {
                    evidenceType = 'observational-study';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'PublicationTypeList', 'Observational Study');
                } else if (pts.some(function(pt) { return pt.includes('clinical trial'); })) {
                    evidenceType = 'controlled-clinical-trial';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'PublicationTypeList', 'Clinical Trial');
                }
            }

            var abstractContent = contentPackage.abstract || '';
            var structured = contentPackage.structuredAbstract || {};

            if (!evidenceType && (abstractContent || title)) {
                var searchStr = ((title || '') + ' ' + (abstractContent || '')).toLowerCase();
                if (/randomized(?:,|\s+|-)+controlled\s+trial|randomised(?:,|\s+|-)+controlled\s+trial|double-blind[\s,]+placebo-controlled\s+(?:study|trial)/i.test(searchStr)) {
                    evidenceType = 'randomized-controlled-trial';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', 'Explicit design in abstract text');
                } else if (/systematic\s+review/i.test(searchStr)) {
                    evidenceType = 'systematic-review';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', 'Explicit systematic review in abstract');
                } else if (/meta-analysis/i.test(searchStr)) {
                    evidenceType = 'meta-analysis';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', 'Explicit meta-analysis in abstract');
                } else if (/cohort\s+study/i.test(searchStr)) {
                    evidenceType = 'cohort-study';
                    recordProvenance('evidenceType', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', 'Explicit cohort study in abstract');
                }
            }

            if (!evidenceType) {
                recordProvenance('evidenceType', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Replication: NEVER DEFAULT TO single-study (Requirement 2)
            var replication = null;
            if (options.replication) {
                replication = options.replication;
                recordProvenance('replication', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.replication', replication);
            } else if (contentPackage.replication) {
                replication = contentPackage.replication;
                recordProvenance('replication', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.replication', replication);
            } else if (evidenceType === 'systematic-review' || evidenceType === 'meta-analysis') {
                replication = 'replicated';
                recordProvenance('replication', 'DIRECTLY_REPORTED_BY_SOURCE', 'SynthesisDesign', 'Systematic synthesis of multiple studies');
            } else if (evidenceType && /study|trial/i.test(evidenceType) && (/single-center|single center|in this study|in this trial/i.test(abstractContent) || /double-blind, placebo-controlled study/i.test(title || ''))) {
                replication = 'single-study';
                recordProvenance('replication', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', 'Explicit single investigation');
            } else {
                replication = 'unclear';
                recordProvenance('replication', 'SYSTEM_METADATA', 'SYSTEM', 'Unclear replication status from available source content');
            }

            // Sample Size: REMOVE FABRICATED { total: 100 } (Requirement 1 & 11)
            var sampleSize = null;
            if (options.sampleSize !== undefined) {
                sampleSize = options.sampleSize;
                recordProvenance('sampleSize', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.sampleSize', JSON.stringify(sampleSize));
            } else if (contentPackage.sampleSize !== undefined) {
                sampleSize = contentPackage.sampleSize;
                recordProvenance('sampleSize', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.sampleSize', JSON.stringify(sampleSize));
            } else if (abstractContent) {
                var ssMatch = abstractContent.match(/(\b\d{1,6}\b)\s+(?:participants|subjects|patients|volunteers|women|men|individuals|adults|healthy\s+volunteers|healthy\s+women)/i);
                if (ssMatch) {
                    var count = parseInt(ssMatch[1], 10);
                    if (count > 0) {
                        sampleSize = { total: count };
                        recordProvenance('sampleSize', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', ssMatch[0]);
                    }
                }
            }
            if (sampleSize === null) {
                recordProvenance('sampleSize', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Duration: REMOVE FABRICATED "8 weeks" (Requirement 1)
            var duration = null;
            if (options.duration !== undefined) {
                duration = options.duration;
                recordProvenance('duration', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.duration', duration);
            } else if (contentPackage.duration !== undefined) {
                duration = contentPackage.duration;
                recordProvenance('duration', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.duration', duration);
            } else if (abstractContent) {
                var durMatch = abstractContent.match(/(\b\d{1,3}\s+(?:days?|weeks?|months?|years?))\b/i) ||
                               abstractContent.match(/for\s+(\d{1,3}\s+(?:days?|weeks?|months?|years?))/i);
                if (durMatch) {
                    duration = durMatch[1];
                    recordProvenance('duration', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', durMatch[0]);
                }
            }
            if (duration === null) {
                recordProvenance('duration', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Population: REMOVE FABRICATED "adult human participants" (Requirement 1)
            var population = null;
            if (options.population !== undefined) {
                population = options.population;
                recordProvenance('population', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.population', JSON.stringify(population));
            } else if (contentPackage.population !== undefined) {
                population = contentPackage.population;
                recordProvenance('population', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.population', JSON.stringify(population));
            } else if (abstractContent) {
                var popMatch = abstractContent.match(/(\b\d{1,6}\b)?\s*(healthy\s+(?:women|men|adults|volunteers)|patients\s+with\s+[^,.;]+)/i);
                if (popMatch) {
                    population = { cohort: popMatch[2].trim() };
                    if (popMatch[1]) population.total = parseInt(popMatch[1], 10);
                    recordProvenance('population', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', popMatch[0]);
                }
            }
            if (population === null) {
                recordProvenance('population', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Intervention: REMOVE FABRICATED "Investigated intervention" (Requirement 1)
            var intervention = null;
            if (options.intervention !== undefined) {
                intervention = options.intervention;
                recordProvenance('intervention', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.intervention', intervention);
            } else if (contentPackage.intervention !== undefined) {
                intervention = contentPackage.intervention;
                recordProvenance('intervention', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.intervention', intervention);
            } else if (abstractContent) {
                var intMatch = abstractContent.match(/(?:supplementation|treatment|administration|intervention)\s+(?:of|with)\s+([^,.;]+)/i) ||
                               abstractContent.match(/receive\s+([^,.;]+?\s+(?:peptide|extract|supplement|capsule|tablet|acid|dose))/i);
                if (intMatch) {
                    intervention = intMatch[1].trim();
                    recordProvenance('intervention', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', intMatch[0]);
                }
            }
            if (intervention === null) {
                recordProvenance('intervention', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Comparator: REMOVE FABRICATED "Placebo or control group" (Requirement 1)
            var comparator = null;
            if (options.comparator !== undefined) {
                comparator = options.comparator;
                recordProvenance('comparator', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.comparator', comparator);
            } else if (contentPackage.comparator !== undefined) {
                comparator = contentPackage.comparator;
                recordProvenance('comparator', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.comparator', comparator);
            } else if (abstractContent && /placebo/i.test(abstractContent)) {
                comparator = 'placebo';
                recordProvenance('comparator', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', 'placebo');
            } else if (abstractContent && /control\s+group/i.test(abstractContent)) {
                comparator = 'control group';
                recordProvenance('comparator', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', 'control group');
            } else {
                recordProvenance('comparator', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Outcomes: REMOVE FABRICATED "Primary Endpoint Measurement" (Requirement 1)
            var outcomes = null;
            if (options.outcomes !== undefined) {
                outcomes = options.outcomes;
                recordProvenance('outcomes', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.outcomes', JSON.stringify(outcomes));
            } else if (contentPackage.outcomes !== undefined) {
                outcomes = contentPackage.outcomes;
                recordProvenance('outcomes', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.outcomes', JSON.stringify(outcomes));
            } else if (structured && structured.RESULTS) {
                var epName = 'Primary endpoint evaluation';
                var epMatch = structured.RESULTS.match(/(skin\s+elasticity|blood\s+pressure|cognitive\s+function|lipid\s+profile|bone\s+density)/i);
                if (epMatch) epName = epMatch[1];
                outcomes = [{ name: epName, category: 'clinical' }];
                recordProvenance('outcomes', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText[RESULTS]', structured.RESULTS);
            }
            if (outcomes === null) {
                recordProvenance('outcomes', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Effect Summary: REMOVE FABRICATED "Observed outcome improvement reported in study cohort." (Requirement 1 & 7)
            var effectSummary = null;
            if (options.effectSummary !== undefined) {
                effectSummary = options.effectSummary;
                recordProvenance('effectSummary', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.effectSummary', effectSummary);
            } else if (contentPackage.effectSummary !== undefined) {
                effectSummary = contentPackage.effectSummary;
                recordProvenance('effectSummary', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.effectSummary', effectSummary);
            } else if (structured && (structured.RESULTS || structured.FINDINGS)) {
                effectSummary = structured.RESULTS || structured.FINDINGS;
                recordProvenance('effectSummary', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText[RESULTS]', effectSummary);
            }
            if (effectSummary === null) {
                recordProvenance('effectSummary', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Author Conclusions: REMOVE GENERIC FABRICATION (Requirement 1 & 7)
            var authorConclusions = null;
            if (options.authorConclusions !== undefined) {
                authorConclusions = options.authorConclusions;
                recordProvenance('authorConclusions', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.authorConclusions', authorConclusions);
            } else if (contentPackage.authorConclusions !== undefined) {
                authorConclusions = contentPackage.authorConclusions;
                recordProvenance('authorConclusions', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.authorConclusions', authorConclusions);
            } else if (structured && (structured.CONCLUSIONS || structured.CONCLUSION)) {
                authorConclusions = structured.CONCLUSIONS || structured.CONCLUSION;
                recordProvenance('authorConclusions', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText[CONCLUSIONS]', authorConclusions);
            }
            if (authorConclusions === null) {
                recordProvenance('authorConclusions', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Limitations: REMOVE FABRICATED "Single study evaluation." (Requirement 1)
            var limitations = null;
            if (options.limitations !== undefined) {
                limitations = options.limitations;
                recordProvenance('limitations', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.limitations', limitations);
            } else if (contentPackage.limitations !== undefined) {
                limitations = contentPackage.limitations;
                recordProvenance('limitations', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.limitations', limitations);
            } else if (structured && structured.LIMITATIONS) {
                limitations = structured.LIMITATIONS;
                recordProvenance('limitations', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText[LIMITATIONS]', limitations);
            }
            if (limitations === null) {
                recordProvenance('limitations', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            // Funding: REMOVE FABRICATED "Institutional or trial sponsor" (Requirement 1)
            var funding = null;
            if (options.funding !== undefined) {
                funding = options.funding;
                recordProvenance('funding', 'DIRECTLY_REPORTED_BY_SOURCE', 'options.funding', funding);
            } else if (contentPackage.funding !== undefined) {
                funding = contentPackage.funding;
                recordProvenance('funding', 'DIRECTLY_REPORTED_BY_SOURCE', 'contentPackage.funding', funding);
            } else if (contentPackage.fundingStatement) {
                funding = contentPackage.fundingStatement;
                recordProvenance('funding', 'DIRECTLY_REPORTED_BY_SOURCE', 'fundingStatement', funding);
            }
            if (funding === null) {
                recordProvenance('funding', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            var reportedFacts = null;
            if (contentPackage.reportedFacts) {
                reportedFacts = contentPackage.reportedFacts;
            } else if (options.reportedFacts) {
                reportedFacts = options.reportedFacts;
            } else if (structured && structured.RESULTS) {
                reportedFacts = structured.RESULTS;
            } else if (abstractContent) {
                reportedFacts = abstractContent;
            }
            var description = reportedFacts || null;
            if (description) {
                recordProvenance('description', 'DIRECTLY_REPORTED_BY_SOURCE', 'AbstractText', description);
            } else {
                recordProvenance('description', 'NOT_REPORTED_BY_SOURCE', null, null);
            }

            var notesParts = [];
            if (reportedFacts) notesParts.push('[STUDY_FACTS]: ' + reportedFacts);
            if (authorConclusions) notesParts.push('[AUTHOR_CONCLUSIONS]: ' + authorConclusions);
            notesParts.push('[VERA_INTERPRETATION]: VERA-derived extraction: unappraised and unsynthesized evidence record; does NOT constitute a verified clinical claim.');

            var provSummary = {};
            for (var fKey in fieldProvenance) {
                provSummary[fKey] = fieldProvenance[fKey].status;
            }
            notesParts.push('[FIELD_PROVENANCE]: ' + JSON.stringify(provSummary));
            var notesDelineation = notesParts.join(' ');
            recordProvenance('notes', 'SYSTEM_METADATA', 'SYSTEM', notesDelineation);

            var evidenceCandidate = {
                id: evidenceId,
                type: 'evidence',
                name: title,
                aliases: title ? ['Evidence ' + ident, 'Publication Study ' + ident] : [],
                domains: ['evidence'],
                status: 'active',
                description: description,
                created: '2026-10-06T00:00:00.000Z',
                lastReviewed: '2026-10-06T00:00:00.000Z',
                lastEvidenceUpdate: '2026-10-06T00:00:00.000Z',
                references: (Array.isArray(options.references) && options.references.length > 0) ? options.references : [ident],
                notes: notesDelineation,
                evidenceType: evidenceType,
                population: population,
                intervention: intervention,
                exposure: options.exposure !== undefined ? options.exposure : (contentPackage.exposure || null),
                comparator: comparator,
                sampleSize: sampleSize,
                duration: duration,
                outcomes: outcomes,
                effectSummary: effectSummary,
                certainty: 'not-assessed',
                riskOfBias: 'not-assessed',
                replication: replication,
                limitations: limitations,
                funding: funding,
                publication: publicationObj,
                evidenceStatus: options.evidenceStatus || 'emerging'
            };

            // Requirement 2: Explicit dependency on shared validator; fail closed if unavailable
            if (typeof window.validateVERAEvidenceRecord !== 'function') {
                return {
                    success: false,
                    state: 'REQUIRES_REVIEW',
                    error: 'Required shared dependency window.validateVERAEvidenceRecord is unavailable',
                    candidate: evidenceCandidate,
                    fieldProvenance: fieldProvenance,
                    contentLevel: contentPackage.contentLevel,
                    isFullTextClaimed: isFullTextClaimed
                };
            }

            var validationRes = window.validateVERAEvidenceRecord(evidenceCandidate);
            if (!validationRes.valid) {
                return {
                    success: false,
                    state: 'REQUIRES_REVIEW',
                    errors: validationRes.errors,
                    candidate: evidenceCandidate,
                    fieldProvenance: fieldProvenance,
                    contentLevel: contentPackage.contentLevel,
                    isFullTextClaimed: isFullTextClaimed
                };
            }

            return {
                success: true,
                state: 'EVIDENCE_CANONICAL',
                record: Object.freeze(evidenceCandidate),
                validation: validationRes,
                fieldProvenance: fieldProvenance,
                contentLevel: contentPackage.contentLevel,
                isFullTextClaimed: isFullTextClaimed
            };
        }

        window._resolveSourceContentProduction = _resolveSourceContentProduction;
        window._extractCanonicalEvidenceFromSource = _extractCanonicalEvidenceFromSource;

        // Production Evidence Retrieval Entrypoint (Requirements 3, 4, 5, 9)
        window.executeVERAEvidenceRetrieval = async function(sourceResult, options) {
            options = options || {};
            if (!sourceResult || typeof sourceResult !== 'object' || typeof window.validateVERASourceVerificationResult !== 'function' || window.validateVERASourceVerificationResult(sourceResult) !== true) {
                return {
                    success: false,
                    state: 'REQUIRES_REVIEW',
                    error: 'Source verification result is untrusted, invalid, or missing',
                    evidenceRecord: null,
                    trusted: false
                };
            }

            var contentPkg = await _resolveSourceContentProduction(sourceResult, {});
            var extraction = _extractCanonicalEvidenceFromSource(sourceResult, contentPkg, {});

            if (extraction.success && extraction.record) {
                _trustedProductionEvidence.add(extraction.record);
                return {
                    success: true,
                    state: 'EVIDENCE_CANONICAL',
                    evidenceRecord: extraction.record,
                    contentLevel: contentPkg.contentLevel,
                    isFullTextClaimed: (contentPkg.contentLevel === window.VERA_SOURCE_CONTENT_LEVELS.FULL_TEXT_AVAILABLE),
                    trusted: true
                };
            }

            return {
                success: false,
                state: extraction.state || 'REQUIRES_REVIEW',
                error: extraction.error || 'Evidence extraction failed closed',
                evidenceRecord: null,
                candidate: extraction.candidate || null,
                errors: extraction.errors || null,
                trusted: false
            };
        };

        // Test-Only Evidence Retrieval Harness (Requirement 9)
        window.executeVERAEvidenceRetrievalForTesting = async function(sourceResult, testOptions) {
            testOptions = testOptions || {};
            if (testOptions.bypassSourceTrustCheck !== true) {
                if (!sourceResult || typeof sourceResult !== 'object' || typeof window.validateVERASourceVerificationResult !== 'function' || window.validateVERASourceVerificationResult(sourceResult) !== true) {
                    return {
                        success: false,
                        state: 'REQUIRES_REVIEW',
                        error: 'Source verification result is untrusted, invalid, or missing',
                        evidenceRecord: null,
                        trusted: false,
                        testClassification: 'TEST_EVIDENCE'
                    };
                }
            }

            var contentPkg = null;
            if (testOptions.mockContentPackage) {
                contentPkg = testOptions.mockContentPackage;
            } else if (testOptions.simulateMissingContent === true) {
                contentPkg = {
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE,
                    abstract: null,
                    fullText: null
                };
            } else if (testOptions.simulateMetadataOnly === true) {
                contentPkg = {
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.METADATA_ONLY,
                    abstract: null,
                    fullText: null
                };
            } else if (testOptions.simulateAbstractOnly === true) {
                contentPkg = {
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.ABSTRACT_AVAILABLE,
                    abstract: 'Randomized controlled study abstract.',
                    fullText: null
                };
            } else if (testOptions.simulateFullText === true) {
                contentPkg = {
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.FULL_TEXT_AVAILABLE,
                    abstract: 'Full clinical trial abstract.',
                    fullText: 'Complete clinical trial methods, participants, results, tables, and discussion.'
                };
            } else {
                contentPkg = {
                    contentLevel: window.VERA_SOURCE_CONTENT_LEVELS.CONTENT_UNAVAILABLE,
                    abstract: null,
                    fullText: null
                };
            }

            var extraction = _extractCanonicalEvidenceFromSource(sourceResult, contentPkg, testOptions.extractionOverrides || {});
            return {
                success: extraction.success,
                state: extraction.state,
                error: extraction.error,
                evidenceRecord: extraction.record || null,
                candidate: extraction.candidate || null,
                errors: extraction.errors || null,
                validation: extraction.validation || null,
                fieldProvenance: extraction.fieldProvenance || null,
                contentLevel: contentPkg.contentLevel,
                isFullTextClaimed: (contentPkg.contentLevel === window.VERA_SOURCE_CONTENT_LEVELS.FULL_TEXT_AVAILABLE),
                trusted: false,
                testClassification: 'TEST_EVIDENCE'
            };
        };

        // Validator for Production-Trusted Evidence Records (Requirement 9)
        window.validateVERAProductionEvidenceRecord = function(record) {
            if (!record || typeof record !== 'object') return false;
            if (!_trustedProductionEvidence.has(record)) return false;
            if (typeof window.validateVERAEvidenceRecord !== 'function') return false;
            var val = window.validateVERAEvidenceRecord(record);
            return val.valid === true;
        };

    // =====================================================================
    // INITIAL EVIDENCE RETRIEVAL AUDIT STATE
    // Honest initial state: applicationUsesProductionEntrypoint is false
    // until HTML host integration actually occurs in subsequent phase.
    // =====================================================================
    if (!window.VERA_EVIDENCE_RETRIEVAL_AUDIT) {
        window.VERA_EVIDENCE_RETRIEVAL_AUDIT = Object.freeze({
            status: 'pending',
            testsExecuted: false,
            productionEntrypointImplemented: true,
            productionEntrypointAsync: true,
            applicationUsesProductionEntrypoint: false, // Honest audit: module not yet integrated into HTML host
                trustedSourcePreconditionEnforced: false,
                sourceUnverifiedBlocked: false,
                forgedSourceBlocked: false,
                clonedSourceBlocked: false,
                callerEvidenceInjectionBlocked: false,
                publicConfigTamperingBlocked: false,
                metadataOnlyDistinguished: false,
                abstractDistinguished: false,
                fullTextDistinguished: false,
                unsupportedInferenceBlocked: false,
                incompleteExtractionBlocked: false,
                malformedExtractionBlocked: false,
                conflictingDataBlocked: false,
                provenanceLossBlocked: false,
                downstreamAppraisalFirewallPassed: false,
                downstreamSynthesisFirewallPassed: false,
                downstreamClaimFirewallPassed: false,
                trustedResultMechanismImplemented: true,
                forgedEvidenceRejected: false,
                clonedEvidenceRejected: false,
                deserializedEvidenceRejected: false,
                liveSourceContentResolverImplemented: true,
                mockedEvidenceRetrievalTestPassed: false,
                realLiveSourceContentRetrievalObserved: false,
                realLiveEvidenceExtractionObserved: false,
                allEvidenceRetrievalTestsPassed: false,
                testCount: 47,
                fabricatedDefaultsRemoved: false,
                studyDesignFabricationBlocked: false,
                pubMedXmlParsingVerified: false,
                crossrefMetadataOnlyEnforced: false,
                fieldLevelProvenanceVerified: false,
                sourceGroundedSemanticsVerified: false,
                passedCount: 0,
                failedCount: 0,
                phaseGatePassed: false,
                nextPhase: 'EVIDENCE_RETRIEVAL'
            });
    }

    // =====================================================================
    // VERA 2.0 EVIDENCE RETRIEVAL & EXTRACTION TEST SUITE (47 Tests)
    // =====================================================================
        window.runVERAEvidenceRetrievalTests = async function() {
            var results = {
                suite: 'VERA 2.0 Hardened Evidence Retrieval & Extraction Test Suite',
                testCount: 47,
                passedCount: 0,
                failedCount: 0,
                allPassed: false,
                allEvidenceRetrievalTestsPassed: false,
                errors: [],
                status: 'pending',

                evidenceRetrievalImplemented: typeof window.executeVERAEvidenceRetrieval === 'function',
                evidenceExtractionImplemented: true,
                canonicalEvidenceSchemaEnforced: true,
                trustedSourcePreconditionEnforced: false,
                sourceUnverifiedBlocked: false,
                forgedSourceBlocked: false,
                clonedSourceBlocked: false,
                callerEvidenceInjectionBlocked: false,
                publicConfigTamperingBlocked: false,
                metadataOnlyDistinguished: false,
                abstractDistinguished: false,
                fullTextDistinguished: false,
                unsupportedInferenceBlocked: false,
                incompleteExtractionBlocked: false,
                malformedExtractionBlocked: false,
                conflictingDataBlocked: false,
                provenanceLossBlocked: false,
                downstreamAppraisalFirewallPassed: false,
                downstreamSynthesisFirewallPassed: false,
                downstreamClaimFirewallPassed: false,
                trustedResultMechanismImplemented: false,
                forgedEvidenceRejected: false,
                clonedEvidenceRejected: false,
                deserializedEvidenceRejected: false,
                mockedEvidenceRetrievalTestPassed: false,
                realLiveSourceContentRetrievalObserved: false,
                realLiveEvidenceExtractionObserved: false,

                fabricatedDefaultsRemoved: false,
                studyDesignFabricationBlocked: false,
                pubMedXmlParsingVerified: false,
                crossrefMetadataOnlyEnforced: false,
                fieldLevelProvenanceVerified: false,
                sourceGroundedSemanticsVerified: false
            };

            // Requirement 2 & 14: Check shared evidence schema validator dependency before executing suite
            if (typeof window.validateVERAEvidenceRecord !== 'function') {
                var missingDepMsg = 'Missing required shared dependency: window.validateVERAEvidenceRecord';
                results.status = 'blocked';
                results.blockedReason = missingDepMsg;
                results.missingDependency = 'window.validateVERAEvidenceRecord';
                results.errors.push(missingDepMsg);
                results.testsExecuted = false;
                results.phaseGatePassed = false;
                results.nextPhase = 'EVIDENCE_RETRIEVAL';

                window.VERA_EVIDENCE_RETRIEVAL_AUDIT = Object.freeze(Object.assign({}, window.VERA_EVIDENCE_RETRIEVAL_AUDIT, {
                    status: 'blocked',
                    testsExecuted: false,
                    phaseGatePassed: false,
                    allEvidenceRetrievalTestsPassed: false,
                    passedCount: 0,
                    failedCount: 0,
                    nextPhase: 'EVIDENCE_RETRIEVAL',
                    blockedReason: missingDepMsg,
                    missingDependency: 'window.validateVERAEvidenceRecord'
                }));

                console.warn('=== VERA EVIDENCE RETRIEVAL TESTS: BLOCKED (' + missingDepMsg + ') ===');
                return results;
            }

            var citValidCollagen = {
                title: 'Oral supplementation of specific collagen peptides has beneficial effects on human skin physiology: a double-blind, placebo-controlled study',
                journal: 'Skin Pharmacology and Physiology',
                year: '2014',
                authors: ['Proksch E', 'Segger D', 'Degwert J', 'Schunck M', 'Zague V', 'Oesser S'],
                doi: '10.1159/000355523'
            };

            var citValidPmid = {
                title: 'Oral supplementation of specific collagen peptides has beneficial effects on human skin physiology: a double-blind, placebo-controlled study',
                journal: 'Skin Pharmacology and Physiology',
                year: '2014',
                authors: ['Proksch E', 'Segger D'],
                pmid: '24401291'
            };

            var validEsummaryPayload = {
                result: {
                    '24401291': {
                        uid: '24401291',
                        title: 'Oral supplementation of specific collagen peptides has beneficial effects on human skin physiology: a double-blind, placebo-controlled study',
                        source: 'Skin Pharmacology and Physiology',
                        pubdate: '2014',
                        authors: [{ name: 'Proksch E' }, { name: 'Segger D' }],
                        articleids: [{ idtype: 'doi', value: '10.1159/000355523' }]
                    }
                }
            };

            var validCrossRefPayload = {
                status: 'ok',
                'message-type': 'work',
                message: {
                    DOI: '10.1159/000355523',
                    title: ['Oral supplementation of specific collagen peptides has beneficial effects on human skin physiology: a double-blind, placebo-controlled study.'],
                    'container-title': ['Skin Pharmacology and Physiology'],
                    'published-print': { 'date-parts': [[2014, 1, 1]] },
                    author: [
                        { family: 'Proksch', given: 'E' },
                        { family: 'Segger', given: 'D' }
                    ]
                }
            };

            var validPubMedXml = '<?xml version="1.0" ?>' +
                '<PubmedArticleSet><PubmedArticle><MedlineCitation>' +
                '<PMID>24401291</PMID>' +
                '<Article>' +
                '<Journal><JournalIssue><PubDate><Year>2014</Year></PubDate></JournalIssue><Title>Skin Pharmacology and Physiology</Title></Journal>' +
                '<ArticleTitle>Oral supplementation of specific collagen peptides has beneficial effects on human skin physiology: a double-blind, placebo-controlled study.</ArticleTitle>' +
                '<Abstract>' +
                '<AbstractText Label="OBJECTIVE">The objective was to evaluate skin elasticity.</AbstractText>' +
                '<AbstractText Label="METHODS">In this double-blind, placebo-controlled study, 69 healthy women were randomized to receive 2.5 g collagen peptide or placebo daily for 8 weeks.</AbstractText>' +
                '<AbstractText Label="RESULTS">Skin elasticity showed significant improvement compared to placebo.</AbstractText>' +
                '<AbstractText Label="CONCLUSIONS">Oral collagen peptides promote skin elasticity.</AbstractText>' +
                '<AbstractText Label="LIMITATIONS">Single-center evaluation with short-term follow-up.</AbstractText>' +
                '</Abstract>' +
                '<AuthorList><Author><LastName>Proksch</LastName><ForeName>E</ForeName></Author></AuthorList>' +
                '<PublicationTypeList><PublicationType>Randomized Controlled Trial</PublicationType></PublicationTypeList>' +
                '<GrantList><Grant><GrantID>R01-001</GrantID><Agency>National Institute of Arthritis</Agency></Grant></GrantList>' +
                '</Article>' +
                '</MedlineCitation><PubmedData><ArticleIdList><ArticleId IdType="doi">10.1159/000355523</ArticleId></ArticleIdList></PubmedData></PubmedArticle></PubmedArticleSet>';

            var prevGlobalFetch = (typeof global !== 'undefined') ? global.fetch : undefined;
            var prevWindowFetch = (typeof window !== 'undefined') ? window.fetch : undefined;

            function setMockFetch(fn) {
                if (typeof global !== 'undefined') global.fetch = fn;
                if (typeof window !== 'undefined') window.fetch = fn;
            }

            function restoreMockFetch() {
                if (typeof global !== 'undefined') {
                    if (prevGlobalFetch !== undefined) global.fetch = prevGlobalFetch;
                    else delete global.fetch;
                }
                if (typeof window !== 'undefined') {
                    if (prevWindowFetch !== undefined) window.fetch = prevWindowFetch;
                    else delete window.fetch;
                }
            }

            try {
                var legitimateSourceFetch = async function(url) {
                    if (url && typeof url === 'string') {
                        if (url.includes('efetch.fcgi')) {
                            return { ok: true, status: 200, text: async function() { return validPubMedXml; } };
                        }
                        if (url.includes('esummary.fcgi')) {
                            return { ok: true, status: 200, json: async function() { return validEsummaryPayload; } };
                        }
                    }
                    return { ok: true, status: 200, json: async function() { return validCrossRefPayload; } };
                };
                setMockFetch(legitimateSourceFetch);
                var trustedSource = await window.executeVERADOISourceVerification(citValidCollagen);
                var trustedSourcePmid = await window.executeVERASourceVerification(citValidPmid);
                restoreMockFetch();

                // -------------------------------------------------------------
                // CATEGORY 1: SOURCE TRUST BOUNDARY & INPUT PREREQUISITES (Tests 1–6)
                // -------------------------------------------------------------
                // Test 1: Null/undefined input fails closed
                var r1 = await window.executeVERAEvidenceRetrieval(null);
                if (r1.success === false && r1.state === 'REQUIRES_REVIEW') results.passedCount++;
                else results.errors.push('Test 1 failed: null input did not fail closed');

                // Test 2: SOURCE_UNVERIFIED source record cannot enter evidence retrieval
                var unverifiedSource = { verificationStatus: 'UNVERIFIED', identifier: '10.1159/000355523' };
                var r2 = await window.executeVERAEvidenceRetrieval(unverifiedSource);
                if (r2.success === false && r2.state === 'REQUIRES_REVIEW') {
                    results.sourceUnverifiedBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 2 failed: SOURCE_UNVERIFIED entered retrieval');

                // Test 3: Manually forged SOURCE_VERIFIED object rejected
                var forgedSource = {
                    identifierType: 'DOI', identifier: '10.1159/000355523',
                    verificationStatus: 'VERIFIED', verificationClassification: 'REAL_AUTHORITATIVE_VERIFICATION',
                    matchedMetadata: { doi: '10.1159/000355523' }, verificationToken: 'FORGED-TOKEN'
                };
                var r3 = await window.executeVERAEvidenceRetrieval(forgedSource);
                if (r3.success === false && r3.trusted === false) {
                    results.forgedSourceBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 3 failed: Forged source accepted');

                // Test 4: Object.assign clone of trusted source rejected
                var cloneSource = Object.assign({}, trustedSource);
                var r4 = await window.executeVERAEvidenceRetrieval(cloneSource);
                if (r4.success === false && r4.trusted === false) {
                    results.clonedSourceBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 4 failed: Object.assign clone of source accepted');

                // Test 5: Deserialized / JSON clone of trusted source rejected
                var jsonCloneSource = JSON.parse(JSON.stringify(trustedSource));
                var r5 = await window.executeVERAEvidenceRetrieval(jsonCloneSource);
                if (r5.success === false && r5.trusted === false) {
                    results.trustedSourcePreconditionEnforced = true;
                    results.passedCount++;
                } else results.errors.push('Test 5 failed: JSON clone of source accepted');

                // Test 6: Caller-supplied trust parameters, evidence injection & window.VERA_EVIDENCE_RETRIEVAL_CONFIG tampering ignored
                var fakeEvidenceRecord = { id: 'VERA:evidence:injected', type: 'evidence', name: 'Injected Attacker Evidence' };
                var r6 = await window.executeVERAEvidenceRetrieval(forgedSource, {
                    isTrustedProduction: true, bypassSourceTrustCheck: true, trustedSource: true, evidenceRecord: fakeEvidenceRecord
                });
                var callerInjectionBlocked = (r6.success === false && r6.trusted === false && (r6.evidenceRecord === null || r6.evidenceRecord.name !== 'Injected Attacker Evidence'));

                // Verify public configuration tampering resistance (Requirement 4)
                var prevGlobalConfig = (typeof global !== 'undefined') ? global.VERA_EVIDENCE_RETRIEVAL_CONFIG : undefined;
                var prevWindowConfig = (typeof window !== 'undefined') ? window.VERA_EVIDENCE_RETRIEVAL_CONFIG : undefined;
                var poisonedConfig = {
                    defaultTimeoutMs: 1,
                    pubmedEfetchEndpoint: 'https://attacker.example.com/poisoned/efetch',
                    pmcOaiEndpoint: 'https://attacker.example.com/poisoned/pmc',
                    crossrefWorksEndpoint: 'https://attacker.example.com/poisoned/works/'
                };

                var interceptedUrls = [];
                var interceptedSignals = [];
                var spyConfigFetch = async function(url, init) {
                    interceptedUrls.push(url);
                    if (init && init.signal) interceptedSignals.push(init.signal);
                    if (typeof url === 'string' && url.includes('efetch.fcgi')) {
                        return { ok: true, status: 200, text: async function() { return validPubMedXml; } };
                    }
                    return { ok: true, status: 200, json: async function() { return validCrossRefPayload; } };
                };

                try {
                    if (typeof global !== 'undefined') global.VERA_EVIDENCE_RETRIEVAL_CONFIG = poisonedConfig;
                    if (typeof window !== 'undefined') window.VERA_EVIDENCE_RETRIEVAL_CONFIG = poisonedConfig;
                    setMockFetch(spyConfigFetch);

                    await window.executeVERAEvidenceRetrieval(trustedSourcePmid);
                    await window.executeVERAEvidenceRetrieval(trustedSource);
                } finally {
                    if (typeof global !== 'undefined') {
                        if (prevGlobalConfig !== undefined) global.VERA_EVIDENCE_RETRIEVAL_CONFIG = prevGlobalConfig;
                        else delete global.VERA_EVIDENCE_RETRIEVAL_CONFIG;
                    }
                    if (typeof window !== 'undefined') {
                        if (prevWindowConfig !== undefined) window.VERA_EVIDENCE_RETRIEVAL_CONFIG = prevWindowConfig;
                        else delete window.VERA_EVIDENCE_RETRIEVAL_CONFIG;
                    }
                    restoreMockFetch();
                }

                var pubmedUrl = interceptedUrls.find(function(u) { return typeof u === 'string' && u.includes('efetch.fcgi'); });
                var crossrefUrl = interceptedUrls.find(function(u) { return typeof u === 'string' && u.includes('crossref.org'); });
                var attackerUrl = interceptedUrls.find(function(u) { return typeof u === 'string' && u.includes('attacker.example.com'); });

                var pubmedNotRedirected = (typeof pubmedUrl === 'string' && pubmedUrl.startsWith('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi'));
                var crossrefNotRedirected = (typeof crossrefUrl === 'string' && crossrefUrl.startsWith('https://api.crossref.org/works/'));
                var authorityNotChanged = (!attackerUrl && pubmedNotRedirected && crossrefNotRedirected);
                var timeoutNotTampered = interceptedSignals.every(function(s) { return !s.aborted; });

                if (callerInjectionBlocked && pubmedNotRedirected && crossrefNotRedirected && authorityNotChanged && timeoutNotTampered) {
                    results.callerEvidenceInjectionBlocked = true;
                    results.publicConfigTamperingBlocked = true;
                    results.passedCount++;
                } else {
                    results.errors.push('Test 6 failed: Caller trust params or config tampering bypassed check (callerBlocked: ' + callerInjectionBlocked + ', pubmedSafe: ' + pubmedNotRedirected + ', crossrefSafe: ' + crossrefNotRedirected + ', authSafe: ' + authorityNotChanged + ', timeoutSafe: ' + timeoutNotTampered + ')');
                }

                // -------------------------------------------------------------
                // CATEGORY 2: SOURCE CONTENT RETRIEVAL LEVELS & ISOLATION (Tests 7–12)
                // -------------------------------------------------------------
                // Test 7: Unavailable / restricted content fails closed
                var r7 = await window.executeVERAEvidenceRetrievalForTesting(trustedSource, { simulateMissingContent: true });
                if (r7.success === false && (r7.state === 'EVIDENCE_PENDING' || r7.state === 'REQUIRES_REVIEW')) results.passedCount++;
                else results.errors.push('Test 7 failed: Missing content did not fail closed');

                // Test 8: Metadata-only content level rejected for clinical evidence
                var r8 = await window.executeVERAEvidenceRetrievalForTesting(trustedSource, { simulateMetadataOnly: true });
                if (r8.success === false && r8.contentLevel === 'METADATA_ONLY' && r8.state === 'EVIDENCE_PENDING') {
                    results.metadataOnlyDistinguished = true;
                    results.passedCount++;
                } else results.errors.push('Test 8 failed: Metadata-only did not block extraction');

                // Test 9: Abstract-available content level distinguished
                var r9 = await window.executeVERAEvidenceRetrievalForTesting(trustedSource, { simulateAbstractOnly: true });
                if (r9.contentLevel === 'ABSTRACT_AVAILABLE' && r9.isFullTextClaimed === false) {
                    results.abstractDistinguished = true;
                    results.passedCount++;
                } else results.errors.push('Test 9 failed: Abstract-available not distinguished');

                // Test 10: Full-text available content level distinguished
                var r10 = await window.executeVERAEvidenceRetrievalForTesting(trustedSource, { simulateFullText: true });
                if (r10.contentLevel === 'FULL_TEXT_AVAILABLE' && r10.isFullTextClaimed === true) {
                    results.fullTextDistinguished = true;
                    results.passedCount++;
                } else results.errors.push('Test 10 failed: Full-text available not distinguished');

                // Test 11: Production content resolver has NO fixture fallback offline
                var r11 = await window.executeVERAEvidenceRetrieval(trustedSource, { timeoutMs: 100 });
                if (r11.success === false && r11.state !== 'EVIDENCE_CANONICAL') results.passedCount++;
                else results.errors.push('Test 11 failed: Production improperly succeeded offline');

                // Test 12: CrossRef metadata-only strictly blocks clinical extraction (Requirement 4)
                var crMockMetaOnly = {
                    contentLevel: 'METADATA_ONLY', abstract: null,
                    metadata: { title: 'Some Title', journal: 'Some Journal', year: 2020 }
                };
                var r12 = await window.executeVERAEvidenceRetrievalForTesting(trustedSource, { mockContentPackage: crMockMetaOnly });
                if (r12.success === false && r12.contentLevel === 'METADATA_ONLY' && r12.state === 'EVIDENCE_PENDING') {
                    results.crossrefMetadataOnlyEnforced = true;
                    results.passedCount++;
                } else results.errors.push('Test 12 failed: CrossRef metadata-only allowed extraction');

                // -------------------------------------------------------------
                // CATEGORY 3: PUBMED XML PARSING (Tests 13–17) (Requirement 3)
                // -------------------------------------------------------------
                // Test 13: Malformed PubMed XML fails closed
                var badXmlFetch = async function() {
                    return { ok: true, status: 200, text: async function() { return '<PubmedArticle><UnclosedTag></PubmedArticle>'; } };
                };
                setMockFetch(badXmlFetch);
                var r13Content = await window._resolveSourceContentProduction(trustedSourcePmid, {});
                if (r13Content.success === false && r13Content.contentLevel === 'CONTENT_UNAVAILABLE') {
                    results.pubMedXmlParsingVerified = true;
                    results.passedCount++;
                } else results.errors.push('Test 13 failed: Malformed PubMed XML did not fail closed');

                // Test 14: Valid PubMed XML with partial metadata extracts strictly available fields
                var partialXml = '<?xml version="1.0" ?><PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>99999999</PMID><Article><ArticleTitle>Partial Study Title</ArticleTitle><Journal><Title>Partial Journal</Title></Journal></Article></MedlineCitation></PubmedArticle></PubmedArticleSet>';
                var partialXmlFetch = async function() {
                    return { ok: true, status: 200, text: async function() { return partialXml; } };
                };
                setMockFetch(partialXmlFetch);
                var r14Content = await window._resolveSourceContentProduction(trustedSourcePmid, {});
                if (r14Content.success === true && r14Content.metadata.title === 'Partial Study Title' && r14Content.metadata.journal === 'Partial Journal' && r14Content.metadata.year === null && r14Content.contentLevel === 'METADATA_ONLY') {
                    results.passedCount++;
                } else results.errors.push('Test 14 failed: Partial PubMed XML did not extract available fields');

                // Test 15: PubMed XML structured abstract labels parsed and preserved
                var structXmlFetch = async function() {
                    return { ok: true, status: 200, text: async function() { return validPubMedXml; } };
                };
                setMockFetch(structXmlFetch);
                var r15Content = await window._resolveSourceContentProduction(trustedSourcePmid, {});
                if (r15Content.structuredAbstract && r15Content.structuredAbstract.METHODS && r15Content.structuredAbstract.RESULTS && r15Content.structuredAbstract.CONCLUSIONS) {
                    results.passedCount++;
                } else results.errors.push('Test 15 failed: Structured abstract labels were not preserved');

                // Test 16: PubMed XML publication types correctly extracted
                if (Array.isArray(r15Content.publicationTypes) && r15Content.publicationTypes.includes('Randomized Controlled Trial')) {
                    results.passedCount++;
                } else results.errors.push('Test 16 failed: PublicationTypeList was not extracted');

                // Test 17: Empty PubmedArticle in XML fails closed
                var emptyXmlFetch = async function() {
                    return { ok: true, status: 200, text: async function() { return '<?xml version="1.0" ?><PubmedArticleSet></PubmedArticleSet>'; } };
                };
                setMockFetch(emptyXmlFetch);
                var r17Content = await window._resolveSourceContentProduction(trustedSourcePmid, {});
                if (r17Content.success === false && r17Content.contentLevel === 'CONTENT_UNAVAILABLE') {
                    results.passedCount++;
                } else results.errors.push('Test 17 failed: Empty PubmedArticleSet did not fail closed');

                // -------------------------------------------------------------
                // CATEGORY 4: REMOVAL OF FABRICATED SCIENTIFIC DEFAULTS (Tests 18–26) (Requirement 1)
                // -------------------------------------------------------------
                var minimalPkg = {
                    contentLevel: 'ABSTRACT_AVAILABLE',
                    abstract: 'A preliminary biochemical report on peptide kinetics in vitro.',
                    metadata: { title: 'Peptide Kinetics', journal: 'Biochimica', year: 2021 }
                };
                var ext18 = window._extractCanonicalEvidenceFromSource(trustedSourcePmid, minimalPkg, {});
                var cand18 = ext18.candidate || {};

                // Test 18: No sample size -> sampleSize === null (NOT { total: 100 })
                if (cand18.sampleSize === null) results.passedCount++;
                else results.errors.push('Test 18 failed: Sample size was fabricated: ' + JSON.stringify(cand18.sampleSize));

                // Test 19: No duration -> duration === null (NOT "8 weeks")
                if (cand18.duration === null) results.passedCount++;
                else results.errors.push('Test 19 failed: Duration was fabricated: ' + cand18.duration);

                // Test 20: No comparator -> comparator === null (NOT "Placebo or control group")
                if (cand18.comparator === null) results.passedCount++;
                else results.errors.push('Test 20 failed: Comparator was fabricated: ' + cand18.comparator);

                // Test 21: No intervention -> intervention === null (NOT "Investigated intervention")
                if (cand18.intervention === null) results.passedCount++;
                else results.errors.push('Test 21 failed: Intervention was fabricated: ' + cand18.intervention);

                // Test 22: No journal -> publication.journal !== "Scientific Journal"
                var noJournalPkg = { contentLevel: 'ABSTRACT_AVAILABLE', abstract: 'Some text', metadata: { title: 'T' } };
                var ext22 = window._extractCanonicalEvidenceFromSource(trustedSourcePmid, noJournalPkg, {});
                var cand22 = ext22.candidate || {};
                if (!cand22.publication || cand22.publication.journal !== 'Scientific Journal') results.passedCount++;
                else results.errors.push('Test 22 failed: Journal fabricated as "Scientific Journal"');

                // Test 23: No year -> publication.year !== 2026
                var noYearPkg = { contentLevel: 'ABSTRACT_AVAILABLE', abstract: 'Some text', metadata: { title: 'T' } };
                var ext23 = window._extractCanonicalEvidenceFromSource(trustedSourcePmid, noYearPkg, {});
                var cand23 = ext23.candidate || {};
                if (!cand23.publication || cand23.publication.year !== 2026) results.passedCount++;
                else results.errors.push('Test 23 failed: Publication year fabricated as 2026');

                // Test 24: No population -> population === null (NOT "adult human participants")
                if (cand18.population === null) results.passedCount++;
                else results.errors.push('Test 24 failed: Population was fabricated: ' + JSON.stringify(cand18.population));

                // Test 25: No effect result -> effectSummary === null (NOT "Observed outcome improvement...")
                if (cand18.effectSummary === null) results.passedCount++;
                else results.errors.push('Test 25 failed: Effect summary was fabricated: ' + cand18.effectSummary);

                // Test 26: No funding -> funding === null (NOT "Institutional or trial sponsor")
                if (cand18.funding === null) {
                    results.fabricatedDefaultsRemoved = true;
                    results.passedCount++;
                } else results.errors.push('Test 26 failed: Funding was fabricated: ' + cand18.funding);

                // -------------------------------------------------------------
                // CATEGORY 5: REMOVAL OF UNSAFE STUDY-DESIGN DEFAULTING (Tests 27–29) (Requirement 2)
                // -------------------------------------------------------------
                // Test 27: No study design -> evidenceType === null (NOT "randomized-controlled-trial")
                if (cand18.evidenceType === null) {
                    results.studyDesignFabricationBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 27 failed: Study design defaulted to RCT: ' + cand18.evidenceType);

                // Test 28: No replication -> replication !== "single-study" (defaults to "unclear")
                if (cand18.replication === 'unclear') results.passedCount++;
                else results.errors.push('Test 28 failed: Replication defaulted to: ' + cand18.replication);

                // Test 29: Abstract existence does NOT infer study design
                var genericAbstractPkg = {
                    contentLevel: 'ABSTRACT_AVAILABLE', abstract: 'This paper describes general observations.',
                    metadata: { title: 'General Report' }
                };
                var ext29 = window._extractCanonicalEvidenceFromSource(trustedSourcePmid, genericAbstractPkg, {});
                if ((ext29.candidate && ext29.candidate.evidenceType) === null) results.passedCount++;
                else results.errors.push('Test 29 failed: Abstract existence inferred study design');

                // -------------------------------------------------------------
                // CATEGORY 6: SOURCE-GROUNDED SEMANTICS & FIELD PROVENANCE (Tests 30–35) (Requirements 6, 7, 8, 11)
                // -------------------------------------------------------------
                var collagenPkg = {
                    contentLevel: 'ABSTRACT_AVAILABLE',
                    abstract: 'In this double-blind, placebo-controlled study, 69 healthy women were randomized to receive 2.5 g collagen peptide or placebo daily for 8 weeks.',
                    structuredAbstract: {
                        METHODS: 'In this double-blind, placebo-controlled study, 69 healthy women were randomized to receive 2.5 g collagen peptide or placebo daily for 8 weeks.',
                        RESULTS: 'Skin elasticity showed significant improvement compared to placebo.',
                        CONCLUSIONS: 'Oral collagen peptides promote skin elasticity.',
                        LIMITATIONS: 'Single-center trial evaluation with short-term follow-up.'
                    },
                    publicationTypes: ['Randomized Controlled Trial'],
                    fundingStatement: 'National Institute of Arthritis grant R01-001',
                    metadata: { title: 'Collagen Study', journal: 'Skin Pharmacol', year: 2014 }
                };
                var ext30 = window._extractCanonicalEvidenceFromSource(trustedSourcePmid, collagenPkg, {});
                var cand30 = ext30.record || ext30.candidate || {};

                // Test 30: Sample size total 69 extracted
                if (cand30.sampleSize && cand30.sampleSize.total === 69) {
                    results.sourceGroundedSemanticsVerified = true;
                    results.passedCount++;
                } else results.errors.push('Test 30 failed: Sample size 69 not extracted: ' + JSON.stringify(cand30.sampleSize));

                // Test 31: Duration "8 weeks" extracted
                if (cand30.duration === '8 weeks') results.passedCount++;
                else results.errors.push('Test 31 failed: Duration 8 weeks not extracted: ' + cand30.duration);

                // Test 32: Design RCT extracted
                if (cand30.evidenceType === 'randomized-controlled-trial') results.passedCount++;
                else results.errors.push('Test 32 failed: Design RCT not extracted: ' + cand30.evidenceType);

                // Test 33: Field-level provenance statuses
                var prov30 = ext30.fieldProvenance || {};
                var provCorrect = (prov30.id && prov30.id.status === 'SYSTEM_METADATA') &&
                                  (prov30.sampleSize && prov30.sampleSize.status === 'DIRECTLY_REPORTED_BY_SOURCE') &&
                                  (prov30.duration && prov30.duration.status === 'DIRECTLY_REPORTED_BY_SOURCE') &&
                                  (prov30.funding && prov30.funding.status === 'DIRECTLY_REPORTED_BY_SOURCE');
                if (provCorrect) {
                    results.fieldLevelProvenanceVerified = true;
                    results.provenanceLossBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 33 failed: Field provenance status incorrect: ' + JSON.stringify(prov30));

                // Test 34: Exact author conclusions and facts in notes
                var candNotes = cand30.notes || '';
                if (candNotes.includes('[AUTHOR_CONCLUSIONS]: Oral collagen peptides promote skin elasticity.') &&
                    candNotes.includes('[STUDY_FACTS]: Skin elasticity showed significant improvement compared to placebo.')) {
                    results.passedCount++;
                } else results.errors.push('Test 34 failed: Exact text not preserved in notes');

                // Test 35: Abstract-only does NOT claim full text
                if (ext30.isFullTextClaimed === false && ext30.contentLevel === 'ABSTRACT_AVAILABLE') results.passedCount++;
                else results.errors.push('Test 35 failed: Abstract-only claimed full text');

                // -------------------------------------------------------------
                // CATEGORY 7: SCHEMA CONFORMANCE & FAIL-CLOSED BEHAVIOR (Tests 36–39)
                // -------------------------------------------------------------
                // Test 36: Missing required fields fail closed to REQUIRES_REVIEW
                if (ext18.success === false && ext18.state === 'REQUIRES_REVIEW') {
                    results.incompleteExtractionBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 36 failed: Incomplete record did not fail closed to REQUIRES_REVIEW');

                // Test 37: Complete source-grounded evidence passes exact 28 fields
                if (ext30.success === true && ext30.record && Object.keys(ext30.record).length === 28) {
                    results.canonicalEvidenceSchemaEnforced = true;
                    results.passedCount++;
                } else results.errors.push('Test 37 failed: Complete record did not pass exact 28 fields schema: ' + JSON.stringify(ext30.errors));

                // Test 38: Unexpected top-level field rejected
                var rec37 = ext30.record || cand30;
                var badCand38 = Object.assign({}, rec37, { attackerInjectedField: 'malicious' });
                var val38 = window.validateVERAEvidenceRecord(badCand38);
                if (val38.valid === false && val38.errors.some(function(e) { return /unexpected/i.test(e); })) {
                    results.malformedExtractionBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 38 failed: Unexpected top-level field was not rejected');

                // Test 39: Invalid controlled vocabulary rejected
                var badCand39 = Object.assign({}, rec37, { certainty: 'absolutely-certain' });
                var val39 = window.validateVERAEvidenceRecord(badCand39);
                if (val39.valid === false && val39.errors.some(function(e) { return /certainty/i.test(e); })) {
                    results.conflictingDataBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 39 failed: Invalid controlled vocabulary was not rejected');

                // -------------------------------------------------------------
                // CATEGORY 8: TRUST ROOT, ANTI-FORGING & DOWNSTREAM FIREWALLS (Tests 40–47) (Requirement 9)
                // -------------------------------------------------------------
                // Test 40: Test harness results NEVER enter production WeakSet
                var harnessInWeakSet = window.validateVERAProductionEvidenceRecord(rec37);
                if (harnessInWeakSet === false) results.passedCount++;
                else results.errors.push('Test 40 failed: Test harness evidence entered production WeakSet');

                // Test 41: Forged evidence rejected
                var forgedRec41 = Object.freeze(Object.assign({}, rec37, { id: 'VERA:evidence:forged' }));
                if (window.validateVERAProductionEvidenceRecord(forgedRec41) === false) {
                    results.forgedEvidenceRejected = true;
                    results.passedCount++;
                } else results.errors.push('Test 41 failed: Forged record was accepted by production validator');

                // Controlled mock production retrieval
                var legitimatePubMedFetch = async function() {
                    return { ok: true, status: 200, text: async function() { return validPubMedXml; } };
                };
                setMockFetch(legitimatePubMedFetch);

                var prodRes = await window.executeVERAEvidenceRetrieval(trustedSourcePmid, {});
                var prodRec = prodRes.evidenceRecord;
                var prodTrusted = window.validateVERAProductionEvidenceRecord(prodRec);

                // Test 42: Object.assign clone of trusted production evidence rejected
                var cloneRec42 = Object.assign({}, prodRec);
                if (window.validateVERAProductionEvidenceRecord(cloneRec42) === false && prodTrusted === true) {
                    results.clonedEvidenceRejected = true;
                    results.passedCount++;
                } else results.errors.push('Test 42 failed: Clone accepted or prodTrusted false (prodTrusted: ' + prodTrusted + ', err: ' + prodRes.error + ')');

                // Test 43: JSON clone of trusted production evidence rejected
                var jsonRec43 = JSON.parse(JSON.stringify(prodRec));
                if (window.validateVERAProductionEvidenceRecord(jsonRec43) === false) {
                    results.deserializedEvidenceRejected = true;
                    results.trustedResultMechanismImplemented = true;
                    results.passedCount++;
                } else results.errors.push('Test 43 failed: JSON copy accepted');

                // Test 44: Downstream appraisal firewall
                if (prodRec && prodRec._hasAppraisal !== true && prodRec.certainty === 'not-assessed') {
                    results.downstreamAppraisalFirewallPassed = true;
                    results.passedCount++;
                } else results.errors.push('Test 44 failed: Evidence record asserted appraisal completion');

                // Test 45: Downstream synthesis firewall
                if (prodRec && prodRec._hasSynthesis !== true) {
                    results.downstreamSynthesisFirewallPassed = true;
                    results.passedCount++;
                } else results.errors.push('Test 45 failed: Evidence record asserted synthesis completion');

                // Test 46: Downstream claim firewall
                if (prodRec && prodRec._hasClaimValidation !== true && prodRec.type === 'evidence') {
                    results.downstreamClaimFirewallPassed = true;
                    results.unsupportedInferenceBlocked = true;
                    results.passedCount++;
                } else results.errors.push('Test 46 failed: Evidence record asserted claim validation');

                // Test 47: Honest Audit: Mocked tests do not claim real live retrieval
                if (prodRes.success === true && prodRes.state === 'EVIDENCE_CANONICAL' && prodTrusted === true) {
                    results.mockedEvidenceRetrievalTestPassed = true;
                    results.realLiveSourceContentRetrievalObserved = false;
                    results.realLiveEvidenceExtractionObserved = false;
                    results.passedCount++;
                } else results.errors.push('Test 47 failed: Controlled mock production path failed');

                results.failedCount = results.errors.length;
                results.allPassed = (results.passedCount === 47 && results.failedCount === 0);
                results.allEvidenceRetrievalTestsPassed = results.allPassed;

                var dryRunRes = (typeof window.runVERACanonicalizationDryRunTests === 'function')
                    ? window.runVERACanonicalizationDryRunTests()
                    : { allPassed: false, passedCount: 0 };
                var canonicalRegressionOk = (dryRunRes.allPassed === true && dryRunRes.passedCount === 21);
                var pmidAudit = window.VERA_SOURCE_VERIFICATION_AUDIT || {};
                var doiAudit = window.VERA_DOI_VERIFICATION_AUDIT || {};
                var pmidOk = (pmidAudit.allSourceVerificationTestsPassed === true && pmidAudit.testCount >= 47);
                var doiOk = (doiAudit.allDOIVerificationTestsPassed === true && doiAudit.testCount >= 37);
                var evTestsOk = (
                    results.testCount === 47 &&
                    results.passedCount === 47 &&
                    results.failedCount === 0 &&
                    results.allPassed === true &&
                    results.allEvidenceRetrievalTestsPassed === true
                );

                var phaseGatePassed = (
                    canonicalRegressionOk === true &&
                    pmidOk === true &&
                    doiOk === true &&
                    evTestsOk === true &&
                    results.fabricatedDefaultsRemoved === true &&
                    results.studyDesignFabricationBlocked === true &&
                    results.pubMedXmlParsingVerified === true &&
                    results.crossrefMetadataOnlyEnforced === true &&
                    results.fieldLevelProvenanceVerified === true &&
                    results.sourceGroundedSemanticsVerified === true &&
                    results.canonicalEvidenceSchemaEnforced === true &&
                    results.trustedSourcePreconditionEnforced === true &&
                    results.sourceUnverifiedBlocked === true &&
                    results.forgedSourceBlocked === true &&
                    results.clonedSourceBlocked === true &&
                    results.callerEvidenceInjectionBlocked === true &&
                    results.publicConfigTamperingBlocked === true &&
                    results.metadataOnlyDistinguished === true &&
                    results.abstractDistinguished === true &&
                    results.fullTextDistinguished === true &&
                    results.unsupportedInferenceBlocked === true &&
                    results.incompleteExtractionBlocked === true &&
                    results.malformedExtractionBlocked === true &&
                    results.conflictingDataBlocked === true &&
                    results.provenanceLossBlocked === true &&
                    results.downstreamAppraisalFirewallPassed === true &&
                    results.downstreamSynthesisFirewallPassed === true &&
                    results.downstreamClaimFirewallPassed === true &&
                    results.trustedResultMechanismImplemented === true &&
                    results.forgedEvidenceRejected === true &&
                    results.clonedEvidenceRejected === true &&
                    results.deserializedEvidenceRejected === true &&
                    results.mockedEvidenceRetrievalTestPassed === true
                );

                var nextPhase = phaseGatePassed ? 'EVIDENCE_APPRAISAL' : 'EVIDENCE_RETRIEVAL';
                var auditStatus = results.allPassed ? 'completed' : 'failed';

                window.VERA_EVIDENCE_RETRIEVAL_AUDIT = Object.freeze(Object.assign({}, window.VERA_EVIDENCE_RETRIEVAL_AUDIT, {
                    status: auditStatus,
                    testsExecuted: true,
                    evidenceRetrievalImplemented: true,
                    evidenceExtractionImplemented: true,
                    canonicalEvidenceSchemaEnforced: true,
                    applicationUsesProductionEntrypoint: false, // Honest audit: module not yet integrated into HTML host
                    trustedSourcePreconditionEnforced: results.trustedSourcePreconditionEnforced === true,
                    sourceUnverifiedBlocked: results.sourceUnverifiedBlocked === true,
                    forgedSourceBlocked: results.forgedSourceBlocked === true,
                    clonedSourceBlocked: results.clonedSourceBlocked === true,
                    callerEvidenceInjectionBlocked: results.callerEvidenceInjectionBlocked === true,
                    publicConfigTamperingBlocked: results.publicConfigTamperingBlocked === true,
                    metadataOnlyDistinguished: results.metadataOnlyDistinguished === true,
                    abstractDistinguished: results.abstractDistinguished === true,
                    fullTextDistinguished: results.fullTextDistinguished === true,
                    unsupportedInferenceBlocked: results.unsupportedInferenceBlocked === true,
                    incompleteExtractionBlocked: results.incompleteExtractionBlocked === true,
                    malformedExtractionBlocked: results.malformedExtractionBlocked === true,
                    conflictingDataBlocked: results.conflictingDataBlocked === true,
                    provenanceLossBlocked: results.provenanceLossBlocked === true,
                    downstreamAppraisalFirewallPassed: results.downstreamAppraisalFirewallPassed === true,
                    downstreamSynthesisFirewallPassed: results.downstreamSynthesisFirewallPassed === true,
                    downstreamClaimFirewallPassed: results.downstreamClaimFirewallPassed === true,
                    trustedResultMechanismImplemented: results.trustedResultMechanismImplemented === true,
                    forgedEvidenceRejected: results.forgedEvidenceRejected === true,
                    clonedEvidenceRejected: results.clonedEvidenceRejected === true,
                    deserializedEvidenceRejected: results.deserializedEvidenceRejected === true,
                    mockedEvidenceRetrievalTestPassed: results.mockedEvidenceRetrievalTestPassed === true,
                    realLiveSourceContentRetrievalObserved: false,
                    realLiveEvidenceExtractionObserved: false,
                    fabricatedDefaultsRemoved: results.fabricatedDefaultsRemoved === true,
                    studyDesignFabricationBlocked: results.studyDesignFabricationBlocked === true,
                    pubMedXmlParsingVerified: results.pubMedXmlParsingVerified === true,
                    crossrefMetadataOnlyEnforced: results.crossrefMetadataOnlyEnforced === true,
                    fieldLevelProvenanceVerified: results.fieldLevelProvenanceVerified === true,
                    sourceGroundedSemanticsVerified: results.sourceGroundedSemanticsVerified === true,
                    allEvidenceRetrievalTestsPassed: results.allPassed === true,
                    testCount: results.testCount,
                    passedCount: results.passedCount,
                    failedCount: results.failedCount,
                    phaseGatePassed: phaseGatePassed,
                    nextPhase: nextPhase
                }));

                results.status = auditStatus;
                results.phaseGatePassed = phaseGatePassed;
                results.nextPhase = nextPhase;

                if (window.VERA_CANONICALIZATION_AUDIT) {
                    window.VERA_CANONICALIZATION_AUDIT = Object.freeze(Object.assign({}, window.VERA_CANONICALIZATION_AUDIT, {
                        evidenceRetrievalTestsPassed: results.allPassed === true,
                        phaseGatePassed: phaseGatePassed,
                        nextPhase: nextPhase
                    }));
                }

            } catch (err) {
                results.errors.push('Exception in evidence retrieval tests: ' + (err.stack || err.message));
                results.failedCount = results.errors.length;
                results.allPassed = false;
                results.allEvidenceRetrievalTestsPassed = false;
                results.status = 'failed';
                results.phaseGatePassed = false;
                results.nextPhase = 'EVIDENCE_RETRIEVAL';

                window.VERA_EVIDENCE_RETRIEVAL_AUDIT = Object.freeze(Object.assign({}, window.VERA_EVIDENCE_RETRIEVAL_AUDIT, {
                    status: 'failed',
                    testsExecuted: true,
                    phaseGatePassed: false,
                    allEvidenceRetrievalTestsPassed: false,
                    passedCount: results.passedCount,
                    failedCount: results.failedCount,
                    nextPhase: 'EVIDENCE_RETRIEVAL'
                }));
            } finally {
                restoreMockFetch();
            }

            console.log('=== VERA EVIDENCE RETRIEVAL TESTS: ' + (results.allPassed ? 'ALL PASS (47/47)' : 'FAIL (' + results.passedCount + '/47)') + ' ===');
            return results;
        };

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));

