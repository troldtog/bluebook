# Relation Entry Types — Working Draft

Schema notation follows `entry_type_schema_stripped.md` conventions.
Open questions are flagged inline with **[OPEN]**.

---

## `BaseRelation`

Abstract base for all relation entry types. Concrete types provide
semantically named aliases for `source` and `target` appropriate to
their domain (e.g., `subjectId`/`byId` for authority relations,
`pieceId`/`hostId` for containment relations). The alias mapping is
declared in each concrete type's implementation.

`source` and `target` accept either a bib key or an inline value.
Not all relation types use both endpoints as keyed entries — access
relations in particular may have a target that is an inline platform
name rather than a fragment key. Concrete types document which form
each endpoint takes.

In Rust, `BaseRelation` is expressed as a trait with `source()`,
`target()`, `id()`, and `description_long()` methods; each concrete
relation struct implements the trait by mapping its named fields to
these methods. The `source` and `target` return types are
`RefTarget`, a discriminated enum:

```rust
enum RefTarget {
    Key(String),
    Inline(String),
}
```

In TypeScript, `source` and `target` are typed as `string | { key: string }`;
a computed `_isInlined` field on access relation types signals inline
vs. fragment-key resolution and is never persisted to the .bib file.

```
BaseRelation:
  id:               string          OPTIONAL  -- user override of synthetic key;
                                                    when absent, auto-generated as
                                                    {source}--{type-slug}--{target};
                                                    the generated key is addressable
                                                    as a cite target
  source:           key | inline    MANDATORY -- "from" endpoint of the directed
                                                    edge; concrete types alias this
                                                    to a domain-appropriate name
  target:           key | inline    OPTIONAL  -- "to" endpoint of the directed
                                                    edge; concrete types alias this
                                                    to a domain-appropriate name;
                                                    optional for relation types
                                                    whose target may be inline
                                                    or absent
  description_long: string          OPTIONAL  -- free-form bibliographer notes;
                                                    not rendered in citation output;
                                                    passed to Stage 2 LLM as context
                                                    when present
```

All relation entry types inherit these four fields. Fields documented
on concrete types are additions to this base.

---

## Shared structure

Both `@CaseHistory` and `@Treatment` are relation entry types. They differ
from work entry types in that their fields point to other entries rather
than describing a work in itself. The `id` field follows the standard
cross-cutting convention — user-supplied when provided, synthetically
generated when absent. The synthetic key is derived from
`{subjectId}--{type-slug}--{byId}`, consistent with the `BillVersion`
`parent-key--version-id` convention.

```
id:           string    OPTIONAL  -- user override of synthetic key;
                                       when absent, auto-generated as
                                       {subjectId}--{type-slug}--{byId};
                                       the generated key is addressable
                                       as a cite target (e.g., by
                                       @Recognized.subjectId)

subjectId:    key       MANDATORY -- the work being acted upon;
                                       entry type constraints differ
                                       by relation type — see below

byId:         key       MANDATORY -- the authority doing the acting;
                                       entry type constraints differ
                                       by relation type — see below

descriptionLong: string OPTIONAL  -- free-form bibliographer notes
                                       and nuance; not rendered in
                                       citation output; passed to
                                       Stage 2 LLM as context when
                                       present
```

---

## `@CaseHistory`

Records a step in the direct procedural chain of a case — appeal,
affirmance, reversal, remand, cert. proceedings. Both ends are
constrained to `@case` entries; the schema errors if either key
resolves to a non-case entry.

Rendering order is direction-dependent: prior history nodes render
before the primary citation; subsequent history nodes render after.
The connector phrase's participial form encodes direction — past
participle (`aff'd`) for subsequent history acting on the subject;
present participle (`aff'g`) for the subject acting on a prior case.
The `direction` field makes this explicit for the renderer so it does
not have to parse participial form.

Pre-boiled subtypes supply `connector`, `direction`, `polarity`, and
`degree` as defaults. The bibliographer may populate `descriptionLong`
on any subtype; other defaulted fields should not normally be
overridden but the schema does not prohibit it.

```
subjectId:    @case key MANDATORY -- the case at the center of the
                                       citation; the case whose
                                       history this node records

byId:         @case key MANDATORY -- the related case; constrained
                                       to @case; schema error if
                                       key resolves to any other
                                       entry type

connector:    string    MANDATORY -- rendered connector phrase as it
                                       appears in citation output;
                                       e.g., "aff'd", "rev'd",
                                       "vacated", "remanded",
                                       "aff'g", "rev'g";
                                       supplied by pre-boiled subtype
                                       or by bibliographer for
                                       @CaseHistory directly

direction:    enum      MANDATORY
                prior        -- byId is earlier in the procedural
                                   chain than subjectId; renders
                                   before primary citation
                subsequent   -- byId is later in the procedural
                                   chain; renders after primary
                                   citation

polarity:     enum      MANDATORY
                positive     -- chain outcome favorable to holding;
                                   e.g., aff'd, cert. granted
                negative     -- chain outcome adverse; e.g., rev'd,
                                   vacated
                neutral      -- procedural step without merits
                                   determination; e.g., remanded,
                                   cert. denied

degree:       enum      COND      -- mandatory when polarity = negative
                total        -- holding fully undone; e.g., rev'd,
                                   vacated
                partial      -- holding partially disturbed; e.g.,
                                   vacated in part, aff'd in part

suppress_by_default: bool OPTIONAL -- true for cert. denied, denial
                                       of rehearing, history on
                                       remand; renderer suppresses
                                       unless INVOKE conditions
                                       restore; supplied by pre-boiled
                                       subtype; BIB override permitted

withdrawn_by: key       OPTIONAL  -- key of the @CaseHistory or
                                       @Treatment entry that voids
                                       this node; when populated,
                                       node is stored but flagged
                                       as voided; renderer suppresses
                                       the voided node and must
                                       represent the voiding
                                       relationship to explain the
                                       gap; C15 requirement
```

### Pre-boiled `@CaseHistory` subtypes

Subtypes supply all defaulted fields. `descriptionLong` always
available. Other fields overridable but not normally expected to
require it.

```
@Affirmed       direction: subsequent  polarity: positive   degree: --
@Reversed       direction: subsequent  polarity: negative   degree: total
@Vacated        direction: subsequent  polarity: negative   degree: total
@VacatedInPart  direction: subsequent  polarity: negative   degree: partial
@Remanded       direction: subsequent  polarity: neutral    degree: --
                suppress_by_default: true
@CertGranted    direction: subsequent  polarity: positive   degree: --
@CertDenied     direction: subsequent  polarity: neutral    degree: --
                suppress_by_default: true
@RehearingDenied direction: subsequent polarity: neutral    degree: --
                suppress_by_default: true
@Affirming      direction: prior       polarity: positive   degree: --
@Reversing      direction: prior       polarity: negative   degree: total
```

Cert. relations — `@CertGranted`, `@CertDenied`, `@RehearingDenied`
— are all correctly characterized as `neutral`. The distinction between
cert. denial as "weakest strengthening" and true neutrality does not
warrant a separate enum value; `neutral` is adequate for the full
cert. family.

---

## `@Treatment`

Records how one authority has treated another — typically an
independent, later authority engaging with an earlier one. No entry
type constraint on either `subjectId` or `byId`; cross-type edges
(`@case` to `@statute`, `@statute` to `@case`) are valid and
expected.

The `description` field is the short connector phrase rendered in
citation output. For pre-boiled subtypes it is supplied as a default;
for bare `@Treatment` it is mandatory and must be supplied by the
bibliographer.

```
subjectId:    key       MANDATORY -- the authority being treated;
                                       any entry type

byId:         key       MANDATORY -- the authority doing the treating;
                                       any entry type

description:  string    MANDATORY -- short connector phrase for
                                       rendered citation output;
                                       e.g., "questioned in",
                                       "abrogated by", "upheld in";
                                       supplied by pre-boiled subtype
                                       or by bibliographer;
                                       distinct from descriptionLong

polarity:     enum      MANDATORY
                positive     -- later authority strengthens or
                                   endorses the subject; e.g.,
                                   "upheld in", "followed in"
                negative     -- later authority weakens or
                                   repudiates the subject
                neutral      -- engagement without clear
                                   strengthening or weakening
                meta         -- subjectId is an edge key, not a
                                   work; used by @Recognized

degree:       enum      COND      -- mandatory when polarity = negative
                total        -- authority extinguished; e.g.,
                                   "overruled by", "abrogated by",
                                   "superseded by statute",
                                   "invalidated by"
                partial      -- authority diminished but citable
                                   in some scope; e.g.,
                                   "questioned in", "limited by",
                                   "distinguished in"
```

### Pre-boiled `@Treatment` subtypes

```
@Abrogated            polarity: negative  degree: total
                      -- implicit repudiation; departure real but
                           not explicitly stated in opinion;
                           contrast @Overruled

@Overruled            polarity: negative  degree: total
                      -- explicit repudiation stated in opinion

@SupersededByStatute  polarity: negative  degree: total
                      -- cross-type; byId resolves to @statute
                           or @bill

@InvalidatedBy        polarity: negative  degree: total
                      -- cross-type; judicial voiding of statute
                           or regulation; byId resolves to @case

@QuestionedIn         polarity: negative  degree: partial

@LimitedBy            polarity: negative  degree: partial

@DistinguishedIn      polarity: negative  degree: partial

@UpheldIn             polarity: positive
                      -- later independent case agrees with
                           reasoning; contrast @Affirmed in
                           @CaseHistory which is procedurally direct

@FollowedIn           polarity: positive

@InterpretedIn        polarity: neutral
                      -- a case or ruling interprets a statute
                           or regulation without strengthening
                           or weakening its authority; the
                           prototypical cross-type treatment:
                           subjectId typically resolves to
                           @statute or @regulation; byId
                           typically resolves to @case or
                           @admincase; degree does not apply

@Recognized           polarity: meta
                      -- witness role; subjectId must be a
                           synthetic or user-supplied key of a
                           @CaseHistory or @Treatment entry;
                           byId is the case acknowledging
                           the relation;
                           renders as "as recognized in [byId]"
                           appended to the treatment string
                           of the referenced edge

@Repealed             polarity: negative  degree: total
                      -- byId is the repealing instrument;
                           always populated; entry type of byId
                           unconstrained (statute, constitutional
                           amendment, etc.);
                           renderer decides at render time whether
                           to surface byId as a full citation or
                           suppress to a year parenthetical
                           ("(repealed 1933)"); the relation is
                           fully stored in either case

@Amended              polarity: negative  degree: partial
                      -- byId is the amending instrument;
                           always populated; same render-time
                           suppression logic as @Repealed;
                           "(amended 1913)" is a suppressed form
                           of a fully-stored @Amended relation
```

`@Recognized` renders as "as recognized in [byId]" appended to the
referenced edge's rendered string — the form confirmed by the Bluebook
example (Wards Cove → Civil Rights Act of 1991, *as recognized in*
Raytheon v. Hernandez). Standalone rendering of the witness relation
as an independent parenthetical is theoretically valid but practically
outside the scope of reliable INVOKE judgment; bibliographers needing
that form should enter the parenthetical manually. The primary value
of `@Recognized` is as a BIB record: Rust knows the witness relation
exists and can surface it to Stage 2 as context when relevant.

The schema permits `@Recognized.subjectId` to point to another
`@Recognized` key but the rendering convention caps chain depth at
two (consistent with the general Bluebook advice against A-quoting-B-
quoting-C constructions). Enforcing the depth limit is a rendering
decision, not a schema constraint.

---

## Cross-reference: polarity and degree across both types

```
                    @CaseHistory          @Treatment
positive            aff'd, cert. granted  upheld in, followed in
negative/total      rev'd, vacated        overruled by, abrogated by,
                                          superseded by statute,
                                          invalidated by,
                                          repealed by
negative/partial    vacated in part,      questioned in, limited by,
                    aff'd in part         distinguished in,
                                          amended by
neutral             remanded,             interpreted in
                    cert. denied,
                    rehearing denied
meta                --                    @Recognized
```

---

## `@LinkedCases`

A set-valued relation entry recording that a group of independently citable
case opinions all belong to the same underlying proceeding. Departs from the
`BaseRelation` source/target template — the relation is symmetric and n-ary,
with no designated endpoints.

Pure BIB context record. The set is passed to the Stage 2 LLM as context when
any member is cited; no automatic rendering of related-case parentheticals
follows from the relation itself. Whether to surface the linked-context at any
particular cite site is a pure INVOKE judgment.

Anticipated primary use: bankruptcy proceedings producing multiple separately
reported opinions over time — e.g., a main-case confirmation order and a later
adversary-proceeding decision both citable in their own right (the 1990 and
1992 Drexel Burnham opinions are the worked example). Generalization to
multidistrict litigation, large class actions, or RICO matters is not
anticipated; the type's existence does not preclude such use.

```
@LinkedCases:
  id:              string      OPTIONAL  -- user override of synthetic key;
                                              when absent, generated from
                                              alphabetically-first linkedId
                                              plus "--linked" suffix; the
                                              entry is addressable as a cite
                                              target by this id, though
                                              citing the set as a whole is
                                              not an anticipated use

  linkedIds:       list<key>   MANDATORY -- two or more keys; entries must
                                              resolve to @case or @admincase;
                                              order-irrelevant; schema error
                                              if any key resolves to another
                                              entry type or if the list has
                                              fewer than two members

  descriptionLong: string      OPTIONAL  -- bibliographer notes about the
                                              shared proceeding (e.g., "Drexel
                                              Burnham Lambert Chapter 11
                                              reorganization"); not rendered
                                              in citation output; passed to
                                              Stage 2 LLM as context when any
                                              member is cited
```

**Membership uniqueness invariant.** Each `@case` or `@admincase` key may
appear in at most one `@LinkedCases` entry. If a bibliographer creates a second
entry containing an already-linked key, the schema errors and demands they
merge — preventing the transitive ambiguity where entry A links {op1, op2}
and entry B links {op2, op3} but the op1↔op3 relationship is implicit.

**Scope.** `@LinkedCases` is for case opinions only. Court filings and court
papers (`@courtfiling`, `@courtpaper`) express their proceeding membership via
`@FiledIn` directly; conflating the two would muddy the design. The
proceeding-wide docket number (e.g., "Ch. 7 Case No. 84-00170-G") is not a
field on this relation — every linked opinion has its own independently filed
docket on its own entry, and the dual-docket form on a single citation (the
Brown v. Sachs case under R10.8.1(b)) is a within-entry concern on the cited
opinion, not an edge datum here.

**Departure from `BaseRelation`.** `@LinkedCases` is the first relation entry
type that does not follow the directed source/target shape. The shared
relation-entry properties (`id`, `descriptionLong`, addressable-as-cite-target)
survive; the source/target convention does not. Future relation types in the
set or clique family inherit this same departure.

---

## `AccessCurrency`

Compound type recording the currency of an access record's content
relative to the current state of the law or database. Used by
`@AccessedVia`.

```
AccessCurrency:
  date:            Date      MANDATORY
  mode:            enum      MANDATORY
                     updated            -- "database updated [date]";
                                              maintenance timestamp
                     current_through    -- "database current through
                                              [date]"; content currency
                     amendments_through -- "through [date] amendments";
                                              constitution-specific;
                                              asserts legal text complete
                                              through a date of amendments
  scope_exception: string    OPTIONAL   -- partial currency qualification;
                                              e.g., "except for [provision]";
                                              renders as a qualification on
                                              the currency parenthetical
```

---

## `@AccessedVia`

Records a retrieval pathway to a primary entry — the named database or
primary URL through which a work is accessed. Covers J1 (named repository
+ document identifier: Westlaw, LexisNexis, DIALOG, etc.) and J2 (primary
URL). Multiple `@AccessedVia` entries may exist for a single primary entry,
one per retrieval pathway; each is a standalone relation entry inheriting
from `BaseRelation`.

Scope is strictly retrieval: the primary entry is fully citable by its
publication record without any `@AccessedVia` edge. Archival and
preservation records (J3 perma.cc/DOI, J4 "on file with" custodians) are
a distinct relation type; see `Schema_ToDo.md`.

`source` names the accessed work. `target` is the platform fragment
key when the platform carries metadata warranting a named fragment;
absent when the platform is inline.

**Fragment threshold.** A platform moves from inline string to named
fragment the moment it carries any self-describing metadata beyond
its name. `"Westlaw"` with an entry-specific currency date is inline;
`"West, Westlaw"` — where `"West"` is publisher metadata about the
platform itself — is a fragment.

**Platform name collision detection.** The TypeScript ViewModel
maintains a document-wide index of inline platform strings. When a
new platform fragment is created, the ViewModel detects collisions
with existing inline strings and demands explicit bibliographer
resolution rather than silently promoting entries. Fragment resolution
is authoritative in Rust; the TypeScript `_isInlined` discriminant
is a computed field derived from Rust's current fragment table,
never persisted to the .bib file, and recomputed on fragment table
changes.

```
source:      key         MANDATORY -- the primary entry being accessed;
                                        aliases BaseRelation.source;
                                        always a key

target:      key         OPTIONAL  -- platform fragment key when platform
                                        has fragment-worthy metadata;
                                        absent when platform is inline;
                                        aliases BaseRelation.target

platform:    string      COND      -- inline platform name; mandatory when
                                        target absent; absent when target
                                        populated; renderer derives
                                        platform name from fragment when
                                        target present

document_id: Locator     OPTIONAL  -- database-specific document identifier;
                                        scheme: database_identifier;
                                        e.g., "LDCHBK" (Westlaw),
                                        "File No. 612" (DIALOG)

currency:    AccessCurrency OPTIONAL -- currency of the access record's
                                        content relative to the current
                                        state of the law or database

url:         string      OPTIONAL  -- direct URL to the accessed resource
```

---

## `@ReprintedIn`

Records a verbatim reprint of a work within a physically distinct
host container — an anthology, legislative history compilation,
U.S.C.C.A.N., or similar. The host is always independently keyed
as a full work entry; it may appear elsewhere in the document as
its own citation target.

The first page of the piece within the host is an edge-level datum:
it locates the piece within the container prior to any pincite and
belongs on this relation, not on either endpoint entry.

`@ReprintedIn` and `@ReprintedBy` are distinct named types with
structurally similar schemas; the connector phrase and context of
reproduction distinguish them. Either or both may appear on the
same source entry simultaneously, and either may coexist with other
relation types on the same entry (e.g., the Internal Revenue
Amendments example carries both a `@ReprintedIn` and a codification
pointer simultaneously).

```
workId:     key       MANDATORY -- the work being reprinted;
                                     aliases BaseRelation.source

hostId:     key       MANDATORY -- the host container; always a full
                                     keyed work entry, never a fragment
                                     or inline string; independently
                                     citable in its own right;
                                     aliases BaseRelation.target

first_page: BoundLocator OPTIONAL -- first page of the piece within the
                                     host; edge-level datum; scheme: "page";
                                     expected whenever the host is paginated;
                                     belongs on this relation, not on
                                     either endpoint entry
```

### Canonical instances

**Anthology / legislative history compilation:** the standard case. `workId`
is the reprinted piece; `hostId` is the compilation; `first_page` locates the
piece within the host.

**Microform reproduction (R18.5):** "microformed on" is the connector; the
Bluebook explicitly routes microform citations through R1.6 (related authority),
the same framework as `@ReprintedIn`. `hostId` is the microform collection
entry; `first_page` carries the fiche or document identifier (e.g.,
`Fiche 143`, `CIS No. 89-H523-17`) as a Locator with scheme `fiche_id` or
`collection_id`. The microform publisher appears on the host entry, not on
the relation edge.

> Cal. Code Regs. tit. 26, § 23-2631(g) (Barclay's 1990), microformed on
> Cal. Code of Reg. 1990 Revised Format, Fiche 143 (Univ. Microforms Int'l).

`workId`: Cal. Code Regs. entry; `hostId`: microform collection entry;
`first_page`: Fiche 143.

---

## `@ReprintedBy`

Records reproduction of a work by a named entity — digital platform,
commercial publisher, graphics distributor, or similar. The
reproducer is always keyed; it may be a full work entry (`@online`,
publisher entry) or a fragment (a named reproducer carrying a date
and minimal metadata but no independent citation identity). Unlike
`@ReprintedIn`, the target is never a full independently-citable
container; unlike `@AccessedVia`, the target is never an inline
string — the reproducing entity is always credited enough to warrant
a key.

No first-page locator is carried — the reproducer is not a paginated
container. A URL is present for digital reproduction; absent for
physical.

```
workId:       key     MANDATORY -- the work being reproduced;
                                     aliases BaseRelation.source

reproducerId: key     MANDATORY -- the reproducing entity; always
                                     keyed — either a full work entry
                                     or a fragment; never inline;
                                     aliases BaseRelation.target

url:          string  OPTIONAL  -- URL to the reproduced work;
                                     present for digital reproduction
                                     (Founders Online, Cambridge Works
                                     Online); absent for physical
                                     (Huntington Graphics poster)
```

---

## `@HeardIn`

Records the K-type aboutness relation between a bill and the congressional
hearing at which it was considered. Multiple `@HeardIn` entries express the
one-to-many structure naturally: one entry per bill-hearing pair, all sharing
the same `hearingId`.

The optional `first_page` locator doubles as the M1 access-aid parallel
citation (R13.2(a)), where the hearing print is cited to help the reader
locate the bill text. M1 is thereby resolved as a peer relation rather than
J-type subordination: both endpoints are independently keyed, and the locator
is an edge-level datum rather than a field on the bill entry. When
`first_page` is absent the entry expresses pure K aboutness (R13.3); when
present it additionally serves as the M1 parallel citation.

```
billId:     @bill | @statute key   MANDATORY  -- the bill under consideration;
                                                   aliases BaseRelation.source

hearingId:  @hearing key           MANDATORY  -- the hearing at which it was
                                                   considered; aliases
                                                   BaseRelation.target

first_page: BoundLocator           OPTIONAL   -- first page of bill text within
                                                   the hearing print; edge-level
                                                   datum; scheme: "page"; present
                                                   for M1 parallel citation use
                                                   (R13.2(a)); absent for pure K
                                                   aboutness use (R13.3)
```

---

## `@Reviewing`

Records the K-type aboutness relation between a book review or book note and
the work it reviews. The name matches the Bluebook's own connector phrase
("reviewing [Author, Title (Date)]"). Source is the reviewing piece; target
is the reviewed work.

The relation is always semantically present in a book review, but whether to
surface the "reviewing" parenthetical is INVOKE judgment: when the reviewed
work is named in the article title, the parenthetical is redundant and
suppressed (R16). The `@Reviewing` edge is stored regardless — the BIB record
is complete; the renderer decides whether to emit it.

The "Book Note" designation prefix (Pattern K2, e.g., "Book Note, Leaving the
Law Behind") belongs on `@article.designation`, not on this relation. That
field is already in the stripped schema and is the correct home for any
functional label taken verbatim from the publication.

```
@Reviewing:
  reviewId:  key  MANDATORY -- the reviewing piece; constrained to @article,
                                  @magazine, @newspaper; schema error if key
                                  resolves to any other entry type;
                                  aliases BaseRelation.source

  subjectId: key  MANDATORY -- the reviewed work; unconstrained entry type;
                                  typically @book but any independently keyed
                                  work is valid; aliases BaseRelation.target
```

No `polarity`, `degree`, or `connector` field. The "reviewing" connector and
the parenthetical structure are rendering behaviors of the type.

---

## `@FiledIn`

Records that a document was filed within a case or administrative proceeding.
The filed document is the source; the parent proceeding is the target. Covers
R10.8.3 (court filings and transcripts) and R14.3 (administrative-case
filings, which R14.3 explicitly routes through R10).

The optional `document_number` field carries the court-assigned per-document
docket identifier (e.g., PACER's "Dkt. No. 14"). It is an edge-level datum:
meaningful only in the context of the specific proceeding, with no value
independent of `proceedingId`. It is distinct from two similar-looking things:
the case docket number on the parent `@case` entry (which identifies the case
as a whole, not a document within it) and `@AccessedVia.document_id` (which
is a database-assigned retrieval identifier such as a Westlaw WL number, not
a court-assigned docket position).

**Rendering** is parameterized by two independent signals, neither of which
is a field on this relation:

- For `@courtfiling` sources: whether the parent `@case` carries a
  `@PublishedIn` reporter access record determines the form. Decided case:
  reporter citation primary, docket parenthetical — `[doc], [case cite]
  (No. ...)`. Pending case: docket primary, court and filing date
  parenthetical — `[doc], [case name], No. ... ([court] [date])`.
- For `@courtpaper` sources: `court_tier` on the filing entry determines
  the form. SCOTUS/federal: case name + docket primary, reporter suppressed
  unless unavailable. Other courts: reporter citation primary per R10.4,
  docket as fallback.

R14.3 is explicit that filings in administrative cases conform to R10, making
`@adminproceeding` a third valid source type alongside `@courtfiling` and
`@courtpaper`. The `@admincase` entry type is the natural target for
`@adminproceeding` sources — the same relation, same structure, with the
tribunal and case_number string fields on `@adminproceeding` superseded by
the keyed `proceedingId` edge.

```
@FiledIn:
  filingId:        key     MANDATORY -- the filed document; constrained to
                                          @courtfiling | @courtpaper |
                                          @adminproceeding; schema error if
                                          key resolves to any other entry
                                          type; aliases BaseRelation.source

  proceedingId:    key     MANDATORY -- the parent case or proceeding;
                                          constrained to @case | @admincase;
                                          schema error if key resolves to
                                          any other entry type;
                                          aliases BaseRelation.target

  document_number: string  OPTIONAL  -- court-assigned per-document identifier
                                          within the proceeding's docket;
                                          e.g., "Dkt. No. 14" (PACER);
                                          edge-level datum: no meaning without
                                          proceedingId; not the case docket
                                          number (a @case field); not a
                                          database retrieval identifier
                                          (@AccessedVia.document_id)
```

---

## `@ArchivedAt`

Records physical custody of a unique object — the "on file with" parenthetical
across its full range of specificity, from "on file with author" to the complete
R23.6 three-component institutional hierarchy. Multiple `@ArchivedAt` entries
may exist for the same work when multiple custody records are relevant (e.g.,
an original held by one institution and a copy by another).

The custodian field records only current physical responsibility, never a
possessor or previous owner (R23.11). The distinction between creator,
possessor, and custodian is confirmed by R23.11: creator goes in the
author/creator field; possessor goes in a title string or explanatory
parenthetical; custodian goes here and nowhere else.

```
workId:     key     MANDATORY  -- the archived work;
                                    aliases BaseRelation.source

custodian:  string  MANDATORY  -- institution or person with current physical
                                    responsibility; abbreviated per T6/T7/T10/T13
                                    for institutions; sentinel value "author" for
                                    "on file with author" (citing author holds a
                                    copy); never a possessor or former owner

collection: string  OPTIONAL   -- principal archive name and subcollections,
                                    largest to smallest, comma-separated;
                                    present only for formally organized
                                    institutional archives; absent for simple
                                    "on file with [institution]" cases;
                                    e.g., "Beinecke Rare Book & Manuscript
                                    Library Repository, Abraham Lincoln
                                    Collection"

location:   string  OPTIONAL   -- filing location within the archive: box/folder
                                    for paper, reel for microfiche, record group
                                    number, or URL when the archive exists only
                                    online (R23.8 Chronicling America case);
                                    freeform; no fixed scheme; call numbers only
                                    when sole available categorization; present
                                    only when collection is present
```

---

## `@PreservedAt`

Records a digital persistence guarantee for a work — a permalink, DOI, or
other stable identifier asserting that the work will remain accessible.
Multiple `@PreservedAt` entries are valid when a work carries more than one
preservation guarantee (e.g., both a DOI and a Perma.cc URL simultaneously).

Anticipated primarily for `@online` entries. Not structurally constrained to
primary work entries — may target `@AccessedVia` entries when the URL being
preserved lives on an access record rather than the work entry itself, though
this is not the primary anticipated use.

```
workId:  key     MANDATORY  -- the work being preserved; typically an @online
                                  entry; aliases BaseRelation.source

scheme:  enum    MANDATORY
           perma_cc     -- bracketed permalink; renders as [https://perma.cc/...]
                              after the primary URL
           doi           -- Digital Object Identifier
           web_archive   -- e.g., Wayback Machine
           other         -- bibliographer-supplied; requires label field

label:   string  COND      -- mandatory when scheme = other; bibliographer-supplied
                                  scheme name; used by renderer in place of a
                                  scheme-derived label

value:   string  MANDATORY  -- the URL or identifier value
```

---

## `@StatuteRelatesTo`

Records an open-ended relation from a statute to any other keyed work,
expressed via a bibliographer-supplied connector phrase. Covers the cases
R12.7.4 and R12.8 leave explicitly open — connector phrases that do not
fit any closed typed relation (`@Codified`, `@Repealed`, `@Amended`,
`@InvalidatedBy`, etc.). The source constraint is encoded in the type name:
only R12 entry types may carry this relation.

Purely descriptive R12.8 parentheticals with no secondary work ("requiring
agencies to publish notice of proposed rulemaking") are not instances of
this type — they are annotation fields on the statute entry itself.
`@StatuteRelatesTo` only applies when the parenthetical references another
independently keyed work.

```
sourceId:  key     MANDATORY  -- the statute carrying the parenthetical;
                                    constrained to @statute, @bill, @rule,
                                    @modelcode, @ethicsopinion; schema error
                                    if key resolves to any other entry type;
                                    aliases BaseRelation.source

targetId:  key     MANDATORY  -- the related work; unconstrained entry type;
                                    aliases BaseRelation.target

connector: string  MANDATORY  -- bibliographer-supplied connector phrase as
                                    rendered in citation output; e.g.,
                                    "corresponds to", "implementing",
                                    "consistent with"
```