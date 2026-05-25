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

- [x] **[CLOSED] `positive_law` placement.** Resolved with a two-layer
  scheme: fragment-side policy + optional escape hatch on `@Codified`, with
  mutual exclusion enforced at parse time. `positive_law` is a Title-level
  fact (or state-code-subdivision-level fact); neither `@statute` nor
  `@Codified` is conceptually the "right" home, but `@Codified` is the
  pragmatic placement that works uniformly across all endpoint kinds
  (fragment targets, `@online` work targets such as town codes, future
  shapes).

  **Fragment-side.** Publication fragments hosting codified citations carry
  a `positive_law_policy` enum:

  - `uniform_true` — fragment-level uniform positive law.
  - `uniform_false` — fragment-level uniform non-positive law.
  - `forbidden` — positive_law cannot be specified for codifications
    targeting this fragment. CFR declares this; the concept is statutory,
    not regulatory.
  - `deferred` — fragment makes no fragment-wide declaration. USC is this
    case (status varies by Title); per-subdivision metadata fills in.

  Fragments with `deferred` policy carry per-subdivision metadata
  (per-Title for USC, per-whatever for state codes) on the per-volume facts
  machinery in the Fragment design section — same mechanism, applied at the
  per-Title granularity.

  **Relation-side.** `@Codified.positive_law: bool OPTIONAL` is the escape
  hatch for cases not covered by fragment metadata — codifications where
  `currentId` is not a fragment (a town's `@online` code), or a fragment
  with `positive_law_policy = deferred` and no per-subdivision metadata
  covering the target subdivision.

  **Resolution at parse time** — at most one source speaks per codification:

  1. `currentId` is a fragment with `positive_law_policy = forbidden` →
     `@Codified.positive_law` cannot be set; parse-time error if it is.
  2. `currentId` is a fragment with `positive_law_policy = uniform_true` or
     `uniform_false` → value determined by the fragment;
     `@Codified.positive_law` rejected (mutual exclusion).
  3. `currentId` is a fragment with `positive_law_policy = deferred` AND
     per-subdivision metadata covers this codification's location →
     per-subdivision value wins; `@Codified.positive_law` rejected.
  4. `currentId` is a fragment with `positive_law_policy = deferred` AND no
     per-subdivision metadata covers this location →
     `@Codified.positive_law` may be set; unknown if unset.
  5. `currentId` is not a fragment (or is a fragment with no
     `positive_law_policy` declared at all) → `@Codified.positive_law` may
     be set; unknown if unset.

  **Soft validation.** Renderer ships Bluebook T1.1 as a reference list for
  USC's per-Title positive_law values; mismatch against fragment metadata
  is a warning, not an error (catches fragment-data errors, not bib errors —
  those are caught by mutual exclusion).

  **Reverses a prior decision.** Relational schema's `@Codified` note
  currently says "It is a property of the target statute entry, not of the
  codification edge." That should be updated to reflect the resolution
  here.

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

- [x] **[CLOSED] `@WillBePublishedIn`.** Drafted in `relational_schema.md`
  section 5. Covers prospective publication pointers for
  same-work-different-publication cases: R17.3 (forthcoming publications),
  A16 (slip opinions), S2 (looseleaf to anticipated bound form).
  `locator: BoundLocator OPTIONAL` with relaxed completeness validation —
  volume alone is valid; first_page absent by definition for this type;
  neither present expressed by omitting the field. Granularity ordering
  rule still holds (volume without first_page valid; reverse is not).
  "forthcoming" marker is a rendering consequence of the relation type,
  not a stored field.

  The codification-shaped prospective cases (L1c session law → U.S.C.,
  R1b Fed. Reg. → C.F.R., R2 proposed rules) were initially bundled into
  this relation but later moved to `@WillBeCodified` (section 3); they are
  structurally codification, not publication.

- [x] **[CLOSED] `@WillBeCodified`.** Drafted in `relational_schema.md`
  section 3. Prospective counterpart to `@Codified`; covers L1c (session law
  to anticipated U.S.C.), R1b (Fed. Reg. to anticipated C.F.R.), and R2
  (proposed rules to anticipated C.F.R.) — cases previously bundled into
  `@WillBePublishedIn` but structurally codification, not publication
  (asymmetric endpoint kinds, prior-end work-intrinsic section locator,
  positive-law-status applicable). Same `priorId` / `currentId` /
  `priorLocator` / `currentLocator` / `distribution` / `amended` /
  `positive_law` fields as `@Codified`, with the addition of
  `forthcoming_date` and relaxed completeness on `currentLocator` (title
  may be present without section; granularity ordering still holds).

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

## Locator type system

- [x] **[CLOSED] Surface form for work-intrinsic TextLocator schemes on work entries.**
  Resolved as in-file named schemes (precedent: biblatex `@string`). A bib file
  declares named UnboundLocators and work entries reference them by scheme name. The
  renderer ships a default set of predeclared canonical schemes (`bekker`,
  `chapter_verse`, `act_scene_line`, `manuscript`); the bibliographer extends the set
  by declaring additional schemes in their own bib file. Bib files remain
  self-contained — any reference resolves either to a system-supplied default or to
  an in-file declaration, never to an external registry. The "WorkLocatorScheme"
  name in `locator_design.md` is dropped; named schemes are UnboundLocator
  declarations, not a distinct type. The earlier "open vs. closed scheme set"
  framing dissolves: defaults are predeclared, the bibliographer extends.

  Worked example: `Aristotle, Politics 1021a, in 4 Works of Aristotle 121, 144
  (Cambridge ed., 1981)` carries three locators of three structurally different
  kinds. `121` is a WorkLocator-tier first-page SlotValue in a BoundLocator on the
  containment edge, filling the page-scheme UnboundLocator declared on the
  collection fragment. `144` is a TextLocator-tier pincite in that same collection
  page scheme. `1021a` is a TextLocator-tier pincite in the bekker scheme, intrinsic
  to *Politics* and surfacing regardless of which collection or edition *Politics*
  appears in — the scheme travels with the work entry, not the access pathway. Under
  this resolution, *Politics*'s `@book` entry references the system-predeclared
  bekker scheme by name; the collection fragment carries its own page-scheme
  UnboundLocator; neither needs knowledge of the other.

- [x] **[CLOSED] Surface syntax for named scheme declarations.** Declared as a
  top-level `@scheme{key, ...}` entry, mirroring biblatex `@string` in both syntax
  shape and namespace separation: scheme keys live in their own namespace, not in
  the work/relation entry namespace, so a `@scheme{bekker}` and a `@book{bekker}`
  do not collide. The strict-error shadowing rule applies within the scheme
  namespace (no two `@scheme` declarations with the same key, regardless of who
  declared them).

  Concrete sketch (user-defined scheme):

  ```
  @scheme{pali_canon,
    default_survives: true,
    slots: [
      { name: "nikaya",    source: invoke_time, value_type: string },
      { name: "sutta_no",  source: invoke_time, value_type: integer },
    ],
  }
  ```

  Parser collects scheme declarations in a first pass and validates work-entry
  references against the collected set; bib file order doesn't matter; reference
  to an undeclared scheme is a parse-time error.

  Slot-list encoding requires nested record syntax — the bib syntax is extended to
  support nested records for this case rather than splitting one logical scheme
  across multiple entries or embedding a sub-language inside a string field. The
  same extension covers the reference-with-override form on work entries:

  ```
  @book{aristotle_politics,
    ...,
    pincite_scheme: bekker,                              -- bare reference
    -- or, with per-work override:
    pincite_scheme: { scheme: bekker, survives: false }, -- nested record
  }
  ```

  Scheme key is the reference name; no separate "name" field on the scheme entry.
  Keys are case-sensitive (biblatex convention).

  System-supplied schemes (`bekker`, `chapter_verse`, `act_scene_line`, `manuscript`)
  ship as renderer-internal declarations; bibliographers reference them without
  writing any `@scheme{...}` entry.

- [x] **[CLOSED] Shadowing and scope rules for named schemes.** Any declaration of
  a scheme name already declared in any in-scope file or in the system-supplied list
  is a parse-time error. Scope is project-wide (all files read together plus the
  system list share a single namespace, matching biblatex/biber's default `@string`
  accumulation behavior). Identical redeclarations error on the same footing as
  conflicting ones — the rule is "don't redeclare," not "don't conflict." Strict-error
  over silent overwrite prioritizes footgun-prevention given the system ships
  predeclared canonical schemes; minor divergence from biblatex's likely
  silent-overwrite behavior is accepted pending the deferred verification item below.

- [ ] **[DEFERRED] Verify biber's `@string` redefinition behavior for alignment.**
  Whether biber errors, warns, or silently overwrites on duplicate `@string`
  declarations is unverified. If biber silently overwrites, our strict-error rule
  diverges from biblatex muscle memory bibliographers may bring; if biber errors, we
  are aligned. Not blocking schema draft 2 — the strict-error rule stands on its
  ergonomic merits — but worth verifying before public release to either document
  the deliberate divergence or relax the rule to match biber.

- [x] **[CLOSED] Where `survives` lives under named schemes.** Lives on the work
  entry's scheme reference as a per-work bibliographer judgment — "this work is
  paginated thus, and the pincite survives reprinting into chained strings."
  Per-work configurable because two works sharing a scheme may legitimately differ
  on whether their pincites survive collection context.

  Defaults fill in when the work-entry reference omits `survives`:

  - **System-supplied schemes:** default derived from a (Work Type, Known Locator
    Scheme) lookup in the renderer. `(@book, bekker) → true`, `(@case, page) →
    false`, `(@statute, section) → true`, etc. The lookup table is renderer-internal
    data, parallel to the existing "renderer defaults derived from source type" list
    in `locator_design.md` but indexed on the pair rather than on entry type alone.
  - **User-defined schemes:** default specified on the scheme declaration itself
    (e.g., `@scheme{pali_canon, ..., default_survives: true}`). The bibliographer
    sets the default once at declaration time; per-work overrides work identically
    to the system-scheme case.

  Fallback when neither source supplies a default — a system scheme used on a work
  type the lookup table doesn't cover, or a user-defined scheme whose declaration
  omits `default_survives` — is `false`. So the resolution chain is:
  reference-level value → declaration-level / lookup-table default → `false`.

  The two scopes (declaration/lookup default and reference-level override) are not
  two senses of `survives` but the same boolean at two levels of specificity,
  resolved by standard default-vs-override precedence.

- [x] **[CLOSED] Template-selecting metadata on fragments — does the category
  exist?** Dissolved. The two motivating cases (`single_case_volumes`, series
  renumbering) are both per-volume in nature. Single-case-ness is handled by
  `LocatorSlot.optional: true` on first_page (the bibliographer's omission of the
  slot value is itself the fact); renumbering is value-normalization (same slot
  structure, different canonical value). If a future case turns up that genuinely is
  template-selecting and per-volume, it lands as another `VolumeMetadata` field
  (e.g., `template_scheme: "name"`) on the per-volume metadata map specified by the
  Fragment design open item below — not as a new schema mechanism. A fragment-level
  case (whole-fragment rule like "always render in French style") would not be
  template selection but rendering-convention metadata, which already exists as a
  known category of fragment-level field.

- [ ] **[DEFERRED] System-supplied work-intrinsic section schemes.**
  `@Codified.priorLocator` carries the statute's internal section number
  bound to a work-intrinsic section scheme on the `@statute` entry —
  structurally identical to Bekker numbers on Aristotle. The system-supplied
  scheme set should expand beyond `bekker`/`chapter_verse`/`act_scene_line`/
  `manuscript` to cover section-shaped internal locators for statutes,
  treaties, constitutions, and similar full-work types (user noted this
  pattern is assumed for almost all full work types). Drafting the concrete
  list of preboiled schemes and the work-type-to-scheme references is
  deferred until draft 2 has been test-driven — easier to enumerate from
  observed cases than to predict up front.

---

## Fragment design

- [ ] **[DEFERRED] USC fragment's UnboundLocator and positive_law metadata.**
  `@Codified.currentLocator` binds to the USC fragment's UnboundLocator, but
  the USC fragment's template — scheme name, slot list (title, section,
  pincite), `positive_law_policy: deferred` at fragment level, per-Title
  `positive_law` metadata map — has not been drafted. `locator_design.md`
  uses `26 U.S.C. ___` only as an illustration of partially-bound state, not
  as a template specification. Drafting USC as a concrete worked example is
  the canonical first instance of the codification machinery, but full
  drafting is deferred until draft 2 has been test-driven; the shape will be
  informed by the test run.

- [ ] **[DEFERRED] Where bibliographer-supplied per-volume facts live (likely
  superseded).** Every originally-listed motivating case has moved elsewhere
  during the schema work:

  - **Single-case volumes** (R21.5 Eur. Ct. H.R. ser. B vol. 23, the headline
    case) → resolved as `LocatorSlot.optional: true` on `first_page`; the
    bibliographer's omission of the slot value is itself the fact.
  - **Volume-specific publisher** → crossed off as uncommon.
  - **Volume-specific slot shape for transfer-binder identifiers**
    (`[1987–1989 Transfer Binder] Bankr. L. Rep. (CCH)`) → covered by richer
    UnboundLocator slot types. R3.1's "new series each year" year-prefix
    convention (`[1943] 2 K.B. 154`) is the same family.
  - **Volume-level nominative aliases** → resolved as `@FragmentAlias` with
    range-pair correspondence (volume-range-shaped, not per-volume).
  - **Renumbering anchors** (Annual Digest) → either UnboundLocator slot
    shape (R3.1 year-prefix family) or bibliographer-side translation
    (R21.5's prescription is to use renumbering tables in vols. 26+
    directly). R16 offers no guidance on renumbered or new/old series
    periodicals; R3.1's year-prefix is the closest Bluebook concept.

  The per-subdivision metadata mechanism this item was framed around remains
  real, but its only confirmed concrete instance is per-Title metadata on
  the USC fragment (`positive_law` for `deferred`-policy fragments) — to be
  drafted as part of the deferred USC fragment UnboundLocator work, not as a
  standalone per-volume schema concern.

  Held at DEFERRED rather than CLOSED in case test-driving surfaces a
  genuine per-volume use case not anticipated above.

- [x] **[CLOSED] Fragment-to-fragment alias relations.** R10 Pattern C10 establishes
  that early U.S. Supreme Court reporters (`21 U.S. (8 Wheat.) 1 (1823)`) and
  certain early state reporters listed in T1.3 require co-citation of the official
  volume number and the nominative editor-named volume: both designations name the
  same physical volume, both must appear, official leads with nominative in
  parentheses. The bank notes pagination identity as the threshold condition —
  pagination divergence collapses the alias into ordinary parallel citation
  (C5 applied twice), so the alias relation applies only when the official reprint
  preserved the nominative reporter's pagination.

  Resolved as a standalone `@FragmentAlias` entity. Sketch:

  ```
  @FragmentAlias{wheaton_alias,
    official:                us_reports,           -- FragmentId
    nominative_abbreviation: "Wheat.",             -- string
    nominative_full_name:    "Wheaton's Reports",  -- string
    official_range:          14..25,
    nominative_range:        1..12,
    pagination_identical:    true,
  }
  ```

  The nominative side is strings, not a fragment reference — the nominative
  reporter is not independently citable, so it has no FragmentId, no entry, and no
  place a bibliographer can point an access edge at. Bibliographers always write
  the access edge against the official fragment (`reporter: us_reports, volume:
  21`). The renderer, when rendering an official-form citation whose volume falls
  in an alias's `official_range`, surfaces the nominative parenthetical with the
  nominative volume computed from the range correspondence. The keying asymmetry
  (official is keyed, nominative is string-shaped) is a consequence of the
  underlying truth that only one side is independently citable.

  Three minor shape questions (volume-correspondence representation,
  `pagination_identical` implicit-vs-explicit, `nominative_full_name`
  mandatory-vs-optional) are deferred pending a test run; see the deferred item
  below. The sketch above reflects the leaning at closure time
  (range-pair, explicit `pagination_identical`, `nominative_full_name` present);
  the test run is expected to confirm or revise.

  Decoupled from the per-volume facts item above: the alias is range-shaped, not
  per-volume, so it does not pile up entries in the per-volume metadata map.

- [ ] **[DEFERRED] `@FragmentAlias` sub-decisions pending test run.** Three minor
  shape questions held over until a test run of schema draft 2 exposes whether the
  current leanings hold up against real bib data.

  - **Volume correspondence representation.** Range-pair (`official_range`,
    `nominative_range`) vs. `volume_offset`. Range-pair handles weird cases such
    as skipped volumes; offset is more compact but assumes monotonic linear
    correspondence. Range-pair is the current lean.
  - **`pagination_identical` field.** Implicit (presence of the alias asserts it)
    vs. explicit (documents the threshold judgment in the entry). Explicit is the
    current lean.
  - **`nominative_full_name` mandatory or optional.** Needed only if first-use
    expansion or non-English citation contexts ever surface the full name for a
    nominative reporter. Mark OPTIONAL or drop if no such case is confirmed during
    the test run.

---

## Multi-part and multi-volume works

- [x] **[CLOSED] Multi-part articles and multi-volume works (R16.7.5, R15
  multi-volume).** Resolved as a new `@MultiPart` relation/entry. A multi-part
  article (or multi-volume work) is N independently-citable parts, each its
  own work entry, plus a rollup that binds them together as a jointly-citable
  whole. The rollup has its own bib key; citing the whole project means
  citing that key. The reframe replaces the earlier "one `@article` entry +
  multiple `@PublishedIn` edges" candidate design entirely.

  Bluebook examples motivating the pattern:

  - Stone, The Equitable Rights and Liabilities of Strangers to a Contract
    (pts. 1 & 2), 18 Colum. L. Rev. 291 (1918), 19 Colum. L. Rev. 177 (1919)
    — whole-project citation.
  - Fuller, Legal Fictions (pts. 1–3), 25 Ill. L. Rev. 363, 513, 877
    (1930–1931) — whole-project citation with date range.
  - Fuller, Legal Fictions (pt. 2), 25 Ill. L. Rev. 513, 514 (1931) —
    single-part citation.
  - Rahe, Republics Ancient and Modern (1989–94) — multi-volume book,
    whole-project citation; structurally identical to multi-part articles.

  Sketch:

  ```
  @article{stone_pt1, title: "The Equitable Rights...", date: 1918, ...}
  @article{stone_pt2, title: "The Equitable Rights...", date: 1919, ...}
  @PublishedIn{workId: stone_pt1, hostId: colum_l_rev,
                locator: { volume: 18, first_page: 291 }}
  @PublishedIn{workId: stone_pt2, hostId: colum_l_rev,
                locator: { volume: 19, first_page: 177 }}
  @MultiPart{stone_equitable, parts: [stone_pt1, stone_pt2]}
  ```

  Decisions:

  - **Name: `@MultiPart`.** Same relation covers articles, books, and any
    other work-type with composable parts.
  - **Metadata: just the parts list.** No project-level title, date, host,
    or other fields — all derivable from the parts. Project-level dates
    rejected as YAGNI.
  - **Whole-vs-part is the bibliographer's key choice, not INVOKE.** The
    `@MultiPart` entry has its own bib key; citing the whole means citing
    that key, citing a part means citing the part's key. No cite-time
    inference required.
  - **Homogeneity constraint:** all parts within a single `@MultiPart`
    share an entry type. Parse-time validation; no mixing `@article` parts
    with `@book` parts in one rollup.
  - **Part numbering from list ordinality:** "pt. 1", "pts. 1–3",
    "pts. 1 & 2" rendered from the `parts` list order; no `part_number`
    field on parts or rollup.

  The four originally-noted open questions dissolve under this framing:
  per-part dates live naturally on each part's own entry (Q1); same-journal
  is a derived observation, not a schema constraint (Q2); the pattern
  extends to multi-volume books and other homogeneous-parts works (Q3);
  part-number ordinality is settled (Q4).

  To be formally integrated into `relational_schema.md` when relation
  drafting work resumes.

---

## Cross-cutting fields

- [ ] **[OPEN] Drop superseded cross-cutting fields.** Four cross-cutting
  fields on all work entry types are redundant with relation types that now
  cover their semantics. They should be removed from the schema and from
  all ViewModels:

  - `archival: ArchivalLocation` — superseded by `@ArchivedAt`; already
    flagged as legacy in the draft 2 comment.
  - `url: string` + `archival_method: enum` — superseded by `@AccessedVia`
    (J2 pattern) + `@PreservedAt` (J3 pattern); the inline url field is a
    simplified version of the full relation machinery and should give way to
    it.
  - `forthcoming: bool` — superseded by `@WillBePublishedIn` /
    `@WillBeCodified`; already flagged as prefer-the-relation in the draft 2
    comment.

  Removing these four fields (three logical cross-cutting concerns) takes
  the cross-cutting block from 9 fields to 5: `hereinafter`,
  `tribal_citation`, `language`, `name_translation`, `org_doc_symbol`,
  `org_sales_number`.

- [ ] **[OPEN] `tribal_citation` — promote from `string` to
  `TribalCitationRef` and introduce `TribalCitationFragment`.**

  `tribal_citation: string` as a flat cross-cutting field cannot support
  pinciting into a tribal source. A bibliographer who needs `[Tribal
  Citation] at § 4.2` to resolve at cite time has no mechanism for it under
  the current schema. Promoting to a structured type unlocks the locator
  machinery.

  **`TribalCitationRef`** — the new type of the cross-cutting field. Parallel
  to `@AccessedVia`'s inline-vs-fragment-keyed pattern:

  ```
  TribalCitationRef:
    fragment:  TribalCitationFragment key  OPTIONAL  -- structured, pincitable
    citation:  string                      COND      -- inline; mandatory when
                                                         fragment absent; records
                                                         the tribal format as a
                                                         string with no pincite
                                                         capability
    locator:   BoundLocator               OPTIONAL  -- only meaningful when
                                                         fragment present; supplies
                                                         edge_datum slot values for
                                                         the fragment's UnboundLocator
  ```

  **`TribalCitationFragment`** — a user-declared fragment type. Never
  pre-populated: T1.5 lists 574 federally recognized Tribal Nations and
  instructs bibliographers to check whether the nation has its own format
  (R22.1), but defines no formats. The bibliographer working in tribal law
  declares the fragment once and references it across their tribal-source
  entries.

  ```
  TribalCitationFragment:
    nation:    string           MANDATORY  -- full tribal nation name; never
                                               abbreviated per R22 general rule
    template:  string           MANDATORY  -- LaTeX template string; #name
                                               markers (see below) must match
                                               slot names declared in locator
    locator:   UnboundLocator   MANDATORY  -- slot declarations; slot names are
                                               the authoritative source for marker
                                               names used in template
  ```

  **Template marker syntax.** Substitution markers use `#name` notation,
  mimicking TeX argument notation. The renderer (Rust layer) substitutes
  `#name` tokens with resolved slot values before handing the output to TeX.
  Because substitution happens before TeX processing, the markers are never
  seen by TeX's parameter machinery. A literal `#` in the citation output is
  written as `\#` in the template, which the Rust substitution pass leaves
  untouched (it does not match the `#identifier` pattern) and TeX renders as
  a hash sign.

  **Parse-time validation.** Every `#name` token in `template` (where `name`
  is an identifier not preceded by `\`) must match a slot name in `locator`,
  and every slot name in `locator` must appear as a `#name` token in
  `template`. Mismatch in either direction is a parse-time error.

  **Semantics.** `tribal_citation` is a presentational directive ("render this
  citation in this format first; Bluebook form in brackets following"), not a
  publication or access relation. It does not belong in the Publication and
  access relation family. It remains a cross-cutting field on the work entry,
  with its type changed from `string` to `TribalCitationRef`.

- [ ] **[OPEN] Templated fragment composition in `TribalCitationFragment`.**

  A bibliographer working extensively in tribal law may separately declare a
  `JurisdictionFragment` for the Navajo Nation, a `ReporterFragment` for the
  Navajo Nation Reporter, and a `TribalCitationFragment` assembling citations
  from those sources. The question is whether the `TribalCitationFragment`'s
  `UnboundLocator` slots can reference fields on those other fragments rather
  than only fields on the work entry.

  Current `LocatorSlot.source` values (`work_field`, `edge_datum`,
  `invoke_time`) do not include a `fragment_field` source type. Fixed strings
  that come from another fragment — the reporter abbreviation "Nav. R.", for
  instance — can be hardcoded directly into the `template` string rather than
  declared as slots, since they do not vary per-cite. This is acceptable for
  the abbreviation case.

  The open question is whether a more general `fragment_field` slot source —
  allowing a slot to pull its value from a named field on a referenced
  fragment — is needed, or whether hardcoding fixed strings in the template is
  sufficient for all anticipated tribal citation assembly patterns. Resolve
  during test-drive of the `TribalCitationFragment` design against real
  tribal-law bibliography scenarios. If no forcing case arises, close as YAGNI.
