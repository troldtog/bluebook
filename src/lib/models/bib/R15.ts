/**
 * Claude-Biber — R15 types
 *
 * Books: @book, @incollection, @religioustext, and their R15-only compound
 * types.
 */

import type {
  BibKey,
  CrossCuttingFields,
  Author,
  Date,
  Locator,
} from "./core_types";

// ---------------------------------------------------------------------------
// R15-only compound types
// ---------------------------------------------------------------------------

export interface Series {
  title: string;
  number?: string;
  /** Mandatory when series issuer differs from author. */
  issuer?: string;
}

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface BookEntry extends CrossCuttingFields {
  type: "book";
  /**
   * Mandatory unless editor or translator present.  When all three absent,
   * publisher becomes mandatory.
   */
  author?: Author;
  editor?: Author;
  translator?: Author;
  /**
   * Mandatory when author, editor, and translator all absent; otherwise
   * optional except when edition is by a different publisher.
   */
  publisher?: string;
  title: string;
  subtitle?: string;
  date: Date;
  /** Publisher's own terminology per T14. */
  edition?: string;
  /** Sub-edition identifier per R15.4(a)(i). */
  printing?: string;
  volume?: string;
  /**
   * true when publication restarts volume numbering each year; triggers
   * bracketed year before volume number ([year] vol).
   */
  annual_volume_series?: boolean;
  series?: Series;
  /**
   * When edition is by different publisher and work is not regularly updated;
   * BIB judgment.
   */
  original_date?: Date;
  /** Pre-1900 works only; "n.p." if unavailable. */
  place?: string;
}

export interface InCollectionEntry extends CrossCuttingFields {
  type: "incollection";
  piece_author: Author;
  piece_title: string;
  /** true when piece_author = host author/editor. */
  same_author?: boolean;
  host_key: BibKey;
  piece_pages?: Locator;
}

export interface ReligiousTextEntry extends CrossCuttingFields {
  type: "religioustext";
  /** E.g. "Bible", "Quran", "Book of Mormon". */
  title: string;
}
