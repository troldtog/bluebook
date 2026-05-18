# Temporal / Lifecycle Relation Types — Working Draft

Schema notation follows `entry_type_schema_stripped.md` conventions.
Open questions are flagged inline with **[OPEN]**.

---

## Relation inventory

| Pattern | Type | Status |
|---------|------|--------|
| L1a — Session law → existing code (current) | `@Codified` | drafted below |
| L1b — Session law → existing code (session law now obsolete) | `@Superseded` | drafted below |
| L1-approx — "corresponds to" approximate lineage | open `BaseRelation` with `connector` field | see `Schema_ToDo.md` |
| EC Treaty renumbering (R21.9(c)) | `@RedesignatedSuccessor` | drafted below |
| B — Translation (base independently keyed) | `@Translation` (pre-boiled `@Edition`) | drafted below |
| C — Different-publisher reprint (base independently keyed) | `@Edition` | drafted below |
| D — Photoduplicated reprint (base independently keyed) | `@Edition` (possibly `@PhotoReprint` TBD) | drafted below |
| L1c — Prospective codification pointer | `@WillBePublishedIn` | in `publication_location_relation_draft.md` |
| R1b — Fed. Reg. with prospective CFR pointer | `@WillBePublishedIn` | in `publication_location_relation_draft.md` |
| R2, A16 — Prospective publication pointers | `@WillBePublishedIn` | in `publication_location_relation_draft.md` |
| E — Pre-1900 preference | not a relation | BIB judgment; closed below |
| B — Translation (base not independently keyed) | not a relation | `original_date` field on translated entry; closed below |
| C — Different-publisher reprint (base not independently keyed) | not a relation | `original_date` field; closed below |
| D — Photoduplicated reprint (base not independently keyed) | not a relation | `original_date` field; closed below |
| ULC/uniform act → state enactment | not a relation | independent citations per R12.9.4; closed |

---

## `@Codified`

Records the codification relation between a prior form of a law — session
law, Federal Register publication, or historical treaty provision — and its
current operative form: U.S.C. provision, C.F.R. section, or successor
instrument provision. The edge is bidirectionally traversable: the connector
phrase changes participial form depending on which end is the primary
citation target, but the underlying directed edge is the same in both
directions.

The two endpoints carry independent locators. The section or article number
at the prior end and at the current end frequently differ — the Taft-Hartley
§ 301(a) vs. 29 U.S.C. § 185(a) case is the canonical instance — and both
must be representable as independent datums on the relation, not assumed to
be identical.

The `positive_law` flag captures the statutory distinction between a title
enacted into positive law (code text is authoritative) and a title not so
enacted (session law text governs when session law and code text diverge).
This attribute is inapplicable to regulatory and treaty instances of the
relation and is absent in those cases.

```
@Codified:
  priorId:        key       MANDATORY -- the prior/historical form: session law
                                           (Pub. L. No. ..., ch. ...) or Fed. Reg.
                                           publication; aliases BaseRelation.source

  currentId:      key       MANDATORY -- the current operative form: U.S.C.
                                           provision or C.F.R. section;
                                           aliases BaseRelation.target

  priorLocator:   Locator   OPTIONAL  -- section at the prior end; independent
                                           of currentLocator; expected whenever the
                                           cited provision is identified at the
                                           section level at the prior end

  currentLocator: Locator   OPTIONAL  -- section at the current end; independent
                                           of priorLocator; may be partially bound
                                           when distribution is scattered_sections
                                           (title present, section absent by
                                           assertion — see locator_design.md);
                                           expected whenever the cited provision is
                                           identified at the section level at the
                                           current end

  distribution:   enum      OPTIONAL  -- absent: single current provision (default)
                    scattered_sections -- codified material distributed across
                                           multiple sections of the identified
                                           title; currentLocator carries title
                                           only; renderer emits "scattered sections
                                           of [title]" in place of a section
                                           number; scattered_titles withheld
                                           pending a concrete example

  amended:        bool      OPTIONAL  -- when true, forward connector is "codified
                                           as amended at"; when absent or false,
                                           connector is "codified at"; BIB judgment:
                                           whether the current codified text reflects
                                           amendments not present in the session law
```

`positive_law` has been removed from this relation. It is a property of the
target statute entry, not of the codification edge. See `Schema_ToDo.md`.

### Rendering by traversal direction

**Forward traversal** (`priorId` is the primary citation target):

- → "(codified as amended at [currentId citation])"
- `distribution: scattered_sections` → "(codified as amended in scattered sections
  of [title])"

The forward-pointer parenthetical is a BIB judgment (R12.4(f)): it may be omitted
"if the statute is not being cited for its present application." The `@Codified`
edge is always present as a fact about the statute; whether to surface it is an
INVOKE decision.

**Reverse traversal** (`currentId` is the primary citation target):

- → "(originally enacted as [priorId citation])"

### Canonical instances

**L1a — Session law primary, forward pointer to current code:**

> Tax Reduction Act of 1975, Pub. L. No. 94-12, 89 Stat. 26 (codified as amended in
> scattered sections of 26 U.S.C.).

`priorId`: the `@statute` session law entry; `currentId`: the U.S.C. title entry;
`distribution: scattered_sections`.

**L1a reverse — Code primary, backward pointer:**

> 28 U.S.C. § 1652 (originally enacted as Act of June 25, 1948, ch. 646,
> § 1652, 62 Stat. 869, 944).

`currentId` is the primary citation target; renderer emits "originally enacted as"
with the `priorId` citation.

### Closure — forward connector

**[CLOSED] "Codified as amended at" vs. "codified at."** "As amended" is a factual
assertion, not a hedge: it asserts that the current codified text differs from the
session law text due to subsequent amendment. "Codified at" asserts congruence. Both
are valid forms; the choice is a BIB judgment. Encoded as `amended: bool OPTIONAL`
on the relation: absent or false → "codified at"; true → "codified as amended at."

---

## `@Superseded`

Records that a prior form of a law has been replaced by a current operative form
and is no longer independently effective. The prior form may still be cited
historically, but it is not operative law. Structurally parallel to `@Codified`;
semantically distinct in that the prior endpoint is no longer independently
operative. A session law cited via `@Superseded` is cited as history; a session
law cited via `@Codified` retains its status as a current enactment fact.

```
@Superseded:
  priorId:        key       MANDATORY -- the prior, now-superseded form;
                                           aliases BaseRelation.source

  currentId:      key       MANDATORY -- the current operative form that has
                                           superseded the prior;
                                           aliases BaseRelation.target

  priorLocator:   Locator   OPTIONAL  -- section at the prior end; independent
                                           of currentLocator

  currentLocator: Locator   OPTIONAL  -- section at the current end; independent
                                           of priorLocator
```

### Rendering by traversal direction

**Forward traversal** (`priorId` is the primary citation target):

- → "(current version at [currentId citation])"

**Reverse traversal** (`currentId` is the primary citation target):

- → "(original version at [priorId citation])"

### Canonical instances

**L1b — Session law primary, superseded form:**

> Clayton Act, ch. 323, § 7, 38 Stat. 730, 731–32 (1914) (current version at
> 15 U.S.C. § 18).

`priorId`: Clayton Act session law entry; `currentId`: 15 U.S.C. § 18 entry;
`priorLocator`: § 7; `currentLocator`: § 18.

**L1b reverse — Code primary, backward pointer:**

> Clayton Act § 7, 15 U.S.C. § 18 (original version at ch. 323, § 7, 38 Stat. 730,
> 731–32 (1914)).

Same edge; `currentId` is the primary citation target.

---

## `@RedesignatedSuccessor`

Records that a provision of one instrument has been redesignated as a provision of
a successor instrument, with substantive continuity across the reorganization.
Distinct from `@Superseded` (the prior provision is not replaced by something new —
it is the same provision at a new address) and from `@Codified` (both endpoints are
operative provisions of their respective instruments, not a session law being
compiled into a code).

The canonical instance is EU treaty succession: when the Amsterdam Treaty renumbered
EC Treaty articles into TFEU articles, the provisions themselves continued with new
designations in a successor instrument.

```
@RedesignatedSuccessor:
  priorId:        key       MANDATORY -- the provision in the earlier instrument;
                                           aliases BaseRelation.source

  currentId:      key       MANDATORY -- the redesignated provision in the
                                           successor instrument;
                                           aliases BaseRelation.target

  priorLocator:   Locator   OPTIONAL  -- article or section in the prior
                                           instrument; expected in virtually
                                           all instances

  currentLocator: Locator   OPTIONAL  -- article or section in the successor
                                           instrument; expected in virtually
                                           all instances
```

### Rendering by traversal direction

**Forward traversal** (`priorId` is the primary citation target):

- → "(now [currentId citation])"

**Reverse traversal** (`currentId` is the primary citation target):

No Bluebook-specified connector is documented. "(formerly [priorId citation])" is
the conventional form but is not confirmed by a Bluebook example.

### Canonical instances

**EC Treaty renumbering (R21.9(c)):**

> EC Treaty art. 49 (as in effect 2005) (now TFEU art. 56).

`priorId`: EC Treaty entry; `currentId`: TFEU entry; `priorLocator`: art. 49;
`currentLocator`: art. 56.

---

## `@Edition`

Records that a work entry is a derived form of a base work — a reprint by a
different publisher, a new edition, a translated version, a photoduplicated
reproduction, or any other edition event that leaves the work's intellectual
identity continuous with the original while introducing new publication-level
facts. The entry carries only the delta: fields that differ from the base. The
full bibliographic picture is assembled at render time by overlaying the edition
entry's fields onto the base entry's fields; edition fields take precedence when
both are present.

The base entry is always a full, independently keyed work entry. The edition
entry itself is also independently keyed and citable.

**Cardinality.** One base work may have many edition entries, one per edition
event. One edition entry has exactly one base. Chaining (`@Edition` pointing to
another `@Edition`) is structurally permitted; the renderer traverses to the root
to resolve the original-date parenthetical.

**Original-date parenthetical.** The trailing date parenthetical — `(1853)` in
`(Norman Page ed., Penguin Books 1971) (1853)` — is the root entry's publication
date. No `original_date` field is needed on the edition entry; the `baseId`
pointer provides it.

```
@Edition:
  baseId:      key       MANDATORY -- the root work this edition derives from;
                                        entry type of baseId unconstrained;
                                        aliases BaseRelation.source

  publisher:   string    OPTIONAL  -- publisher of this edition; absent when
                                        unchanged from base or inapplicable
                                        (e.g., photoduplicated reprints)

  date:        Date      OPTIONAL  -- publication date of this edition; expected
                                        on virtually all edition entries

  place:       string    OPTIONAL  -- place of publication; expected only for
                                        pre-1900 editions where place is required

  edition:     string    OPTIONAL  -- edition designation rendered in the
                                        edition parenthetical; e.g., "2d ed.",
                                        "rev. ed.", "photo. reprt."; absent for
                                        a first-edition reprint by a new publisher
                                        where no edition number is asserted

  editors:     Author[]  OPTIONAL  -- editors of this edition; absent when
                                        unchanged from base or inapplicable

  translators: Author[]  OPTIONAL  -- translators of this edition; absent when
                                        this is not a translation; MANDATORY
                                        on @Translation (see below)
```

### Rendering

**Primary = edition entry** (citing a specific edition — common case):

> Charles Dickens, Bleak House 49–55 (Norman Page ed., Penguin Books 1971) (1853).

Author and title from the base entry; `editors`, `publisher`, `date` from the
edition entry; root entry `date` supplies the trailing `(1853)`.

**Primary = base entry** (original is the citation target; edition is secondary):

The renderer traverses `@Edition` entries whose `baseId` matches the primary
citation and surfaces them as secondary pointers per the applicable rule — the
foreign materials case for `@Translation`. The base entry carries no field pointing
to its editions; the relation is discovered by traversal.

### Canonical instances

**C — Different-publisher reprint:**

> Charles Dickens, Bleak House 49–55 (Norman Page ed., Penguin Books 1971) (1853).

`baseId`: Dickens root entry; `editors`: [Norman Page]; `publisher`: Penguin Books;
`date`: 1971. No `edition` field — no edition number asserted.

**D — Photoduplicated reprint:**

> Paul W. Gates, History of Public Land Law Development 1 (photo. reprt. 1979) (1968).

`baseId`: Gates root entry; `edition`: "photo. reprt."; `date`: 1979. `publisher`
and `editors` absent — photoduplication has no distinct publisher or editor.

---

## `@Translation`

Pre-boiled subtype of `@Edition`. Structurally identical to `@Edition` but signals
explicit translation intent and enforces at parse time that `translators` is
populated. Using `@Translation` is valid wherever `@Edition` would be valid; the
more general type is not prohibited. The specific subtype is preferred when the
bibliographer intends to assert translation character and wants parse-time
enforcement of translator presence.

```
@Translation:
  -- inherits all @Edition fields, with one constraint change:

  translators: Author[]  MANDATORY -- at least one translator required;
                                        parse-time error if absent;
                                        this is the only field that
                                        differs from plain @Edition
```

**Directionality.** Encoded in `@Edition`'s field names: `baseId` is always the
original (authoritative source); the edition entry is always the derived work.
`@Translation` inherits this asymmetry. One original may have many `@Translation`
entries; one `@Translation` entry has exactly one base.

**Scope.** Entry-type-agnostic: applies wherever the base entry type supports a
translated form — `@book`, `@article`, `@statute`, `@treaty`, `@case` (foreign
cases), and others. The foreign and international materials context (R20–R21) is
the primary use case for the base-entry-as-primary-citation direction.

---

## `@PhotoReprint`

Pre-boiled subtype of `@Edition` for photoduplicated reprints. The type name
is the photoreprint assertion; the renderer emits "photo. reprt." from the
type, not from a stored field. `publisher` and `editors` are absent by
constraint — photoduplication introduces neither. `date` is the only
meaningful delta over `baseId` and is mandatory.

```
@PhotoReprint:
  -- inherits all @Edition fields, with the following constraint changes:

  date:        Date      MANDATORY -- reprint date; the defining publication
                                        fact; parse-time error if absent

  edition:     string    ABSENT    -- type name supplies the descriptor;
                                        parse-time error if present

  publisher:   string    ABSENT    -- no distinct publisher; parse-time
                                        error if present

  editors:     Author[]  ABSENT    -- no editorial apparatus; parse-time
                                        error if present
```

### Canonical instance

> Paul W. Gates, History of Public Land Law Development 1 (photo. reprt. 1979) (1968).

`baseId`: Gates root entry; `date`: 1979. Root entry `date` supplies the
trailing `(1968)`.

---

## Closures

### E — Pre-1900 preference (Pattern E, R15)

Not a relation. The Bluebook's preference for modern scholarly editions of pre-1900
works is a BIB judgment: the bibliographer enters the modern edition as the primary
record. No schema flag proposed. When a pre-1900 root work is represented as a full
entry and a modern edition as an `@Edition` over it, the `place` field belongs on
the root entry; no `place` on the edition entry is expected.

### B — Translation, base not independently keyed (Pattern B, R15)

Not a relation. `original_date` on the translated work entry satisfies the Bluebook
rendering requirement. No `@Translation` or `@Edition` entry is created; no bib key
is issued to the source work.

> Sir Gawain and the Green Knight (Christopher Tolkien ed., J.R.R. Tolkien trans.,
> George Allen & Unwin Ltd. 1975).

Sir Gawain carries no `original_date` parenthetical; the source work is entirely
implicit. No schema representation required.

### C — Different-publisher reprint, base not independently keyed (Pattern C, R15)

Not a relation. `original_date` on the reprint entry suffices; no `@Edition` is
created and no bib key is issued to the original.

> John C.H. Wu, The Golden Age of Zen 214–15 (Image Books 1996) (1975).

### D — Photoduplicated reprint, base not independently keyed (Pattern D, R15)

Not a relation. Same resolution as C: `original_date` on the work entry, no
`@Edition` created, no bib key for the original. When the base IS independently
keyed, a plain `@Edition` (or `@PhotoReprint` if adopted) carries
`{edition: "photo. reprt.", date: 1979}` as the delta.
