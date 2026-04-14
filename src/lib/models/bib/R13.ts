/**
 * Claude-Biber — R13 types
 *
 * Legislative materials: @bill, @hearing, @report, @committeeprint,
 * @congressionaljournal, @debate, and their R13-only compound types.
 *
 * Note: DebateEntry extends ArticleEntry (R16).
 */

import type {
  BibKey,
  CrossCuttingFields,
  Author,
  Date,
} from "./core_types";
import type { ArticleEntry } from "./R16";

// ---------------------------------------------------------------------------
// R13-only compound types
// ---------------------------------------------------------------------------

/**
 * Records one version of a bill.  Claude-Biber registers synthetic cite keys
 * of the form `parent-key--version-id` at document-parse time.  Using a
 * versioned cite key unconditionally triggers the version parenthetical; the
 * bare parent key produces no parenthetical.
 */
export interface BillVersion {
  /** Safe characters only; e.g. "introduced", "committee", "senate-passed". */
  id: string;
  date: Date;
  /** Abbreviated per T6, T9, T10. */
  stage: string;
}

export type BillLevel =
  | "federal"
  | "state"
  | "tribal"
  | "municipal"
  | "territorial"
  | "international";

export type LegislatureType = "ordinal" | "year_based" | "named";

export type HearingLevel = "federal" | "state";

export type ReportDocType =
  | "house_report"
  | "senate_report"
  | "house_document"
  | "senate_document"
  | "house_misc_document"
  | "senate_exec_document"
  | "senate_treaty_document"
  | "state_report"
  | "state_document";

export type ReportLevel = "federal" | "state";

export type CongressionalChamber = "house" | "senate";

export type DebateLevel = "federal" | "state" | "international";

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

/**
 * Bills, resolutions, ordinances, and similar legislative instruments.
 * @tribalresolution is an alias — see index.ts.
 */
export interface BillEntry extends CrossCuttingFields {
  type: "bill";
  /** Type label as it appears in source. E.g. "H.R.", "Res.", "Ord." */
  doc_type: string;
  name?: string;
  number: string;
  level: BillLevel;
  /** Mandatory when level = "federal". */
  congress?: string;
  /** Mandatory when level = "state", "territorial", or "municipal". */
  legislature_type?: LegislatureType;
  /** Mandatory when legislature_type = "ordinal" or "named". */
  legislature?: string;
  session?: string;
  /**
   * Mandatory when level = "state", "territorial", "municipal", or "tribal".
   */
  jurisdiction?: string;
  date: Date;
  enacted?: boolean;
  /** false triggers "(no longer in force)" parenthetical. */
  in_force?: boolean;
  versions?: BillVersion[];
  parallel_citations?: BibKey[];
}

export interface HearingEntry extends CrossCuttingFields {
  type: "hearing";
  title: string;
  bills?: BibKey[];
  subcommittee?: string;
  committee: string;
  level: HearingLevel;
  congress?: string;
  legislature_type?: "ordinal" | "year_based";
  legislature?: string;
  session?: string;
  jurisdiction?: string;
  date: Date;
}

export interface ReportEntry extends CrossCuttingFields {
  type: "report";
  doc_type: ReportDocType;
  conference?: boolean;
  /** When present, author is mandatory. */
  title?: string;
  /** Mandatory when title is present. */
  author?: Author;
  number: string;
  level: ReportLevel;
  congress?: string;
  /** Mandatory when level = "state". */
  legislative_body?: string;
  legislature_type?: "ordinal" | "year_based";
  legislature?: string;
  session?: string;
  jurisdiction?: string;
  date: Date;
}

export interface CommitteePrintEntry extends CrossCuttingFields {
  type: "committeeprint";
  author: Author;
  /** Placed after author name with comma. */
  congress: string;
  title: string;
  date: Date;
  /** Default "Comm. Print"; year appended by renderer. */
  designation?: string;
}

export interface CongressionalJournalEntry extends CrossCuttingFields {
  type: "congressionaljournal";
  chamber: CongressionalChamber;
  congress: string;
  /** Ordinal; e.g. "1st", "2d", "3d". */
  session: string;
  date: Date;
}

export interface DebateEntry extends Omit<ArticleEntry, "type"> {
  type: "debate";
  daily?: boolean;
  /** Mandatory when daily = true. */
  issue_date?: Date;
  /** When present, replaces volume. */
  congress?: string;
  /** Mandatory when congress is present. */
  session?: string;
  level: DebateLevel;
  /** Mandatory when level = "state". */
  jurisdiction?: string;
}
