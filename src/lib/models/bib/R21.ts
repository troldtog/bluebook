/**
 * Claude-Biber — R21 types
 *
 * Treaties and International Agreements: @treaty and the TreatyDate compound
 * type exclusively used by it.
 */

import type {
  BibKey,
  CrossCuttingFields,
  Date,
} from "./core_types";

// ---------------------------------------------------------------------------
// R21-only compound types
// ---------------------------------------------------------------------------

/** One dated event in a treaty's signing or ratification history. */
export interface TreatyDate {
  start: Date;
  /** Date range for multiple simultaneous signing dates. */
  end?: Date;
  /**
   * Italicized prefix when not a plain signing date.  E.g. "opened for
   * signature", "ratified", "adopted", "entered into force".  Omit for an
   * ordinary signing date.
   */
  significance?: string;
  /**
   * Flags which entry is the citation date; defaults to first entry if absent.
   * Non-primary entries emitted parenthetically at end of citation in list
   * order.  INVOKE judgment about whether to include non-primary dates is
   * captured by whether the bibliographer populates them.
   */
  primary?: boolean;
}

// ---------------------------------------------------------------------------
// Entry type
// ---------------------------------------------------------------------------

export interface TreatyEntry extends CrossCuttingFields {
  type: "treaty";
  /**
   * Organization name when extrinsic to the agreement name.  Omit when the
   * organization name is embedded in the agreement's official title.
   */
  organization?: string;
  /**
   * Full official English-language name.  Form designation first (Agreement,
   * Convention, Protocol, Treaty, etc.).
   */
  name: string;
  /**
   * Bilateral only; absent for multilateral.  Full unabbreviated names stored.
   * Renderer sorts alphabetically, abbreviates per T10, joins with hyphens.
   * Tribal nation names never abbreviated.
   */
  parties?: string[];
  dates: TreatyDate[];
  /**
   * References to existing entry types: @service for U.S.T., U.N.T.S.,
   * L.N.T.S. etc.; @report for Senate Treaty/Exec Docs; @magazine or @article
   * for periodicals; @book or @online for unofficial sources.  Renderer applies
   * T4 preference ordering.
   */
  sources: BibKey[];
}
