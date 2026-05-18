# `@PublishedIn` — Working Draft

This relation type records the work's place in the published record: the
host in which the work appears and through which it is located in standard
citation form. The distinguishing criterion from `@AccessedVia` is
constitutive vs. supplementary: removing a `@PublishedIn` edge leaves the
primary entry without a complete standard-form citation; removing an
`@AccessedVia` edge leaves it citable by its publication record alone.

For print sources the publication venue and access pathway coincide — a
case in a reporter is both published there and accessed there — and
`@PublishedIn` covers both aspects without requiring a principled separation.

---

## Resolved: C5 and C9 unify

Pattern C5 (reporter as case location) and Pattern C9 (newspaper as last-
resort case access, R10.9) are the same relation at different T1 preference
tiers. The relation structure is identical; the target type determines where
it falls in the preference ordering. This was already the conclusion in
`pattern_buckets.md` (C9 folded into C5); the new schema makes explicit why:
the T1 ordering is a property derivable from the target's type at render time,
not a field on the relation.

A case cited to a reporter and a case cited to a newspaper are both: directed
edge from `@case` to a target entry or fragment, carrying a `BoundLocator`
with `volume` and `first_page` slot values resolved against the target's
`UnboundLocator` template. Court and jurisdiction suppression logic fires when
the target is a `@Reporter` fragment that carries those metadata; it does not
fire when the target is a `@newspaper` entry that does not.

---

## Resolved: containment-vs-access framing

The pattern banks put C5 in Access Machinery on the reasoning that a case has
independent legal identity. But the same is true of an article — a journal
does not constitute an article any more than a reporter constitutes a case.
"Independent identity of the piece" does not distinguish C5 from G.

The real distinction is constitutive vs. supplementary (see header). A
reporter citation is `@PublishedIn` because it constitutes the case's place
in the citable record — not because the case is "contained" in the reporter
in any philosophical sense. For print sources, publication and access are the
same fact and do not need to be separated.

---

## Containment patterns: does the relation extend?

### Pattern G — Piece in host collection

The core case. `@incollection` in `@book`; `@article` in journal fragment;
`@audio` track on album; published speech in periodical; online page on site.
The piece and host are both key-bearing. The "in" or "on" connector marks the
relation. `first_page` is always an edge-level datum, never a field on the
piece entry.

**Verdict: yes.** This is the primary definition of the relation. Edge carries:
host key + `BoundLocator` (first_page mandatory; volume when target is a
paginated series without per-volume authorial attribution).

---

### Pattern A — Multivolume per-volume attribution

`2 Kent, Commentaries on American Law` credits only the authors of volume 2.
Volume determines which parties are credited — the cited object IS that volume.

**Verdict: no — already resolved differently.** `locator_design.md` §Volume
establishes that volume is a work-identity field when it determines authorial
attribution. The multi-volume work is entered as separate work entries, one per
volume (or per credited group), not as a single entry with a containment
relation to a series. No relation edge is needed; the volume field on the work
entry is not a `BoundLocator` slot value.

---

### Pattern F — Supplement as temporal base-work extension

The supplement extends the base work without replacing it. `4 Sydney C.
Schweitzer & Joseph Rasch, Cyclopedia of Trial Practice § 895 (2d ed.
Supp. 1984)`. The supplement has no independent citation identity outside its
relationship to the base edition.

**Verdict: does not fit the G/C5 shape.** The supplement carries no `first_page`
edge datum — there is no "supplement begins at page N in the base work." The
relationship is temporal extension, not physical containment within a paginated
host. The base edition date and supplement date appear as a conjunctive
parenthetical `(4th ed. 1993 & Supp. 1999)`, not as a located-in assertion.
Pattern F warrants a distinct relation type — something like `@Supplements` or
`@Extends` — with the base work key on one endpoint and the supplement entry
on the other; rendering is date-parenthetical, not pincite-into-host.

---

### Pattern F — resolved: `@Supplements` and `@supplement`

See `@Supplements` and `@supplement` entries below.

---

### Pattern I — Named functional section with distinct authorship

Introduction, Preface, Foreword — functional designations, not titles. The
section author differs from the work author. `L. Maria Child, Introduction to
Harriet A. Jacobs, Incidents in the Life of a Slave Girl 3, 3–4`. The `3` is
a `first_page` edge datum locating the Introduction within the host.

**Verdict: no — different semantic character.** The edge shape superficially
resembles G (host key + first_page), but the host in Pattern I is the *subject*
of the piece, not merely its container. An introduction is authored in explicit
intellectual relationship to the host work's content; "Introduction to Jacobs"
means "a piece that frames and comments on Jacobs," not "a piece that happens
to be bound in the same volume." The connector phrase makes this overt — "to"
rather than "in" — and the same-author collapse (section author = work author
→ cite as plain `@book` with front-matter pincite) confirms that the
authorship-relative-to-the-host-work is load-bearing, not incidental.

Pattern I is semantically closer to Pattern K (aboutness) than to G. It
warrants a distinct relation type — something in the Reference and Engagement
family — that carries the section type label (Introduction, Preface, Foreword)
as an edge field and the host key as the subject being introduced or framed.
The `first_page` locator is still present as an edge datum, but it is not the
defining feature of the relation the way it is in G.

---

### Pattern EP — Episodic series membership

Episode belongs to a named series. `Strict Scrutiny: The Legality of...`;
`Community: Remedial Chaos Theory (NBC television broadcast, ...)`. Rendering
varies by entry type: colon-prefixed title for `@audio`, comma-separated for
`@online`, small-caps series name for `@tvseries`.

**Verdict: not a relation.** No `first_page` edge datum; the series does not
paginate its episodes; rendering conventions are properties of the work entry
type. Confirmed as a field-level concern on the entry type — `series_title`
string or similar — not a schema relation. May re-emerge as a named fragment
type (`SeriesFragment` or similar) in a post-first-pass schema revision if
concrete cross-entry series identity needs arise, but not tracked until then.

---

### Pattern DSU — Named structural component relation

An independently registered instrument carrying a self-description of its
position within a larger architecture. `Understanding on Rules... art. 1,
Apr. 15, 1994, Marrakesh Agreement..., Annex 2, 1869 U.N.T.S. 401`. The DSU
has its own U.N.T.S. registration; "Annex 2" asserts structural position, not
an access pathway.

**Verdict: does not fit — different character entirely.** The host (Marrakesh
Agreement) is not needed to access the DSU and carries no `first_page` locator
for the DSU within it. The host is named because the DSU's legal identity
includes its position in the treaty architecture. This is identity-describing
containment, not access-necessary containment. DSU warrants a distinct relation
type — `@StructuralComponent` or similar — carrying the host key and the
component designation ("Annex 2", "Protocol") as edge fields; the DSU's own
access record is a separate C5/G-type relation to its U.N.T.S. entry.

---

## Struct draft

Name is TBD pending resolution of the containment-vs-access framing. The
struct follows `BaseRelation` conventions from `authority_relation_schema_draft.md`.

```
@PublishedIn:
  workId:   key           MANDATORY -- the piece or work being published;
                                         aliases BaseRelation.source;
                                         any entry type

  hostId:   key           MANDATORY -- the host container; a fragment (reporter,
                                         journal) or a full work entry (@book,
                                         @newspaper, @online, etc.);
                                         aliases BaseRelation.target

  locator:  BoundLocator  OPTIONAL  -- edge-datum slot values resolved against
                                         the host fragment's UnboundLocator;
                                         carries volume and first_page when host
                                         is a paginated fragment (reporter,
                                         journal); absent when the work as a
                                         whole is the citation target with no
                                         specific location within the host
                                         (e.g., a site-level @online citation)
```

Three observations on this shape:

**Connector is derivable, but the dominant case is no connector.** Cases in
reporters and articles in journals — the most common instances of this relation
— render with no connector word: `187 A.2d 152`, `102 Harv. L. Rev. 4`. The
full connector space is: none (fragment hosts — reporter, journal), "in"
(collection hosts — @book, @online), "on" (@audio album hosts). Derivable from
the host's type at render time; no connector field on the relation.

**No preference field.** The T1 preference ordering among parallel instances
of this relation on a single work entry (official reporter > public domain >
regional > unofficial > database > service > slip > internet > newspaper) is
derivable from the target's type and classification metadata at render time.
The ordering is a property of what the host is, not of the edge.

**BoundLocator resolution.** The BoundLocator on this relation edge resolves
against whatever UnboundLocator the host carries, regardless of whether the
host is a fragment or a full work entry.

---

## Summary

| Pattern | Fits `@PublishedIn`? | Notes |
|---------|-----------------|-------|
| G — piece in host | **yes** — primary definition | first_page on edge; "in"/"on" connector |
| C5 — case in reporter | **yes** — structurally identical to G | target type carries court/jurisdiction metadata and T1 tier |
| C9 — case in newspaper | **yes** — same as C5, lowest T1 tier | folds into C5 per pattern_buckets.md |
| U.L.A. — uniform act in compilation | **yes** | volume + first_page on edge; constitutive of standard Bluebook form; previously miscategorized as access record in r12 bank |
| A — multivolume | **no** — already resolved | volume is work-identity field, not edge datum |
| F — supplement | **no** — different shape | temporal extension; no first_page; needs @Supplements/@Extends |
| I — named section | **no** — different semantic character | host is the subject of the piece, not merely its container; closer to K (aboutness); needs engagement-family type |
| EP — episodic series | **not a relation** | series_title field on work entry; may resurface post-first-pass as SeriesFragment |
| DSU — structural component | **no** — different character | identity-describing, not access-necessary; needs @StructuralComponent |

`@PublishedIn` covers G, C5, C9, and U.L.A.
F, EP, and DSU require separate treatment.

---

## `@WillBePublishedIn`

Prospective counterpart to `@PublishedIn`. Records that a work is
anticipated to appear in a given host but has not yet been paginated
there. Covers R17.3 forthcoming publications, L1c session-law to
anticipated U.S.C. location, R1b Fed. Reg. to anticipated C.F.R.
location, R2 proposed rules, A16 slip opinions, and S2 looseleaf to
anticipated bound form — all are the same forward-pointer structure.

**Partial BoundLocator.** The locator for this relation type is always
incomplete at BIB time: `first_page` is structurally unavailable until
the work is paginated; `volume` may or may not be known. The BoundLocator
machinery is retained — structure and slot typing are preserved — but
completeness validation is relaxed. A locator carrying only `volume`
(no `first_page`) is valid for this type; a locator carrying neither is
expressed by omitting the field entirely. The granularity ordering rule
still holds: `volume` may be present without `first_page`, but not
the reverse.

```
workId:           key          MANDATORY -- the forthcoming work;
                                              aliases BaseRelation.source

hostId:           key          MANDATORY -- the anticipated publication host;
                                              journal fragment, reporter fragment,
                                              code fragment, or full work entry;
                                              aliases BaseRelation.target

locator:          BoundLocator OPTIONAL  -- partial locator; may carry volume
                                              alone when assigned, or be absent
                                              when neither volume nor first_page
                                              is yet known; first_page slot absent
                                              by definition for this relation type

forthcoming_date: Date         OPTIONAL  -- anticipated publication date; month +
                                              year when known, year alone when not;
                                              rendered as "forthcoming [Month Year]"
                                              in the date parenthetical per R17.3
```

The "forthcoming" marker in the date parenthetical is a rendering
consequence of the relation type, not a stored field.

---

## `@EmulatedVia`

Records that a software work runs via an emulator on a non-native
platform. The emulated software is the primary citation target; the
emulator is the access pathway. Both endpoints are constrained to
`@software` entries. The only confirmed relation type in the schema
where an edge carries a mandatory attribute field.

Platform belongs to the emulation event, not to either software entry:
the same emulator emulating the same title on a different platform is
the same two endpoints with a different platform attribute.

```
workId:      @software key  MANDATORY -- the emulated software;
                                           aliases BaseRelation.source

emulatorId:  @software key  MANDATORY -- the emulator; constrained to
                                           @software; aliases
                                           BaseRelation.target

platform:    string         MANDATORY -- host platform on which the
                                           emulation runs; e.g.,
                                           "MacOS", "Windows"; property
                                           of the emulation event, not
                                           of either software entry
```

---

## `@supplement` entry type

A thin delta record representing one issued supplement to a base work.
Carries only the fields that distinguish this supplement from its base;
all other display fields (title, author/editor, publisher, series) are
inherited from the base work via the mandatory `@Supplements` relation.
A `@supplement` entry cannot exist without an accompanying `@Supplements`
relation pointing to its base.

To be formally integrated into `entry_type_schema.md` when R15 renovation
is reached. Primary anticipated use: legal treatises and practice guides.
Base works of other types are not excluded but are unconfirmed.

```
date:      Date    MANDATORY  -- date of this supplement issue; typically
                                    year only; renders as "Supp. [year]"
                                    in the conjunctive date parenthetical

sequence:  string  OPTIONAL   -- sequential identifier when multiple
                                    supplements are issued in the same
                                    year; e.g., "I", "II"; renders as
                                    part of the "Supp." parenthetical:
                                    "Supp. 1991 I", "Supp. 1992 II"
```

---

## `@Supplements`

Records the extension of a base work by a supplement. The supplement is
the source; the base work is the target. The base work and supplement
are both independently key-bearing and independently pincitable.

Rendering: the base work's edition and date appear with the supplement's
date in a conjunctive parenthetical — `(4th ed. 1993 & Supp. 1999)` —
derived from the base entry's edition/date fields and the supplement
entry's `date` field. The `&` connector and "Supp." marker are rendering
behaviors of this relation type.

`baseId` is unconstrained pending real-world schema exercise; primary
anticipated target type is `@book`.

```
supplementId:  key  MANDATORY  -- the supplement entry (@supplement);
                                     aliases BaseRelation.source

baseId:        key  MANDATORY  -- the base work being extended;
                                     unconstrained entry type pending
                                     schema exercise; aliases
                                     BaseRelation.target
```

---

## `@namedpart` entry type

An independently citable named section of a work whose authorship is
distinct from the host work's authorship. Canonical cases: Introduction,
Foreword, Preface. The same-author collapse rule — when section author
equals work author, cite as a plain `@book` with a front-matter pincite —
means every `@namedpart` entry has an author distinct from the host author
by definition; no entry is needed for the collapsed case.

The host is the *subject* of the named part, not merely its container.
"Introduction to Jacobs" means the piece frames and engages with Jacobs;
the "to" connector (rendering behavior of this entry type) makes this
explicit. This distinguishes `@namedpart` from Pattern G (`@PublishedIn`)
where the host is a physical container only.

`section_title` is a freeform string — not an enum — because named sections
carry full titles that distinguish parallel sections within the same work:
"Preface to the First Edition" and "Preface to the Second Edition" by
different authors in the same treatise are distinct citable pieces.

`first_page` is a `BoundLocator` that resolves against the host entry's
pagination-zone UnboundLocator matching the declared scheme. Most named
parts begin in arabic main-text pages; front matter in roman numerals
requires the host `@book` to declare a roman-scheme UnboundLocator.
Scheme uniqueness on work entries (see `locator_design.md`) means
`BoundLocator.scheme` is a sufficient selector — no additional disambiguation
field needed.

`workId` is the optional base-work backpointer for cases where `hostId`
is an edition entry. The renderer pulls the base-work title from here
rather than from the edition entry; absent when `hostId` already is the
base work.

"to" connector and the section title label are rendering behaviors of this
entry type. To be formally integrated into `entry_type_schema.md` when
the relevant rule chapter is renovated.

```
@namedpart:
  author:         Author        MANDATORY  -- section author; always distinct
                                                from host work author by the
                                                same-author collapse rule

  section_title:  string        MANDATORY  -- title as it appears in the work;
                                                e.g., "Introduction", "Foreword",
                                                "Preface to the First Edition";
                                                freeform string, not an enum

  hostId:         key           MANDATORY  -- the work or edition containing
                                                this section; unconstrained
                                                pending schema exercise

  first_page:     BoundLocator  MANDATORY  -- locates the section within the
                                                host; resolves against the
                                                scheme-matching UnboundLocator
                                                on the host entry; entry-level
                                                datum, not a pincite slot

  workId:         key           OPTIONAL   -- base work when hostId is an
                                                edition entry; renderer pulls
                                                base title from here
```

---

## `@StructuralComponent`

Records that an independently registered instrument's full citation form
requires naming its structural position within a parent treaty or
institutional architecture. The two facts are distinct: the component
has its own access record (its own U.N.T.S. registration, separate from
the parent's), and separately its legal identity includes an explicit
structural position within the parent.

Confirmed case: the DSU (Dispute Settlement Understanding) is registered
at `1869 U.N.T.S. 401` independently of the Marrakesh Agreement
(`1867 U.N.T.S. 154`), yet its full citation requires
`Marrakesh Agreement..., Annex 2`. The `@PublishedIn` edge to the
U.N.T.S. entry is separate; `@StructuralComponent` carries only the
identity-asserting parent reference and designation.

Short form (`DSU art. 3.7`) does not surface this relation — the
hereinafter establishes independent citation identity and the structural
position is not required once a short form is in play.

**Rendering**: renderer pulls the parent's title from the `parentId`
bib entry; the bibliographer does not maintain a redundant name string.
Parent title and designation appear as a comma-separated continuation
between the component's own date and its `@PublishedIn` access record:
`..., Apr. 15, 1994, Marrakesh Agreement..., Annex 2, 1869 U.N.T.S. 401`.

Both endpoints unconstrained pending schema exercise; primary confirmed
case is international treaty instruments.

```
@StructuralComponent:
  componentId:   key     MANDATORY  -- the independently registered instrument;
                                        aliases BaseRelation.source

  parentId:      key     MANDATORY  -- the treaty or instrument in whose
                                        architecture the component holds a named
                                        structural position; aliases
                                        BaseRelation.target; unconstrained
                                        pending schema exercise

  designation:   string  MANDATORY  -- structural position label; e.g., "Annex 2",
                                        "Annex 1A"; property of the pairing, not
                                        of either endpoint alone; plain string,
                                        no typing needed
```
