# Claude-Biber Relational Schema
## [DEPRECATED] Canonical contracts moved to `entry_type_schema_draft2.md`

The relation entry types drafted here have been folded into
`entry_type_schema_draft2.md`, which is now the single source of truth for the
full schema (work entry types + relation entry types + fragments + locator
system). This file is retained for the design rationale and as a historical
record of the consolidation work; **for the live contracts, consult the new
draft**.

Each `### @RelationName` section below is annotated `[MOVED → draft 2 §...]`
at its head. The narrative discussion around each contract — pattern-analysis,
canonical instances, render-time composition notes — remains useful background;
where the new draft preserves a passage verbatim, the version in the new draft
is authoritative.

The example banks (`doc/banks/relation_examples_r*.md` and
`doc/banks/relation_examples_courtfiling.md`) remain the authoritative source
for the worked examples and pattern-analysis that drove these decisions.

---

## 1. Foundation

### `BaseRelation` [MOVED → draft 2 §Relation entry types]

Abstract base for directed relation entry types. Concrete edge types provide
semantically named aliases for `source` and `target` appropriate to their
domain (e.g., `subjectId`/`byId` for authority relations, `pieceId`/`hostId`
for containment relations). The alias mapping is declared in each concrete
type's implementation.

`source` and `target` accept either a bib key or an inline value. Not all
relation types use both endpoints as keyed entries — access relations in
particular may have a target that is an inline platform name rather than a
fragment key. Concrete types document which form each endpoint takes.

In Rust, `BaseRelation` is a trait with `source()`, `target()`, `id()`, and
`description_long()` methods; each concrete relation struct implements the
trait by mapping its named fields to these methods. The `source` and `target`
return types are `RefTarget`, a discriminated enum:

```rust
enum RefTarget {
    Key(String),
    Inline(String),
}
```

In TypeScript, `source` and `target` are typed as `string | { key: string }`;
a computed `_isInlined` field on access relation types signals inline vs.
fragment-key resolution and is never persisted to the .bib file.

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

All directed-edge relation entry types inherit these four fields. Fields
documented on concrete types are additions to this base.

### Set-valued and clique-valued relations

`BaseRelation` describes the directed-edge shape that most relation entry types
follow. Not all relation types do. `@LinkedCases` is set-valued and n-ary —
no designated source/target endpoints, just a list of member keys. The shared
relation-entry properties (`id`, `description_long`, addressable-as-cite-target)
survive across both shapes; the source/target convention does not. Future
relation types in the set or clique family inherit this departure.

---

## 2. Case-to-case relations

### `@CaseHistory` [MOVED → draft 2 §Case-to-case relations]

Records a step in the direct procedural chain of a case — appeal, affirmance,
reversal, remand, cert. proceedings. Both ends are constrained to `@case`
entries; the schema errors if either key resolves to a non-case entry.

Rendering order is direction-dependent: prior history nodes render before the
primary citation; subsequent history nodes render after. The connector
phrase's participial form encodes direction — past participle (`aff'd`) for
subsequent history acting on the subject; present participle (`aff'g`) for the
subject acting on a prior case. The `direction` field makes this explicit for
the renderer so it does not have to parse participial form.

Pre-boiled subtypes supply `connector`, `direction`, `polarity`, and `degree`
as defaults. The bibliographer may populate `descriptionLong` on any subtype;
other defaulted fields should not normally be overridden but the schema does
not prohibit it.

```
@CaseHistory:
  subjectId:    @case key MANDATORY -- the case at the center of the
                                         citation; aliases BaseRelation.source

  byId:         @case key MANDATORY -- the related case; constrained to
                                         @case; aliases BaseRelation.target

  connector:    string    MANDATORY -- rendered connector phrase as it appears
                                         in citation output; e.g., "aff'd",
                                         "rev'd", "vacated", "remanded",
                                         "aff'g", "rev'g"

  direction:    enum      MANDATORY
                  prior        -- byId is earlier in the procedural chain;
                                     renders before primary citation
                  subsequent   -- byId is later in the procedural chain;
                                     renders after primary citation

  polarity:     enum      MANDATORY
                  positive     -- chain outcome favorable; aff'd, cert. granted
                  negative     -- chain outcome adverse; rev'd, vacated
                  neutral      -- procedural step without merits determination;
                                     remanded, cert. denied

  degree:       enum      COND      -- mandatory when polarity = negative
                  total        -- holding fully undone; rev'd, vacated
                  partial      -- holding partially disturbed; vacated in
                                     part, aff'd in part

  suppress_by_default: bool OPTIONAL -- true for cert. denied, denial of
                                         rehearing, history on remand; renderer
                                         suppresses unless INVOKE conditions
                                         restore; BIB override permitted

  withdrawn_by: key       OPTIONAL  -- key of the @CaseHistory or @Treatment
                                         entry that voids this node; renderer
                                         suppresses the voided node and
                                         represents the voiding relationship;
                                         C15 requirement
```

#### Pre-boiled `@CaseHistory` subtypes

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

Cert. relations — `@CertGranted`, `@CertDenied`, `@RehearingDenied` — are all
characterized as `neutral`. The distinction between cert. denial as "weakest
strengthening" and true neutrality does not warrant a separate enum value.

---

### `@Treatment` [MOVED → draft 2 §Case-to-case relations]

Records how one authority has treated another — typically an independent,
later authority engaging with an earlier one. No entry type constraint on
either `subjectId` or `byId`; cross-type edges (`@case` to `@statute`,
`@statute` to `@case`) are valid and expected.

The `description` field is the short connector phrase rendered in citation
output. For pre-boiled subtypes it is supplied as a default; for bare
`@Treatment` it is mandatory and must be supplied by the bibliographer.

```
@Treatment:
  subjectId:    key       MANDATORY -- the authority being treated;
                                         any entry type

  byId:         key       MANDATORY -- the authority doing the treating;
                                         any entry type

  description:  string    MANDATORY -- short connector phrase for rendered
                                         citation output; e.g., "questioned in",
                                         "abrogated by", "upheld in"

  polarity:     enum      MANDATORY
                  positive     -- later authority strengthens or endorses
                                     the subject; "upheld in", "followed in"
                  negative     -- later authority weakens or repudiates
                  neutral      -- engagement without clear strengthening
                                     or weakening
                  meta         -- subjectId is an edge key, not a work;
                                     used by @Recognized

  degree:       enum      COND      -- mandatory when polarity = negative
                  total        -- authority extinguished; "overruled by",
                                     "abrogated by", "superseded by statute",
                                     "invalidated by"
                  partial      -- authority diminished but citable in some
                                     scope; "questioned in", "limited by",
                                     "distinguished in"
```

#### Pre-boiled `@Treatment` subtypes

```
@Abrogated            polarity: negative  degree: total
                      -- implicit repudiation; departure real but not
                           explicitly stated in opinion; contrast @Overruled

@Overruled            polarity: negative  degree: total
                      -- explicit repudiation stated in opinion

@SupersededByStatute  polarity: negative  degree: total
                      -- cross-type; byId resolves to @statute or @bill

@InvalidatedBy        polarity: negative  degree: total
                      -- cross-type; judicial voiding of statute or
                           regulation; byId resolves to @case

@QuestionedIn         polarity: negative  degree: partial
@LimitedBy            polarity: negative  degree: partial
@DistinguishedIn      polarity: negative  degree: partial

@UpheldIn             polarity: positive
                      -- later independent case agrees with reasoning;
                           contrast @Affirmed in @CaseHistory which is
                           procedurally direct

@FollowedIn           polarity: positive

@InterpretedIn        polarity: neutral
                      -- a case or ruling interprets a statute or
                           regulation without strengthening or weakening
                           its authority; the prototypical cross-type
                           treatment

@Recognized           polarity: meta
                      -- witness role; subjectId must be a synthetic or
                           user-supplied key of a @CaseHistory or @Treatment
                           entry; byId is the case acknowledging the relation;
                           renders as "as recognized in [byId]" appended to
                           the treatment string of the referenced edge

@Repealed             polarity: negative  degree: total
                      -- byId is the repealing instrument; entry type
                           unconstrained (statute, constitutional amendment,
                           etc.); renderer decides at render time whether
                           to surface byId as a full citation or suppress
                           to a year parenthetical ("(repealed 1933)")

@Amended              polarity: negative  degree: partial
                      -- byId is the amending instrument; same render-time
                           suppression logic as @Repealed; "(amended 1913)"
                           is a suppressed form of a fully-stored @Amended
                           relation
```

`@Recognized` renders as "as recognized in [byId]" appended to the referenced
edge's rendered string (Wards Cove → Civil Rights Act of 1991, *as recognized
in* Raytheon v. Hernandez). Standalone rendering of the witness relation as
an independent parenthetical is outside the scope of reliable INVOKE judgment;
bibliographers needing that form enter the parenthetical manually. The primary
value of `@Recognized` is as a BIB record.

The schema permits `@Recognized.subjectId` to point to another `@Recognized`
key but rendering convention caps chain depth at two (consistent with
Bluebook advice against A-quoting-B-quoting-C constructions). Enforcement is
a rendering decision, not a schema constraint.

#### Cross-reference: polarity and degree across both case-relation types

```
                    @CaseHistory          @Treatment
positive            aff'd, cert. granted  upheld in, followed in
negative/total      rev'd, vacated        overruled by, abrogated by,
                                          superseded by statute,
                                          invalidated by, repealed by
negative/partial    vacated in part,      questioned in, limited by,
                    aff'd in part         distinguished in, amended by
neutral             remanded,             interpreted in
                    cert. denied,
                    rehearing denied
meta                --                    @Recognized
```

---

### `@LinkedCases` [MOVED → draft 2 §Case-to-case relations]

A set-valued relation entry recording that a group of independently citable
case opinions all belong to the same underlying proceeding. Departs from the
`BaseRelation` source/target template — symmetric and n-ary, with no
designated endpoints.

Pure BIB context record. The set is passed to the Stage 2 LLM as context when
any member is cited; no automatic rendering of related-case parentheticals
follows from the relation itself. Whether to surface the linked-context at any
particular cite site is a pure INVOKE judgment.

Anticipated primary use: bankruptcy proceedings producing multiple separately
reported opinions over time — e.g., a main-case opinion (`In re Drexel
Burnham Lambert Grp., Inc., 120 B.R. 724 (Bankr. S.D.N.Y. 1990)`) and a later
adversary-proceeding opinion (`Cohen v. Drexel Burnham Lambert Grp. (In re
Drexel Burnham Lambert Grp.), 138 B.R. 687 (Bankr. S.D.N.Y. 1992)`) both
citable in their own right. Generalization to multidistrict litigation, large
class actions, or RICO matters is not anticipated; the type's existence does
not preclude such use.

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
                                              reorganization"); not rendered;
                                              passed to Stage 2 LLM as context
                                              when any member is cited
```

**Membership uniqueness invariant.** Each `@case` or `@admincase` key may
appear in at most one `@LinkedCases` entry. If a bibliographer creates a
second entry containing an already-linked key, the schema errors and demands
they merge — preventing the transitive ambiguity where entry A links {op1, op2}
and entry B links {op2, op3} but op1↔op3 is implicit.

**Scope.** `@LinkedCases` is for case opinions only. Court filings and court
papers express their proceeding membership via `@FiledIn` directly. The
proceeding-wide docket number (e.g., "Ch. 7 Case No. 84-00170-G") is not a
field on this relation — every linked entry has its own independently filed
docket on its own `@case` entry.

**Render-time composition (R10.2 / R10.8.1(b) dual-name and dual-docket
forms).** Where the Bluebook surfaces a dual-name or dual-docket form on a
single citation — the canonical example being `Brown v. Sachs (In re Brown),
Ch. 7 Case No. 84-00170-G, Adv. No. 85-1190, slip op. at 5 (E.D. Mich. Jan.
24, 1986)` — the composition is performed by the Rust render layer from two
independently stored `@case` entries linked by `@LinkedCases`, not by any
within-entry compound field on a single `@case`. The bibliographer enters:

- A main-bankruptcy `@case` entry: single-party (debtor), petition-form name
  ("In re Brown"), Ch. 7 docket; possibly no `opinions` populated if no
  reported opinion has issued from the main case.
- An adversary `@case` entry: two-party adversarial name (Brown v. Sachs),
  Adv. docket, the slip opinion at issue.
- A `@LinkedCases` entry connecting them.

The renderer infers role by structure (single-party with "In re" procedural
phrase = main case; two-party "X v. Y" = adversary) and does chronological
composition at cite time: a citation to the adversary slip surfaces the dual
form; a citation to a pre-adversary main-case order surfaces only the bare
`In re Brown`; subsequent history that joins the two surfaces both. This is
an experimental allocation — first-pass Rust-layer responsibility — and may
move into a within-entry concern if render-time composition proves
insufficient in practice.

---

## 3. Codification and succession

These three relation types share an L1-shaped structure (prior form ↔ current
form), with distinct semantics for what the "prior" status means.

### `@Codified` [MOVED → draft 2 §Codification and succession]

Records the codification relation between a prior form of a law — session law,
Federal Register publication, or historical treaty provision — and its current
operative form: U.S.C. provision, C.F.R. section, or successor instrument
provision. The edge is bidirectionally traversable: the connector phrase
changes participial form depending on which end is the primary citation
target, but the underlying directed edge is the same.

The two endpoints carry independent locators. The section or article number at
the prior end and at the current end frequently differ — the Taft-Hartley
§ 301(a) vs. 29 U.S.C. § 185(a) case is the canonical instance — and both
must be representable as independent datums on the relation.

**Endpoint kinds are slippery.** The typical statute case has `priorId` as an
`@statute` work entry (the session-law-shaped form) and `currentId` as a
publication fragment (the USC fragment for federal codifications, a state-code
fragment for state codifications). Either endpoint may also be a work entry of
another shape — a town council ordinance codified into an `@online` entry has
`currentId` pointing at that work, not at a fragment. The locators bind to
whatever UnboundLocator the targeted entity declares: `priorLocator` typically
binds to a work-intrinsic section scheme on the `@statute` (parallel to how
Bekker binds on an `@book`); `currentLocator` typically binds to the fragment's
title+section UnboundLocator.

**`positive_law` is the relation-side escape hatch** in the two-layer
positive-law placement scheme. Fragments hosting codified citations carry
`positive_law_policy` (the fragment-side authoritative source); per-subdivision
metadata (per-Title for USC) fills in for fragments with policy `deferred`.
`@Codified.positive_law` is consulted only when no fragment-side data covers
the codification's location, and is a parse-time error when fragment data
does cover it. See `Schema_ToDo.md` for the full resolution rules.

```
@Codified:
  priorId:        key       MANDATORY -- the prior/historical form. Typically
                                           an @statute or @bill work entry
                                           (the session-law-shaped form);
                                           may also be other work shapes;
                                           aliases BaseRelation.source

  currentId:      key       MANDATORY -- the current operative form. Typically
                                           a publication fragment (USC, CFR,
                                           state-code fragment); may also be
                                           a work entry (e.g., an @online
                                           town code); aliases
                                           BaseRelation.target

  priorLocator:   Locator   OPTIONAL  -- bound locator at the prior end.
                                           Typically binds to a work-intrinsic
                                           section scheme on `priorId` (e.g.,
                                           `statute_section` for @statute
                                           entries); independent of
                                           currentLocator; expected whenever
                                           the cited provision is identified
                                           at the section level at the prior
                                           end

  currentLocator: Locator   OPTIONAL  -- bound locator at the current end.
                                           Typically binds to a fragment-level
                                           UnboundLocator on `currentId`
                                           (e.g., USC's title+section
                                           scheme); independent of
                                           priorLocator; may be partially
                                           bound when distribution is
                                           scattered_sections

  distribution:   enum      OPTIONAL  -- absent: single current provision
                                           (default)
                    scattered_sections -- codified material distributed
                                           across multiple sections of the
                                           identified title; currentLocator
                                           carries title only; renderer emits
                                           "scattered sections of [title]"

  amended:        bool      OPTIONAL  -- when true, forward connector is
                                           "codified as amended at"; when
                                           absent or false, connector is
                                           "codified at"; BIB judgment

  positive_law:   bool      OPTIONAL  -- relation-side escape hatch for
                                           statutory positive-law status; see
                                           description above for the
                                           mutual-exclusion rules with
                                           fragment-side `positive_law_policy`
```

**Rendering by traversal direction.**

Forward (priorId is primary citation target):
- → "(codified as amended at [currentId citation])"
- with `distribution: scattered_sections` → "(codified as amended in scattered
  sections of [title])"

Reverse (currentId is primary citation target):
- → "(originally enacted as [priorId citation])"

The forward-pointer parenthetical is a BIB judgment (R12.4(f)): it may be
omitted "if the statute is not being cited for its present application." The
`@Codified` edge is always present as a fact about the statute; whether to
surface it is INVOKE.

**Canonical instances.**

L1a — Session law primary, forward pointer to current code:
> Tax Reduction Act of 1975, Pub. L. No. 94-12, 89 Stat. 26 (codified as
> amended in scattered sections of 26 U.S.C.).

L1a reverse — Code primary, backward pointer:
> 28 U.S.C. § 1652 (originally enacted as Act of June 25, 1948, ch. 646,
> § 1652, 62 Stat. 869, 944).

---

### `@Superseded` [MOVED → draft 2 §Codification and succession]

Records that a prior form of a law has been replaced by a current operative
form and is no longer independently effective. Structurally parallel to
`@Codified`; semantically distinct in that the prior endpoint is no longer
independently operative. A session law cited via `@Superseded` is cited as
history; via `@Codified` it retains its status as a current enactment fact.

```
@Superseded:
  priorId:        key       MANDATORY -- the prior, now-superseded form;
                                           aliases BaseRelation.source

  currentId:      key       MANDATORY -- the current operative form that has
                                           superseded the prior;
                                           aliases BaseRelation.target

  priorLocator:   Locator   OPTIONAL
  currentLocator: Locator   OPTIONAL
```

**Rendering.** Forward: "(current version at [currentId citation])". Reverse:
"(original version at [priorId citation])".

**Canonical instance.**

L1b — Session law primary, superseded form:
> Clayton Act, ch. 323, § 7, 38 Stat. 730, 731–32 (1914) (current version at
> 15 U.S.C. § 18).

---

### `@RedesignatedSuccessor` [MOVED → draft 2 §Codification and succession]

Records that a provision of one instrument has been redesignated as a
provision of a successor instrument, with substantive continuity across the
reorganization. Distinct from `@Superseded` (the prior provision is not
replaced by something new — it is the same provision at a new address) and
from `@Codified` (both endpoints are operative provisions of their respective
instruments, not session-law-to-code).

```
@RedesignatedSuccessor:
  priorId:        key       MANDATORY -- aliases BaseRelation.source
  currentId:      key       MANDATORY -- aliases BaseRelation.target
  priorLocator:   Locator   OPTIONAL  -- expected in virtually all instances
  currentLocator: Locator   OPTIONAL  -- expected in virtually all instances
```

**Rendering.** Forward: "(now [currentId citation])". Reverse: no
Bluebook-specified connector documented; conventional "(formerly [priorId
citation])" is not confirmed by example.

**Canonical instance.** EC Treaty renumbering (R21.9(c)):
> EC Treaty art. 49 (as in effect 2005) (now TFEU art. 56).

---

### `@WillBeCodified` [MOVED → draft 2 §Codification and succession]

Prospective counterpart to `@Codified`. Records that a prior form of a law —
session law or Federal Register publication — will be codified into a current
operative form whose codified location is not yet fully assigned. Covers L1c
(session law to anticipated U.S.C. location), R1b (Fed. Reg. to anticipated
C.F.R. location), and R2 (proposed rules to anticipated C.F.R. location) —
cases previously bundled into `@WillBePublishedIn` but structurally
codification-shaped (asymmetric endpoint kinds; prior-end work-intrinsic
section scheme; positive-law-status applicable) rather than
publication-shaped.

Structurally parallel to `@Codified`: same `priorId`/`currentId` endpoint
slipperiness (work for prior, typically fragment for current); same
work-intrinsic section binding on `priorLocator`; same fragment-level
UnboundLocator binding on `currentLocator`; same `positive_law` escape-hatch
semantics with mutual exclusion against fragment-side `positive_law_policy`.
Difference: relaxed completeness on `currentLocator`. The section slot at
the current end is structurally unavailable until codification completes;
`title` may or may not be known in advance. A locator carrying only `title`
(no `section`) is valid; a locator carrying neither is expressed by omitting
the field entirely. The granularity ordering rule still holds.

```
@WillBeCodified:
  priorId:          key          MANDATORY -- the prior/historical form; same
                                                shape and conventions as
                                                @Codified.priorId; aliases
                                                BaseRelation.source

  currentId:        key          MANDATORY -- the anticipated codified form;
                                                same shape as
                                                @Codified.currentId; aliases
                                                BaseRelation.target

  priorLocator:     Locator      OPTIONAL  -- bound locator at the prior end;
                                                same conventions as
                                                @Codified.priorLocator

  currentLocator:   Locator      OPTIONAL  -- partial bound locator at the
                                                current end; may carry title
                                                alone when assigned; section
                                                slot absent by definition
                                                until codification completes

  forthcoming_date: Date         OPTIONAL  -- anticipated codification date;
                                                month + year when known, year
                                                alone when not; rendered as
                                                "to be codified at" or
                                                "forthcoming" per context

  distribution:     enum         OPTIONAL  -- same conventions as
                                                @Codified.distribution
                      scattered_sections   -- anticipated scattered codification;
                                                currentLocator carries title only

  amended:          bool         OPTIONAL  -- same conventions as
                                                @Codified.amended; relevant
                                                when the prior form has been
                                                further amended after the
                                                referenced version

  positive_law:     bool         OPTIONAL  -- relation-side escape hatch for
                                                statutory positive-law status;
                                                same mutual-exclusion rules
                                                with fragment-side
                                                `positive_law_policy` as on
                                                @Codified.positive_law
```

The "forthcoming" or "to be codified" marker is a rendering consequence of
the relation type, not a stored field.

---

## 4. Editions and reprints

### `@Edition` [MOVED → draft 2 §Editions and reprints]

Records that a work entry is a derived form of a base work — reprint by a
different publisher, new edition, translated version, photoduplicated
reproduction, or any other edition event that leaves the work's intellectual
identity continuous with the original while introducing new publication-level
facts. The entry carries only the delta: fields that differ from the base.
The full bibliographic picture is assembled at render time by overlaying the
edition entry's fields onto the base entry's fields; edition fields take
precedence.

The base entry is always a full, independently keyed work entry. The edition
entry itself is also independently keyed and citable.

**Cardinality.** One base work may have many edition entries, one per edition
event. One edition entry has exactly one base. Chaining (`@Edition` pointing
to another `@Edition`) is structurally permitted; the renderer traverses to
the root to resolve the original-date parenthetical.

**Original-date parenthetical.** The trailing date — `(1853)` in `(Norman Page
ed., Penguin Books 1971) (1853)` — is the root entry's publication date. No
`original_date` field is needed on the edition entry; the `baseId` pointer
provides it.

```
@Edition:
  baseId:      key       MANDATORY -- the root work this edition derives from;
                                        entry type unconstrained;
                                        aliases BaseRelation.source

  publisher:   string    OPTIONAL  -- publisher of this edition; absent when
                                        unchanged from base or inapplicable

  date:        Date      OPTIONAL  -- publication date of this edition;
                                        expected on virtually all editions

  place:       string    OPTIONAL  -- place of publication; expected only for
                                        pre-1900 editions

  edition:     string    OPTIONAL  -- edition designation; e.g., "2d ed.",
                                        "rev. ed.", "photo. reprt."; absent
                                        for a first-edition reprint by a new
                                        publisher where no edition number is
                                        asserted

  editors:     Author[]  OPTIONAL  -- editors of this edition

  translators: Author[]  OPTIONAL  -- translators of this edition; MANDATORY
                                        on @Translation
```

**Canonical instances.**

Pattern C — Different-publisher reprint:
> Charles Dickens, Bleak House 49–55 (Norman Page ed., Penguin Books 1971) (1853).

Pattern D — Photoduplicated reprint:
> Paul W. Gates, History of Public Land Law Development 1 (photo. reprt. 1979) (1968).

---

### `@Translation` [MOVED → draft 2 §Editions and reprints]

Pre-boiled subtype of `@Edition`. Structurally identical but signals explicit
translation intent and enforces at parse time that `translators` is populated.
Using `@Translation` is valid wherever `@Edition` would be valid; the more
general type is not prohibited.

```
@Translation:
  -- inherits all @Edition fields, with one constraint change:

  translators: Author[]  MANDATORY -- at least one translator required;
                                        parse-time error if absent
```

Scope is entry-type-agnostic: applies wherever the base entry type supports
a translated form — `@book`, `@article`, `@statute`, `@treaty`, foreign
`@case`, etc. The foreign and international materials context (R20–R21) is
the primary use case for the base-entry-as-primary-citation direction.

---

### `@PhotoReprint` [MOVED → draft 2 §Editions and reprints]

Pre-boiled subtype of `@Edition` for photoduplicated reprints. The type name
is the photoreprint assertion; the renderer emits "photo. reprt." from the
type, not from a stored field. `publisher` and `editors` are absent by
constraint — photoduplication introduces neither. `date` is the only
meaningful delta over `baseId`.

```
@PhotoReprint:
  -- inherits all @Edition fields, with the following constraint changes:

  date:        Date      MANDATORY -- reprint date; parse-time error if absent
  edition:     string    ABSENT    -- type name supplies the descriptor
  publisher:   string    ABSENT    -- no distinct publisher
  editors:     Author[]  ABSENT    -- no editorial apparatus
```

---

### `@ReprintedIn` [MOVED → draft 2 §Editions and reprints]

Records a verbatim reprint of a work within a physically distinct host
container — an anthology, legislative history compilation, U.S.C.C.A.N., or
similar. The host is always independently keyed as a full work entry; it may
appear elsewhere in the document as its own citation target.

The first page of the piece within the host is an edge-level datum: it
locates the piece within the container prior to any pincite and belongs on
this relation, not on either endpoint entry.

`@ReprintedIn` and `@ReprintedBy` are distinct named types with structurally
similar schemas; the connector phrase and context of reproduction distinguish
them. Either or both may appear on the same source entry simultaneously, and
either may coexist with other relation types (e.g., the Internal Revenue
Amendments example carries both a `@ReprintedIn` and a codification pointer).

```
@ReprintedIn:
  workId:     key            MANDATORY -- the work being reprinted;
                                            aliases BaseRelation.source

  hostId:     key            MANDATORY -- the host container; always a full
                                            keyed work entry, never a fragment
                                            or inline string;
                                            aliases BaseRelation.target

  first_page: BoundLocator   OPTIONAL  -- first page of the piece within the
                                            host; edge-level datum; scheme:
                                            "page"; expected whenever the
                                            host is paginated
```

**Microform reproduction (R18.5)** routes through this type: "microformed on"
is the connector; the Bluebook explicitly routes microform citations through
R1.6 (related authority), the same framework as `@ReprintedIn`. `hostId` is
the microform collection entry; `first_page` carries the fiche or document
identifier as a Locator with scheme `fiche_id` or `collection_id`.

> Cal. Code Regs. tit. 26, § 23-2631(g) (Barclay's 1990), microformed on
> Cal. Code of Reg. 1990 Revised Format, Fiche 143 (Univ. Microforms Int'l).

---

### `@ReprintedBy` [MOVED → draft 2 §Editions and reprints]

Records reproduction of a work by a named entity — digital platform, commercial
publisher, graphics distributor, or similar. The reproducer is always keyed;
it may be a full work entry (`@online`, publisher entry) or a fragment (a
named reproducer carrying date and minimal metadata but no independent
citation identity). Unlike `@ReprintedIn`, the target is never a full
independently-citable container; unlike `@AccessedVia`, the target is never
an inline string.

No first-page locator — the reproducer is not a paginated container. URL is
present for digital reproduction; absent for physical.

```
@ReprintedBy:
  workId:       key     MANDATORY -- the work being reproduced;
                                       aliases BaseRelation.source

  reproducerId: key     MANDATORY -- the reproducing entity; always keyed —
                                       full work entry or fragment; never
                                       inline; aliases BaseRelation.target

  url:          string  OPTIONAL  -- URL to the reproduced work; present for
                                       digital reproduction (Founders Online,
                                       Cambridge Works Online); absent for
                                       physical (Huntington Graphics poster)
```

> James Madison, For the National Gazette (c. Dec. 19, 1791), reprinted by
> Nat'l Archives: Founders Online,
> https://founders.archives.gov/documents/Madison/01-14-02-0145
> [https://perma.cc/69FP-7WVZ].

---

## 5. Publication and access

### `@PublishedIn` [MOVED → draft 2 §Publication and access]

Records the work's place in the published record: the host in which the work
appears and through which it is located in standard citation form. The
distinguishing criterion from `@AccessedVia` is constitutive vs. supplementary:
removing a `@PublishedIn` edge leaves the primary entry without a complete
standard-form citation; removing an `@AccessedVia` edge leaves it citable by
its publication record alone.

For print sources, publication and access coincide — a case in a reporter is
both published there and accessed there — and `@PublishedIn` covers both
aspects without requiring a principled separation.

**Coverage.** Pattern G (piece in host collection), C5 (case in reporter), C9
(case in newspaper, the lowest T1 tier), and U.L.A. (uniform act in
compilation). Patterns A (multivolume), F (supplement), I (named section),
EP (episodic series), and DSU (structural component) do not fit — see the
non-relation closures section and the dedicated relation types for F, I, and
DSU below.

```
@PublishedIn:
  workId:   key           MANDATORY -- the piece or work being published;
                                         aliases BaseRelation.source; any
                                         entry type

  hostId:   key           MANDATORY -- the host container; a fragment
                                         (reporter, journal) or a full work
                                         entry (@book, @newspaper, @online,
                                         etc.); aliases BaseRelation.target

  locator:  BoundLocator  OPTIONAL  -- edge-datum slot values resolved against
                                         the host fragment's UnboundLocator;
                                         carries volume and first_page when
                                         host is a paginated fragment;
                                         absent when the work as a whole is
                                         the citation target with no specific
                                         location within the host (e.g., a
                                         site-level @online citation)
```

**Connector is derivable.** Cases in reporters and articles in journals — the
most common instances — render with no connector word: `187 A.2d 152`, `102
Harv. L. Rev. 4`. The full connector space is: none (fragment hosts — reporter,
journal), "in" (collection hosts — `@book`, `@online`), "on" (`@audio` album
hosts). Derivable from the host's type at render time; no connector field on
the relation.

**No preference field.** The T1 preference ordering among parallel instances
of this relation on a single work entry (official reporter > public domain >
regional > unofficial > database > service > slip > internet > newspaper) is
derivable from the target's type and classification metadata at render time.
The ordering is a property of what the host is, not of the edge.

---

### `@WillBePublishedIn` [MOVED → draft 2 §Publication and access]

Prospective counterpart to `@PublishedIn`. Records that a work is anticipated
to appear in a given host but has not yet been paginated there. Covers R17.3
forthcoming publications, A16 slip opinions, and S2 looseleaf to anticipated
bound form — same-work-different-publication cases where the eventual
pagination is the missing datum.

The codification-shaped prospective cases — L1c (session law to anticipated
U.S.C. location), R1b (Fed. Reg. to anticipated C.F.R. location), and R2
(proposed rules to anticipated C.F.R. location) — moved to
`@WillBeCodified` in section 3. Those cases are structurally codification
(asymmetric endpoint kinds, prior-end work-intrinsic section locator,
positive-law-status applicable), not publication, and conflating them here
muddied both relations.

**Partial BoundLocator.** The locator is always incomplete at BIB time:
`first_page` is structurally unavailable until the work is paginated; `volume`
may or may not be known. The BoundLocator machinery is retained but
completeness validation is relaxed. A locator carrying only `volume` (no
`first_page`) is valid; a locator carrying neither is expressed by omitting
the field entirely. The granularity ordering rule still holds: `volume` may
be present without `first_page`, but not the reverse.

```
@WillBePublishedIn:
  workId:           key          MANDATORY -- the forthcoming work;
                                                aliases BaseRelation.source

  hostId:           key          MANDATORY -- the anticipated publication
                                                host; journal fragment,
                                                reporter fragment, code
                                                fragment, or full work entry;
                                                aliases BaseRelation.target

  locator:          BoundLocator OPTIONAL  -- partial locator; may carry
                                                volume alone when assigned;
                                                first_page slot absent by
                                                definition for this type

  forthcoming_date: Date         OPTIONAL  -- anticipated publication date;
                                                month + year when known, year
                                                alone when not; rendered as
                                                "forthcoming [Month Year]" per
                                                R17.3
```

The "forthcoming" marker is a rendering consequence of the relation type, not
a stored field.

---

### `AccessCurrency` [MOVED → draft 2 §Compound types]

Compound type recording the currency of an access record's content relative to
the current state of the law or database. Used by `@AccessedVia`.

```
AccessCurrency:
  date:            Date      MANDATORY
  mode:            enum      MANDATORY
                     updated            -- "database updated [date]";
                                              maintenance timestamp
                     current_through    -- "database current through [date]";
                                              content currency
                     amendments_through -- "through [date] amendments";
                                              constitution-specific
  scope_exception: string    OPTIONAL   -- partial currency qualification;
                                              e.g., "except for [provision]"
```

---

### `@AccessedVia` [MOVED → draft 2 §Publication and access]

Records a retrieval pathway to a primary entry — the named database or primary
URL through which a work is accessed. Covers J1 (named repository + document
identifier: Westlaw, LexisNexis, DIALOG, etc.) and J2 (primary URL). Multiple
`@AccessedVia` entries may exist for a single primary entry, one per retrieval
pathway.

Scope is strictly retrieval: the primary entry is fully citable by its
publication record without any `@AccessedVia` edge. Archival and preservation
records (J3 perma.cc/DOI, J4 "on file with" custodians) are distinct relation
types — see `@ArchivedAt` and `@PreservedAt`.

`source` names the accessed work. `target` is the platform fragment key when
the platform carries metadata warranting a named fragment; absent when the
platform is inline.

**Fragment threshold.** A platform moves from inline string to named fragment
the moment it carries any self-describing metadata beyond its name.
`"Westlaw"` with an entry-specific currency date is inline; `"West, Westlaw"`
— where `"West"` is publisher metadata about the platform itself — is a
fragment.

**Platform name collision detection.** The TypeScript ViewModel maintains a
document-wide index of inline platform strings. When a new platform fragment
is created, the ViewModel detects collisions with existing inline strings and
demands explicit bibliographer resolution rather than silently promoting
entries. Fragment resolution is authoritative in Rust; the TypeScript
`_isInlined` discriminant is a computed field derived from Rust's current
fragment table, never persisted to the .bib file.

```
@AccessedVia:
  source:      key             MANDATORY -- the primary entry being accessed;
                                              aliases BaseRelation.source;
                                              always a key

  target:      key             OPTIONAL  -- platform fragment key when
                                              platform has fragment-worthy
                                              metadata; absent when platform
                                              is inline; aliases
                                              BaseRelation.target

  platform:    string          COND      -- inline platform name; mandatory
                                              when target absent; absent when
                                              target populated

  document_id: Locator         OPTIONAL  -- database-specific document
                                              identifier; scheme:
                                              database_identifier; e.g.,
                                              "LDCHBK" (Westlaw), "File No.
                                              612" (DIALOG); distinct from
                                              court-assigned document numbers
                                              on @FiledIn edges

  currency:    AccessCurrency  OPTIONAL  -- currency of the access record's
                                              content relative to the current
                                              state of the law or database

  url:         string          OPTIONAL  -- direct URL to the accessed
                                              resource
```

---

## 6. Custody and preservation

### `@ArchivedAt` [MOVED → draft 2 §Custody and preservation]

Records physical custody of a unique object — the "on file with" parenthetical
across its full range of specificity, from "on file with author" to the
complete R23.6 three-component institutional hierarchy. Multiple `@ArchivedAt`
entries may exist for the same work when multiple custody records are relevant
(e.g., original held by one institution and a copy by another).

The custodian field records only current physical responsibility, never a
possessor or previous owner (R23.11). Creator goes in the author/creator
field; possessor goes in a title string or explanatory parenthetical;
custodian goes here and nowhere else.

```
@ArchivedAt:
  workId:     key     MANDATORY  -- the archived work;
                                      aliases BaseRelation.source

  custodian:  string  MANDATORY  -- institution or person with current
                                      physical responsibility; abbreviated
                                      per T6/T7/T10/T13; sentinel value
                                      "author" for "on file with author";
                                      never a possessor or former owner

  collection: string  OPTIONAL   -- principal archive name and subcollections,
                                      largest to smallest, comma-separated;
                                      present only for formally organized
                                      institutional archives; e.g., "Beinecke
                                      Rare Book & Manuscript Library
                                      Repository, Abraham Lincoln Collection"

  location:   string  OPTIONAL   -- filing location: box/folder for paper,
                                      reel for microfiche, record group
                                      number, or URL when the archive exists
                                      only online (R23.8 Chronicling America
                                      case); call numbers only when sole
                                      available categorization; present only
                                      when collection is present
```

> Brooklyn Borough Gas Co. Contract, Exhibit No. 12, N.Y. Pub. Serv. Comm'n,
> No. 15309 (Feb. 28, 1951), on file with N.Y. Pub. Serv. Comm'n.

---

### `@PreservedAt` [MOVED → draft 2 §Custody and preservation]

Records a digital persistence guarantee for a work — a permalink, DOI, or
other stable identifier asserting the work will remain accessible. Multiple
`@PreservedAt` entries are valid when a work carries more than one
preservation guarantee.

Anticipated primarily for `@online` entries. Not structurally constrained to
primary work entries — may target `@AccessedVia` entries when the URL being
preserved lives on an access record rather than the work entry itself.

```
@PreservedAt:
  workId:  key     MANDATORY  -- the work being preserved; typically an
                                   @online entry; aliases BaseRelation.source

  scheme:  enum    MANDATORY
             perma_cc     -- bracketed permalink; renders as
                                [https://perma.cc/...] after the primary URL
             doi          -- Digital Object Identifier
             web_archive  -- e.g., Wayback Machine
             other        -- bibliographer-supplied; requires label field

  label:   string  COND      -- mandatory when scheme = other; used by
                                   renderer in place of a scheme-derived label

  value:   string  MANDATORY -- the URL or identifier value
```

---

## 7. Aboutness

### `@HeardIn` [MOVED → draft 2 §Aboutness]

Records the K-type aboutness relation between a bill and the congressional
hearing at which it was considered. Multiple `@HeardIn` entries express the
one-to-many structure naturally: one entry per bill-hearing pair, all sharing
the same `hearingId`.

The optional `first_page` locator doubles as the M1 access-aid parallel
citation (R13.2(a)), where the hearing print is cited to help the reader
locate the bill text. M1 is thereby resolved as a peer relation rather than
J-type subordination: both endpoints are independently keyed, and the locator
is an edge-level datum. When `first_page` is absent the entry expresses pure
K aboutness (R13.3); when present it additionally serves as the M1 parallel
citation.

```
@HeardIn:
  billId:     @bill | @statute key   MANDATORY  -- the bill under
                                                     consideration;
                                                     aliases BaseRelation.source

  hearingId:  @hearing key            MANDATORY  -- the hearing at which it
                                                     was considered;
                                                     aliases BaseRelation.target

  first_page: BoundLocator            OPTIONAL   -- first page of bill text
                                                     within the hearing print;
                                                     edge-level datum; scheme:
                                                     "page"; present for M1
                                                     parallel citation use
                                                     (R13.2(a)); absent for
                                                     pure K aboutness (R13.3)
```

---

### `@Reviewing` [MOVED → draft 2 §Aboutness]

Records the K-type aboutness relation between a book review or book note and
the work it reviews. Name matches the Bluebook's own connector phrase
("reviewing [Author, Title (Date)]"). Source is the reviewing piece; target is
the reviewed work.

The relation is always semantically present in a book review, but whether to
surface the "reviewing" parenthetical is INVOKE judgment: when the reviewed
work is named in the article title, the parenthetical is redundant and
suppressed (R16). The `@Reviewing` edge is stored regardless — the BIB record
is complete; the renderer decides whether to emit it.

The "Book Note" designation prefix (Pattern K2) belongs on
`@article.designation`, not on this relation. That field is the correct home
for any functional label taken verbatim from the publication.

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
parenthetical structure are rendering behaviors of the type.

> Jane E. Stromseth, Understanding Constitutional War Powers Today: Why
> Methodology Matters, 106 Yale L.J. 845 (1996) (reviewing Louis Fisher,
> Presidential War Power (1995)).

---

## 8. Filing within proceeding

### `@FiledIn` [MOVED → draft 2 §Filing within proceeding]

Records that a document was filed within a case or administrative proceeding.
The filed document is the source; the parent proceeding is the target. Covers
R10.8.3 (court filings and transcripts) and R14.3 (administrative-case
filings, which R14.3 explicitly routes through R10).

The optional `document_number` field carries the court-assigned per-document
docket identifier (e.g., PACER's "Dkt. No. 14"). It is an edge-level datum:
meaningful only in the context of the specific proceeding, with no value
independent of `proceedingId`. Distinct from the case docket number on the
parent `@case` entry (which identifies the case as a whole) and from
`@AccessedVia.document_id` (which is a database-assigned retrieval
identifier).

**Rendering** is parameterized by two independent signals, neither of which is
a field on this relation:

- For `@courtfiling` sources: whether the parent `@case` carries a
  `@PublishedIn` reporter access record determines the form. Decided case:
  reporter citation primary, docket parenthetical — `[doc], [case cite] (No.
  ...)`. Pending case: docket primary, court and filing date parenthetical —
  `[doc], [case name], No. ... ([court] [date])`.
- For `@courtpaper` sources: `court_tier` on the filing entry determines the
  form. SCOTUS/federal: case name + docket primary, reporter suppressed unless
  unavailable. Other courts: reporter citation primary per R10.4, docket as
  fallback.

R14.3 is explicit that filings in administrative cases conform to R10, making
`@adminproceeding` a third valid source type. The `@admincase` entry type is
the natural target for `@adminproceeding` sources; the tribunal and
case_number string fields on `@adminproceeding` are superseded by the keyed
`proceedingId` edge.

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

**Canonical instances.**

Decided case, reporter primary:
> Complaint at 17, Kelly v. Wyman, 294 F. Supp. 893 (S.D.N.Y. 1968)
> (No. 68 Civ. 394).

Pending case, docket primary:
> Brief of Petitioner-Appellant at 48, United States v. Al-Marri, No. 03-3674
> (7th Cir. Nov. 12, 2003).

PACER document number:
> Amended Complaint & Demand for Jury Trial, Viola v. Am. Brands, Inc.,
> No. 85-2496-G (D. Mass. Aug. 1, 1985), Dkt. No. 14.

Composes with `@AccessedVia`:
> Brief for Ringling Bros.-Barnum & Bailey Combined Shows, Inc. et al. as
> Amici Curiae Supporting Respondents, Moseley v. V Secret Catalogue, Inc.,
> 537 U.S. 418 (2003) (No. 01-1015), 2002 WL 1987618.

---

## 9. Structural and extension

### `@Supplements` [MOVED → draft 2 §Structural and extension]

Records the extension of a base work by a supplement. The supplement is the
source; the base work is the target. Both are independently key-bearing and
independently pincitable.

Rendering: the base work's edition and date appear with the supplement's date
in a conjunctive parenthetical — `(4th ed. 1993 & Supp. 1999)` — derived from
the base entry's edition/date fields and the supplement entry's `date` field.
The `&` connector and "Supp." marker are rendering behaviors.

`baseId` is unconstrained pending real-world schema exercise; primary
anticipated target type is `@book`.

```
@Supplements:
  supplementId:  key  MANDATORY  -- the supplement entry (@supplement);
                                      aliases BaseRelation.source

  baseId:        key  MANDATORY  -- the base work being extended;
                                      unconstrained entry type;
                                      aliases BaseRelation.target
```

> 4 Sydney C. Schweitzer & Joseph Rasch, Cyclopedia of Trial Practice § 895
> (2d ed. Supp. 1984).

---

### `@StructuralComponent` [MOVED → draft 2 §Structural and extension]

Records that an independently registered instrument's full citation form
requires naming its structural position within a parent treaty or
institutional architecture. The two facts are distinct: the component has its
own access record, and separately its legal identity includes an explicit
structural position within the parent.

Confirmed case: the DSU (Dispute Settlement Understanding) is registered at
`1869 U.N.T.S. 401` independently of the Marrakesh Agreement (`1867 U.N.T.S.
154`), yet its full citation requires `Marrakesh Agreement..., Annex 2`. The
`@PublishedIn` edge to the U.N.T.S. entry is separate; `@StructuralComponent`
carries only the identity-asserting parent reference and designation.

Short form (`DSU art. 3.7`) does not surface this relation — the hereinafter
establishes independent citation identity and the structural position is not
required once a short form is in play.

Both endpoints unconstrained pending schema exercise; primary confirmed case
is international treaty instruments.

```
@StructuralComponent:
  componentId:   key     MANDATORY  -- the independently registered
                                         instrument;
                                         aliases BaseRelation.source

  parentId:      key     MANDATORY  -- the treaty or instrument in whose
                                         architecture the component holds a
                                         named structural position;
                                         aliases BaseRelation.target

  designation:   string  MANDATORY  -- structural position label; e.g.,
                                         "Annex 2", "Annex 1A"; property of
                                         the pairing, not of either endpoint
                                         alone; plain string
```

> Understanding on Rules and Procedures Governing the Settlement of Disputes
> art. 1, Apr. 15, 1994, Marrakesh Agreement Establishing the World Trade
> Organization, Annex 2, 1869 U.N.T.S. 401.

---

## 10. New entry types introduced by relation work

These entry types emerged from relation analysis and live here pending formal
integration into `entry_type_schema_stripped.md` at the relevant rule chapter
renovation. They are not relations themselves but are tightly coupled to the
relations that introduced them.

### `@supplement` [MOVED → draft 2 §R15 — Books]

A thin delta record representing one issued supplement to a base work.
Carries only the fields that distinguish this supplement from its base; all
other display fields (title, author/editor, publisher, series) are inherited
from the base work via the mandatory `@Supplements` relation. A `@supplement`
entry cannot exist without an accompanying `@Supplements` relation pointing
to its base.

Primary anticipated use: legal treatises and practice guides. Base works of
other types are not excluded but are unconfirmed.

```
@supplement:
  date:      Date    MANDATORY  -- date of this supplement issue; typically
                                     year only; renders as "Supp. [year]" in
                                     the conjunctive date parenthetical

  sequence:  string  OPTIONAL   -- sequential identifier when multiple
                                     supplements are issued in the same year;
                                     e.g., "I", "II"; renders as part of the
                                     "Supp." parenthetical: "Supp. 1991 I",
                                     "Supp. 1992 II"
```

To be formally integrated into `entry_type_schema_stripped.md` at R15
renovation.

---

### `@namedpart` [MOVED → draft 2 §R15 — Books]

An independently citable named section of a work whose authorship is distinct
from the host work's authorship. Canonical cases: Introduction, Foreword,
Preface. The same-author collapse rule — when section author equals work
author, cite as a plain `@book` with a front-matter pincite — means every
`@namedpart` entry has an author distinct from the host author by definition;
no entry is needed for the collapsed case.

The host is the *subject* of the named part, not merely its container.
"Introduction to Jacobs" means the piece frames and engages with Jacobs; the
"to" connector (rendering behavior of this entry type) makes this explicit.
This distinguishes `@namedpart` from Pattern G (`@PublishedIn`) where the
host is a physical container only.

`section_title` is a freeform string — not an enum — because named sections
carry full titles that distinguish parallel sections within the same work:
"Preface to the First Edition" and "Preface to the Second Edition" by
different authors in the same treatise are distinct citable pieces.

`first_page` is a `BoundLocator` that resolves against the host entry's
pagination-zone UnboundLocator matching the declared scheme. Most named parts
begin in arabic main-text pages; front matter in roman numerals requires the
host `@book` to declare a roman-scheme UnboundLocator. Scheme uniqueness on
work entries (see `locator_design.md`) means `BoundLocator.scheme` is a
sufficient selector — no additional disambiguation field needed.

`workId` is the optional base-work backpointer for cases where `hostId` is an
edition entry. The renderer pulls the base-work title from here rather than
from the edition entry; absent when `hostId` already is the base work.

```
@namedpart:
  author:         Author        MANDATORY  -- section author; always distinct
                                                from host work author by the
                                                same-author collapse rule

  section_title:  string        MANDATORY  -- title as it appears in the work;
                                                e.g., "Introduction",
                                                "Foreword", "Preface to the
                                                First Edition"; freeform
                                                string, not an enum

  hostId:         key           MANDATORY  -- the work or edition containing
                                                this section; unconstrained
                                                pending schema exercise

  first_page:     BoundLocator  MANDATORY  -- locates the section within the
                                                host; resolves against the
                                                scheme-matching UnboundLocator
                                                on the host entry

  workId:         key           OPTIONAL   -- base work when hostId is an
                                                edition entry; renderer pulls
                                                base title from here
```

> L. Maria Child, Introduction to Harriet A. Jacobs, Incidents in the Life of
> a Slave Girl 3, 3–4.

To be formally integrated into `entry_type_schema_stripped.md` when the
relevant rule chapter is renovated.

---

## 11. Software-specific

### `@EmulatedVia` [MOVED → draft 2 §Software-specific]

Records that a software work runs via an emulator on a non-native platform.
The emulated software is the primary citation target; the emulator is the
access pathway. Both endpoints are constrained to `@software` entries. The
only confirmed relation type in the schema where an edge carries a mandatory
attribute field.

Platform belongs to the emulation event, not to either software entry: the
same emulator emulating the same title on a different platform is the same
two endpoints with a different platform attribute.

```
@EmulatedVia:
  workId:      @software key  MANDATORY -- the emulated software;
                                            aliases BaseRelation.source

  emulatorId:  @software key  MANDATORY -- the emulator; constrained to
                                            @software; aliases
                                            BaseRelation.target

  platform:    string         MANDATORY -- host platform on which the
                                            emulation runs; e.g., "MacOS",
                                            "Windows"; property of the
                                            emulation event, not of either
                                            software entry
```

---

## 12. Open-ended

### `@StatuteRelatesTo` [MOVED → draft 2 §Open-ended]

Records an open-ended relation from a statute to any other keyed work,
expressed via a bibliographer-supplied connector phrase. Covers the cases
R12.7.4 and R12.8 leave explicitly open — connector phrases that do not fit
any closed typed relation (`@Codified`, `@Repealed`, `@Amended`,
`@InvalidatedBy`, etc.). The source constraint is encoded in the type name:
only R12 entry types may carry this relation.

Purely descriptive R12.8 parentheticals with no secondary work ("requiring
agencies to publish notice of proposed rulemaking") are not instances of this
type — they are annotation fields on the statute entry itself.
`@StatuteRelatesTo` only applies when the parenthetical references another
independently keyed work.

```
@StatuteRelatesTo:
  sourceId:  key     MANDATORY  -- the statute carrying the parenthetical;
                                     constrained to @statute, @bill, @rule,
                                     @modelcode, @ethicsopinion; schema
                                     error if key resolves to any other
                                     entry type; aliases BaseRelation.source

  targetId:  key     MANDATORY  -- the related work; unconstrained entry
                                     type; aliases BaseRelation.target

  connector: string  MANDATORY  -- bibliographer-supplied connector phrase
                                     as rendered in citation output; e.g.,
                                     "corresponds to", "implementing",
                                     "consistent with"
```

---

## 13. Closures: things resolved as NOT relations

These patterns were considered for relation treatment and explicitly resolved
as within-entry concerns or as not needing schema representation at all.

**Pattern A — Multivolume per-volume attribution.** `2 Kent, Commentaries on
American Law` credits only the authors of volume 2. Volume is a work-identity
field when it determines authorial attribution (see `locator_design.md`
§Volume). The multi-volume work is entered as separate work entries, one per
volume (or per credited group), not as a single entry with a containment
relation to a series.

**Pattern E — Pre-1900 preference.** The Bluebook's preference for modern
scholarly editions of pre-1900 works is a BIB judgment: the bibliographer
enters the modern edition as the primary record. No schema flag.

**Pattern B — Translation, base not independently keyed.** `original_date` on
the translated work entry satisfies the rendering requirement; no
`@Translation` or `@Edition` entry, no bib key for the source.

> Sir Gawain and the Green Knight (Christopher Tolkien ed., J.R.R. Tolkien
> trans., George Allen & Unwin Ltd. 1975).

**Pattern C — Different-publisher reprint, base not independently keyed.**
`original_date` on the reprint entry; no `@Edition` created; no bib key for
the original.

> John C.H. Wu, The Golden Age of Zen 214–15 (Image Books 1996) (1975).

**Pattern D — Photoduplicated reprint, base not independently keyed.** Same
resolution as C. When the base IS independently keyed, a plain `@Edition` (or
`@PhotoReprint`) carries the delta.

**Pattern EP — Episodic series membership.** Episode belongs to a named
series (podcast episodes, TV series episodes, etc.). No `first_page` edge
datum; series does not paginate its episodes; rendering conventions are
properties of the work entry type. Field-level concern on the entry type
(`series_title` string or similar), not a schema relation. May re-emerge as a
named fragment type if concrete cross-entry series identity needs arise.

**ULC/uniform act → state enactment.** Independent citations per R12.9.4; not
a relation.

**C1 — Adversary/nonadversary dual name and R10.8.1(b) dual docket.**
Distinct from the stripped `bankruptcy_parent`. Resolved by render-time
composition rather than within-entry compound fields: the main bankruptcy
case and the adversary proceeding are entered as two separate `@case` entries
(main-case = single-party petition-form; adversary = two-party `X v. Y`
form), connected by `@LinkedCases`. The Rust render layer composes the dual
form at cite time from the two entries' own fields, parameterizing on
temporal context (pre-adversary citation of main case alone vs. adversary
slip with composed dual form vs. subsequent history joining both). The
Bluebook's empirical pattern — no adversary-only citation with a `Bankr.`
parenthetical exists in the audited corpus — is consistent with this
composition framing. See `@LinkedCases` for the render-time composition
specification.

**C2 — Consolidation suppression.** Citation convention retains only the
first-listed action and suppresses all others. No schema mechanism to surface
the suppressed actions; the loss is by design.

**R12.8 descriptive parentheticals with no secondary work.** Annotation
fields on the statute entry itself, not instances of `@StatuteRelatesTo`.
Only applies when the parenthetical references another independently keyed
work.

---

## 14. Pattern → relation crosswalk

| Pattern / source | Resolution |
|---|---|
| C5, C9 — case in reporter / newspaper (R10) | `@PublishedIn` |
| C15 — withdrawn case history (R10) | `@CaseHistory.withdrawn_by` |
| G — piece in host (R15, R16, R18) | `@PublishedIn` |
| H — reprinted piece (R15, R12, R13) | `@ReprintedIn` |
| I — named functional section (R15) | `@namedpart` entry type |
| K — book review aboutness (R16) | `@Reviewing` |
| K — hearing aboutness (R13.3) | `@HeardIn` (`first_page` absent) |
| M1 — bill ↔ hearing parallel citation (R13.2(a)) | `@HeardIn` (`first_page` present) |
| L1a — session law ↔ U.S.C. (R12) | `@Codified` |
| L1b — session law superseded by U.S.C. (R12) | `@Superseded` |
| L1c — session law → anticipated U.S.C. (R12) | `@WillBePublishedIn` |
| R1b — Fed. Reg. → anticipated C.F.R. (R14) | `@WillBePublishedIn` |
| R17.3 — forthcoming publications | `@WillBePublishedIn` |
| R18.5 — microform reproduction | `@ReprintedIn` (`fiche_id` scheme) |
| R21.9(c) — EC Treaty renumbering | `@RedesignatedSuccessor` |
| R10.8.3 — court filings | `@FiledIn` |
| R14.3 — administrative case filings | `@FiledIn` |
| R23.7 — court paper case relation | `@FiledIn` |
| R23.6 — archival custody hierarchy | `@ArchivedAt` |
| J1 — named repository + doc ID (Westlaw, Lexis) | `@AccessedVia` |
| J2 — primary URL | `@AccessedVia` |
| J3 — perma.cc / DOI | `@PreservedAt` |
| J4 — "on file with" | `@ArchivedAt` |
| Pattern B (translation) | `@Translation` if base keyed; else `original_date` on entry |
| Pattern C (reprint, diff. publisher) | `@Edition` if base keyed; else `original_date` |
| Pattern D (photoduplicate) | `@PhotoReprint` if base keyed; else `original_date` |
| Pattern F — supplement | `@Supplements` + `@supplement` entry type |
| Pattern DSU — structural component (R21) | `@StructuralComponent` |
| Pattern A — multivolume | not a relation; separate per-volume entries |
| Pattern E — pre-1900 preference | not a relation; BIB judgment |
| Pattern EP — episodic series | not a relation; entry type field |
| Bankruptcy adversary/nonadversary dual name | not a relation; within-entry |
| Bankruptcy multi-opinion proceeding membership | `@LinkedCases` |
| Open-ended R12.7.4 / R12.8 statute parentheticals | `@StatuteRelatesTo` |
| Software emulation (R18 W10) | `@EmulatedVia` |
| Reproduction by named entity | `@ReprintedBy` |

---

## Cross-reference: relation types by primary endpoint type

```
@case                @CaseHistory (both ends), @Treatment (either end),
                     @LinkedCases (member), @PublishedIn (source),
                     @WillBePublishedIn (source), @AccessedVia (source),
                     @Treatment.@InvalidatedBy (byId)

@statute             @Codified, @Superseded, @Treatment.@SupersededByStatute,
                     @Treatment.@Repealed, @Treatment.@Amended,
                     @Treatment.@InterpretedIn (subjectId),
                     @StatuteRelatesTo (sourceId)

@bill                @HeardIn (billId), @Treatment.@SupersededByStatute (byId),
                     @StatuteRelatesTo (sourceId)

@hearing             @HeardIn (hearingId)

@article             @Reviewing (reviewId), @PublishedIn (source)

@book                @Edition (baseId), @Translation (baseId),
                     @PhotoReprint (baseId), @Supplements (baseId),
                     @namedpart (hostId)

@treaty              @RedesignatedSuccessor, @StructuralComponent (parentId)

@courtfiling         @FiledIn (filingId)
@courtpaper          @FiledIn (filingId)
@adminproceeding     @FiledIn (filingId)
@admincase           @FiledIn (proceedingId), @LinkedCases (member)

@online              @PublishedIn (host or source), @PreservedAt,
                     @ReprintedBy (reproducerId)

@software            @EmulatedVia (both ends)

@supplement          @Supplements (supplementId)
@namedpart           @PublishedIn implicit; pagination resolves against host
```

---

## Status of remaining open items

See `Schema_ToDo.md` for the canonical live list of open and deferred items
affecting this schema's final form. As of schema draft 2 prep, no items are
open and blocking; five deferred items ride along into the test drive and can
move back to open if test-driving surfaces forcing cases. Resolved items in
`Schema_ToDo.md` are recorded as [CLOSED] for trace; the prior stale list
maintained here has been removed in favor of a single canonical source.
