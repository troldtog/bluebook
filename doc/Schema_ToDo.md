# Claude-Biber Schema Design — Open Items

Design decisions and open questions that gate schema work. These are not
implementation tasks; they are schema-level choices that must be resolved
before the affected entry types or relation types can be finalized.

Items marked **[OPEN]** are unresolved. Items marked **[CLOSED]** record
the resolution for reference.

---

## Relation types

- [x] **[CLOSED] Open relation between work and relevant other work.**
  Resolved as `@StatuteRelatesTo` in `relational_schema.md`.
  Source constrained to R12 entry types (`@statute`, `@bill`, `@rule`,
  `@modelcode`, `@ethicsopinion`); target unconstrained. `connector: string`
  MANDATORY is the bibliographer-supplied phrase. R12.8 descriptive
  parentheticals with no secondary work ("requiring agencies to publish
  notice…") are annotation fields on the statute entry, not instances of
  this type.

- [x] **[CLOSED] Subdivide `@Codified` into semantically distinct types.**
  Resolved as three distinct types fully drafted in
  `relational_schema.md`: `@Codified` (session law →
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
  `relational_schema.md`. Type name is the photoreprint
  assertion; renderer emits "photo. reprt." from the type. `date` is the
  only mandatory delta over `baseId`; `edition`, `publisher`, and `editors`
  are absent by constraint.

- [x] **[CLOSED] Archival/preservation relation (J3/J4).** Resolved as two
  distinct types in `relational_schema.md`. `@ArchivedAt` covers
  the full "on file with" custody spectrum: `custodian` (institution name or
  `"author"` sentinel) + optional `collection` + optional `location` for the
  R23.6 three-component hierarchy. `@PreservedAt` covers digital persistence
  guarantees (Perma.cc, DOI, web archive, other) with `scheme` + `value` +
  COND `label`; anticipated primarily for `@online` entries but not constrained
  to them. The two types are additive and independent: a digitized archival
  document carries `@ArchivedAt` on the physical entry and `@PreservedAt` on
  the `@online` entry, never both on the same node.

- [x] **[CLOSED] `@Supplements` relation type and `@supplement` entry type
  (Pattern F).** Resolved in `relational_schema.md`.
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
  Fully drafted in `relational_schema.md`. Resolved as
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
  Fully drafted in `relational_schema.md`. Records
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
  `@HeardIn` in `relational_schema.md`. Source = bill, target =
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
  `relational_schema.md`. Covers prospective publication
  pointers across all contexts: L1c (session law → anticipated U.S.C.),
  R1b (Fed. Reg. → anticipated C.F.R.), R2 (proposed rules), A16 (slip
  opinions), R17.3 (forthcoming publications). `locator: BoundLocator OPTIONAL`
  with relaxed completeness validation — volume alone is valid; first_page
  absent by definition for this type; neither present expressed by omitting
  the field. Granularity ordering rule still holds (volume without first_page
  valid; reverse is not). "forthcoming" marker is a rendering consequence of
  the relation type, not a stored field.

- [x] **[CLOSED] `@EmulatedVia`.** Fully drafted in
  `relational_schema.md`. Records that a software work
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

- [x] **[CLOSED] `@Reviewing` — book review aboutness relation (R16 Pattern K).**
  Replaces the stripped `@article.reviewed_work` field. The R15-16 bank
  (`doc/banks/relation_examples_r15-16.md:396-450`) confirms a distinct
  aboutness relation is required — not a reuse of any derivation or
  containment type. Name matches the Bluebook's own connector phrase.
  Structurally parallel to `@HeardIn`: keyed secondary entity, directed
  edge from the reviewing piece (source) to the reviewed work (target).
  Source constrained to `@article` (and possibly `@magazine`,
  `@newspaper`); target unconstrained but typically `@book`. No
  `polarity`, `degree`, or `connector` field needed. The "Book Note"
  designation prefix (Pattern K2) needs a home — functions like the
  section-type label on `@namedpart`. Suppression when the reviewed
  work is named in the article title is INVOKE judgment, not a schema
  field.

- [x] **[CLOSED] Bankruptcy adversary-to-parent case relation.** Replaces
  the stripped `@case.bankruptcy_parent` field. Resolved by `@LinkedCases`
  plus render-time composition in the Rust layer — no within-entry compound
  fields on `@case` required.

  The main bankruptcy case and the adversary proceeding are entered as two
  separate `@case` entries (main-case = single-party petition-form; adversary
  = two-party `X v. Y` form), connected by a `@LinkedCases` entry. The Rust
  render layer composes the dual-name and dual-docket forms at cite time from
  the two entries' own fields, parameterizing on temporal context:
  pre-adversary citation of the main case alone surfaces bare `In re Brown`;
  citation of the adversary slip surfaces the composed dual form (`Brown v.
  Sachs (In re Brown), Ch. 7 Case No. ..., Adv. No. ..., slip op. at 5 ...`);
  subsequent history joining the two surfaces both.

  Experimental allocation — first-pass Rust-layer responsibility — and may
  move into a within-entry concern on `@case` if render-time composition
  proves insufficient in practice. See `@LinkedCases` in `relational_schema.md`
  for the composition specification.

- [x] **[CLOSED] `@FiledIn` — filing-within-proceeding relation.** Fully
  drafted in `relational_schema.md`. Replaces the stripped
  `@courtfiling.case_key` field and the structurally identical string-field
  arrangement on `@courtpaper`. Source constrained to `@courtfiling` |
  `@courtpaper`; target constrained to `@case` | `@admincase`. Optional
  `document_number: string` edge field carries the PACER per-document
  docket identifier (distinct from the case docket number on the parent
  `@case` entry and from `@AccessedVia.document_id`). Rendering
  parameterized by two independent signals not on the relation: parent
  case publication state (for `@courtfiling`) and `court_tier` (for
  `@courtpaper`). See `doc/banks/relation_examples_courtfiling.md` for
  worked examples from R10.8.3 and R14.3.

- [x] **[CLOSED] `@adminproceeding` upgrade to `@FiledIn`.** R14.3's routing
  of all administrative-case filings through R10 is dispositive. `@adminproceeding`
  added as a third valid `filingId` source type in `@FiledIn`; `@admincase`
  is the natural `proceedingId` target. The `tribunal` and `case_number` string
  fields on `@adminproceeding` are superseded by the keyed edge.

---

## Multi-part and multi-volume works

- [ ] **[OPEN] Multi-part articles spanning multiple journal volumes (R16.7.5).**
  R16.7.5 covers articles published in installments across separate journal
  volumes, each installment with its own volume, first page, and date:

  ```
  Harlan F. Stone, The Equitable Rights and Liabilities of Strangers to a
  Contract (pts. 1 & 2), 18 Colum. L. Rev. 291 (1918), 19 Colum. L. Rev.
  177 (1919).

  L.L. Fuller, Legal Fictions (pts. 1–3), 25 Ill. L. Rev. 363, 513, 877
  (1930–1931).

  L.L. Fuller, Legal Fictions (pt. 2), 25 Ill. L. Rev. 513, 514 (1931).
  ```

  **Candidate design:** one `@article` entry + multiple `@PublishedIn` edges,
  each edge carrying a `BoundLocator` (volume + first_page) and a per-part
  `date`. The "(pts. 1–3)" label and the date range parenthetical would be
  rendering consequences of the edge count and edge dates, not stored fields.

  **Open questions:**
  1. `@article.date` is currently MANDATORY as a top-level field. Multi-part
     articles have per-part dates, not a single entry-level date. Options:
     (a) demote `date` to OPTIONAL on `@article` when `@PublishedIn` edges
     carry per-part dates; (b) populate `date` with the first-part date as a
     summary; (c) date lives only on the `@PublishedIn` edge for all
     `@article` entries, not just multi-part ones.
  2. The same-journal constraint: Stone pt. 1 is Colum. L. Rev. 18 and pt. 2
     is Colum. L. Rev. 19 — same journal, consecutive volumes. Fuller
     pts. 1–3 are all Ill. L. Rev. 25. Whether the renderer should enforce
     same-journal identity across `@PublishedIn` edges or merely assert it
     is a rendering concern, not a schema constraint.
  3. Whether `@magazine` and `@newspaper` can carry the same multi-part
     pattern is unconfirmed; R16.7.5 addresses law review articles only.
  4. Part numbering ("pt. 1", "pts. 1–3", "pts. 1 & 2") is purely rendered
     from edge ordinality; no `part_number` field needed on the edge or entry.
