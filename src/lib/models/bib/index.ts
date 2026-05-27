/**
 * Claude-Biber — public type index
 *
 * Re-exports every type from the rule-section and core modules, defines the
 * full BibEntry discriminated union, the BibDatabase record type, and the
 * user-facing entry-type aliases described in entry_type_schema.md.
 */

// ---------------------------------------------------------------------------
// Core types
// ---------------------------------------------------------------------------

export type {
	// Primitives
	BibKey,
	// Author compounds
	PenNameMode,
	AttributionConfidence,
	Individual,
	Relation,
	Institution,
	Author,
	// Title
	Title,
	// Dates
	Date,
	DateCertainty,
	// Locator
	LocatorScheme,
	Locator,
	// AccessedVia
	AccessedViaConnector,
	AccessedVia,
	// RelatedAuthority
	RelatedAuthority,
	// DatabaseCitation
	DatabaseCitation,
	// ArchivalLocation
	ArchivalLocation,
	// Jurisdiction
	LegalTradition,
	Jurisdiction,
	JurisdictionFragment,
	// SchemeRef
	SchemeRef,
	// ReporterCitation
	ReporterCitationType,
	OriginalSeries,
	ReporterCitation,
	// SectionHistory
	SectionHistory,
	ProvisionHistory,
	// CrossCuttingFields
	CrossCuttingFields
} from './core_types';

// ---------------------------------------------------------------------------
// R10 — Cases
// ---------------------------------------------------------------------------

export type {
	PartyType,
	Party,
	ProceedingType,
	Parties,
	AlternativeNameMode,
	AlternativeName,
	OpinionType,
	Opinion,
	PublicationStatus,
	EnslavedPartyStatus,
	CaseDisposition,
	CaseEntry,
	CourtFilingEntry
} from './R10';

// ---------------------------------------------------------------------------
// R11 — Constitutions
// ---------------------------------------------------------------------------

export type { ConstitutionEntry } from './R11';

// ---------------------------------------------------------------------------
// R12 — Statutes
// ---------------------------------------------------------------------------

export type {
	StatuteCitationType,
	StatuteCitation,
	RuleHistory,
	EthicsOpinionType,
	StatuteEntry,
	RuleEntry,
	ModelCodeEntry,
	EthicsOpinionEntry
} from './R12';

// ---------------------------------------------------------------------------
// R13 — Legislative materials
// ---------------------------------------------------------------------------

export type {
	BillVersion,
	BillLevel,
	LegislatureType,
	HearingLevel,
	ReportDocType,
	ReportLevel,
	CongressionalChamber,
	DebateLevel,
	BillEntry,
	HearingEntry,
	ReportEntry,
	CommitteePrintEntry,
	CongressionalJournalEntry,
	DebateEntry
} from './R13';

// ---------------------------------------------------------------------------
// R14 — Administrative and executive materials
// ---------------------------------------------------------------------------

export type {
	RegulationCitationType,
	RegulationCitationRelatesTo,
	RegulationCitation,
	AdminCaseNameType,
	RegulationEntry,
	RegulatoryPetitionEntry,
	AdminCaseEntry
} from './R14';

// ---------------------------------------------------------------------------
// R15 — Books
// ---------------------------------------------------------------------------

export type { Series, BookEntry, InCollectionEntry, ReligiousTextEntry } from './R15';

// ---------------------------------------------------------------------------
// R16 — Periodicals
// ---------------------------------------------------------------------------

export type { ArticleEntry, MagazineEntry, NewspaperEntry } from './R16';

// ---------------------------------------------------------------------------
// R17 — Unpublished materials
// ---------------------------------------------------------------------------

export type {
	ManuscriptDoctype,
	CorrespondenceDoctype,
	InterviewType,
	ManuscriptEntry,
	CorrespondenceEntry,
	PressReleaseEntry,
	InterviewEntry,
	SpeechEntry,
	WorkingPaperEntry
} from './R17';

// ---------------------------------------------------------------------------
// R18 — Online and media
// ---------------------------------------------------------------------------

export type {
	TVMedium,
	AudioSubtype,
	SourceRelationship,
	SocialMediaContentType,
	SocialMediaPostType,
	OnlineEntry,
	FilmEntry,
	TVSeriesEntry,
	OnlineVideoEntry,
	AudioEntry,
	ImageEntry,
	EmojiEntry,
	SocialMediaPostEntry,
	HardwareEntry,
	SoftwareEntry
} from './R18';

// ---------------------------------------------------------------------------
// R19 — Services
// ---------------------------------------------------------------------------

export type { ServiceEntry } from './R19';

// ---------------------------------------------------------------------------
// R21 — Treaties and International Agreements
// ---------------------------------------------------------------------------

export type { TreatyDate, TreatyEntry } from './R21';

// ---------------------------------------------------------------------------
// R23 — Archival
// ---------------------------------------------------------------------------

export type {
	CourtTier,
	ArchivalEntry,
	CourtPaperEntry,
	AdminProceedingEntry,
	TangibleObjectEntry
} from './R23';

// ---------------------------------------------------------------------------
// Snapshot — honest return type for ViewModel.toSnapshot()
// ---------------------------------------------------------------------------

/**
 * Return type for all ViewModel toSnapshot() methods.
 * Makes every field optional, reflecting that mandatory-field enforcement
 * is Rust's job at commit time. The ViewModel's job is null-safety during
 * editing; toSnapshot() strips empties back out rather than asserting
 * completeness.
 *
 * implements EntryType on ViewModels is for compile-time drift detection
 * only — it holds because all compound types (Author, Date, etc.) have
 * all-optional fields, so a defensively-populated {} satisfies them.
 */
export type Snapshot<T> = Partial<T>;

// ---------------------------------------------------------------------------
// BibEntry — discriminated union of all concrete entry types
// ---------------------------------------------------------------------------

import type { BookEntry, InCollectionEntry, ReligiousTextEntry } from './R15';
import type { ArticleEntry, MagazineEntry, NewspaperEntry } from './R16';
import type {
	ManuscriptEntry,
	CorrespondenceEntry,
	PressReleaseEntry,
	InterviewEntry,
	SpeechEntry,
	WorkingPaperEntry
} from './R17';
import type {
	OnlineEntry,
	FilmEntry,
	TVSeriesEntry,
	OnlineVideoEntry,
	AudioEntry,
	ImageEntry,
	EmojiEntry,
	SocialMediaPostEntry,
	HardwareEntry,
	SoftwareEntry
} from './R18';
import type { ServiceEntry } from './R19';
import type { CaseEntry, CourtFilingEntry } from './R10';
import type { ConstitutionEntry } from './R11';
import type { StatuteEntry, RuleEntry, ModelCodeEntry, EthicsOpinionEntry } from './R12';
import type {
	BillEntry,
	HearingEntry,
	ReportEntry,
	CommitteePrintEntry,
	CongressionalJournalEntry,
	DebateEntry
} from './R13';
import type { RegulationEntry, RegulatoryPetitionEntry, AdminCaseEntry } from './R14';
import type { TreatyEntry } from './R21';
import type {
	ArchivalEntry,
	CourtPaperEntry,
	AdminProceedingEntry,
	TangibleObjectEntry
} from './R23';

/**
 * Discriminated union of all concrete bib entry types.
 * The type discriminant is the "type" string literal on each member.
 */
export type BibEntry =
	// R15 — Books
	| BookEntry
	| InCollectionEntry
	| ReligiousTextEntry
	// R16 — Periodicals
	| ArticleEntry
	| MagazineEntry
	| NewspaperEntry
	// R17 — Unpublished materials
	| ManuscriptEntry
	| CorrespondenceEntry
	| PressReleaseEntry
	| InterviewEntry
	| SpeechEntry
	| WorkingPaperEntry
	// R18 — Online and media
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
	// R19 — Services
	| ServiceEntry
	// R10 — Cases
	| CaseEntry
	| CourtFilingEntry
	// R11 — Constitutions
	| ConstitutionEntry
	// R12 — Statutes
	| StatuteEntry
	| RuleEntry
	| ModelCodeEntry
	| EthicsOpinionEntry
	// R13 — Legislative materials
	| BillEntry
	| HearingEntry
	| ReportEntry
	| CommitteePrintEntry
	| CongressionalJournalEntry
	| DebateEntry
	// R14 — Administrative and executive materials
	| RegulationEntry
	| RegulatoryPetitionEntry
	| AdminCaseEntry
	// R21 — Treaties and International Agreements
	| TreatyEntry
	// R23 — Archival
	| ArchivalEntry
	| CourtPaperEntry
	| AdminProceedingEntry
	| TangibleObjectEntry;

// ---------------------------------------------------------------------------
// Aliases  (resolved at parse time — no distinct schema implementation)
// ---------------------------------------------------------------------------

/**
 * @regulatorycomment → CorrespondenceEntry with doctype = "letter"
 * title: comment letter name; to_party: the agency; url: filing URL per R18.2
 */
export type RegulatoryComment = CorrespondenceEntry;

/**
 * @agencypublication → BookEntry with institutional author mandatory per
 * R15.1(c); target always @book per R14.2(d).
 */
export type AgencyPublication = BookEntry;

/**
 * @tribalresolution → BillEntry with level = "tribal"
 * Retained as user-facing type to signal intent; doc_type carries the
 * resolution type label as a free string; tribal nation name never
 * abbreviated; tribal_citation cross-cutting field available.
 */
export type TribalResolution = BillEntry;

// ---------------------------------------------------------------------------
// BibDatabase
// ---------------------------------------------------------------------------

/** Keyed by cite key string. */
export interface BibDatabase {
	[citeKey: string]: BibEntry;
}
