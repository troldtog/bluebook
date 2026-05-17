# Claude-Biber Schema Architecture
## Overview

---

## Entry types

The schema distinguishes two classes of bib entry:

**Work entries** describe a citable source — a book, article, case,
statute, treaty, online source, archival document, and so on. The
full taxonomy is documented in `entry_type_schema_stripped.md`. Work
entries are the primary citation targets; they carry the bibliographic
data from which citation strings are rendered.

**Relation entries** describe a directed relationship between two
entries — whether those entries are works, fragments, named components,
or other relations. Relation entries inherit from `BaseRelation` and
are documented in `relation_entry_types.md`. They are first-class bib
entries: they have keys, can themselves be the subject of other
relations, and participate in the citation graph on equal footing
with work entries.

---

## Compound types

Compound types are reusable structs embedded within entry fields.
They are not entries and cannot be independently cited. The retained
compound types from Draft 1 are:

`Author`, `Individual`, `Institution`, `Relation` (directed authorship),
`Title`, `Date`, `Date3`, `TreatyDate`, `Locator`, `Party`, `Parties`,
`Jurisdiction`, `AlternativeName`, `Series`, `ArchivalLocation`,
`BillVersion`.

New compound types introduced in this redesign:

**`BaseRelation`** — abstract base for all relation entry types.
Declares four fields inherited by every relation entry: `id` (user
override of synthetic key), `source` (from-endpoint; `key | inline`),
`target` (to-endpoint; `key | inline`; optional for relation types
whose target may be absent or inline), and `description_long`
(free-form notes; not rendered; passed to Stage 2 LLM as context).
In Rust, expressed as a trait; in TypeScript, as an interface.
Concrete relation types alias `source` and `target` to
domain-appropriate field names.

**`AccessCurrency`** — structured currency record for access
relations. Carries a `date`, a `mode` enum
(`updated` / `current_through` / `amendments_through`), and an
optional `scope_exception` string for partial currency qualifications.

---

## Fragment entries

Fragments are a new class of bib entry sitting between compound
types and work entries. A fragment is user-named and carries shared
rendering-relevant metadata, but is not independently citable and
never appears as a citation target in its own right.

The fragment threshold: an entity becomes a fragment when it carries
any self-describing metadata beyond its name — publisher attribution,
rendering conventions, jurisdiction inference rules, section
numbering conventions. A bare platform name with only entry-specific
data attached stays as an inline string.

Confirmed fragment candidates include reporters (publisher
parenthetical, jurisdiction inference, single-case-volume behavior),
codes (U.S.C., C.F.R. — section structure, publisher), and platforms
with self-describing metadata ("West, Westlaw" where "West" is
publisher metadata about the platform itself).

Fragment references in entry fields accept either a key pointing to
a defined fragment or an inline string when no fragment exists. The
TypeScript ViewModel carries a computed `_isInlined` discriminant
to distinguish the two cases; this field is never persisted to the
.bib file. Fragment resolution is authoritative in Rust. When a new
fragment is created whose key collides with existing inline strings,
the ViewModel demands explicit bibliographer resolution rather than
silently promoting entries.

---

## Cross-cutting fields

Available on all work entry types. Documented fully in
`entry_type_schema_stripped.md`. Key fields:

`id` — the entry's cite key; user-supplied or auto-generated.
`hereinafter` — declared short-form alias.
`archival` — archival custody record (`ArchivalLocation`).
`url`, `archival_method` — direct URL and archive method.
`tribal_citation` — Tribal Nation's own citation format; when
populated, renders as primary with Bluebook form bracketed following.
`language`, `name_translation` — ISO 639-1 code and bracketed
English rendering for non-English sources.
`org_doc_symbol`, `org_sales_number` — international organization
document identifiers.
`forthcoming` — R15/R16 types only.

---

## Implicit ID generation

Any object that might need to be cited again — whether a work entry,
a relation entry, or a named component within a work — gets an
implicit ID at parse time. This makes the object addressable as a
cite target and slots it into Rust's short-form machinery (occurrence
counters, distance windows, supra label table) without architectural
changes.

Three ID generation rules:

**Work entries** — user-supplied `id` field; auto-generated from
abbreviation or bibkey when absent. Unchanged from Draft 1.

**Relation entries** — user-supplied `id` field; auto-generated as
`{source}--{type-slug}--{target}` when absent. The generated key is
addressable; this enables edge reification (see below). Consistent
with the `BillVersion` `parent-key--version-id` convention already
in Draft 1.

**Named components** — structural sub-units of a host work that are
independently citable (Pattern I introductions and forewords with
distinct authorship; Pattern DSU treaty annexes and named structural
instruments). Generated from `{host-key}--{component-type}` or
`{host-key}--{component-type}--{author-slug}` as appropriate. A
`hereinafter` declaration on a named component is an alias
registration on top of the implicit ID.

The converse: deliberately withholding an ID forecloses short-form
eligibility. K3 (type-label-only book review), parenthetical-only
amendment/repeal forms, and similar suppression cases deliberately
leave the secondary entity without a key, making it non-addressable
in the citation graph. This is a design choice, not an omission.

---

## Relation entry architecture

### BaseRelation inheritance

All relation entry types inherit from `BaseRelation`. Concrete types
declare domain-appropriate aliases for `source` and `target`
(`subjectId`/`byId` for authority relations; `pieceId`/`hostId` for
containment; `source`/`target` for access). The alias mapping is
implemented in each concrete type's Rust struct and TypeScript class.

### Pre-boiled subtypes

Named subtypes supply default values for common well-known relations,
reducing bibliographer burden for standard cases. A generic escape
hatch type handles custom relations that don't fit any named subtype.

Current families and their generic escape hatches:

- Authority relations: `@CaseHistory` (procedural; both ends
  constrained to `@case`) and `@Treatment` (independent;
  cross-type edges valid and expected)
- Access relations: `@AccessedVia` (J-type database and URL access)

Named subtypes within a family inherit the family's field set and
supply pre-populated values. `description_long` is always available
on any subtype for bibliographer notes and LLM context.

### Edge reification

Relation entries have implicit IDs, making them first-class objects
in the citation graph. A relation entry's key can itself appear as
the `source` of another relation — most notably in `@Recognized`,
where the subject is the key of an `@Abrogated` or other treatment
edge, and the witness case that acknowledged the relation is the
`target`. This allows statements about relationships between works,
not just statements about works themselves.

Chain depth for reified edges is capped at two by rendering
convention, consistent with the Bluebook's general advice against
A-quoting-B-quoting-C constructions. The schema permits deeper
chains; enforcement is a rendering decision.