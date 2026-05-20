/**
 * Claude-Biber — core types
 *
 * Cross-cutting primitives, compound structs, and shared interfaces used by
 * two or more rule-section files.  Rule-specific types live in their own
 * R-numbered modules; the full BibEntry union and re-exports live in index.ts.
 *
 */

// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------

/** A cite key referencing another bib entry in the same database. */
export type BibKey = string;

// ---------------------------------------------------------------------------
// Author compounds
// ---------------------------------------------------------------------------

export type PenNameMode = 'obvious' | 'superseded' | 'primary';
export type AttributionConfidence = 'contested' | 'attributed';

export interface Identifiable {
	/** An ID for reference in pincites -- applies to anything that can carry a cite or locator */
	id: string;
}

export interface Individual {
	/** As it appears on the publication. */
	full_name: string;
	/** Jr., III etc. Comma-prefixed only if the author uses one. */
	suffix?: string;
	pen_name?: string;
	/** Mandatory when pen_name is populated. */
	pen_name_mode?: PenNameMode;
	/**
	 * Specific Tribal Nation(s) in author's preferred terminology.
	 * Output once per document, not per cite.
	 */
	tribal_affil?: string;
	/** Include when explanatory of document's subject matter or the party's relationship to it. */
	role_title?: string;
	/** Same criterion as role_title. */
	role_institution?: string;
	/** Omit when authorship is unambiguous. */
	attribution_confidence?: AttributionConfidence;
}

export interface Relation {
	from_party: Individual;
	/** Taken verbatim from the title page. */
	connector: string;
	to_party: Individual;
}

export interface Institution {
	/**
	 * Ordered smallest-to-largest. Renderer emits smallest + overall body,
	 * omitting intermediate levels.
	 */
	subdivisions: string[];
	/**
	 * Bibliographer-specified short form. Renderer emits full name [abbreviation]
	 * on first use, abbreviation alone thereafter.
	 */
	abbreviation?: string;
}

/**
 * Standard author representation. Used for all author, editor, translator,
 * and party fields.
 *
 * parties accepts either a list of Individual entries (coequal authorship) or
 * a single Relation (non-coequal, directed authorship).
 * institution + parties: Individual[] is valid for "individuals credited on
 * behalf of an institution" — the mutual exclusivity rule is relaxed for this
 * specific combination; rendering is entry-type-dependent (see R15.1(c),
 * R13.4(c)).
 */
export interface Author {
	parties?: Individual[] | Relation;
	institution?: Institution;
	/** Force et al. even when ≤3 authors. */
	et_al_override?: boolean;
}

// ---------------------------------------------------------------------------
// Title
// ---------------------------------------------------------------------------

/**
 * Surfaced explicitly only on types where the real/descriptive fork is a
 * genuine BIB decision: @online, @image, @archival, @tangibleobject.
 * All other types use plain string title fields (real by definition).
 */
export interface Title {
	text: string;
	/**
	 * true  — title taken from title bar/page heading; formatted per entry
	 *          type's typeface rule.
	 * false — bibliographer-composed; always roman regardless of entry type's
	 *          normal title typeface.
	 */
	real: boolean;
	/** Include only if particularly relevant. */
	subtitle?: string;
}

// ---------------------------------------------------------------------------
// Dates
// ---------------------------------------------------------------------------

export interface Date {
	/** ISO 8601: year only, year-month, or full date as precision warrants. */
	value: string;
	/**
	 * 24-hour format with time zone designation. Mandatory for listserv and
	 * social media comments; recommended for online sources.
	 */
	timestamp?: string;
}

export type DateCertainty = 'certain' | 'approximate' | 'unavailable';

/** Used for R23 sources where date certainty is itself a datum. */
export interface Date3 {
	/** ISO 8601; omit when certainty = "unavailable". */
	value?: string;
	certainty: DateCertainty;
}

// ---------------------------------------------------------------------------
// Locator
// ---------------------------------------------------------------------------

export type LocatorScheme =
	| 'page'
	| 'section'
	| 'paragraph'
	| 'act_scene_line'
	| 'chapter_verse'
	| 'line_number'
	| 'following_p'
	| 'timestamp'
	| 'manuscript_at'
	| 'star_page'
	| 'part'
	| 'named_section';

export interface Locator {
	/** Raw locator string; format depends on scheme. */
	value: string;
	scheme?: LocatorScheme;
}

// ---------------------------------------------------------------------------
// AccessedVia
// ---------------------------------------------------------------------------

export type ReportedByConnector = 'in' | 'reprinted_in' | 'reprinted_by' | 'other';

export type AccessedViaConnector =
	| 'in'
	| 'reprinted_in'
	| 'as_reprinted_in'
	| 'reprinted_by'
	| 'translated_in'
	| 'emulated'
	| 'other';

/**
 * A primary source accessible through a secondary work with independent
 * scholarly identity. The host is being cited, in a secondary sense, as
 * a work in its own right.
 *
 * The host participates fully in the cite graph: short-form eligible and
 * ToA-included. This is what distinguishes AccessedVia from ReportedBy —
 * not the connector type, and not the Bluebook's reporter/service taxonomy,
 * but whether the host has citational identity independent of the primary
 * source. Holmes in Collected Legal Papers, a statute translated in a
 * journal article, software emulated by DOSBox: all AccessedVia.
 *
 * list<AccessedVia> rendered sequentially with "and in" connector;
 * ordering bibliographer-specified.
 */
export interface AccessedVia {
	connector: AccessedViaConnector;
	/** Mandatory when connector = "other". */
	connector_phrase?: string;
	/** Mandatory when connector = "emulated". */
	platform?: string;
	/**
	 * First page of the cited material within the host — the "1448" in
	 * "reprinted in 1990 U.S.C.C.A.N. 1448, 1451". BIB-level: an
	 * invariant property of the relationship between this source and
	 * this host. The invocation-time pincite into the host (1451) is
	 * tracked in the sidecar alongside the primary pincite and is
	 * not stored here.
	 */
	reprint_first_page?: Locator;
	/**
	 * Always a keyed entry. Every host in an AccessedVia relationship
	 * has independent scholarly identity and therefore deserves a cite
	 * key. The ergonomic cost of creating the entry is absorbed by
	 * Claude-Biber's bib-enrichment questioning loop.
	 */
	host: BibKey;
}

// ---------------------------------------------------------------------------
// ReportedBy
// ---------------------------------------------------------------------------

/**
 * A primary source that appears in location infrastructure: reporters,
 * services, databases, looseleaf compilations. The host's function is
 * location and indexing rather than independent scholarly identity, and
 * it does not acquire citational identity from appearing here.
 *
 * ReportedBy hosts participate in source-preference reasoning at
 * invocation time — there are context-governed preferences among
 * competing location sources — but are NOT short-form eligible and
 * NOT ToA-included.
 *
 * ReportedBy is the general analogue of ReporterCitation. Both record
 * that a primary source appears in location infrastructure rather than
 * a citable scholarly work; both are excluded from short-form
 * eligibility and ToA. ReporterCitation exists as a separate type
 * because cases generate metadata that attaches specifically to the
 * reporter relationship — court identification, unpublished flags,
 * early series parentheticals, issue_date/agency parenthetical
 * integration — and does not generalize to other primary source types.
 *
 * The discriminator between ReportedBy and ReporterCitation is whether
 * this case-specific metadata attaches, NOT the Bluebook's own
 * reporter/service taxonomy, which is incoherent at the boundary.
 * R10.3 defines a reporter as a bound publication that prints only
 * cases — a definition that services such as Bankr. L. Rep. and
 * Federal Rules Service satisfy, making the reporter/service
 * distinction one of publishing history rather than structure.
 * A case in Bankr. L. Rep. receives ReporterCitation treatment;
 * a House Report in U.S.C.C.A.N. receives ReportedBy. The same
 * @service entry may appear as the reporter string in ReporterCitation
 * for a case and as the reporter BibKey in ReportedBy for a
 * legislative document.
 */
export interface ReportedBy {
	reporter_connector?: ReportedByConnector;
	/** Mandatory when connector = "other". */
	reporter_connector_phrase?: string;
	/** Mandatory when connector = "emulated". */

	/**
	 * The compilation, service, or database. Any entry type may appear
	 * here when functioning as location infrastructure. Not short-form
	 * eligible; not ToA-included.
	 */
	reporter: BibKey;
	/**
	 * First page of the primary source's material within the compilation
	 * — the "1448" in "1990 U.S.C.C.A.N. 1448, 1451". BIB-level.
	 * Invocation-time pincite (1451) tracked in sidecar.
	 */
	reprint_first_page?: Locator;
}

// ---------------------------------------------------------------------------
// RelatedAuthority
// ---------------------------------------------------------------------------

/**
 * An authority related to the primary source by intellectual or legal
 * relationship. Appears after any explanatory parenthetical per
 * R1.5(b) ordering.
 *
 * authority is BibKey only. The inline fallback is removed for two
 * compounding reasons:
 *
 * First, discoverability: inline entries have no key and are only
 * findable by recursive traversal of the bib graph, complicating
 * ToA construction, short-form chain resolution, and bib-enrichment.
 *
 * Second, and more pressingly, invocation-conditionality: a related
 * authority is frequently relevant only when the primary source is
 * cited for a specific proposition. Case B overrules Case A on point
 * X but not point Y. Whether to surface the RelatedAuthority at a
 * given invocation is a sidecar judgment requiring Case B to have an
 * identity the sidecar can reason against. An inline entry has no
 * such identity. Every authority worth recording in a RelatedAuthority
 * is worth a bib entry.
 */
export interface RelatedAuthority {
	/**
	 * Italicized connector phrase. Open list; conventional values
	 * include "noted in", "construed in", "rev'd", "aff'd",
	 * "cert. denied", "overruled by", "amended by", "repealed by",
	 * "enacting", etc.
	 */
	connector: string;
	authority: BibKey;
	/** Chained relationship. */
	related_authority?: RelatedAuthority;
}

// ---------------------------------------------------------------------------
// DatabaseCitation
// ---------------------------------------------------------------------------

/**
 * Cross-cutting struct for commercial database citations.  Retrieval
 * identifier, not a reprint location — no connector word.  Appends after
 * primary citation and any accessed_via entries.  Attaches to whichever source
 * the identifier locates (may be AccessedVia.host).
 */
export interface DatabaseCitation extends Identifiable {
	/** Verbatim as given by database. */
	identifier: string;
	/** When not clear from identifier. */
	database_name?: string;
	/** star_page scheme available. */
	pincite?: Locator;
}

// ---------------------------------------------------------------------------
// ArchivalLocation
// ---------------------------------------------------------------------------

export interface ArchivalLocation {
	owner: string;
	collection: string;
	location?: string;
}

// ---------------------------------------------------------------------------
// Jurisdiction  (cross-cutting; replaces bare string jurisdiction fields)
// ---------------------------------------------------------------------------

export type LegalTradition = 'common_law' | 'civil_law' | 'mixed' | 'religious';

/**
 * Replaces bare string jurisdiction fields on all entry types where
 * jurisdiction appears.  The name field serves as the T2 renderer lookup key.
 *
 * Legacy inline shape; v1 R-files still embed this object directly.
 * Migrated R-files (post-draft-2) reference jurisdictions by BibKey to a
 * `JurisdictionFragment` registry entry instead — see JurisdictionFragment
 * below.  This interface will be removed once all R-files have migrated.
 */
export interface Jurisdiction {
	/**
	 * Full country or jurisdiction name in English.  Serves as T2 renderer
	 * lookup key; renderer abbreviates per T10 for output.
	 */
	name: string;
	/**
	 * Override abbreviated form when T10 result is unsatisfactory.  When absent,
	 * renderer derives from T10.
	 */
	abbreviation?: string;
	/**
	 * Not derivable from T10 or T2.  Bibliographer populates for non-U.S.
	 * sources.  Drives common law vs. civil law rendering fork (R20.3).
	 */
	legal_tradition?: LegalTradition;
}

// ---------------------------------------------------------------------------
// JurisdictionFragment  (draft-2 fragment-registry shape)
// ---------------------------------------------------------------------------

/**
 * Fragment-registry entry for a jurisdiction.  Stored once per jurisdiction
 * in the bib database; referenced by BibKey from work entries (e.g.
 * `ConstitutionEntry.jurisdiction: BibKey`).
 *
 * Tribal nations: `name` carries the full unabbreviated name; `abbreviation`
 * is absent — tribal nation names are never abbreviated.
 *
 * `public_domain_locator` is typed as unknown pending the UnboundLocator
 * design landing in core_types.ts (see Schema_ToDo.md).
 */
export interface JurisdictionFragment {
	/** Full English name; T10 lookup key.  Renderer abbreviates per T10. */
	name: string;
	/** T10 override; absent for tribal nations. */
	abbreviation?: string;
	/**
	 * Drives R20.3 common-law/civil-law fork.  Bibliographer-supplied for
	 * non-U.S. jurisdictions; not derivable from T10 or T2.
	 */
	legal_tradition?: LegalTradition;
	/**
	 * Public-domain citation scheme template, when the jurisdiction has
	 * adopted one.  Resolves to an UnboundLocator; typed `unknown` until that
	 * design lands in core_types.
	 */
	public_domain_locator?: unknown;
}

// ---------------------------------------------------------------------------
// SchemeRef  (reference to a TextLocator-tier scheme)
// ---------------------------------------------------------------------------

/**
 * Reference to a named locator scheme.  Bare form is a BibKey; the nested
 * record form lets a work entry override whether pincites bound to the
 * scheme survive collection context.
 *
 * Used by e.g. `StatuteEntry.pincite_scheme` to declare the work-intrinsic
 * section scheme that survives codification context, so `§ 301(a)` surfaces
 * alongside a codified locator at U.S.C.
 */
export type SchemeRef = BibKey | { scheme: BibKey; survives?: boolean };

// ---------------------------------------------------------------------------
// ReporterCitation  (used by R10 CaseEntry / CourtFilingEntry, R14 AdminCaseEntry)
// ---------------------------------------------------------------------------

export type ReporterCitationType = 'print' | 'public_domain' | 'database' | 'fed_reg';

export interface OriginalSeries {
	reporter: string;
	volume: string;
}

/**
 * One citable location for a case or administrative proceeding.
 * @case and @admincase carry a list of these.
 */
export interface ReporterCitation extends Identifiable {
	/**
	 * Full form of reporter name.  Renderer abbreviates per T1–T3 for English
	 * sources; language field triggers first-use [abbreviation] expansion for
	 * non-English sources per R20.2.3.
	 */
	reporter: string;
	/**
	 * Short form override.  When present and language is non-English, renderer
	 * emits full form [abbreviation] on first use, abbreviated form thereafter.
	 */
	reporter_abbreviation?: string;
	volume?: string;
	/**
	 * First page, paragraph number, database identifier, or "No. N" form for
	 * pre-publication admin citations.
	 */
	first_page: string;
	/** Omit for standard print reporter. */
	citation_type?: ReporterCitationType;
	/**
	 * Mandatory when citation_type = "public_domain".  The court-assigned
	 * namespace. E.g. "IL", "ECLI:EU:C", "App. No.", "ICSID Case No."
	 */
	court_identifier?: string;
	/**
	 * Mandatory when citation_type = "public_domain".  The identifier value
	 * within the court's namespace.
	 */
	case_identifier?: string;
	/** Public domain "U" suffix flag; retain for state cases. */
	unpublished?: boolean;
	/** Early reporters requiring editor-named parenthetical, e.g. "8 Wheat." */
	original_series?: OriginalSeries;
	/** When not inferrable from identifier. */
	database_name?: string;
	/** For cases without unique database identifiers. */
	collection_path?: string;
	/**
	 * Specific date of Federal Register issue or official release; full date
	 * precision.  Appears in parenthetical alongside @admincase.agency.
	 */
	issue_date?: Date;
	/**
	 * Regnal year(s) as they appear in the official citation.
	 * E.g. "15 & 16 Vict.", "1 & 2 Geo. 6".  Mandatory for UK and common-law
	 * jurisdiction statutes enacted prior to 1963.  Not derivable from date
	 * field due to accession-anniversary reckoning and mid-session succession.
	 */
	regnal_year?: string;
}

// ---------------------------------------------------------------------------
// SectionHistory  (used by R11 ConstitutionEntry and R12 Statute/ModelCode)
// ---------------------------------------------------------------------------

export interface SectionHistory {
	locator: string;
	repeal_year?: string;
	amendment_year?: string;
	related_authority?: RelatedAuthority;
}

/**
 * Alias used by @constitution (provision_histories).
 * Semantically identical to SectionHistory.
 */
export type ProvisionHistory = SectionHistory;

// ---------------------------------------------------------------------------
// CrossCuttingFields  (available on all entry types)
// ---------------------------------------------------------------------------

/**
 * Fields available on all entry types, including inline entries within
 * AccessedVia.host.
 */
export interface CrossCuttingFields extends Identifiable {
	hereinafter?: string;
	archival?: ArchivalLocation;
	url?: string;
	/**
	 * Mandatory when url is populated.
	 * - "tool":    archive URL appended in brackets after primary URL.
	 * - "on_file": saved copy location in parenthetical after URL.
	 */
	archival_method?: 'tool' | 'on_file';
	accessed_via?: AccessedVia[];
	/**
	 * Location infrastructure through which this source is accessible.
	 * Parallel to accessed_via but for compilation hosts without
	 * independent citational identity. See ReportedBy.
	 */
	reported_by?: ReportedBy[];
	related_authority?: RelatedAuthority[];
	database_citations?: DatabaseCitation[];
	/** R15 and R16 types only. */
	forthcoming?: boolean;
	/**
	 * Tribal Nation's own citation format.  When populated, renders as primary
	 * citation with Bluebook form in square brackets following.
	 */
	tribal_citation?: string;
	/**
	 * ISO 639-1 language code (e.g. "de", "ko", "zh", "fr").  When absent,
	 * English is assumed.  Drives first-use [abbreviation] expansion per
	 * R20.2.3, name_translation bracket per R20.2.2, transliteration rules per
	 * R20.2.4, and T2 jurisdiction-specific rendering overrides.
	 */
	language?: string;
	/**
	 * Bracketed English rendering of a non-English title or name.  Rendered in
	 * brackets after primary name in same typeface.  Capitalize per R8.  Proper
	 * nouns within the translation are transliterated rather than translated
	 * (R20.2.4(b)).  Personal names reflect original-language name order.
	 */
	name_translation?: string;
	/**
	 * Official document symbol issued by an international organization.
	 * E.g. U.N. "A/56/PV.1", WTO "WT/DS152/R".  Renderer derives the
	 * "U.N. Doc." / "WTO Doc." prefix from entry context.
	 */
	org_doc_symbol?: string;
	/**
	 * Sales number for publications sold by international organizations.
	 * E.g. "E.80.XVI.3".
	 */
	org_sales_number?: string;
}
