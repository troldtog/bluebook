/**
 * Claude-Biber — R12 types
 *
 * Statutes, rules, model codes, ethics opinions.
 *
 * `StatuteEntry` is on the draft-2 shape: work-intrinsic facts only.
 * Codified-form location and section-amendment history have moved to
 * @Codified / @Superseded / @WillBeCodified / @Treatment.@Amended relation
 * entries (see doc/relational_schema.md and doc/entry_type_schema_draft2.md).
 *
 * `RuleEntry`, `ModelCodeEntry`, `EthicsOpinionEntry` are still v1-shaped
 * pending their own migration pass; `StatuteCitation` (now without
 * `relates_to`) remains here because ModelCodeEntry still uses it.
 */

import type {
	ArchivalLocation,
	Author,
	CrossCuttingFields,
	Date,
	SchemeRef,
	SectionHistory
} from './core_types';

// ---------------------------------------------------------------------------
// R12-only compound types
// ---------------------------------------------------------------------------

export type StatuteCitationType = 'print' | 'session_law' | 'database' | 'pending';

/**
 * One citable location for a statute.  Used by ModelCodeEntry.citations until
 * model codes migrate to the relational shape.  The draft-2 StatuteEntry no
 * longer carries citations directly — codified locations move to @Codified
 * relation edges, and the codification connector lives there too.
 */
export interface StatuteCitation {
	/**
	 * Regnal year(s) as they appear in the official citation.
	 * E.g. "15 & 16 Vict.", "1 & 2 Geo. 6".  Mandatory for UK and common-law
	 * jurisdiction statutes enacted prior to 1963.  Stored verbatim; not
	 * derivable from date field due to accession-anniversary reckoning and
	 * mid-session succession.
	 */
	regnal_year?: string;
	citation_type?: StatuteCitationType;
	reporter: string;
	volume?: string;
	first_page?: string;
	year?: string;
	publisher?: string;
	database_currency?: string;
	law_number?: string;
	enacted_date?: Date;
	effective_date?: Date;
	positive_law?: boolean;
	pending_codification?: boolean;
}

export interface RuleHistory {
	locator: string;
	in_force: boolean;
	/** Mandatory when in_force = false. */
	source?: StatuteCitation;
	/** Mandatory when in_force = false. */
	repeal_year?: string;
}

export type EthicsOpinionType = 'formal' | 'informal';

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

/**
 * Draft-2 shape.  Inlines its cross-cutting field subset rather than extending
 * `CrossCuttingFields` so that fields removed from draft-2 (accessed_via,
 * reported_by, related_authority, database_citations) don't leak in through
 * the v1 superset.  Those flows move to @AccessedVia / @PublishedIn /
 * @PreservedAt relation entries.
 */
export interface StatuteEntry {
	type: 'statute';

	/** Identifier for use with complex pincites; auto-populated from bibkey. */
	id: string;

	/**
	 * Full form of popular or official name.  For tribal codes, never
	 * abbreviated.
	 */
	statute_name?: string;

	/**
	 * Short form (e.g. "BGB", "C. civ.").  When language is non-English,
	 * renderer emits full form [abbreviation] on first use per R20.2.3.
	 */
	statute_abbreviation?: string;

	cite_by_name?: boolean;

	/**
	 * Reference to a section-shaped TextLocator-tier scheme that survives
	 * codification context, so `§ 301(a)` surfaces alongside the codified
	 * locator at U.S.C.  Bare-reference form (a BibKey) is the typical case;
	 * the `{ scheme, survives }` nested form lets a work entry override the
	 * scheme's default survival behavior.
	 */
	pincite_scheme?: SchemeRef;

	// ── Cross-cutting (draft-2 subset) ───────────────────────────────────────

	hereinafter?: string;
	/** Legacy slot; prefer @ArchivedAt relation for new entries. */
	archival?: ArchivalLocation;
	url?: string;
	/**
	 * Mandatory when url is populated.
	 *  - "tool":    archive URL appended in brackets after primary URL.
	 *  - "on_file": saved copy location in parenthetical after URL.
	 */
	archival_method?: 'tool' | 'on_file';
	tribal_citation?: string;
	language?: string;
	name_translation?: string;
	org_doc_symbol?: string;
	org_sales_number?: string;
}

export interface RuleEntry extends CrossCuttingFields {
	type: 'rule';
	ruleset: string;
	rule_histories?: RuleHistory[];
}

export interface ModelCodeEntry extends CrossCuttingFields {
	type: 'modelcode';
	title: string;
	institution: Author;
	/** Mandatory for model codes, principles, standards, guidelines. */
	adoption_year?: Date;
	/** Mandatory for restatements. */
	publication_year?: Date;
	last_amended?: Date;
	/** Taken verbatim from publication. */
	draft_status?: string;
	/** Mandatory when draft_status is populated. */
	draft_year?: Date;
	citations?: StatuteCitation[];
	section_histories?: SectionHistory[];
}

export interface EthicsOpinionEntry extends CrossCuttingFields {
	type: 'ethicsopinion';
	body: string;
	opinion_type: EthicsOpinionType;
	number: string;
	/** Year only. */
	date: Date;
}
