/**
 * Claude-Biber — R14 types
 *
 * Administrative and executive materials: @regulation, @regulatorypetition,
 * @admincase, and their R14-only compound types.
 */

import type {
  CrossCuttingFields,
  Author,
  Date,
  ReporterCitation,
} from "./core_types";

// ---------------------------------------------------------------------------
// R14-only compound types
// ---------------------------------------------------------------------------

export type RegulationCitationType = "cfr" | "fed_reg" | "database" | "pending";

export interface RegulationCitationRelatesTo {
  target_key: string;
  relation: "to_be_codified_at";
}

/**
 * One citable location for a regulation.  Two objects with no relates_to are
 * parallel citations; the absence of relates_to is semantically significant.
 */
export interface RegulationCitation {
  citation_type?: RegulationCitationType;
  /** Mandatory when citation_type = "cfr" or "pending". */
  title_number?: string;
  /** Mandatory when citation_type = "cfr". */
  year?: string;
  /** Mandatory when citation_type = "fed_reg". */
  volume?: string;
  /** Mandatory when citation_type = "fed_reg". */
  first_page?: string;
  /** Mandatory when citation_type = "fed_reg"; full date precision. */
  date?: Date;
  /**
   * Rulemaking stage as characterized by the Federal Register; stored
   * verbatim. E.g. "proposed", "interim final".
   */
  status?: string;
  database_currency?: string;
  relates_to?: RegulationCitationRelatesTo;
}

export type AdminCaseNameType = "party" | "subject_matter";

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface RegulationEntry extends CrossCuttingFields {
  type: "regulation";
  name?: string;
  issuing_body?: string;
  citations: RegulationCitation[];
}

export interface RegulatoryPetitionEntry extends CrossCuttingFields {
  type: "regulatorypetition";
  title: string;
  agency: string;
  /** Filing date. */
  date: Date;
  url: string;
}

export interface AdminCaseEntry extends CrossCuttingFields {
  type: "admincase";
  name_type: AdminCaseNameType;
  /** Mandatory when name_type = "party". */
  party_name?: string;
  /** Mandatory when name_type = "subject_matter". */
  title?: string;
  agency?: string;
  adjudicatory_body?: string;
  /** Surname only; rendered "(Surname, Arb.)". */
  arbitrator?: string;
  case_number?: string;
  publication_number?: string;
  jurisdiction?: string;
  reporters: ReporterCitation[];
  date: Date;
}
