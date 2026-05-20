/**
 * Claude-Biber — R11 types
 *
 * Constitutions: @constitution.
 *
 * Draft-2 shape: work-intrinsic facts only.  Provision history and database
 * access records now live on @Treatment and @AccessedVia relation entries
 * respectively; see doc/relational_schema.md and doc/entry_type_schema_draft2.md.
 */

import type { ArchivalLocation, BibKey, Date } from './core_types';

// ---------------------------------------------------------------------------
// Entry type
// ---------------------------------------------------------------------------

export interface ConstitutionEntry {
	type: 'constitution';

	/** Identifier for use with complex pincites; auto-populated from bibkey. */
	id: string;

	/**
	 * BibKey referencing a `JurisdictionFragment` registry entry.  Renderer
	 * resolves to the fragment's name + abbreviation per T10 / T6 (per
	 * `nongovernmental` below) and appends "Const."  Tribal nations: fragment
	 * carries the full unabbreviated name.
	 */
	jurisdiction: BibKey;

	/** true triggers T6 abbreviation rather than T10; omit for tribal constitutions. */
	nongovernmental?: boolean;

	in_force: boolean;

	/** Mandatory when in_force = false. */
	adoption_year?: Date;

	/** Year a specific provision was adopted or amended. */
	provision_year?: Date;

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

	/**
	 * Tribal Nation's own citation format.  When populated, renders as primary
	 * citation with Bluebook form in square brackets following.
	 */
	tribal_citation?: string;

	/**
	 * ISO 639-1 language code (e.g. "de", "ko", "zh", "fr").  Drives R20.2.3
	 * first-use [abbreviation] expansion, R20.2.2 name_translation bracket, and
	 * T2 jurisdiction-specific rendering overrides.
	 */
	language?: string;

	/**
	 * Bracketed English rendering of a non-English constitution name.
	 * Capitalize per R8; proper nouns transliterated per R20.2.4(b).
	 */
	name_translation?: string;

	/** International-organization document symbol (e.g. U.N. "A/56/PV.1"). */
	org_doc_symbol?: string;

	/** International-organization sales number (e.g. "E.80.XVI.3"). */
	org_sales_number?: string;
}
