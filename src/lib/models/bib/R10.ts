/**
 * Claude-Biber — R10 types
 *
 * Cases: @case, @courtfiling, and the compound types exclusively used by them.
 */

import type {
  BibKey,
  CrossCuttingFields,
  Author,
  Date,
  ReporterCitation,
} from "./core_types";

// ---------------------------------------------------------------------------
// R10-only compound types
// ---------------------------------------------------------------------------

export type PartyType = "business_firm" | "surname_abbreviated" | "union";

export interface Party {
  /** As it appears in the reporter. */
  full_name: string;
  given_names?: string;
  surname?: string;
  surname_first?: boolean;
  party_type?: PartyType;
  retain_firm_designation?: boolean;
  relator?: Party;
}

export type ProceedingType = "adversarial" | "special_agreement" | "advisory";

export interface Parties {
  /** As they appear in reporter; normalized at render time. */
  procedures?: string[];
  first_party: Party;
  second_party?: Party;
  first_party_role?: string;
  second_party_role?: string;
  /**
   * Omit for standard domestic adversarial cases where "v." is the universal
   * default.  Renderer derives party separator from this value:
   * adversarial → "v.", special_agreement → "/", advisory → no parties listed.
   */
  proceeding_type?: ProceedingType;
}

export type AlternativeNameMode =
  | "known_as"
  | "better_known_as"
  | "also_known_as"
  | "mandamus"
  | "disposition";

export interface AlternativeName {
  name: string;
  mode: AlternativeNameMode;
  /** Meaningful only when mode = "better_known_as". */
  parenthetical?: boolean;
}

export type OpinionType =
  | "majority"
  | "plurality"
  | "concurrence"
  | "concurrence_in_judgment"
  | "dissent"
  | "per_curiam"
  | "seriatim"
  | "in_chambers";

/** Embedded within CaseEntry.opinions. Not independently entered in bib file. */
export interface Opinion {
  author?: Author;
  opinion_type: OpinionType;
}

export type PublicationStatus = "unpublished_table" | "no_opinion";

export type EnslavedPartyStatus =
  | "enslaved_party"
  | "enslaved_person_at_issue"
  | "other";

export interface CaseDisposition {
  type: string;
  date: Date;
}

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface CaseEntry extends CrossCuttingFields {
  type: "case";
  parties?: Parties;
  alternative_name?: AlternativeName;
  /**
   * Official case name as it appears on the first page of the report.  Used
   * for international courts where the case name differs from the party-derived
   * name.  Articles ("the") and "Case" omitted.  Country names stored in full,
   * no T10 abbreviation.
   */
  formal_name?: string;
  /**
   * Short form of non-English court name (e.g. "BGH").  language field
   * triggers first-use expansion per R20.2.3.
   */
  court_abbreviation?: string;
  /**
   * English rendering of non-English court name.  Rendered in brackets after
   * abbreviation per R20.3.2(a).
   */
  court_translation?: string;
  reporters: ReporterCitation[];
  /** Mandatory when not inferable from reporter. */
  court?: string;
  date: Date;
  docket?: string;
  bankruptcy_parent?: BibKey;
  opinions?: Opinion[];
  en_banc?: boolean;
  vote_count?: string;
  publication_status?: PublicationStatus;
  enslaved_party_status?: EnslavedPartyStatus;
  /** Mandatory when enslaved_party_status = "other". */
  enslaved_party_description?: string;
  /** Surname only; rendered "(Surname, Arb.)". */
  arbitrator?: string;
  disposition?: CaseDisposition;
}

export interface CourtFilingEntry extends CrossCuttingFields {
  type: "courtfiling";
  title?: string;
  /** One of case_key or reporters must be present. */
  case_key?: BibKey;
  filing_date?: Date;
  court_doc_number?: string;
  reporters?: ReporterCitation[];
}
