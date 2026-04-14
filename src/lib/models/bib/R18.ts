/**
 * Claude-Biber — R18 types
 *
 * Online and media: @online, @film, @tvseries, @onlinevideo, @audio, @image,
 * @emoji, @socialmediapost, @hardware, @software, and their R18-only compound
 * types.
 */

import type {
  BibKey,
  CrossCuttingFields,
  Author,
  Date,
  Title,
} from "./core_types";

// ---------------------------------------------------------------------------
// R18-only compound types
// ---------------------------------------------------------------------------

export type TVMedium = "streaming" | "broadcast" | "physical";

export type AudioSubtype = "track" | "single" | "episodic";

export type SourceRelationship = "standalone" | "in_work" | "reprint";

export type SocialMediaContentType = "text" | "image" | "video";

export type SocialMediaPostType = "post" | "profile" | "repost" | "federated";

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

export interface OnlineEntry extends CrossCuttingFields {
  type: "online";
  author?: Author;
  site_title: string;
  subdivision_title?: string;
  title?: Title;
  date?: Date;
  url: string;
}

export interface FilmEntry extends CrossCuttingFields {
  type: "film";
  title: string;
  commercial: boolean;
  /** Mandatory when commercial = false. */
  creator?: Author;
  production_entity?: string;
  medium: string;
  date: Date;
}

export interface TVSeriesEntry extends CrossCuttingFields {
  type: "tvseries";
  title: string;
  episode_title?: string;
  medium: TVMedium;
  distributor: string;
  date: Date;
}

export interface OnlineVideoEntry extends CrossCuttingFields {
  type: "onlinevideo";
  creator: Author;
  title: string;
  platform: string;
  date: Date;
  live: boolean;
  /** Meaningful when live = true. */
  commercial?: boolean;
  /** Mandatory when live = false; absent when live = true. */
  url?: string;
}

export interface AudioEntry extends CrossCuttingFields {
  type: "audio";
  /** Mandatory when published = true. */
  creator?: Author;
  /** Mandatory when published = false. */
  nature?: string;
  track_title: string;
  album_title?: string;
  label?: string;
  medium: string;
  commercial: boolean;
  subtype: AudioSubtype;
  /** Mandatory when subtype = "episodic". */
  series_title?: string;
  date?: Date;
  published: boolean;
}

export interface ImageEntry extends CrossCuttingFields {
  type: "image";
  /** BIB relevance judgment. */
  author?: Author;
  title?: Title;
  type_label: string;
  date?: Date;
  source_relationship: SourceRelationship;
  /** Mandatory when source_relationship = "in_work". */
  host_key?: BibKey;
  /** Mandatory when source_relationship = "reprint". */
  reprint_publisher?: string;
  /** Mandatory when source_relationship = "reprint". */
  reprint_date?: Date;
}

export interface EmojiEntry extends CrossCuttingFields {
  type: "emoji";
  unicode: string;
  official_name: string;
  variation?: string;
  omitted?: boolean;
}

export interface SocialMediaPostEntry extends CrossCuttingFields {
  type: "socialmediapost";
  proper_name?: string;
  handle: string;
  platform: string;
  content_type: SocialMediaContentType;
  title?: Title;
  date: Date;
  url: string;
  post_type: SocialMediaPostType;
  /** Mandatory when post_type = "repost". */
  repost_from_name?: string;
  /** Mandatory when post_type = "repost". */
  repost_from_handle?: string;
  /** Federated instance handling. */
  instance?: string;
}

export interface HardwareEntry extends CrossCuttingFields {
  type: "hardware";
  manufacturer: string;
  model_name: string;
  model_number?: string;
  sku?: string;
}

export interface SoftwareEntry extends CrossCuttingFields {
  type: "software";
  developer?: string;
  name: string;
  version?: string;
  platform?: string;
}
