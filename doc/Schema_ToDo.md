# Claude-Biber Schema Design — Open Items

Design decisions and open questions that gate schema work. These are not
implementation tasks; they are schema-level choices that must be resolved
before the affected entry types or relation types can be finalized.

Items marked **[OPEN]** are unresolved. Items marked **[CLOSED]** record
the resolution for reference.

---

## Relation types

- [x] **[CLOSED] Open relation between work and relevant other work.**
  Resolved as `@StatuteRelatesTo` in `authority_relation_schema_draft.md`.
  Source constrained to R12 entry types (`@statute`, `@bill`, `@rule`,
  `@modelcode`, `@ethicsopinion`); target unconstrained. `connector: string`
  MANDATORY is the bibliographer-supplied phrase. R12.8 descriptive
  parentheticals with no secondary work ("requiring agencies to publish
  notice…") are annotation fields on the statute entry, not instances of
  this type.

- [x] **[CLOSED] Subdivide `@Codified` into semantically distinct types.**
  Resolved as three distinct types fully drafted in
  `temporal_lifecycle_relation_draft.md`: `@Codified` (session law →
  operative code, both ends live), `@Superseded` (prior form →
  superseding form, prior no longer operative), `@RedesignatedSuccessor`
  (treaty provision → redesignated provision in successor instrument).
  `status` and `lineage_mode` fields removed. `positive_law` removed from
  the relation (see separate item). `distribution: scattered_sections` on
  `@Codified`; `scattered_titles` withheld (YAGNI). ULC/uniform act →
  state enactment confirmed as not a relation type.

- [ ] **[OPEN] `positive_law` placement.** Currently on `@Codified`
  relation; belongs on the `@statute` entry type (or a shared fragment)
  so it is available when a statute is cited without any codification
  relation in the bib. Extends to state codes (same distinction applies
  per R12.2(c)); does not extend to CFR entries (the regulatory
  authority structure is sui generis and `positive_law` is a statutory
  concept).

- [x] **[CLOSED] `@PhotoReprint` named subtype.** Drafted in
  `temporal_lifecycle_relation_draft.md`. Type name is the photoreprint
  assertion; renderer emits "photo. reprt." from the type. `date` is the
  only mandatory delta over `baseId`; `edition`, `publisher`, and `editors`
  are absent by constraint.

- [x] **[CLOSED] Archival/preservation relation (J3/J4).** Resolved as two
  distinct types in `authority_relation_schema_draft.md`. `@ArchivedAt` covers
  the full "on file with" custody spectrum: `custodian` (institution name or
  `"author"` sentinel) + optional `collection` + optional `location` for the
  R23.6 three-component hierarchy. `@PreservedAt` covers digital persistence
  guarantees (Perma.cc, DOI, web archive, other) with `scheme` + `value` +
  COND `label`; anticipated primarily for `@online` entries but not constrained
  to them. The two types are additive and independent: a digitized archival
  document carries `@ArchivedAt` on the physical entry and `@PreservedAt` on
  the `@online` entry, never both on the same node.

- [x] **[CLOSED] `@Supplements` relation type and `@supplement` entry type
  (Pattern F).** Resolved in `publication_location_relation_draft.md`.
  `@supplement` is a thin delta entry carrying only `date` (MANDATORY) and
  `sequence` (OPTIONAL — "I", "II" etc. for multiple supplements in the same
  year); all other fields inherited from the base via the mandatory `@Supplements`
  relation. `@Supplements` connects `supplementId` → `baseId`; `baseId`
  unconstrained pending schema exercise (primary anticipated type `@book`).
  Rendering: conjunctive date parenthetical `(4th ed. 1993 & Supp. 1999)`;
  `&` connector and "Supp." marker are rendering behaviors of the type.
  `@supplement` to be formally integrated into `entry_type_schema.md` at R15
  renovation.

- [x] **[CLOSED] `@namedpart` entry type for named sections (Pattern I).**
  Fully drafted in `publication_location_relation_draft.md`. Resolved as
  an entry type (not a relation), same pattern as `@webcomment`. Fields:
  `author` MANDATORY (always distinct from host author by same-author
  collapse rule), `section_title: string` MANDATORY (freeform — not enum;
  "Preface to the First Edition" is a full title distinguishing parallel
  sections by different authors), `hostId` MANDATORY, `first_page:
  BoundLocator` MANDATORY (resolves against scheme-matching UnboundLocator
  on host; scheme uniqueness invariant on work entries means BoundLocator
  scheme is a sufficient selector — see `locator_design.md`), `workId`
  OPTIONAL (base work when hostId is an edition). "to" connector and
  section label are rendering behaviors of the entry type. Host `@book`
  carrying roman-numeral front matter declares a roman-scheme UnboundLocator
  alongside the default arabic one. To be formally integrated into
  `entry_type_schema.md` at relevant rule chapter renovation.

- [x] **[CLOSED] `@StructuralComponent` relation type (Pattern DSU).**
  Fully drafted in `publication_location_relation_draft.md`. Records
  that an independently registered instrument's full citation form
  requires naming its structural position within a parent treaty or
  institutional architecture — identity-asserting, not access-necessary.
  DSU (own U.N.T.S. at 1869 U.N.T.S. 401) citing Marrakesh Agreement +
  "Annex 2" is the only confirmed case; both endpoints unconstrained
  pending schema exercise. Edge fields: `componentId` (source),
  `parentId` (target), `designation: string` MANDATORY. Renderer pulls
  parent title from `parentId` entry; short form does not surface the
  relation. Separate from the component's `@PublishedIn` edge to its
  own access record.

- [x] **[CLOSED] Web comment entry type and host relation (Pattern W2).**
  Resolved as a standalone `@webcomment` entry type (not a subtype of
  `@online`; not a relation entry). The citation structure is too distinct
  to be a variant of `@online`: no title field ("Comment" is a rendered
  type label), mandatory host reference, and URL inheritance from the host.
  To be formally added to `entry_type_schema.md` when R18 renovation is
  reached.

  ```
  @webcomment:
    commenter:  Author      OPTIONAL  -- name or username; omitted when anonymous
    date:       Date        MANDATORY -- date and time of the comment; time
                                          component encouraged per R18.2.2(c)
    hostId:     @online key MANDATORY -- the article or page being commented on;
                                          constrained to @online; URL and archival
                                          record rendered from host entry when
                                          url field is absent
    url:        string      OPTIONAL  -- direct URL to the comment itself when
                                          the platform provides one; overrides
                                          host URL in rendered output when present;
                                          deliberate departure from R18.2.2(a),
                                          which provides no comment-level URL —
                                          included because many platforms (Reddit,
                                          YouTube, etc.) assign per-comment URLs
                                          and suppressing them would discard
                                          precision the bibliographer has
  ```

  "Comment" type label, "on" connector, and URL rendering are all
  rendering behaviors of the entry type, not schema fields.

- [x] **[CLOSED] Hearing-to-bills one-to-many relation (R13).** Resolved as
  `@HeardIn` in `authority_relation_schema_draft.md`. Source = bill, target =
  hearing ("Bill HeardIn Hearing"). One entry per bill-hearing pair; multiple
  entries sharing the same `hearingId` express the one-to-many structure. Optional
  `first_page` locator covers the M1 access-aid case simultaneously (see below).

- [x] **[CLOSED] Peer-relation vs. J-type subordination (R13).** Resolved as
  peer relation via `@HeardIn`. Both endpoints are independently keyed; the
  optional `first_page` locator is an edge-level datum. No field on the bill
  entry is needed. The R13.2(a) M1 parallel citation (hearing cited to help
  locate a bill) is covered by `@HeardIn` with `first_page` present; the K
  aboutness case (R13.3, hearing about bills) is covered with `first_page`
  absent.

---

## Drafted types awaiting review

- [x] **[CLOSED] `@WillBePublishedIn`.** Fully drafted in
  `publication_location_relation_draft.md`. Covers prospective publication
  pointers across all contexts: L1c (session law → anticipated U.S.C.),
  R1b (Fed. Reg. → anticipated C.F.R.), R2 (proposed rules), A16 (slip
  opinions), R17.3 (forthcoming publications). `locator: BoundLocator OPTIONAL`
  with relaxed completeness validation — volume alone is valid; first_page
  absent by definition for this type; neither present expressed by omitting
  the field. Granularity ordering rule still holds (volume without first_page
  valid; reverse is not). "forthcoming" marker is a rendering consequence of
  the relation type, not a stored field.

- [x] **[CLOSED] `@EmulatedVia`.** Fully drafted in
  `publication_location_relation_draft.md`. Records that a software work
  runs via an emulator on a non-native platform; the only confirmed relation
  type where the edge carries a mandatory attribute field (`platform`).
  `platform` is a property of the emulation event, not of either endpoint;
  same emulator + same title + different platform = same two endpoints with
  different attribute value.

---

## Stripped fields without a drafted relation

Gaps identified by cross-referencing `entry_type_schema_stripped.md` against
the three relation drafts. Each item below was a per-entry field stripped
during the source-relation redesign whose semantic content is not yet
captured by any drafted relation type.

- [ ] **[OPEN] Book review aboutness relation (R16 Pattern K).** Replaces
  the stripped `@article.reviewed_work` field. The R15-16 bank
  (`doc/banks/relation_examples_r15-16.md:396-450`) confirms a distinct
  "reviewing" aboutness relation is required — not a reuse of any
  derivation or containment type. Structurally parallel to `@HeardIn`
  (which carries the K-aboutness for bills→hearings): keyed secondary
  entity, directed edge from the reviewing piece to the reviewed work.
  Source constrained to `@article` (and possibly `@magazine`,
  `@newspaper`); target unconstrained but typically `@book`. The "Book
  Note" designation prefix (Pattern K2) needs a home — functions like
  the section-type label on `@namedpart`. Suppression when the reviewed
  work is named in the article title is INVOKE judgment, not a schema
  field.

- [ ] **[OPEN] Bankruptcy adversary-to-parent case relation.** Replaces
  the stripped `@case.bankruptcy_parent` field. The R10 bank
  (`doc/banks/relation_examples_r10.md:42-46`) confirms this is a
  relation to a *different* case — distinct from the C1 dual-name
  pattern (which is a single-entry dual-identifier issue). Not covered
  by `@CaseHistory` (procedural chain — appeal/reversal/cert) and not
  covered by `@Treatment` (independent later-authority engagement). The
  shape is structural containment: an adversary proceeding formally
  embedded within a parent nonadversary case. Both endpoints
  constrained to `@case`. Open whether this generalizes to other forms
  of case-within-case embedding or remains bankruptcy-specific.

- [ ] **[OPEN] Filing-within-proceeding relation.** Replaces the
  stripped `@courtfiling.case_key` field, and the structurally
  identical string-field arrangement currently on `@courtpaper`. The
  R23 bank (`doc/banks/relation_examples_r23.md:239-246, 390-395`)
  reaches the sharpest rule-text confirmation that this relation is
  genuinely directed and key-bearing, and prescribes a single typed
  edge type shared across both entry types with rendering parameterized
  by court tier (SCOTUS/federal → docket-primary, reporter suppressed;
  other courts → reporter-primary per R10.4, docket as fallback).
  `@adminproceeding`'s tribunal + case_number string fields are noted
  as the same structural gap and may be subsumed by the same relation
  type with the tribunal end carrying an `@admincase` or agency
  reference. Source constrained to `@courtfiling` | `@courtpaper`
  (| `@adminproceeding`); target a parent `@case` (| `@admincase`).
