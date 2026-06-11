# Claude-Biber Schema Design — Open Items

Design decisions and open questions that gate schema work. These are not
implementation tasks; they are schema-level choices that must be resolved
before the affected entry types or relation types can be finalized.

Items marked **[OPEN]** are unresolved. Items marked **[CLOSED]** record
the resolution for reference.

---

## Locator type system

- [ ] **[DEFERRED] Verify biber's `@string` redefinition behavior for alignment.**
  Whether biber errors, warns, or silently overwrites on duplicate `@string`
  declarations is unverified. If biber silently overwrites, our strict-error rule
  diverges from biblatex muscle memory bibliographers may bring; if biber errors, we
  are aligned. Not blocking schema draft 2 — the strict-error rule stands on its
  ergonomic merits — but worth verifying before public release to either document
  the deliberate divergence or relax the rule to match biber.

  **Verified (2026-06-10, biber 2.21):** biber **silently overwrites** — last
  definition wins, exit code 0, nothing in the `.blg`, in both normal mode
  (`.bcf`-driven) and `--tool` mode. The underlying btparse parser does emit
  `warning: overriding existing definition of macro "jrnl"`, but it is only
  visible at `--debug` verbosity; no bibliographer would see it in normal use.
  (Tool-mode round-trip even emits the `@STRING` twice, both occurrences
  carrying the *second* value.) Conclusion: our strict-error rule **diverges**
  from biber. Remaining decision: document the deliberate divergence or relax
  to match. Test artifacts in `test-area/`.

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

- [ ] **[DEFERRED] Session-laws and Fed. Reg. / C.F.R. fragment templates.**
  Companion to the USC fragment item above; same defer-until-test-drive
  rationale. The `@statute` and `@regulation` publication pathways
  (documented on those entry types in `entry_type_schema_draft2.md` as of
  2026-06-10) depend on fragment templates not yet drafted. Open
  sub-questions to resolve when drafting:

  - **Stat. fragment: leading law-number slot source is per-template.**
    Post-1957 template: `work_field` slot, `field_ref: law_number` (public
    law numbers are legislature-domain, intrinsic to the statute). Pre-1957
    template: `edge_datum` slot (chapter numbers are assigned within the
    Stat. compilation). Template selection by volume range — same family as
    series renumbering. Verify the historical claim that US slip laws did
    not carry chapter numbers independently of Stat.; if they did, the
    pre-1957 slot moves to `work_field` too and the split collapses.
  - **`law_number` storage format.** Raw value ("94-12") with the template
    supplying the label, vs. verbatim labeled string ("Pub. L. No. 94-12").
    State session-law variety ("No. 515", "Act 35") bears on this.
  - **UK regnal-year citations are work-intrinsic, not publication-side.**
    "29 Car. 2 c. 3" is the act's official name in law — meaningful with no
    publication in sight — so `regnal_year` and the UK chapter number fail
    the publication-independence test in the opposite direction from US
    pre-1957 chapters, despite the shared word "chapter." Draft 1 stored
    `regnal_year` on `StatuteCitation` (per-citation); under draft 2 it
    belongs on the work entry. Field(s) not yet restored to `@statute` —
    add when the UK session-laws template is drafted and the slot
    structure (regnal year + chapter as one identifier or two fields) is
    settled.
  - **Fed. Reg. template:** issue date (full precision) and rulemaking
    status ("proposed", "interim final") as publication-side slots; both
    render in the date parenthetical. **C.F.R. template:** edition-year
    slot — the annual revision consulted, bibliographer-supplied per edge,
    access-like in character.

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

- [ ] **[OPEN] Migrate `journal_abbreviation` and `reporter_abbreviation` to their fragments.**

  Both fields are already documented in `locator_design.md` as fragment-level
  data (lines 350, 366): the reporter abbreviation belongs on the reporter
  fragment; the journal abbreviation (including the R20.2.3 non-English
  first-use expansion form) belongs on the journal fragment. They are currently
  misplaced on work entries and compound types (`@article`/`@periodical` and
  `ReporterCitation` respectively), in the same way `annual_volume_series` and
  `single_case_volumes` were noted as previously misplaced.

  Remove `journal_abbreviation` from `@article`/`@periodical` and
  `reporter_abbreviation` from `ReporterCitation` once the reporter and journal
  fragment types are formally drafted. Until then, the fields remain on the
  work entry as a holding position.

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

- [ ] **[OPEN] Document `statute_abbreviation` as precluding `hereinafter` on `@statute` entries.**

  `statute_abbreviation` is the R20.2.3 short-form mechanism for non-English
  statutes: on first use the renderer emits `Full Name [Abbreviation]`
  (optionally followed by `[name_translation]`), and the abbreviation alone
  thereafter. Because the abbreviation already constitutes the work's document
  short form, populating `hereinafter` on the same entry is category confusion —
  `hereinafter` exists to create a short form when none otherwise exists.

  When finalising the `@statute` schema note, add explicit language specifying
  that `statute_abbreviation` precludes `hereinafter`; the two fields are
  mutually exclusive.

- [ ] **[OPEN] Gate `statute_abbreviation` on `language` in schema notes and UI.**

  `statute_abbreviation` is exclusively a non-English statute field (R20.2.3);
  no Bluebook example exists for a US statute. The schema note for `@statute`
  should document that `statute_abbreviation` is only valid when `language` is
  also populated. The corresponding UI consequence — show the field only when
  `language` is non-empty — is tracked in the UI / component concerns section.

---

## Work entry types

- [ ] **[OPEN] Jurisdiction field gaps: `@statute`, `@rule`, `@regulation`, and `ReporterFragment`.**

  **Principle established by Canada Act analysis.** Jurisdiction is a property of a
  work or fragment, not of a relation edge. The Canada Act citation —
  `Canada Act, 1982, c 11 (U.K.), reprinted in R.S.C. 1985, app II, no 44 (Can.)` —
  requires two `(jurisdiction)` parentheticals. Both come from work-level fields:
  `(U.K.)` from the statute entry, `(Can.)` from the R.S.C. 1985 host entry that the
  `@ReprintedIn` edge points to. Neither belongs on the edge. The renderer collects
  jurisdiction parentheticals by reading each entity it encounters in the citation graph;
  no `@ReprintedIn`, `@PublishedIn`, or similar edge needs a jurisdiction attribute.
  This resolves the R20 bank's Canada Act observation (R20 bank, ~line 155–162), which
  was filed as "awaits R12 for full treatment"; the R12 pass left it unresolved.

  **Inventory of gaps.** The following entry types and fragments need
  `jurisdiction: JurisdictionFragment` added. All siblings in each rule chapter already
  carry the field; these are the outliers.

  | Location | Proposed cardinality | Evidence / rationale |
  |---|---|---|
  | `@statute` (:1490) | OPTIONAL | Canada Act `(U.K.)`; LFDA `(Mex.)` from R20 bank; U.S. federal statutes leave it absent; state and foreign populate it; no `level` field on the type, so COND is not directly expressible |
  | `@rule` (:1526) | OPTIONAL | State court rules (Cal. R. Ct., Tex. R. Civ. P.) require jurisdiction to distinguish from federal rules; federal rules (FRCP, FRE, Sup. Ct. R.) leave it absent |
  | `@regulation` (:1718) | OPTIONAL | State and foreign regulations need jurisdiction; C.F.R.-cited federal regulations are identified via `@Codified` edges to the C.F.R. code, not via a jurisdiction field on the entry, but the entry itself needs a home for state/foreign jurisdiction |
  | `ReporterFragment` (:616) | OPTIONAL | Rendering fallback: when a `@case` entry carries no `jurisdiction` field, the renderer can derive the `(jurisdiction)` parenthetical from the reporter fragment instead of failing silently. Positive examples: T6 foreign reporters (A.C. = U.K.; Can. S.C.R. = Canada); consistent with reporter identity being jurisdiction-specific at the fragment level |

  **Not needed.** `@ethicsopinion` (mandatory `body` string already carries
  implicit jurisdiction identity; YAGNI until the renderer demonstrates it
  cannot parse jurisdiction from `body`); `@modelcode` (model codes are
  inherently multi-jurisdictional standards bodies products); `@treaty`
  (parties list covers the bilateral case; multilateral treaties have no
  single jurisdiction); `@committeeprint`, `@congressionaljournal` (U.S.
  federal only by structure).

  To close: add `jurisdiction: JurisdictionFragment OPTIONAL` to `@statute`,
  `@rule`, `@regulation` in `entry_type_schema_draft2.md`, and to
  `ReporterFragment` in the same file. Add corresponding fields to the
  TypeScript interfaces in `src/lib/models/bib/` (R12.ts for statute and rule;
  R14.ts for regulation; fragment type file for ReporterFragment).

- [x] **[CLOSED] `@statute` session-law citation data: placement resolved,
  fields restored (2026-06-10).**

  The locator-focus audit found that stripping draft 1's
  `citations: list<StatuteCitation>` off `@statute` took work-identity
  fields down with it, and that the session-law `@PublishedIn` pathway was
  never documented. Resolution, verified against R12.4 rule text:

  - **The `(1914)` parenthetical is the year of passage** (R12.4(e)), not
    the Stat. volume's publication year — work data. `enacted_date` and
    `effective_date` (the R12.4(e) fallback) restored to `@statute`. With
    this, no slot in a session-law, Fed. Reg., or C.F.R. citation is a
    per-volume fact of the fragment: Stat.'s year is work data; Fed. Reg.'s
    date is issue-of-publication edge data; C.F.R.'s year is
    which-edition-consulted edge data. The fragment stays series-level and
    the per-volume-facts item below gains no new instance.
  - **`law_number` restored as a work field.** Public law numbers are
    assigned per Congress — a domain that spans Stat. volumes — and slip
    laws circulate by number before Stat. pagination exists. Both halves of
    the publication-independence test put it on the work side; it is the
    `public_case_number` analogue, consumed by the Stat. fragment template
    via a `work_field` slot. Pre-1957 chapter numbers, assigned within the
    Stat. compilation, stay publication-side as `edge_datum` slots; the
    per-template slot `source` declaration absorbs the historical split
    (see the session-laws fragment item in Fragment design).
  - **`@PublishedIn`(statute → session-laws fragment) documented** on the
    entry type, in the `@PublishedIn` coverage list, the
    relations-by-endpoint table, and the crosswalk; slip-law-only citations
    are `@WillBePublishedIn` with the pending volume/page on the edge.
  - **`@regulation` deliberately carries no date field** — every date in a
    regulation citation belongs to a publication pathway. Documented on the
    entry type; Fed. Reg. publication added as a `@PublishedIn` instance.

- [ ] **[OPEN] Verify `cite_by_name` on `@statute` is actually needed per R12.**

  `cite_by_name: bool OPTIONAL` has been on `@statute` since the initial April 2026
  TypeScript draft with no annotation explaining when or why it applies. Re-read R12 to
  determine whether this flag has a genuine Bluebook basis or is a holdover with no rule
  support. If a basis exists, add a comment to both the schema doc and the TS interface.
  If not, remove it from `entry_type_schema_draft2.md` and `R12.ts`.

- [ ] **[OPEN] `@audio` album fields should be a keyed entry + relation, not inline strings.**

  The current `@audio` schema carries `album_title: string OPTIONAL` and
  `label: string OPTIONAL` as inline fields on the track entry. The R18 bank
  (§ "Album as Pattern G host," R18.8.1(a)) explicitly resolves this as
  Pattern G containment: the album accumulates independent bibliographic data
  (label, release date, compilation credits), is independently citable without
  specifying a track, and the "on" connector is present by rule-text
  instruction. This is the electronic analogue of the "in" print containment
  relation established across R15–17.

  The inline `album_title` and `label` fields are therefore pre-relational
  holdovers. The correct design is a separate `@album` entry type (carrying at
  minimum label, date, and compiler/artist when the album is a compilation)
  and a containment relation connecting track → album using the "on" connector
  — parallel to `@PublishedIn` for print works but with a distinct connector
  per the rule.

  **Single as ordinary containment.** The bank's "degenerate containment"
  framing should not carry into the schema. A single always has both a track
  entry and an album entry (the single release as container); the track-on-album
  relation holds regardless. This is not a special case — it is the same
  structure with a one-track album. The `[Single]` bracket is a rendering
  behavior of the album entry, not a structural departure. This representation
  also handles B-sides naturally: the B-side is a second track entry on the
  same single-album entry, with no additional machinery required. UI
  conveniences (e.g., auto-creating the album entry when a single is declared)
  are a follow-up concern, not a schema concern.

  **Contrast with TV series.** The bank distinguishes the album case from the
  TV series name: a series name accumulates no independent bibliographic data
  and is not independently citable, so it is closer to the `Series` compound
  type on `@book` — a rendering context, not a keyed entry. Albums fail this
  test and warrant the keyed treatment.

  **Episodic audio (podcasts).** `series_title: string COND` on `@audio`
  (mandatory when `subtype = episodic`) is in the same position as
  `album_title` and should be evaluated against the same criterion: does a
  podcast series accumulate independent bibliographic data sufficient to warrant
  its own entry? TV series do not; albums do. Podcasts (publisher, RSS feed,
  date range) are closer to albums than to TV series, but this has not been
  worked through against the Bluebook examples.

- [ ] **[OPEN] Split `@audio` into distinct entry types.**

  The current `@audio` entry type uses `subtype: enum MANDATORY track | single |
  episodic` to distinguish structurally different things within one type. The
  relational redesign (album as keyed Pattern G host) makes this untenable:
  `track` and `single` are properties of the container, not the track, and
  `episodic` is a different kind of work entirely. The correct design is
  separate entry types:

  - **`@track`** — an individual audio recording. Relations connect it to its
    containing `@album` via the "on" connector relation. `subtype` drops; the
    album entry carries whatever marks the release as a single.
  - **`@album`** — the container: a full album, an EP, or a single release.
    Carries label, release date, and compiler/artist for compilations. The
    `[Single]` bracket is a rendering behavior of this entry type, not of the
    track.
  - **`@episodic`** (or similar) — a podcast or other episodic audio work.
    Whether this type and its series relation are designed in parallel to
    `@track` / `@album`, or differently, depends on the unresolved podcast
    series question in the item above.

  The `subtype` field on the current `@audio` type drops entirely as a
  consequence of the split.

- [ ] **[OPEN] `@socialmediapost.post_type` conflates independent dimensions.**

  The current enum (`post | profile | repost | federated`) mixes two
  genuinely-mutually-exclusive values with two that are orthogonal properties
  and should be independent fields:

  | Value | What it actually encodes |
  |---|---|
  | `post` | URL target type: a specific post |
  | `profile` | URL target type: the account/profile page |
  | `repost` | Post content: this is a reshare of another post |
  | `federated` | Platform topology: instance field is relevant |

  `post` vs. `profile` are correctly placed in a mutually-exclusive enum —
  these are the two URL target types and cannot co-occur. The other two values
  are not URL target types and do not belong here:

  - `repost` is already expressed by the presence of `repost_from_name` /
    `repost_from_handle`. The `post_type = repost` sentinel is redundant with
    those fields and forces a false choice: a federated-platform repost
    (e.g., a Mastodon boost) cannot be expressed at all under the current schema
    because `post_type` accepts only one value.

  - `federated` is already expressed by the presence of `instance`. The
    `post_type = federated` sentinel is redundant with that field and is
    explicitly called out as composable with subdivision (W9) in the R18 bank
    note — the bank states "a federated platform can also have a named
    community" — yet the enum makes federation mutually exclusive with the other
    values, preventing the combination.

  In addition, the `platform_subdivision` field (W9 pattern — Reddit's
  r/LawSchool, Facebook Groups, analogous named containers) is documented in
  the R18 bank but absent from the schema entirely.

---

## Author compound type

- [ ] **[OPEN] `Relation.to_party` is singular; ternary+ authorship is not representable.**

  The current `Relation` struct has `from_party: Individual` and `to_party: Individual`
  — exactly two named parties. Title-page authorship of the form "A with B and C" is not
  representable. Canonical example:

  > Denis Wood with John Fels & John Krygier, *Rethinking the Power of Maps* 20 (2010).

  Denis Wood is the `from_party`; "with" is the connector; John Fels and John Krygier
  jointly occupy the `to_party` role, which the current struct cannot hold.

  R15.1(a) governs the connector case but explicitly addresses only two authors ("if the
  title page establishes an alternative relationship between the two authors"). The three-
  party form is an extrapolation from R15.1(a)'s logic, not a literal application of it.
  The extrapolation is empirically grounded — the Denis Wood citation appears in 139 Harv.
  L. Rev. 1342 and can be taken as authoritative in spirit — but when closing this item,
  note in the schema doc that the multi-party connector form goes beyond what R15.1(a)
  literally specifies.

  Candidate resolutions:

  1. **Promote both `from_party` and `to_party` to `list<Individual>` (one or more).**
     The renderer joins each side with ampersand logic; the connector separates the two
     groups: "A [& B …] [connector] C [& D …]". Symmetric treatment is simpler than
     a singular `from_party` with a plural `to_party`, and title pages that credit
     multiple primary authors alongside a secondary contributor ("A & B with C") are
     plausible enough not to exclude. This is the likely resolution.
  2. **Restrict `Relation` to strict binary cases; represent "A with B & C" as a flat
     `list<Individual>` with a rendering annotation capturing the connector.** Loses the
     structural asymmetry but avoids list-within-Relation complexity.
  3. **Nest: `to_party: Individual | list<Individual>`.** Isomorphic to option 1 but
     preserves a singular fast-path at the cost of a union type.

- [ ] **[OPEN] `list<Individual> | Relation` mutual exclusion — is it correctly scoped?**

  `parties` is a union: flat `list<Individual>` for coequal authorship, or a single
  `Relation` for directed non-coequal authorship. The exclusion is justified because a
  connector word ("with", "edited by") renders differently from a bare ampersand join.

  The Denis Wood ternary case (above) puts pressure on the design: if `to_party` becomes
  `list<Individual>`, then a `Relation` with a "&" connector and a plural `to_party` is
  structurally indistinguishable from the flat-list coequal case. The question is whether
  `list<Individual>` and `Relation(to_party: list)` remain semantically distinct enough
  to warrant two representations, or whether `Relation` should simply subsume the coequal
  case (with "&" as the implicit connector when none is given).

  A related edge: are there title pages of the form "A, B, and C with D" — coequal
  `from_party` group plus a directed connector to a fourth party? If so, the current
  union is not just under-capacitated at `to_party` but structurally wrong at `from_party`
  as well.

  Hold until the `to_party` question above is resolved — that answer constrains this one.

---

## UI / component concerns

- [ ] **[OPEN] Group foreign-language work-entry fields into a collapsible panel.**

  The cross-cutting fields `language`, `name_translation`, and (on `@statute`)
  `statute_abbreviation` are schematically independent but experientially
  related: a bibliographer working on a foreign source needs all of them
  together. Group them under a collapsible "Foreign-language source" panel,
  expanded by default when `language` is populated.

  `journal_abbreviation` and `reporter_abbreviation` are NOT included here —
  their correct home is on journal and reporter fragments (see Fragment design
  section); the panel is scoped to work-entry fields only.

- [ ] **[OPEN] `@software` platform rendering — three distinct patterns.**

  R18.11.2(a) prescribes three platform rendering patterns; the renderer must
  apply the correct one based on context:

  1. **Platform in the name** — "for Mac" / "for Windows" is part of the
     official software name (`name` field); no separate `platform` field
     needed. E.g., *Microsoft Outlook for Mac*.
  2. **Platform in the date parenthetical** — non-emulation citation where
     the platform distinguishes a specific build or is otherwise relevant;
     `platform?: string` on `SoftwareEntry` renders inside the version/date
     parenthetical. E.g., `Update 1.6.640 (Windows, Sep. 20, 2022)`;
     `Ver. 235 (iOS, June 24, 2024)`.
  3. **Platform as emulation connector** — `@EmulatedVia` edge attribute;
     renders in the "*emulated on* [platform] using [emulator]" connector
     phrase, not in either entry's parenthetical.

  Pattern 1 requires no field. Pattern 2 uses `platform` on the work entry.
  Pattern 3 uses `platform` on the `@EmulatedVia` edge (`relational_schema.md`
  §11, already drafted). The renderer distinguishes them by context: no
  `@EmulatedVia` relation → pattern 1 or 2; `@EmulatedVia` present →
  pattern 3.
