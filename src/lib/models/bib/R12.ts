/**
 * Claude-Biber — R12 types
 *
 * Statutes: @statute, @rule, @modelcode, @ethicsopinion, and the compound
 * types exclusively used by them.
 */

import type {
  CrossCuttingFields,
  Author,
  Date,
  SectionHistory,
} from "./core_types";

// ---------------------------------------------------------------------------
// R12-only compound types
// ---------------------------------------------------------------------------

export type StatuteCitationType = "print" | "session_law" | "database" | "pending";

export type StatuteRelation =
  | "to_be_codified_at"
  | "codified_as_amended_at"
  | "codified_with_differences_at"
  | "scattered_at";

export interface StatuteCitationRelatesTo {
  target_key: string;
  relation: StatuteRelation;
  /** Mandatory when relation = "scattered_at". */
  scattered_location?: string;
}

/**
 * One citable location for a statute.  Two objects with no relates_to are
 * parallel citations; the absence of relates_to is semantically significant.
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
  relates_to?: StatuteCitationRelatesTo;
}

export interface RuleHistory {
  locator: string;
  in_force: boolean;
  /** Mandatory when in_force = false. */
  source?: StatuteCitation;
  /** Mandatory when in_force = false. */
  repeal_year?: string;
}

export type EthicsOpinionType = "formal" | "informal";

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface StatuteEntry extends CrossCuttingFields {
  type: "statute";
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
  citations: StatuteCitation[];
  section_histories?: SectionHistory[];
}

export interface RuleEntry extends CrossCuttingFields {
  type: "rule";
  ruleset: string;
  rule_histories?: RuleHistory[];
}

export interface ModelCodeEntry extends CrossCuttingFields {
  type: "modelcode";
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
  type: "ethicsopinion";
  body: string;
  opinion_type: EthicsOpinionType;
  number: string;
  /** Year only. */
  date: Date;
}
