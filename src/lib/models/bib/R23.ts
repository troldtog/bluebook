/**
 * Claude-Biber — R23 types
 *
 * Archival: @archival, @courtpaper, @adminproceeding, @tangibleobject, and
 * their R23-only compound types.
 */

import type {
  CrossCuttingFields,
  Author,
  Date3,
  Title,
} from "./core_types";

// ---------------------------------------------------------------------------
// R23-only compound types
// ---------------------------------------------------------------------------

export type CourtTier = "scotus_federal" | "other";

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface ArchivalEntry extends CrossCuttingFields {
  type: "archival";
  author?: Author;
  title?: Title;
  date: Date3;
  prepared_for?: string;
}

export interface CourtPaperEntry extends CrossCuttingFields {
  type: "courtpaper";
  author: Author;
  court_tier: CourtTier;
  docket?: string;
  case_citation?: string;
  law_clerk?: boolean;
  title: string;
  date: Date3;
}

export interface AdminProceedingEntry extends CrossCuttingFields {
  type: "adminproceeding";
  title: string;
  tribunal: string;
  case_number: string;
  date: Date3;
}

export interface TangibleObjectEntry extends CrossCuttingFields {
  type: "tangibleobject";
  title?: Title;
  creator?: string;
  type_label?: string;
  date: Date3;
}
