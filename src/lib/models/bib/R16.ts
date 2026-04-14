/**
 * Claude-Biber — R16 types
 *
 * Periodicals: @article, @magazine, @newspaper.
 * ArticleEntry is also the base extended by DebateEntry (R13).
 */

import type {
  BibKey,
  CrossCuttingFields,
  Author,
  Date,
  Locator,
} from "./core_types";

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface ArticleEntry extends CrossCuttingFields {
  type: "article";
  author?: Author;
  title: string;
  /**
   * Full form of journal name.  Renderer abbreviates per T13 for English
   * sources; language field triggers first-use [abbreviation] expansion for
   * non-English sources per R20.2.3.
   */
  journal: string;
  /**
   * Short form.  When present and language is non-English, renderer emits full
   * form [abbreviation] on first use, abbreviated form thereafter.
   */
  journal_abbreviation?: string;
  /** Year migrates to volume position if absent. */
  volume?: string;
  annual_volume_series?: boolean;
  date: Date;
  page: Locator;
  special_pagination_prefix?: string;
  special_issue_designation?: string;
  student_written?: boolean;
  /** Taken verbatim from publication. */
  designation?: string;
  /** Whether to surface reviewed-work parenthetical is INVOKE. */
  reviewed_work?: BibKey;
  symposium_whole?: boolean;
}

export interface MagazineEntry extends CrossCuttingFields {
  type: "magazine";
  author?: Author;
  title: string;
  magazine: string;
  /** Primary locator. */
  date: Date;
  /** Fallback when date unavailable; paired with issue. */
  volume?: string;
  issue?: string;
  page: Locator;
}

export interface NewspaperEntry extends CrossCuttingFields {
  type: "newspaper";
  author?: Author;
  /** Mandatory unless designation substitutes. */
  title?: string;
  designation?: string;
  newspaper: string;
  place?: string;
  date: Date;
  section?: string;
  /** First page only. */
  page: Locator;
}
