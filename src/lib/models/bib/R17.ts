/**
 * Claude-Biber — R17 types
 *
 * Unpublished materials: @manuscript, @correspondence, @pressrelease,
 * @interview, @speech, @workingpaper, and their R17-only compound types.
 * @regulatorycomment is an alias for @correspondence — see index.ts.
 */

import type {
  CrossCuttingFields,
  Author,
  Date,
  Title,
} from "./core_types";

// ---------------------------------------------------------------------------
// R17-only compound types
// ---------------------------------------------------------------------------

export type ManuscriptDoctype =
  | "manuscript"
  | "unpublished_comment"
  | "unpublished_note"
  | "phd_dissertation"
  | "jsd_dissertation"
  | "ba_thesis"
  | "llm_thesis";

export type CorrespondenceDoctype = "letter" | "memo" | "email" | "listserv";

export type InterviewType = "in_person" | "telephone";

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface ManuscriptEntry extends CrossCuttingFields {
  type: "manuscript";
  author?: Author;
  title?: Title;
  doctype: ManuscriptDoctype;
  /** Mandatory for dissertations and theses. */
  institution?: string;
  date?: Date;
  location?: string;
}

/**
 * Covers letters, memoranda, personal emails, listserv postings, and
 * regulatory comment letters.  @regulatorycomment is an alias that resolves to
 * this type — see index.ts.
 */
export interface CorrespondenceEntry extends CrossCuttingFields {
  type: "correspondence";
  doctype: CorrespondenceDoctype;
  /**
   * For letter doctype, renders in place of or preceding "Letter from..."
   * phrase.
   */
  title?: string;
  from_party: Author;
  /** Omit silently when no addressee. */
  to_party?: Author;
  date: Date;
  /**
   * Mandatory when doctype = "listserv"; optional when doctype = "email".
   */
  sender_email?: string;
  /** Mandatory when doctype = "listserv". */
  listserv_address?: string;
  location?: string;
}

export interface PressReleaseEntry extends CrossCuttingFields {
  type: "pressrelease";
  institution: Author;
  title?: string;
  date: Date;
  location?: string;
}

export interface InterviewEntry extends CrossCuttingFields {
  type: "interview";
  interviewee: Author;
  interview_type: InterviewType;
  /** Mandatory when interview_type = "in_person". */
  location?: string;
  /** Mandatory when author did not conduct the interview. */
  interviewer?: Author;
  date: Date;
}

export interface SpeechEntry extends CrossCuttingFields {
  type: "speech";
  author: Author;
  /**
   * Descriptive fallback required when absent; omission not permitted.
   */
  title?: string;
  event?: string;
  date: Date;
  published: boolean;
}

export interface WorkingPaperEntry extends CrossCuttingFields {
  type: "workingpaper";
  author: Author;
  title: string;
  /** Abbreviated per R15.1(e). */
  organization: string;
  /** Absence triggers R17.2.1 fallback format. */
  number?: string;
  /** Year only. */
  date: Date;
}
