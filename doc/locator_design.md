# Claude-Biber Locator Design
## Working draft

---

## Overview

This document establishes organizing principles for the Locator type system.
The first-pass schema used a single `Locator` struct as a general-purpose
container without distinguishing between structurally different uses. Four
conflations are addressed here:

1. **BoundLocator vs. UnboundLocator** — a typed, validated bundle of slot
   values vs. a template that defines what those slots are and where they
   come from
2. **Where each type lives** — BoundLocators on relation edges; UnboundLocators
   on fragments and work entries; neither is a general-purpose bib-file field
3. **WorkLocator vs. TextLocator tiers** — a locator that positions a work
   within a publication vs. a locator that positions a passage within a work;
   these are distinct tiers within the UnboundLocator slot space, with the
   tier boundary coinciding with the partially-bound / fully-bound state
   boundary (see §WorkLocator and TextLocator Tiers)
4. **Work-level canonical pincite schemes** — how works declare that they use
   a recognized pincite scheme (Bekker numbers, chapter:verse) that survives
   into collection contexts (open; see §Open Questions)

---

## Conceptual Distinction: BoundLocator and UnboundLocator

An **UnboundLocator** carries a template with typed, sourced slots.
`{year} WI {case_no}, ¶ {pincite}` is an UnboundLocator. It declares the
structure of a locator for a given scheme: what slots exist, what type of
value each expects, and where each value comes from. UnboundLocators are
defined by the system or a registry, or declared on work entries for
canonical pincite schemes. They are not written by the bibliographer as
standalone bib entries.

A **BoundLocator** carries a typed, validated set of slot values for a
specific edge in the citation graph. It does not carry a pre-assembled
rendered string. Its function is a type guarantee: the slot values it
carries are valid inputs for the UnboundLocator declared by the scheme
on the target fragment. BoundLocators live on relation edges. They are
not a general-purpose bib-file field type, and they are not renderer
output.

The two types share `scheme` as a joining key. When the renderer processes
an access or containment edge, it pairs the edge's BoundLocator (by scheme)
with the matching UnboundLocator on the target fragment, validates that
all required `edge_datum` slots are satisfied, then proceeds to fill
`work_field` slots from the work entry and hold `invoke_time` slots for
cite-time resolution.

---

## Struct Definitions

### BoundLocator

Lives on relation edges. Carries only `edge_datum` slot values — the
subset of an UnboundLocator's slots that are supplied by the edge rather
than by the work entry or at cite time.

```
BoundLocator:
  scheme:      string           MANDATORY -- identifies which UnboundLocator
                                               template this pairs with; must
                                               match an UnboundLocator.scheme
                                               on the target fragment; validated
                                               at bib-parse time; error if no
                                               match exists
  slot_values: list<SlotValue>  MANDATORY -- edge_datum slot values only;
                                               work_field slots are validated
                                               separately against work entry
                                               fields at parse time;
                                               invoke_time slots are absent —
                                               provided at cite time only
```

The first-pass schema's `value: string MANDATORY` is the wrong shape for
this role — a single string cannot represent a named bundle of slot values.
The `survives` field has moved to UnboundLocator.

### SlotValue

One named slot value within a BoundLocator. The `name` must match a slot
declared with `source: edge_datum` in the target UnboundLocator.

```
SlotValue:
  name:   string  MANDATORY -- must match a slot name with source = edge_datum
                                  in the paired UnboundLocator; parse-time
                                  error if no counterpart
  value:  string  MANDATORY -- raw value; validated against value_type of
                                  the matched slot when value_type is declared
```

### UnboundLocator

A template with typed, sourced slots. Lives on fragments (reporter, journal,
jurisdiction) and on work entries for canonical pincite scheme declarations.
Not written by the bibliographer as a standalone struct; defined by the
system, a registry, or the bibliographer as part of a fragment or work entry
definition.

```
UnboundLocator:
  scheme:   string             MANDATORY -- joining key to BoundLocator.scheme;
                                               also the scheme identifier used
                                               in WorkLocatorScheme references
                                               (see §Open Questions)
  slots:    list<LocatorSlot>  MANDATORY -- ordered; renderer fills in sequence;
                                               position in list determines
                                               render order
  survives: bool               OPTIONAL  -- meaningful only when this
                                               UnboundLocator appears on a work
                                               entry as a canonical pincite
                                               scheme declaration; when true,
                                               pincites using this scheme
                                               surface even in collection or
                                               reprinted contexts; not
                                               meaningful on fragment
                                               definitions; defaults false
```

### LocatorSlot

One slot within an UnboundLocator template.

```
LocatorSlot:
  name:       string    MANDATORY
  source:     enum      MANDATORY
                work_field   -- value drawn from a named field on the work
                                   entry; field_ref required; resolved at
                                   bib-parse time
                edge_datum   -- value supplied by the BoundLocator on the
                                   relation edge; resolved when the access
                                   or containment relation is established
                invoke_time  -- value supplied at citation time; never stored
                                   in the bib entry; pincites are always this
  field_ref:  string    COND      -- mandatory when source = work_field; names
                                       the field on the work entry that provides
                                       the value; dot-notation for nested fields
                                       (e.g., "date.year")
  value_type: enum      OPTIONAL  -- year | integer | string | paragraph_no
                                       -- hint for renderer validation
  optional:   bool      OPTIONAL  -- when true, slot may be absent; renderer
                                       omits slot and surrounding punctuation
                                       when value is absent; defaults false
```

---

## Binding States

A locator passes through three states from fragment definition to rendered
output. BoundLocator participates in the transition between states but is
not itself the output.

**Unbound** — the UnboundLocator template exists on a fragment or work entry;
no slot values have been filled. This is the system's or bibliographer's
declaration of how a locator scheme works.

**Partially bound** — all WorkLocator-tier slots (`work_field` and
`edge_datum`) have been filled: `edge_datum` slots from the BoundLocator on
the relation edge, `work_field` slots from the work entry fields identified
by `field_ref`. The work is fully specified; no pincite is needed or has
been provided. This state is reachable at bib-parse time without a specific
document or citation context. It is the input to Stage 1 of the LLM
pipeline and the natural resting state for a citation that requires no
pincite.

**Fully bound** — all slots including TextLocator-tier slots (`invoke_time`)
have been filled. Reached after INVOKE when the specific pincite value is
provided. The fully bound locator is what the renderer emits. This is a
renderer-internal artifact; it is not stored in the bib file or in any
intermediate output.

The tier boundary between WorkLocator and TextLocator coincides exactly with
the partially-bound / fully-bound state boundary. See §WorkLocator and
TextLocator Tiers.

The BoundLocator on a relation edge is a bib-file artifact that enables the
transition from unbound to partially bound. It is not itself a partially
bound locator — it is the edge's contribution to that transition.

### Granularity ordering within partially bound locators

For locator schemes with a granularity hierarchy (title → section →
subsection → paragraph; statute → subdivision), slot filling is
monotonically top-down. If a slot at granularity level N is present, all
slots at levels 1 through N−1 must also be present.

Practically: a BoundLocator may carry a title-level value without a
section-level value, but never a section-level value without a title-level
value. `26 U.S.C. ___` is a valid partially bound locator. `___ U.S.C. § 15`
is structurally incoherent and does not occur.

A partially bound locator of the form `26 U.S.C. ___` (title present,
section absent) may arise from three distinct situations that are not
distinguishable from the locator alone:

- **Forthcoming**: section not yet assigned. Disambiguated by relation type
  — a `@WillBePublishedIn` relation carries this form by definition.
- **Scattered**: section definitionally absent because the codified material
  is distributed across multiple sections. An assertion about the structure
  of the codification, not a gap in knowledge. Disambiguated by a
  `distribution` field on the hosting relation (see §@Codified subdivision
  discussion in `temporal_lifecycle_relation_draft.md`), or by a future
  `scattered` slot-value variant if locator-level expression is preferred.
- **Bibliographer gap**: section not yet recorded. Indistinguishable from
  scattered within the locator scheme alone; requires explicit relation-level
  context to distinguish.

---

## Where Each Type Lives

### BoundLocator

On access and containment relation edges. Each edge that contributes slot
values to a target's UnboundLocator — whether that target is a fragment
(reporter, journal, jurisdiction) or a work entry — carries a BoundLocator
declaring which scheme it targets and what `edge_datum` values it supplies.

Examples: volume and first_page on an article-to-journal containment edge
(fragment target); volume, first_page, and report_number on a case-to-service
access edge (fragment target); first_page on a `@HeardIn` edge (work entry
target — pairs with `@hearing`'s page-scheme UnboundLocator).

BoundLocators are not general-purpose fields on work entry types. A work
entry field that happens to be a locator value (e.g., the first-pass
`@article.page`) is not a BoundLocator — it is a misplaced edge datum that
belongs on a relation edge.

### UnboundLocator

**On reporter and journal fragments** — the primary home for
publication-specific templates. A fragment declares one or more
UnboundLocators. A fragment with multiple UnboundLocators relies on
template-selecting metadata to determine which applies at render time.

**On jurisdiction fragments** — the public domain citation UnboundLocator
for jurisdictions that have adopted such a scheme. All slots are either
`work_field` (year, public case number) or `invoke_time` (pincite). No
`edge_datum` slots; no BoundLocator needed on the case entry. The
jurisdiction fragment's UnboundLocator is resolved via the case's
jurisdiction reference directly.

**On work entries (TextLocator tier)** — for works with canonical pincite
schemes that survive collection context (Bekker numbers, chapter:verse,
act_scene_line). All slots are `invoke_time`; `survives: true`. Whether
this is a full UnboundLocator struct or a thin reference to a
system-registered canonical UnboundLocator is an open question; see
§Open Questions.

**On work entries (WorkLocator tier — named-part pagination zones)** —
work entries that host independently citable named parts with distinct
pagination may carry additional UnboundLocators describing those pagination
zones. Canonical case: a `@book` with roman-numeral front matter carries
a roman UnboundLocator alongside the default arabic one; the `@namedpart`
entry's BoundLocator resolves against the scheme-matching UnboundLocator
on the host.

**Scheme uniqueness invariant (work entries)**: no work entry declares two
UnboundLocators with the same scheme. A book may carry both `page` (arabic
main text) and `roman` (front matter), but not two `page` UnboundLocators.
The BoundLocator's `scheme` field is therefore a sufficient selector on
work entries — no additional template-selecting metadata is needed. This
contrasts with reporter and journal fragments, where multiple UnboundLocators
sharing a base scheme may require template-selecting metadata (series
renumbering, `single_case_volumes`) to disambiguate.

**In the canonical scheme registry** — `act_scene_line`, `chapter_verse`,
`bekker` — UnboundLocators whose slot structure is defined by the system
and recognized by the renderer without explicit declaration in a fragment
or work entry. The renderer resolves these by scheme name alone.

`manuscript` is a required addition to this registry. Unpublished and
forthcoming works (R17.3) use manuscript page numbers as their pincite
scheme; this scheme must survive into forthcoming-publication contexts so
that `(manuscript at N)` surfaces alongside `(forthcoming [date])` when
a pincite is needed. The WorkLocatorScheme open question below governs
how the declaration is represented on the work entry.

### Renderer-internal locators

Partially bound and fully bound locators are renderer-internal constructs.
They are not stored in the bib file, not written to intermediate output,
and not part of the bib schema. They are the computational products of
applying BoundLocator slot values and work entry field values to
UnboundLocator templates.

---

## WorkLocator and TextLocator Tiers

The slots of an UnboundLocator divide into two tiers based on their `source`
value. The tier distinction is architectural: it determines when slot values
are resolved, what kind of information they carry, and what they enable.

**WorkLocator tier** — slots with `source: work_field` or `source: edge_datum`.
These slots collectively locate the work within a specific access pathway or
publication. They are resolved at bib-parse time (from the work entry and
the relation edge) and do not require a citation context. Volume and
first_page in a reporter citation are WorkLocator-tier slots; so are year
and public_case_number in a public domain citation. A citation with all
WorkLocator-tier slots filled and no TextLocator slot filled is a complete,
usable citation — it brings the reader to the right work in the right
publication, which may be all that is required.

**TextLocator tier** — slots with `source: invoke_time`. These slots locate
a specific passage within the work once found. They are resolved at cite
time, not at bib-parse time. Pincites are always TextLocator-tier. A
TextLocator slot value is never stored in the bib entry; it is provided
as an argument at the point of citation in the document.

The tier boundary coincides with the partially-bound / fully-bound state
boundary. A partially bound locator has all WorkLocator-tier slots filled
and all TextLocator-tier slots open. A fully bound locator has all slots
filled.

**Separate description of pagination and anthology systems.** Because the
two tiers are distinct, a work can separately characterize:

- Its **anthology system** — how it is located when it appears in a
  collection or through an access pathway. This is the WorkLocator tier,
  and it is declared on the fragment (reporter, journal, jurisdiction),
  not on the work entry. Different access pathways provide different
  WorkLocator templates for the same work; the work entry is agnostic.

- Its **pagination system** — how passages within it are identified. This
  is the TextLocator tier, and when a work has an intrinsic canonical
  pincite scheme (Bekker numbers, chapter:verse), that scheme is declared
  on the work entry. The declaration expresses: "pincites for this work
  use this scheme, and they survive into collection contexts." See
  §Open Questions for the WorkLocatorScheme question about how this
  declaration is represented.

A work with a canonical pagination system (Bekker) and no special anthology
system is the normal case for R15 well-known works: the anthology system is
page-based (whatever collection it appears in), and the pagination system
is canonical and survives. The two systems are orthogonal and declared in
entirely different places.



**Reporter fragment:**
- Reporter abbreviation and mandatory publisher parenthetical
- One or more UnboundLocators (citation templates)
- Volume semantics: `year_based | sequential | transfer_binder | ...` —
  the fragment declares what kind of value the volume slot expects; the
  BoundLocator on the edge supplies a value of that type
- Template-selecting metadata: `single_case_volumes`, series renumbering
  history — determines which UnboundLocator applies; previously misplaced
  on `@service`
- Rendering convention flag distinguishing service from bound-reporter
  behavior

**Journal fragment:**
- Journal name and abbreviation
- One or more UnboundLocators
- Template-selecting metadata: `annual_volume_series`, series renumbering
  history — previously misplaced on `@article`
- Non-English journals: `journal_abbreviation` for first-use expansion
  per R20.2.3

**Jurisdiction fragment:**
- Full name (T10 lookup key) and T10 abbreviation override
- Legal tradition
- Public domain citation UnboundLocator when the jurisdiction has adopted
  such a scheme; absent otherwise
- Court hierarchy rendering rules — **[OPEN]**; see §Open Questions

---

## Volume: Work-identity Field vs. Edge Datum

The placement of volume data is governed by whether volume determines
authorial or editorial attribution for the cited object:

**Volume is a work-identity field** when it determines which authors,
editors, or dates are credited — when the cited object IS that volume.
`2 Kent, Commentaries on American Law` credits only the authors of volume 2;
volume is inextricable from the entry. Volume in this case is a field on
the work entry, not a SlotValue on an edge.

**Volume is an edge datum** when authorial attribution is invariant across
volumes — when volume merely positions the work within a publication series.
`123 F.3d` and `106 Yale L.J.` carry no per-volume authorial distinction.
Volume is a SlotValue in the BoundLocator on the access or containment
relation edge, filling the volume slot in the reporter or journal fragment's
UnboundLocator.

---

## Locator Survival in Collection Contexts

### The survives field

When a work appears through a collection or access pathway, the access
pathway's own pincite scheme is operative by default. `survives: true` on
a work entry's UnboundLocator (or WorkLocatorScheme reference, if that
concept survives; see §Open Questions) declares that pincites using this
scheme surface regardless of collection context. It is a BIB-time
declaration by the bibliographer.

Typical cases where `survives: true` is appropriate: Bekker numbers and
other canonical scholarly reference systems recognized by R15 well-known
work exceptions. Whether specific locator systems (e.g., book-and-section
divisions such as `II(v)` for Nicomachean Ethics) survive "reprinted in"
under Bluebook convention is a Bluebook question the bibliographer resolves
through this field pending confirmation.

### Source-type convention and renderer defaults

The `survives` declaration works as a bibliographer override on top of
renderer defaults derived from source type. The defaults:

- `@statute` entries — section-level formal subdivision locators always
  surface alongside access-pathway text pincites; no declaration needed;
  renderer derives from entry type
- Pieces in collections (Pattern G) — intrinsic locators are subsumed
  by the collection's access scheme by default; `survives: true` overrides
  for individual schemes
- `@case` entries with a public domain citation — paragraph locators
  surface alongside reporter page locators; both required when both
  access pathways are cited; renderer derives from the presence of both
  a reporter access relation and a populated `public_case_number`

### Formal subdivision vs. text pincite

Two distinct locator functions must be distinguished:

**Formal subdivision** — identifies which part of a work is being cited.
Statutory sections (`§ 185(a)`), constitutional provisions
(`art. I, § 3, cl. 1`), named treaty operative clauses. These appear
because they identify the provision being cited, not because they pincite
a passage of text. They appear regardless of whether the access pathway's
own scheme uses the same organizational unit. Formal subdivision and text
pincite are not competing: `sec. 101` (formal subdivision of the LMRA) and
`140–41` (text pincite within Stat. at Large) coexist in the same citation
answering different questions.

**Text pincite** — identifies a specific passage of text within an access
pathway's publication. Always access-pathway-contingent. The operative text
pincite scheme is determined by the active access pathway. When two access
pathways are cited simultaneously (public domain citation + reporter), both
pincite schemes appear in parallel — mandatory coexpression, not competition.

---

## WorkLocator and TextLocator in Practice

The tier distinction resolves the conflation present in the first-pass schema,
where `823 A.2d 232, 241` appeared to be two instances of the same struct.
They are structurally different:

- `232` — WorkLocator tier: a SlotValue in the BoundLocator on the access
  edge, filling the first_page slot in the reporter's UnboundLocator.
  Resolved at bib-parse time. Brings the reader to the right place in the
  volume.
- `241` — TextLocator tier: an `invoke_time` slot value provided at cite
  time. Brings the reader to the right passage within the case.

The R15 well-known works case illustrates both tiers simultaneously.
In `Aristotle, Nicomachean Ethics 1051a, reprinted in 4 Works of Aristotle
121, 153`:

- `121` — WorkLocator tier: first_page SlotValue in BoundLocator on the
  containment edge; locates the Ethics within the collection
- `153` — TextLocator tier: invoke_time pincite within the collection's
  page scheme; locates the passage within the collection's pages
- `1051a` — TextLocator tier: invoke_time pincite in the Bekker scheme,
  declared on the work entry with `survives: true`; locates the same
  passage via the canonical intrinsic scheme

`1051a` and `153` are both TextLocator-tier values — both are pincites,
both are invoke_time. They differ in scheme and survival behavior, but they
are structurally the same kind of thing. The anthology system (page-based,
via the collection's WorkLocator template) and the pagination system
(Bekker, via the work entry's canonical scheme declaration) are separate
and independently declared.

---

## Current Schema Migration

### Fields that are BoundLocator SlotValues moving to relation edges

These fields currently live on work entry types but belong as `edge_datum`
SlotValues in a BoundLocator on the appropriate relation edge:

| Current location | Moves to |
|-----------------|----------|
| `@article.page` | first_page SlotValue in BoundLocator on article-to-journal containment edge |
| `@article.volume` | volume SlotValue in BoundLocator on article-to-journal containment edge |
| `@incollection.piece_pages` | first_page SlotValue in BoundLocator on piece-to-host containment edge |
| `@magazine.page` | first_page SlotValue in BoundLocator on magazine-to-host containment edge |
| `@newspaper.page` | first_page SlotValue in BoundLocator on newspaper-to-host containment edge |
| `@service.volume` | volume SlotValue in BoundLocator on case-to-service access edge |
| `@service.report_number` | report_number SlotValue in BoundLocator; occupies the S2c ordered-pair position preceding the pincite |

### Template-selecting metadata moving to fragments

Not Locators or SlotValues — these determine which UnboundLocator template
applies on a fragment. Previously misplaced on work entries:

| Current location | Moves to |
|-----------------|----------|
| `@article.annual_volume_series` | journal fragment |
| `@article.journal_abbreviation` | journal fragment |
| `@service.single_case_volumes` | reporter fragment |

### Fields becoming fragment references

| Current field | New form |
|--------------|----------|
| `@article.journal` (inline string) | journal fragment key |
| `@service.reporter` (inline string) | reporter fragment key |
| `jurisdiction` compound type (all entry types) | JurisdictionFragment key |

Inline string convenience for journal and jurisdiction references is deferred;
see §Deferred Ergonomics.

### New fields needed on work entries

**`@case.public_case_number: string OPTIONAL`**

The sequential number assigned by a court under its jurisdiction's public
domain citation scheme. Provides the value for the `case_no` slot in the
jurisdiction fragment's public domain UnboundLocator (`source: work_field`,
`field_ref: public_case_number`). Populated only when the case's jurisdiction
fragment carries a public domain UnboundLocator. Previously absent — stripped
as part of the source relation redesign, but it is intrinsic case data, not
a reporter relation.

---

## New Fragment Type: JurisdictionFragment

The `Jurisdiction` compound type from the first-pass schema is retired.
Entries that previously embedded it inline now carry a jurisdiction fragment
key. Well-known jurisdictions are candidates for system pre-population.

```
JurisdictionFragment:
  name:                  string          MANDATORY  -- full English name;
                                                         T10 lookup key;
                                                         renderer abbreviates
                                                         per T10 for output
  abbreviation:          string          OPTIONAL   -- T10 override
  legal_tradition:       enum            OPTIONAL   -- not derivable from T10;
                                                         bibliographer populates
                                                         for non-U.S. sources;
                                                         drives R20.3 fork
                            common_law
                            civil_law
                            mixed
                            religious
  public_domain_locator: UnboundLocator  OPTIONAL   -- absent when jurisdiction
                                                         has not adopted a public
                                                         domain citation scheme;
                                                         all slots are work_field
                                                         or invoke_time; no
                                                         edge_datum slots; no
                                                         BoundLocator on the case
                                                         entry needed; renderer
                                                         resolves via the case's
                                                         jurisdiction reference
  court_hierarchy:       [OPEN]          OPTIONAL   -- jurisdiction-specific
                                                         court abbreviation
                                                         templates; deferred
```

---

## Deferred Ergonomics

**Inline journal string** — `@article.journal` as a plain string rather than
a fragment key; needed for one-off or obscure journals.

**Inline jurisdiction string** — `jurisdiction` as a plain string rather than
a JurisdictionFragment key; needed for obscure jurisdictions not in the
pre-populated registry.

**@service as user-facing entry type** — retains product value as a UI signal
surfacing service-specific prompts and the S2 prospective access record
workflow. Structural equivalence to reporter-fragment plus appropriate primary
entry type is established; exact shape of alias or flag deferred.

**Pre-populated fragment registries** — system-supplied fragments for
well-known reporters, journals, and jurisdictions; scope and format deferred.

---

## Open Questions

**WorkLocatorScheme** — a concept introduced in this design session to
express that a work has a canonical TextLocator-tier pincite scheme (such
as Bekker numbers for Aristotle's works) that survives into collection or
reprinted citation contexts. The bibliographer needs a way to record on a
work entry: "pincites for this work use scheme X, and they survive collection
context." This is a TextLocator-tier declaration; it has no bearing on how
the work is located within any particular access pathway (that is the
WorkLocator-tier concern of the relevant fragment). Two implementation
options remain open:

*Option A — full UnboundLocator on the work entry*: The work entry carries
an UnboundLocator directly, with all slots declared as `invoke_time` and
`survives: true`. No distinct WorkLocatorScheme struct is needed —
WorkLocatorScheme collapses into UnboundLocator used in a work-entry context.

*Option B — thin named reference*: The work entry carries a minimal struct
pointing to a system-registered canonical UnboundLocator by scheme name,
rather than declaring slots inline. WorkLocatorScheme exists as this thin
reference type — essentially `{scheme: "bekker", survives: true}` — and the
renderer resolves the full slot structure from the canonical registry.
Meaningful primarily for canonical schemes where the slot structure is
system-known.

Whether Option B warrants a distinct named type or is simply an UnboundLocator
with an implied all-`invoke_time` slot structure is unresolved. WorkLocatorScheme
may exist as a distinct type, collapse into UnboundLocator, or drop entirely
if canonical schemes are handled by the renderer without bib-entry declarations.

**Court hierarchy on JurisdictionFragment** — whether jurisdiction-specific
court abbreviation templates belong on the jurisdiction fragment, relevant
when courts within a jurisdiction use materially different citation templates.
Deferred.

**Book-and-section survival in collection context** — whether book-and-section
divisions (e.g., `II(v)` for Nicomachean Ethics) survive "reprinted in" under
Bluebook convention. Bibliographer exercises judgment via `survives: true` on
the relevant UnboundLocator or WorkLocatorScheme reference pending Bluebook
confirmation.

**@service rendering convention mechanism** — exact shape of the signal that
triggers service rendering conventions. Structural equivalence to reporter
citation is established; surface form deferred.

**UnboundLocator registry for canonical schemes** — whether canonical schemes
(`act_scene_line`, `chapter_verse`, `bekker`) need explicit UnboundLocator
definitions in a configurable registry, or whether hardcoding in the renderer
is adequate. Closely related to the WorkLocatorScheme question above.
