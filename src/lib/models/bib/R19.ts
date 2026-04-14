/**
 * Claude-Biber — R19 types
 *
 * Services: @service.
 */

import type {
  BibKey,
  CrossCuttingFields,
  Date,
} from "./core_types";

// ---------------------------------------------------------------------------
// Entry type
// ---------------------------------------------------------------------------

/**
 * Looseleaf and bound services.  Cases reported in services use @case with a
 * service reporter in the ReporterCitation list — no separate entry type
 * needed for service-reported cases.
 *
 * Publisher abbreviation is part of the reporter string per T15 (fall back to
 * R15.1(e)); stored including the publisher parenthetical (e.g.
 * "Bankr. L. Rep. (CCH)").  Publisher is mandatory on all service citations.
 *
 * U.S.C.C.A.N. citations use @service as an inline AccessedVia.host entry —
 * no standalone entry type needed.
 */
export interface ServiceEntry extends CrossCuttingFields {
  type: "service";
  /**
   * Volume number or date-range volume designation.  Renderer wraps in
   * brackets when value contains words or a year per R3.1(a).
   */
  volume?: string;
  /**
   * Abbreviated title + publisher parenthetical.  Publisher is mandatory —
   * always include publisher parenthetical.
   */
  reporter: string;
  /** Reference to @service entry for the bound form. */
  bound_form?: BibKey;
  /** Rendered as "No. N" preceding the pincite at invocation time. */
  report_number?: string;
  date: Date;
  /**
   * true when reporter volumes each contain only one case.  Renderer
   * suppresses first_page and uses "at" directly for all pincites.
   */
  single_case_volumes?: boolean;
}
