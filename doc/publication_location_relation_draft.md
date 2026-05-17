# Publication / Location Relation — Working Draft

The relation type name is deliberately withheld pending resolution of the
containment-vs-access framing question documented below. This draft records
what is known about the structural shape of the relation and where it does
and does not extend across the confirmed containment and access patterns.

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

## Open: containment or access?

The pattern banks put C5 in **Access Machinery** on the reasoning that a case
has independent legal identity — the reporter locates it but does not
constitute it. The observation that a `@case`-to-`@Reporter` edge is
structurally identical to a `@article`-to-journal edge (Pattern G, **Part-
Whole / Containment**) suggests both could be the same relation type, with the
target's type carrying the semantic distinction.

Whether C5 is access or containment affects what other relation types it
unifies with and what the struct is named. This question is deferred until the
containment patterns are worked through below.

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

**Verdict: probably not a relation.** No `first_page` edge datum — the series
does not paginate its episodes. The series membership appears to be a field
on the work entry pointing to a series name or entry, not an edge carrying
locator data. The varied rendering conventions are properties of the work
entry type, not of a relation. Whether EP warrants a thin `series_key`
reference field or is handled entirely by a `series_title` string on the
work entry is open, but it does not fit the located-in shape.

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
@[ContainedIn / PublishedIn — name TBD]:
  workId:   key           MANDATORY -- the piece or work being contained;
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

| Pattern | Fits G/C5 shape? | Notes |
|---------|-----------------|-------|
| G — piece in host | **yes** — primary definition | first_page on edge; "in"/"on" connector |
| C5 — case in reporter | **yes** — structurally identical to G | target type carries court/jurisdiction metadata and T1 tier |
| C9 — case in newspaper | **yes** — same as C5, lowest T1 tier | folds into C5 per pattern_buckets.md |
| A — multivolume | **no** — already resolved | volume is work-identity field, not edge datum |
| F — supplement | **no** — different shape | temporal extension; no first_page; needs @Supplements/@Extends |
| I — named section | **no** — different semantic character | host is the subject of the piece, not merely its container; closer to K (aboutness); needs engagement-family type |
| EP — episodic series | **probably not a relation** | no first_page; series reference field on work entry |
| DSU — structural component | **no** — different character | identity-describing, not access-necessary; needs @StructuralComponent |

The general relation type covers G, C5, and C9.
F, EP, and DSU require separate treatment.

---

## `@WillBePublishedIn` (working name)

Prospective counterpart to the unnamed G/C5 relation. Records that a
work is anticipated to appear in a given host but has not yet been
paginated there. Covers R17.3 forthcoming publications, L1c session-law
to anticipated U.S.C. location, R1b Fed. Reg. to anticipated C.F.R.
location, R2 proposed rules, A16 slip opinions, and S2 looseleaf to
anticipated bound form — all are the same forward-pointer structure.

**BoundLocator edge case.** `first_page` is structurally absent for
every instance of this type: the work has not yet been paginated within
the host. This is not an unknown value — it is inherently unavailable
at BIB time. The full UnboundLocator template-resolution cycle does not
apply. Volume is carried as a plain string when already assigned; the
BoundLocator slot machinery is bypassed entirely for this type.

```
workId:           key     MANDATORY -- the forthcoming work;
                                         aliases BaseRelation.source

hostId:           key     MANDATORY -- the anticipated publication host;
                                         journal fragment, reporter fragment,
                                         code fragment, or full work entry;
                                         aliases BaseRelation.target

volume:           string  OPTIONAL  -- volume number when already assigned;
                                         omit when not yet available per R17.3;
                                         stored as plain string — BoundLocator
                                         slot machinery does not apply

forthcoming_date: Date    OPTIONAL  -- anticipated publication date; month +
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
