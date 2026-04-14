/**
 * Claude-Biber BibLaTeX Entry Type Definitions
 *
 * Generated from entry_type_schema.md.
 *
 * MANDATORY fields are required in TypeScript.
 * OPTIONAL and COND fields are optional (?); JSDoc explains conditions.
 * INVOKE fields are not stored in bib entries and do not appear here.
 * bib_key is a string referencing another entry by its cite key.
 */

// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------

/** A cite key referencing another bib entry. */
type BibKey = string;

// ---------------------------------------------------------------------------
// Cross-cutting field interfaces
// ---------------------------------------------------------------------------

/**
 * Fields available on all entry types.
 */
interface CrossCuttingFields {
  hereinafter?: string;
  archival?: ArchivalLocation;
  url?: string;
  /**
   * Mandatory when url is populated.
   * - "tool": archive URL appended in brackets after primary URL
   * - "on_file": saved copy location in parenthetical after URL
   */
  archival_method?: "tool" | "on_file";
  accessed_via?: AccessedVia[];
  related_authority?: RelatedAuthority[];
  /**
   * Location infrastructure through which this source is accessible.
   * Parallel to accessed_via but for compilation hosts without
   * independent citational identity. See ReportedBy.
   */
  reported_by?: ReportedBy[];
  database_citations?: DatabaseCitation[];
  /** R15 and R16 types only. */
  forthcoming?: boolean;
  /**
   * Tribal Nation's own citation format. When populated, renders as primary
   * citation with Bluebook form in square brackets following.
   */
  tribal_citation?: string;
  /**
   * ISO 639-1 language code (e.g. "de", "ko", "zh", "fr"). When absent,
   * English is assumed. Drives first-use [abbreviation] expansion per
   * R20.2.3, name_translation bracket per R20.2.2, transliteration rules
   * per R20.2.4, and T2 jurisdiction-specific rendering overrides.
   * Orthogonal to Jurisdiction — a Canadian case may be in French while
   * jurisdiction remains "Can."
   */
  language?: string;
  /**
   * Bracketed English rendering of a non-English title or name. Rendered in
   * brackets after primary name in same typeface. Capitalize per R8. Proper
   * nouns within the translation are transliterated rather than translated
   * (R20.2.4(b)). Personal names reflect original-language name order.
   */
  name_translation?: string;
  /**
   * Official document symbol issued by an international organization.
   * E.g. U.N. "A/56/PV.1", League of Nations "C.216M.85 1927 II",
   * WTO "WT/DS152/R". Renderer derives the "U.N. Doc." / "WTO Doc."
   * prefix from entry context.
   */
  org_doc_symbol?: string;
  /**
   * Sales number for publications sold by international organizations.
   * E.g. "E.80.XVI.3".
   */
  org_sales_number?: string;
}

// ---------------------------------------------------------------------------
// Compound types
// ---------------------------------------------------------------------------

interface Institution {
  /**
   * Ordered smallest-to-largest. Renderer emits smallest + overall body,
   * omitting intermediate levels.
   */
  subdivisions: string[];
  /**
   * Bibliographer-specified short form. Renderer emits full name
   * [abbreviation] on first use, abbreviation alone thereafter. When absent,
   * renderer derives from T3/T9 or R15.1(e).
   */
  abbreviation?: string;
}

type PenNameMode = "obvious" | "superseded" | "primary";
type AttributionConfidence = "contested" | "attributed";

interface Individual {
  /** As it appears on the publication. */
  full_name: string;
  /** Jr., III etc. Comma-prefixed only if the author uses one. */
  suffix?: string;
  pen_name?: string;
  /** Mandatory when pen_name is populated. */
  pen_name_mode?: PenNameMode;
  /**
   * Specific Tribal Nation(s) in author's preferred terminology.
   * Output once per document, not per cite.
   */
  tribal_affil?: string;
  /**
   * Include when explanatory of document's subject matter or the party's
   * relationship to it.
   */
  role_title?: string;
  /** Same criterion as role_title. */
  role_institution?: string;
  /** Omit when authorship is unambiguous. */
  attribution_confidence?: AttributionConfidence;
}

interface Relation {
  from_party: Individual;
  /** Taken verbatim from the title page. */
  connector: string;
  to_party: Individual;
}

/**
 * Author struct. parties accepts either a list of Individual entries
 * (coequal authorship) or a single Relation (non-coequal authorship).
 * institution + parties: Individual[] is valid for "individuals credited
 * on behalf of an institution."
 */
interface Author {
  parties?: Individual[] | Relation;
  institution?: Institution;
  /** Force et al. even when ≤3 authors. */
  et_al_override?: boolean;
}

interface Title {
  text: string;
  /**
   * true = title taken from title bar/page heading, formatted per entry
   * type's typeface rule. false = bibliographer-composed, always roman.
   */
  real: boolean;
  /** Include only if particularly relevant. */
  subtitle?: string;
}

interface Date {
  /** ISO 8601: year only, year-month, or full date as precision warrants. */
  value: string;
  /**
   * 24-hour format with time zone designation. Mandatory for listserv and
   * social media comments; recommended for online sources.
   */
  timestamp?: string;
}

type DateCertainty = "certain" | "approximate" | "unavailable";

interface Date3 {
  /** ISO 8601. Omit when certainty = "unavailable". */
  value?: string;
  certainty: DateCertainty;
}

interface TreatyDate {
  start: Date;
  /** Date range for multiple simultaneous signing dates. */
  end?: Date;
  /**
   * Italicized prefix when not a plain signing date. E.g. "opened for
   * signature", "ratified", "adopted", "entered into force". Omit for
   * ordinary signing date.
   */
  significance?: string;
  /**
   * Flags which entry is the citation date; defaults to first entry if
   * absent. Non-primary entries emitted parenthetically at end of citation.
   */
  primary?: boolean;
}

type LocatorScheme =
  | "page"
  | "section"
  | "paragraph"
  | "act_scene_line"
  | "chapter_verse"
  | "line_number"
  | "following_p"
  | "timestamp"
  | "manuscript_at"
  | "star_page"
  | "part"
  | "named_section";

interface Locator {
  /** Raw locator string; format depends on scheme. */
  value: string;
  scheme?: LocatorScheme;
}

export type ReportedByConnector = 
  | "in"
  | "reprinted_in"
  | "reprinted_by"
  | "other";

type AccessedViaConnector =
  | "in"
  | "reprinted_in"
  | "as_reprinted_in"
  | "reprinted_by"
  | "translated_in"
  | "emulated"
  | "other";
/**
 * A primary source accessible through a secondary work with independent
 * scholarly identity. The host is being cited, in a secondary sense, as
 * a work in its own right.
 *
 * The host participates fully in the cite graph: short-form eligible and
 * ToA-included. This is what distinguishes AccessedVia from ReportedBy —
 * not the connector type, and not the Bluebook's reporter/service taxonomy,
 * but whether the host has citational identity independent of the primary
 * source. Holmes in Collected Legal Papers, a statute translated in a
 * journal article, software emulated by DOSBox: all AccessedVia.
 *
 * list<AccessedVia> rendered sequentially with "and in" connector;
 * ordering bibliographer-specified.
 */
interface AccessedVia {
  connector: AccessedViaConnector;
  /** Mandatory when connector = "other". */
  connector_phrase?: string;
  /** Mandatory when connector = "emulated". */
  platform?: string;
  /**
   * First page of the cited material within the host — the "1448" in
   * "reprinted in 1990 U.S.C.C.A.N. 1448, 1451". BIB-level: an
   * invariant property of the relationship between this source and
   * this host. The invocation-time pincite into the host (1451) is
   * tracked in the sidecar alongside the primary pincite and is
   * not stored here.
   */
  reprint_first_page?: Locator;
  /**
   * Always a keyed entry. Every host in an AccessedVia relationship
   * has independent scholarly identity and therefore deserves a cite
   * key. The ergonomic cost of creating the entry is absorbed by
   * Claude-Biber's bib-enrichment questioning loop.
   */
  host: BibKey;
}

/**
 * A primary source that appears in location infrastructure: reporters,
 * services, databases, looseleaf compilations. The host's function is
 * location and indexing rather than independent scholarly identity, and
 * it does not acquire citational identity from appearing here.
 *
 * ReportedBy hosts participate in source-preference reasoning at
 * invocation time — there are context-governed preferences among
 * competing location sources — but are NOT short-form eligible and
 * NOT ToA-included.
 *
 * ReportedBy is the general analogue of ReporterCitation. Both record
 * that a primary source appears in location infrastructure rather than
 * a citable scholarly work; both are excluded from short-form
 * eligibility and ToA. ReporterCitation exists as a separate type
 * because cases generate metadata that attaches specifically to the
 * reporter relationship — court identification, unpublished flags,
 * early series parentheticals, issue_date/agency parenthetical
 * integration — and does not generalize to other primary source types.
 *
 * The discriminator between ReportedBy and ReporterCitation is whether
 * this case-specific metadata attaches, NOT the Bluebook's own
 * reporter/service taxonomy, which is incoherent at the boundary.
 * R10.3 defines a reporter as a bound publication that prints only
 * cases — a definition that services such as Bankr. L. Rep. and
 * Federal Rules Service satisfy, making the reporter/service
 * distinction one of publishing history rather than structure.
 * A case in Bankr. L. Rep. receives ReporterCitation treatment;
 * a House Report in U.S.C.C.A.N. receives ReportedBy. The same
 * @service entry may appear as the reporter string in ReporterCitation
 * for a case and as the reporter BibKey in ReportedBy for a
 * legislative document.
 */
interface ReportedBy {
  reporter_connector?: ReportedByConnector;
  /** Mandatory when connector = "other". */
  reporter_connector_phrase?: string;
  /** Mandatory when connector = "emulated". */

  /**
   * The compilation, service, or database. Any entry type may appear
   * here when functioning as location infrastructure. Not short-form
   * eligible; not ToA-included.
   */
  reporter: BibKey;
  /**
   * First page of the primary source's material within the compilation
   * — the "1448" in "1990 U.S.C.C.A.N. 1448, 1451". BIB-level.
   * Invocation-time pincite (1451) tracked in sidecar.
   */
  reprint_first_page?: Locator;
}

/**
 * An authority related to the primary source by intellectual or legal
 * relationship. Appears after any explanatory parenthetical per
 * R1.5(b) ordering.
 *
 * authority is BibKey only. The inline fallback is removed for two
 * compounding reasons:
 *
 * First, discoverability: inline entries have no key and are only
 * findable by recursive traversal of the bib graph, complicating
 * ToA construction, short-form chain resolution, and bib-enrichment.
 *
 * Second, and more pressingly, invocation-conditionality: a related
 * authority is frequently relevant only when the primary source is
 * cited for a specific proposition. Case B overrules Case A on point
 * X but not point Y. Whether to surface the RelatedAuthority at a
 * given invocation is a sidecar judgment requiring Case B to have an
 * identity the sidecar can reason against. An inline entry has no
 * such identity. Every authority worth recording in a RelatedAuthority
 * is worth a bib entry.
 */
interface RelatedAuthority {
  /**
   * Italicized connector phrase. Open list; conventional values
   * include "noted in", "construed in", "rev'd", "aff'd",
   * "cert. denied", "overruled by", "amended by", "repealed by",
   * "enacting", etc.
   */
  connector: string;
  authority: BibKey;
  /** Chained relationship. */
  related_authority?: RelatedAuthority;
}


type ReporterCitationType = "print" | "public_domain" | "database" | "fed_reg";

interface OriginalSeries {
  reporter: string;
  volume: string;
}

interface ReporterCitation {
  /**
   * Full form of reporter name. Renderer abbreviates per T1–T3 for English
   * sources. For non-English sources, language field triggers first-use
   * [abbreviation] expansion per R20.2.3.
   */
  reporter: string;
  /**
   * Short form override. When present and language is non-English, renderer
   * emits full form [abbreviation] on first use, abbreviated form thereafter.
   */
  reporter_abbreviation?: string;
  volume?: string;
  /**
   * First page, paragraph number, database identifier, or "No. N" form for
   * pre-publication admin citations.
   */
  first_page: string;
  /** Omit for standard print reporter. */
  citation_type?: ReporterCitationType;
  /**
   * Mandatory when citation_type = "public_domain". The court-assigned
   * namespace. E.g. "IL", "ECLI:EU:C", "App. No.", "ICSID Case No."
   */
  court_identifier?: string;
  /**
   * Mandatory when citation_type = "public_domain". The identifier value
   * within the court's namespace.
   */
  case_identifier?: string;
  /** Public domain "U" suffix flag; retain for state cases. */
  unpublished?: boolean;
  /** Early reporters requiring editor-named parenthetical, e.g. "8 Wheat." */
  original_series?: OriginalSeries;
  /** When not inferrable from identifier. */
  database_name?: string;
  /** For cases without unique database identifiers. */
  collection_path?: string;
  /**
   * Specific date of Federal Register issue or official release; full date
   * precision. Appears in parenthetical alongside @admincase.agency.
   */
  issue_date?: Date;
  /**
   * Regnal year(s) as they appear in the official citation. E.g.
   * "15 & 16 Vict.", "1 & 2 Geo. 6". Mandatory for UK and common-law
   * jurisdiction statutes enacted prior to 1963. Not derivable from date
   * field due to accession-anniversary reckoning and mid-session succession.
   */
  regnal_year?: string;
}

type PartyType = "business_firm" | "surname_abbreviated" | "union";

interface Party {
  /** As it appears in the reporter. */
  full_name: string;
  given_names?: string;
  surname?: string;
  surname_first?: boolean;
  party_type?: PartyType;
  retain_firm_designation?: boolean;
  relator?: Party;
}

type ProceedingType = "adversarial" | "special_agreement" | "advisory";

interface Parties {
  /** As they appear in reporter; normalized at render time. */
  procedures?: string[];
  first_party: Party;
  second_party?: Party;
  first_party_role?: string;
  second_party_role?: string;
  /**
   * Omit for standard domestic adversarial cases where "v." is the
   * universal default. Renderer derives party separator from this value.
   */
  proceeding_type?: ProceedingType;
}

type LegalTradition = "common_law" | "civil_law" | "mixed" | "religious";

interface Jurisdiction {
  /**
   * Full country or jurisdiction name in English. E.g. "Germany", "Canada",
   * "European Union". Serves as T2 renderer lookup key; renderer abbreviates
   * per T10 for output.
   */
  name: string;
  /**
   * Override abbreviated form when T10 result is unsatisfactory. When
   * absent, renderer derives from T10.
   */
  abbreviation?: string;
  /**
   * Not derivable from T10 or T2. Bibliographer populates for non-U.S.
   * sources. Drives common law vs. civil law rendering fork (R20.3).
   */
  legal_tradition?: LegalTradition;
}

type AlternativeNameMode =
  | "known_as"
  | "better_known_as"
  | "also_known_as"
  | "mandamus"
  | "disposition";

interface AlternativeName {
  name: string;
  mode: AlternativeNameMode;
  /** Meaningful only when mode = "better_known_as". */
  parenthetical?: boolean;
}

interface Series {
  title: string;
  number?: string;
  /** Mandatory when series issuer differs from author. */
  issuer?: string;
}

interface ArchivalLocation {
  owner: string;
  collection: string;
  location?: string;
}

interface BillVersion {
  /** Safe characters only; e.g. "introduced", "committee", "senate-passed". */
  id: string;
  date: Date;
  /** Abbreviated per T6, T9, T10. */
  stage: string;
}

interface DatabaseCitation {
  /** Verbatim as given by database. */
  identifier: string;
  /** When not clear from identifier. */
  database_name?: string;
  /** star_page scheme available. */
  pincite?: Locator;
}

type StatuteCitationType = "print" | "session_law" | "database" | "pending";
type StatuteRelation =
  | "to_be_codified_at"
  | "codified_as_amended_at"
  | "codified_with_differences_at"
  | "scattered_at";

interface StatuteCitationRelatesTo {
  target_key: string;
  relation: StatuteRelation;
  /** Mandatory when relation = "scattered_at". */
  scattered_location?: string;
}

interface StatuteCitation {
  /**
   * Regnal year(s) for UK and common-law statutes enacted prior to 1963.
   * Stored verbatim including monarch abbreviation.
   */
  regnal_year?: string;
  citation_type?: StatuteCitationType;
  reporter: string;
  volume?: string;
  first_page?: string;
  year?: string;
  publisher?: string;
  database_currency?: string;
  law_number?: string;
  enacted_date?: Date;
  effective_date?: Date;
  positive_law?: boolean;
  pending_codification?: boolean;
  relates_to?: StatuteCitationRelatesTo;
}

type RegulationCitationType = "cfr" | "fed_reg" | "database" | "pending";

interface RegulationCitationRelatesTo {
  target_key: string;
  relation: "to_be_codified_at";
}

interface RegulationCitation {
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

interface SectionHistory {
  locator: string;
  repeal_year?: string;
  amendment_year?: string;
  related_authority?: RelatedAuthority;
}

// Alias for constitution provision histories and rule histories
type ProvisionHistory = SectionHistory;
type RuleHistory = {
  locator: string;
  in_force: boolean;
  /** Mandatory when in_force = false. */
  source?: StatuteCitation;
  /** Mandatory when in_force = false. */
  repeal_year?: string;
};

// ---------------------------------------------------------------------------
// Entry types
// ---------------------------------------------------------------------------

// R15 — Books

interface BookEntry extends CrossCuttingFields {
  type: "book";
  /**
   * Mandatory unless editor or translator present. When all three absent,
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
   * True when publication restarts volume numbering each year; triggers
   * bracketed year before volume number ([year] vol).
   */
  annual_volume_series?: boolean;
  series?: Series;
  /**
   * When edition is by different publisher and work is not regularly
   * updated; BIB judgment.
   */
  original_date?: Date;
  /** Pre-1900 works only; "n.p." if unavailable. */
  place?: string;
}

interface InCollectionEntry extends CrossCuttingFields {
  type: "incollection";
  piece_author: Author;
  piece_title: string;
  /** True when piece_author = host author/editor. */
  same_author?: boolean;
  host_key: BibKey;
  piece_first_page?: Locator;
}

interface ReligiousTextEntry extends CrossCuttingFields {
  type: "religioustext";
  /** E.g. "Bible", "Quran", "Book of Mormon". */
  title: string;
}

// R16 — Periodicals

interface ArticleEntry extends CrossCuttingFields {
  type: "article";
  author?: Author;
  title: string;
  /**
   * Full form of journal name. Renderer abbreviates per T13 for English
   * sources; language field triggers first-use [abbreviation] expansion
   * for non-English sources per R20.2.3.
   */
  journal: string;
  /**
   * Short form. When present and language is non-English, renderer emits
   * full form [abbreviation] on first use, abbreviated form thereafter.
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

interface MagazineEntry extends CrossCuttingFields {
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

interface NewspaperEntry extends CrossCuttingFields {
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

// R17 — Unpublished materials

type ManuscriptDoctype =
  | "manuscript"
  | "unpublished_comment"
  | "unpublished_note"
  | "phd_dissertation"
  | "jsd_dissertation"
  | "ba_thesis"
  | "llm_thesis";

interface ManuscriptEntry extends CrossCuttingFields {
  type: "manuscript";
  author?: Author;
  title?: Title;
  doctype: ManuscriptDoctype;
  /** Mandatory for dissertations and theses. */
  institution?: string;
  date?: Date;
  location?: string;
}

type CorrespondenceDoctype = "letter" | "memo" | "email" | "listserv";

interface CorrespondenceEntry extends CrossCuttingFields {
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

interface PressReleaseEntry extends CrossCuttingFields {
  type: "pressrelease";
  institution: Author;
  title?: string;
  date: Date;
  location?: string;
}

type InterviewType = "in_person" | "telephone";

interface InterviewEntry extends CrossCuttingFields {
  type: "interview";
  interviewee: Author;
  interview_type: InterviewType;
  /** Mandatory when interview_type = "in_person". */
  location?: string;
  /** Mandatory when author did not conduct the interview. */
  interviewer?: Author;
  date: Date;
}

interface SpeechEntry extends CrossCuttingFields {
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

interface WorkingPaperEntry extends CrossCuttingFields {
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

// R18 — Online and media

interface OnlineEntry extends CrossCuttingFields {
  type: "online";
  author?: Author;
  site_title: string;
  subdivision_title?: string;
  title?: Title;
  date?: Date;
  url: string;
}

type TVMedium = "streaming" | "broadcast" | "physical";

interface FilmEntry extends CrossCuttingFields {
  type: "film";
  title: string;
  commercial: boolean;
  /** Mandatory when commercial = false. */
  creator?: Author;
  production_entity?: string;
  medium: string;
  date: Date;
}

interface TVSeriesEntry extends CrossCuttingFields {
  type: "tvseries";
  title: string;
  episode_title?: string;
  medium: TVMedium;
  distributor: string;
  date: Date;
}

interface OnlineVideoEntry extends CrossCuttingFields {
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

type AudioSubtype = "track" | "single" | "episodic";

interface AudioEntry extends CrossCuttingFields {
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

type SourceRelationship = "standalone" | "in_work" | "reprint";

interface ImageEntry extends CrossCuttingFields {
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

interface EmojiEntry extends CrossCuttingFields {
  type: "emoji";
  unicode: string;
  official_name: string;
  variation?: string;
  omitted?: boolean;
}

type SocialMediaContentType = "text" | "image" | "video";
type SocialMediaPostType = "post" | "profile" | "repost" | "federated";

interface SocialMediaPostEntry extends CrossCuttingFields {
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

interface HardwareEntry extends CrossCuttingFields {
  type: "hardware";
  manufacturer: string;
  model_name: string;
  model_number?: string;
  sku?: string;
}

interface SoftwareEntry extends CrossCuttingFields {
  type: "software";
  developer?: string;
  name: string;
  version?: string;
  platform?: string;
}

// R19 — Services

interface ServiceEntry extends CrossCuttingFields {
  type: "service";
  /**
   * Volume number or date-range volume designation. Renderer wraps in
   * brackets when value contains words or a year per R3.1(a).
   */
  volume?: string;
  /**
   * Abbreviated title + publisher parenthetical. Publisher is mandatory —
   * always include publisher parenthetical.
   */
  reporter: string;
  /** Reference to @service entry for the bound form. */
  bound_form?: BibKey;
  /** Rendered as "No. N" preceding the pincite at invocation time. */
  report_number?: string;
  date: Date;
  /**
   * True when reporter volumes each contain only one case. Renderer
   * suppresses first_page and uses "at" directly for all pincites.
   */
  single_case_volumes?: boolean;
}

// R10 — Cases

type OpinionType =
  | "majority"
  | "plurality"
  | "concurrence"
  | "concurrence_in_judgment"
  | "dissent"
  | "per_curiam"
  | "seriatim"
  | "in_chambers";

/** Embedded within CaseEntry.opinions. Not independently entered. */
interface Opinion {
  author?: Author;
  opinion_type: OpinionType;
}

type PublicationStatus = "unpublished_table" | "no_opinion";
type EnslavedPartyStatus =
  | "enslaved_party"
  | "enslaved_person_at_issue"
  | "other";

interface CaseDisposition {
  type: string;
  date: Date;
}

interface CaseEntry extends CrossCuttingFields {
  type: "case";
  parties?: Parties;
  alternative_name?: AlternativeName;
  /**
   * Official case name as it appears on the first page of the report.
   * Used for international courts where case name differs from
   * party-derived name. Articles ("the") and "Case" omitted. Country
   * names stored in full, no T10 abbreviation.
   */
  formal_name?: string;
  /**
   * Short form of non-English court name (e.g. "BGH"). Language field
   * triggers first-use expansion per R20.2.3.
   */
  court_abbreviation?: string;
  /**
   * English rendering of non-English court name. Rendered in brackets
   * after abbreviation per R20.3.2(a).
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

interface CourtFilingEntry extends CrossCuttingFields {
  type: "courtfiling";
  title?: string;
  /** One of case_key or reporters must be present. */
  case_key?: BibKey;
  filing_date?: Date;
  court_doc_number?: string;
  reporters?: ReporterCitation[];
}

// R11 — Constitutions

interface ConstitutionDatabaseSource {
  publisher?: string;
  database_name: string;
  database_currency: string;
}

interface ConstitutionEntry extends CrossCuttingFields {
  type: "constitution";
  /**
   * Abbreviated per T10 for governmental entities; per T6 for
   * nongovernmental; full name for tribal nations.
   */
  jurisdiction: string;
  /** True triggers T6 abbreviation rather than T10. */
  nongovernmental?: boolean;
  in_force: boolean;
  /** Mandatory when in_force = false. */
  adoption_year?: Date;
  provision_year?: Date;
  database_source?: ConstitutionDatabaseSource;
  provision_histories?: ProvisionHistory[];
}

// R12 — Statutes

interface StatuteEntry extends CrossCuttingFields {
  type: "statute";
  /**
   * Full form of popular or official name. For tribal codes, never
   * abbreviated.
   */
  statute_name?: string;
  /**
   * Short form (e.g. "BGB", "C. civ."). When language is non-English,
   * renderer emits full form [abbreviation] on first use per R20.2.3.
   */
  statute_abbreviation?: string;
  cite_by_name?: boolean;
  citations: StatuteCitation[];
  section_histories?: SectionHistory[];
}

interface RuleEntry extends CrossCuttingFields {
  type: "rule";
  ruleset: string;
  rule_histories?: RuleHistory[];
}

interface ModelCodeEntry extends CrossCuttingFields {
  type: "modelcode";
  title: string;
  institution: Author;
  /** Mandatory for model codes, principles, standards, guidelines. */
  adoption_year?: Date;
  /** Mandatory for restatements. */
  publication_year?: Date;
  last_amended?: Date;
  /** Taken verbatim from publication. */
  draft_status?: string;
  /** Mandatory when draft_status is populated. */
  draft_year?: Date;
  citations?: StatuteCitation[];
  section_histories?: SectionHistory[];
}

type EthicsOpinionType = "formal" | "informal";

interface EthicsOpinionEntry extends CrossCuttingFields {
  type: "ethicsopinion";
  body: string;
  opinion_type: EthicsOpinionType;
  number: string;
  /** Year only. */
  date: Date;
}

// R13 — Legislative materials

type BillLevel =
  | "federal"
  | "state"
  | "tribal"
  | "municipal"
  | "territorial"
  | "international";
type LegislatureType = "ordinal" | "year_based" | "named";

interface BillEntry extends CrossCuttingFields {
  type: "bill";
  /** Type label as it appears in source. E.g. "H.R.", "Res.", "Ord." */
  doc_type: string;
  name?: string;
  number: string;
  level: BillLevel;
  /** Mandatory when level = "federal". */
  congress?: string;
  /**
   * Mandatory when level = "state", "territorial", or "municipal".
   */
  legislature_type?: LegislatureType;
  /** Mandatory when legislature_type = "ordinal" or "named". */
  legislature?: string;
  session?: string;
  /**
   * Mandatory when level = "state", "territorial", "municipal", or
   * "tribal".
   */
  jurisdiction?: string;
  date: Date;
  enacted?: boolean;
  /** False triggers "(no longer in force)" parenthetical. */
  in_force?: boolean;
  versions?: BillVersion[];
  parallel_citations?: BibKey[];
}

type HearingLevel = "federal" | "state";

interface HearingEntry extends CrossCuttingFields {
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

type ReportDocType =
  | "house_report"
  | "senate_report"
  | "house_document"
  | "senate_document"
  | "house_misc_document"
  | "senate_exec_document"
  | "senate_treaty_document"
  | "state_report"
  | "state_document";

type ReportLevel = "federal" | "state";

interface ReportEntry extends CrossCuttingFields {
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

interface CommitteePrintEntry extends CrossCuttingFields {
  type: "committeeprint";
  author: Author;
  /** Placed after author name with comma. */
  congress: string;
  title: string;
  date: Date;
  /** Default "Comm. Print"; year appended by renderer. */
  designation?: string;
}

type CongressionalChamber = "house" | "senate";

interface CongressionalJournalEntry extends CrossCuttingFields {
  type: "congressionaljournal";
  chamber: CongressionalChamber;
  congress: string;
  /** Ordinal; e.g. "1st", "2d", "3d". */
  session: string;
  date: Date;
}

type DebateLevel = "federal" | "state" | "international";

interface DebateEntry extends ArticleEntry {
  type: "debate";
  daily?: boolean;
  /** Mandatory when daily = true. */
  issue_date?: Date;
  /** When present replaces volume. */
  congress?: string;
  /** Mandatory when congress is present. */
  session?: string;
  level: DebateLevel;
  /** Mandatory when level = "state". */
  jurisdiction?: string;
}

// R14 — Administrative and executive materials

interface RegulationEntry extends CrossCuttingFields {
  type: "regulation";
  name?: string;
  issuing_body?: string;
  citations: RegulationCitation[];
}

interface RegulatoryPetitionEntry extends CrossCuttingFields {
  type: "regulatorypetition";
  title: string;
  agency: string;
  /** Filing date. */
  date: Date;
  url: string;
}

type AdminCaseNameType = "party" | "subject_matter";

interface AdminCaseEntry extends CrossCuttingFields {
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

// R21 — Treaties and International Agreements

interface TreatyEntry extends CrossCuttingFields {
  type: "treaty";
  /**
   * Organization name when extrinsic to the agreement name. Omit when
   * organization name is embedded in the agreement's official title.
   */
  organization?: string;
  /**
   * Full official English-language name. Form designation first
   * (Agreement, Convention, Protocol, Treaty, etc.).
   */
  name: string;
  /**
   * Bilateral only; absent for multilateral. Full unabbreviated names
   * stored. Renderer sorts alphabetically, abbreviates per T10, joins
   * with hyphens. Tribal nation names never abbreviated.
   */
  parties?: string[];
  dates: TreatyDate[];
  /**
   * References to existing entry types: @service for U.S.T., U.N.T.S.,
   * L.N.T.S. etc.; @report for Senate Treaty/Exec Docs; @magazine or
   * @article for periodicals; @book or @online for unofficial sources.
   * Renderer applies T4 preference ordering.
   */
  sources: BibKey[];
}

// R23 — Archival

interface ArchivalEntry extends CrossCuttingFields {
  type: "archival";
  author?: Author;
  title?: Title;
  date: Date3;
  prepared_for?: string;
}

type CourtTier = "scotus_federal" | "other";

interface CourtPaperEntry extends CrossCuttingFields {
  type: "courtpaper";
  author: Author;
  court_tier: CourtTier;
  docket?: string;
  case_citation?: string;
  law_clerk?: boolean;
  title: string;
  date: Date3;
}

interface AdminProceedingEntry extends CrossCuttingFields {
  type: "adminproceeding";
  title: string;
  tribunal: string;
  case_number: string;
  date: Date3;
}

interface TangibleObjectEntry extends CrossCuttingFields {
  type: "tangibleobject";
  title?: Title;
  creator?: string;
  type_label?: string;
  date: Date3;
}

// ---------------------------------------------------------------------------
// Union of all entry types
// ---------------------------------------------------------------------------

type BibEntry =
  | BookEntry
  | InCollectionEntry
  | ReligiousTextEntry
  | ArticleEntry
  | MagazineEntry
  | NewspaperEntry
  | ManuscriptEntry
  | CorrespondenceEntry
  | PressReleaseEntry
  | InterviewEntry
  | SpeechEntry
  | WorkingPaperEntry
  | OnlineEntry
  | FilmEntry
  | TVSeriesEntry
  | OnlineVideoEntry
  | AudioEntry
  | ImageEntry
  | EmojiEntry
  | SocialMediaPostEntry
  | HardwareEntry
  | SoftwareEntry
  | ServiceEntry
  | CaseEntry
  | CourtFilingEntry
  | ConstitutionEntry
  | StatuteEntry
  | RuleEntry
  | ModelCodeEntry
  | EthicsOpinionEntry
  | BillEntry
  | HearingEntry
  | ReportEntry
  | CommitteePrintEntry
  | CongressionalJournalEntry
  | DebateEntry
  | RegulationEntry
  | RegulatoryPetitionEntry
  | AdminCaseEntry
  | TreatyEntry
  | ArchivalEntry
  | CourtPaperEntry
  | AdminProceedingEntry
  | TangibleObjectEntry;

// ---------------------------------------------------------------------------
// Aliases (resolved at parse time — no distinct schema implementation)
// ---------------------------------------------------------------------------

/**
 * @regulatorycomment → CorrespondenceEntry with doctype = "letter"
 * @agencypublication → BookEntry with institutional author
 * @tribalresolution  → BillEntry with level = "tribal"
 */
type RegulatoryComment = CorrespondenceEntry;
type AgencyPublication = BookEntry;
type TribalResolution = BillEntry;

// ---------------------------------------------------------------------------
// Bib database
// ---------------------------------------------------------------------------

interface BibDatabase {
  [citeKey: string]: BibEntry;
}

export type {
  // Primitives
  BibKey,
  // Compound types
  Institution,
  Individual,
  Relation,
  Author,
  Title,
  Date,
  Date3,
  TreatyDate,
  Locator,
  LocatorScheme,
  ReportedBy,
  AccessedVia,
  RelatedAuthority,
  ReporterCitation,
  Party,
  Parties,
  Jurisdiction,
  AlternativeName,
  Series,
  ArchivalLocation,
  BillVersion,
  DatabaseCitation,
  StatuteCitation,
  RegulationCitation,
  SectionHistory,
  ProvisionHistory,
  RuleHistory,
  Opinion,
  CaseDisposition,
  // Cross-cutting
  CrossCuttingFields,
  // Entry types
  BookEntry,
  InCollectionEntry,
  ReligiousTextEntry,
  ArticleEntry,
  MagazineEntry,
  NewspaperEntry,
  ManuscriptEntry,
  CorrespondenceEntry,
  PressReleaseEntry,
  InterviewEntry,
  SpeechEntry,
  WorkingPaperEntry,
  OnlineEntry,
  FilmEntry,
  TVSeriesEntry,
  OnlineVideoEntry,
  AudioEntry,
  ImageEntry,
  EmojiEntry,
  SocialMediaPostEntry,
  HardwareEntry,
  SoftwareEntry,
  ServiceEntry,
  CaseEntry,
  CourtFilingEntry,
  ConstitutionEntry,
  StatuteEntry,
  RuleEntry,
  ModelCodeEntry,
  EthicsOpinionEntry,
  BillEntry,
  HearingEntry,
  ReportEntry,
  CommitteePrintEntry,
  CongressionalJournalEntry,
  DebateEntry,
  RegulationEntry,
  RegulatoryPetitionEntry,
  AdminCaseEntry,
  TreatyEntry,
  ArchivalEntry,
  CourtPaperEntry,
  AdminProceedingEntry,
  TangibleObjectEntry,
  // Union
  BibEntry,
  // Aliases
  RegulatoryComment,
  AgencyPublication,
  TribalResolution,
  // Database
  BibDatabase,
};
