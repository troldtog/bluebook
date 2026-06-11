# Claude-Biber entry type field schema
## Draft 2 — relations integrated

Supersedes `entry_type_schema_stripped.md` (work-entry types with relational
fields stripped) by re-expressing the stripped relationships through the
relation entry types developed in `relational_schema.md`. As of this draft,
the canonical contracts for the relation entry types live here; the
corresponding sections of `relational_schema.md` are marked **[MOVED]** with
pointers back to this file. The locator type system summarized below remains
documented in depth in `locator_design.md`; this file carries the
schema-facing definitions.

The example banks under `doc/banks/relation_examples_r*.md` and
`doc/banks/locator_relations_example_bank.md` remain the empirical record
that drove these resolutions; consult them for the worked examples that
ground each design choice.

---

## Notation

```
MANDATORY   field must be populated; Claude-Biber errors if absent
OPTIONAL    field may be populated; omitted from output if absent
COND        conditional — mandatory or forbidden depending on other
              fields; condition stated inline
ABSENT      field is structurally forbidden on this subtype (see
              constraint-tightening subtypes such as @PhotoReprint)
BIB         bibliographer judgment at bib-creation time
INVOKE      citation-time judgment by Claude-Biber reading context;
              not stored in the bib entry; listed for reference only
```

Entry types come in three flavors:

```
work        a primary citable bibliographic record (e.g., @book, @case)
fragment    a shared, schema-declared host or context (e.g., reporter,
              journal, JurisdictionFragment); never independently cited
relation    a directed edge or set entry connecting work entries (e.g.,
              @PublishedIn, @CaseHistory); always addressable as a cite
              target via its synthetic or user-supplied key
```

---

## Compound types

These are named structures referenced throughout the entry type
definitions. Where a field is typed as one of these, it carries
all subfields defined here unless the entry definition overrides.

The previous bare `Locator` compound type has been retired in favor of
the locator system (see §Locator system). The previous `Jurisdiction`
compound type has been retired in favor of `JurisdictionFragment` (see
§Fragments).

---

### `Author`

The standard author representation. Used for all author, editor, and
translator fields. What is mandatory within the struct
is determined by the containing field's rules, not by this definition.

`parties` accepts either a flat list of `Individual` entries (coequal,
symmetric authorship) or a single `Relation` (non-coequal authorship
where the title page establishes a directed relationship between
specific parties). The two forms are mutually exclusive. `Institution`
is always a separate alternative to either — with one exception:

`institution` + `parties: list<Individual>` is a valid combination
encoding "individual(s) credited on behalf of an institution." The
mutual exclusivity rule is relaxed precisely for this combination.
Rendering is entry-type-dependent:
- R15.1(c) published works: individual leads, institution follows
  in author position
- R13.4(c) committee prints: institution leads in author position;
  individuals rendered parenthetically at INVOKE — whether to
  surface is cite-time judgment; BIB datum recording who they are
Further rendering variants may be introduced by R19–R23 (international
organizations etc.); additional entry types may add rendering rules
for this combination without changing the struct definition.

```
Author:
  parties:         list<Individual>    -- coequal authorship; ampersand logic
                 | Relation            -- directed, non-coequal authorship;
                                            suppresses ampersand logic
  institution:     Institution         -- populate instead of parties when
                                            authorship is institutional;
                                            mutually exclusive with parties
                                            EXCEPT when combined with
                                            list<Individual> to encode
                                            "individual(s) on behalf of
                                            institution" — see above
  et_al_override:  bool      OPTIONAL  -- suppress et al. even when >3 authors;
                                            BIB option when full list not
                                            particularly relevant

Individual:
  full_name:        string    MANDATORY -- as it appears on publication
  suffix:           string    OPTIONAL  -- Jr., III etc.; comma-prefixed only
                                             if the author uses one
  pen_name:         string    OPTIONAL
  pen_name_mode:    enum      COND      -- mandatory when pen_name populated
                      obvious           -- alias in quotes; real name in parens
                                             if verifiably known
                      superseded        -- cite under real name; alias omitted
                      primary           -- cite under pen name; legal name omitted
  tribal_affil:     string    OPTIONAL  -- specific Tribal Nation(s) in author's
                                             preferred terminology; output once
                                             per document, not per cite
  role_title:       string    OPTIONAL  -- BIB judgment: include when explanatory
                                             of document's subject matter or the
                                             party's relationship to it
  role_institution: string    OPTIONAL  -- same criterion as role_title
  attribution_confidence: enum OPTIONAL -- omit when authorship is unambiguous
                      contested    -- scholarly disagreement about identity;
                                        surface for bibliographer confirmation
                                        at cite time
                      attributed   -- secondary sources support attribution;
                                        use sparingly; BIB judgment;
                                        R23.2(b) confirmation required

Relation:
  from_party:       Individual MANDATORY
  connector:        string     MANDATORY -- taken verbatim from the title page
  to_party:         Individual MANDATORY

Institution:
  subdivisions:    list<string>         -- ordered smallest-to-largest; formatter
                                             emits smallest + overall body,
                                             omits intermediate levels
  abbreviation:    string    OPTIONAL   -- bibliographer-specified short form;
                                             used when organization has an
                                             established abbreviation not in
                                             T3/T9, or when bibliographer wants
                                             to declare one explicitly; renderer
                                             emits full name [abbreviation] on
                                             first use, abbreviation alone
                                             thereafter; when absent, renderer
                                             derives from T3/T9 or R15.1(e)
                                             as normal
```

Special cases that modify `Author` behavior are noted on the entry
types where they apply (judicial honorific retention on `@courtpaper`;
handle/proper-name decomposition on `@socialmediapost`; initials
permission on `@courtpaper` when `law_clerk = true`).

---

### `Title`

```
Title:
  text:    string    MANDATORY
  real:    bool      MANDATORY
             true  -- title taken from title bar or page heading;
                       formatted per entry type's typeface rule
             false -- bibliographer-composed; roman regardless of
                       entry type's normal title typeface
  subtitle: string   OPTIONAL  -- include only if particularly relevant; BIB
```

Surfaced explicitly only on types where the real/descriptive fork
is a genuine BIB decision: `@online`, `@image`, `@archival`,
`@tangibleobject`. All other types use plain `string` title fields,
real by definition.

---

### `Date`

```
Date:
  value:       string    -- ISO 8601; year only, year-month, or full date
                              as precision warrants
  timestamp:   string    OPTIONAL
                              -- 24-hour format with time zone designation;
                                   mandatory for listserv and social media
                                   comments; recommended for online sources
  certainty:   enum      OPTIONAL
                 certain      -- emit value as-is
                 approximate  -- prefix "c." before value
                 unavailable  -- emit "n.d." regardless of value

```

For R23 sources where date certainty is itself a datum, `certainty` is mandatory.


### `TreatyDate`

One dated event in a treaty's signing or ratification history.
`@treaty` carries a list of these.

```
TreatyDate:
  start:        Date    MANDATORY
  end:          Date    OPTIONAL   -- date range for multiple simultaneous
                                        signing dates (e.g., Apr. 27–May 13)
  significance: string  OPTIONAL   -- italicized prefix when not a plain
                                        signing date; e.g., "opened for
                                        signature", "ratified", "adopted",
                                        "entered into force"; omit for
                                        ordinary signing date
  primary:      bool    OPTIONAL   -- flags which entry is the citation date;
                                        defaults to first entry if absent;
                                        non-primary entries emitted
                                        parenthetically at end of citation
                                        in list order; INVOKE judgment about
                                        whether to include non-primary dates
                                        is captured by whether bibliographer
                                        populates them
```

---

### `Party`

```
Party:
  full_name:              string  MANDATORY -- as it appears in the reporter
  given_names:            string  OPTIONAL
  surname:                string  OPTIONAL
  surname_first:          bool    OPTIONAL
  party_type:             enum    OPTIONAL
                            business_firm
                            surname_abbreviated
                            union
  retain_firm_designation: bool   OPTIONAL
  relator:                Party   OPTIONAL
```

---

### `Parties`

```
Parties:
  procedures:       list<string>  OPTIONAL  -- as they appear in reporter;
                                                 normalized at render time
  first_party:      Party         MANDATORY
  second_party:     Party         OPTIONAL
  first_party_role: string        OPTIONAL  -- informational only
  second_party_role: string       OPTIONAL  -- informational only
  proceeding_type:  enum          OPTIONAL  -- omit for standard domestic
                                                 adversarial cases where "v."
                                                 is the universal default;
                                                 renderer derives party
                                                 separator from this:
                      adversarial       -- unilateral application;
                                             renders "v."
                      special_agreement -- joint submission between two
                                             states; renders "/"
                      advisory          -- no parties listed; advisory
                                             opinions
```

---

### `AlternativeName`

```
AlternativeName:
  name:          string  MANDATORY
  mode:          enum    MANDATORY
                   known_as        -- no reporter name exists; sole identifier
                   better_known_as -- reporter name obscure; may supplant or
                                       appear parenthetically per parenthetical
                   also_known_as   -- reporter name well known; always italicized;
                                       may not supplant; short-form eligible
                   mandamus        -- judge against whom writ sought; italicized;
                                       may not supplant; short-form eligible
                   disposition     -- Fox I / Hamdi III style; italicized; may
                                       not supplant on first citation; may serve
                                       as standalone in subsequent citations
  parenthetical: bool    COND      -- meaningful only when mode = better_known_as
```

---

### `Series`

```
Series:
  title:   string    MANDATORY
  number:  string    OPTIONAL
  issuer:  string    COND      -- mandatory when series issuer differs from author
```

---

### `ArchivalLocation`

```
ArchivalLocation:
  owner:       string    MANDATORY
  collection:  string    MANDATORY
  location:    string    OPTIONAL
```

---

### `BillVersion`

Records one version of a bill. Claude-Biber registers synthetic cite
keys of the form `parent-key--version-id` at document-parse time.
Using a versioned cite key unconditionally triggers the version
parenthetical; bare parent key produces no parenthetical.

```
BillVersion:
  id:      string    MANDATORY -- safe characters only; e.g., "introduced",
                                    "committee", "senate-passed"
  date:    Date      MANDATORY
  stage:   string    MANDATORY -- abbreviated per T6, T9, T10
```

---

### `AccessCurrency`

Records the currency of an access record's content relative to the
current state of the law or database. Used by `@AccessedVia` (see
§Publication and access).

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

## Locator system

Locators in this schema are a typed pair of artifacts — `BoundLocator`
on the relation edge supplying slot values; `UnboundLocator` on the
fragment or work entry declaring the slot template. The bare `Locator`
compound type from draft 1 has been retired. Full design rationale,
WorkLocator/TextLocator tier discussion, and the migration table for
the old draft's fields live in `locator_design.md`; the schema-facing
definitions follow.

---

### `BoundLocator`

Lives on relation edges. Carries only `edge_datum` slot values — the
subset of an UnboundLocator's slots that are supplied by the edge
rather than by the work entry or at cite time.

```
BoundLocator:
  scheme:      string           MANDATORY -- identifies which UnboundLocator
                                               template this pairs with; must
                                               match an UnboundLocator.scheme
                                               on the target fragment or work
                                               entry; validated at bib-parse
                                               time; error if no match exists
  slot_values: list<SlotValue>  MANDATORY -- edge_datum slot values only;
                                               work_field slots are validated
                                               separately against work entry
                                               fields at parse time;
                                               invoke_time slots are absent —
                                               provided at cite time only
```

---

### `SlotValue`

One named slot value within a `BoundLocator`. The `name` must match a
slot declared with `source: edge_datum` in the target `UnboundLocator`.

```
SlotValue:
  name:   string  MANDATORY -- must match a slot name with source = edge_datum
                                  in the paired UnboundLocator; parse-time
                                  error if no counterpart
  value:  string  MANDATORY -- raw value; validated against value_type of
                                  the matched slot when value_type is declared
```

---

### `UnboundLocator`

A template with typed, sourced slots. Lives on fragments (reporter,
journal, jurisdiction) and on work entries that declare a canonical
TextLocator-tier pincite scheme (Bekker numbers, chapter:verse). The
bibliographer also declares user-defined schemes via the top-level
`@scheme` entry type (below); each `@scheme` entry is an
`UnboundLocator` in the named-scheme namespace.

```
UnboundLocator:
  scheme:   string             MANDATORY -- joining key to BoundLocator.scheme
  slots:    list<LocatorSlot>  MANDATORY -- ordered; renderer fills in sequence;
                                               position in list determines
                                               render order
  survives: bool               OPTIONAL  -- meaningful only when this
                                               UnboundLocator is referenced
                                               from a work entry as a
                                               canonical pincite scheme; when
                                               true, pincites using this scheme
                                               surface even in collection or
                                               reprinted contexts; defaults
                                               from a (work type, scheme)
                                               lookup table for system-supplied
                                               schemes, from `default_survives`
                                               on user-defined schemes, and
                                               from `false` otherwise; not
                                               meaningful on fragment
                                               definitions
```

---

### `LocatorSlot`

One slot within an `UnboundLocator` template.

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

### Binding states

A locator passes through three states from declaration to rendered
output:

- **Unbound**: the `UnboundLocator` template exists on a fragment or
  work entry; no slot values filled.
- **Partially bound**: WorkLocator-tier slots (`work_field` and
  `edge_datum`) filled from the work entry and the relation edge's
  `BoundLocator`. No pincite. Natural resting state for cites that
  need no pincite; input to Stage 1 of the LLM pipeline.
- **Fully bound**: TextLocator-tier slots (`invoke_time`) also filled;
  what the renderer emits. Renderer-internal; not stored.

The tier boundary between WorkLocator and TextLocator coincides with
the partial/full bind boundary.

**Granularity ordering.** For slot hierarchies (title → section →
subsection; volume → page), slot filling is monotonically top-down.
`26 U.S.C. ___` is valid partial binding; `___ U.S.C. § 15` is
structurally incoherent.

---

### `@scheme`

Top-level entry type declaring a named `UnboundLocator` in the
schema-wide scheme namespace. Mirrors biblatex `@string`: scheme keys
live in their own namespace separate from work/relation entry keys.

The system ships predeclared schemes — `bekker`, `chapter_verse`,
`act_scene_line`, `manuscript` — that bibliographers reference without
writing any `@scheme{...}` entry. Additional system-supplied
section-shaped schemes for statutes/constitutions/treaties are deferred
(see `Schema_ToDo.md`). Bibliographers extend the set by declaring
their own in any bib file in scope.

```
@scheme:
  default_survives: bool                OPTIONAL  -- declaration-level default
                                                       for the `survives` flag
                                                       on work-entry references
                                                       that omit it; renderer's
                                                       (work type, scheme)
                                                       lookup table fills in
                                                       for system-supplied
                                                       schemes; final fallback
                                                       is `false`
  slots:            list<LocatorSlot>   MANDATORY -- same shape as
                                                       UnboundLocator.slots;
                                                       for TextLocator-tier
                                                       schemes, all slots have
                                                       source = invoke_time
```

The scheme's key is its name; no separate `name` field. Keys are
case-sensitive. Any redeclaration of a scheme name already in scope
(including system-supplied names) is a parse-time error — the rule is
"don't redeclare," not "don't conflict."

Concrete sketch (user-defined scheme):

```
@scheme{pali_canon,
  default_survives: true,
  slots: [
    { name: "nikaya",   source: invoke_time, value_type: string },
    { name: "sutta_no", source: invoke_time, value_type: integer },
  ],
}
```

Work entries reference schemes by bare key or with a per-work override
of `survives`:

```
@book{aristotle_politics,
  ...,
  pincite_scheme: bekker,                              -- bare reference
  -- or, with per-work override:
  pincite_scheme: { scheme: bekker, survives: false }, -- nested record
}
```

---

### WorkLocator vs. TextLocator tiers

Slots divide into two tiers by `source`:

- **WorkLocator tier** — `work_field` and `edge_datum` slots; locate
  the work within an access pathway or publication. Resolved at
  bib-parse time. Examples: volume and first_page in a reporter
  citation; year and public_case_number in a public domain citation.
- **TextLocator tier** — `invoke_time` slots; locate a passage within
  the work. Resolved at cite time. Pincites are always TextLocator-tier.

A work can carry distinct WorkLocator and TextLocator schemes
simultaneously: a `@book` host's reporter/page scheme (WorkLocator,
declared on the fragment) and an intrinsic Bekker scheme (TextLocator,
declared on the work entry) coexist in `Aristotle, Nicomachean Ethics
1051a, reprinted in 4 Works of Aristotle 121, 153`.

---

## Fragments

Fragments are schema-declared host or context records, never
independently cited. They are referenced from work entries and from
relation-edge endpoints by key.

---

### `JurisdictionFragment`

Replaces the draft 1 `Jurisdiction` compound type. Entries that
previously embedded `Jurisdiction` inline now carry a jurisdiction
fragment key. Well-known jurisdictions are candidates for system
pre-population.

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
  court_hierarchy:       [DEFERRED]      OPTIONAL   -- jurisdiction-specific
                                                         court abbreviation
                                                         templates; deferred
                                                         pending observed cases
```

Inline jurisdiction strings as a convenience for obscure jurisdictions
not in the pre-populated registry are deferred.

---

### Reporter fragment

Per-reporter context: name, publisher, citation template(s), and
template-selecting metadata. The shape below is the minimum the
relation schema currently depends on; the full draft is deferred
pending test-drive (`Schema_ToDo.md` — "USC fragment's UnboundLocator
and positive_law metadata" applies the same machinery at the per-Title
granularity for codes).

```
ReporterFragment:
  abbreviation:        string                MANDATORY -- T1/T6/T13/T15 form;
                                                            renderer-facing
  publisher:           string                OPTIONAL  -- mandatory publisher
                                                            parenthetical for
                                                            services per R19
  locators:            list<UnboundLocator>  MANDATORY -- one or more citation
                                                            templates; template
                                                            selection driven by
                                                            per-volume metadata
                                                            when multiple
                                                            templates apply
  volume_semantics:    enum                  OPTIONAL  -- value type expected
                                                            in the volume slot;
                                                            year_based |
                                                            sequential |
                                                            transfer_binder
  positive_law_policy: enum                  OPTIONAL  -- relevant on
                                                            code-publishing
                                                            fragments (USC,
                                                            state codes); see
                                                            §@Codified
                                                            mutual-exclusion
                                                            rules
                          uniform_true
                          uniform_false
                          forbidden        -- positive_law cannot be specified
                                                for codifications targeting
                                                this fragment; declared by CFR
                          deferred         -- no fragment-wide declaration;
                                                per-subdivision metadata fills
                                                in (per-Title for USC)
  jurisdiction:        JurisdictionFragment OPTIONAL  -- rendering fallback: when
                                                a case entry lacks an explicit
                                                jurisdiction field the renderer
                                                derives the parenthetical from
                                                the reporter; e.g., A.C. = U.K.,
                                                Can. S.C.R. = Canada
```

A `LocatorSlot.optional: true` on `first_page` handles single-case
volumes (the bibliographer's omission of the slot value is itself the
fact). Series renumbering is value-normalization (same slot structure,
different canonical value); no separate mechanism is needed.

---

### Journal fragment

```
JournalFragment:
  name:                 string                MANDATORY -- full name
  abbreviation:         string                OPTIONAL  -- T13 form; required
                                                            for non-English
                                                            first-use expansion
                                                            per R20.2.3
  locators:             list<UnboundLocator>  MANDATORY -- citation template(s)
  annual_volume_series: bool                  OPTIONAL  -- true when publication
                                                            restarts volume
                                                            numbering each year;
                                                            triggers bracketed
                                                            year before volume
                                                            number; previously
                                                            misplaced on @article
```

---

### `@FragmentAlias`

Co-citation of an official reporter volume and a nominative
editor-named volume covering the same physical pages (R10 Pattern
C10). The nominative reporter is not independently citable — strings,
not a fragment reference.

```
@FragmentAlias:
  official:                FragmentId  MANDATORY -- the official reporter
                                                      fragment
  nominative_abbreviation: string      MANDATORY -- e.g., "Wheat."
  nominative_full_name:    string      OPTIONAL  -- e.g., "Wheaton's Reports"
  official_range:          int..int    MANDATORY -- e.g., 14..25
  nominative_range:        int..int    MANDATORY -- e.g., 1..12
  pagination_identical:    bool        MANDATORY -- threshold condition;
                                                      false collapses the alias
                                                      into ordinary parallel
                                                      citation (C5 applied
                                                      twice); validation
                                                      requires bibliographer
                                                      assertion
```

Bibliographers always write the access edge against the official
fragment (`reporter: us_reports, volume: 21`). The renderer, when
rendering an official-form citation whose volume falls in an alias's
`official_range`, surfaces the nominative parenthetical with the
nominative volume computed from the range correspondence.

Three minor shape questions (range-pair vs. offset for volume
correspondence, implicit vs. explicit `pagination_identical`,
mandatory vs. optional `nominative_full_name`) remain deferred
pending test-drive — see `Schema_ToDo.md`.

---

## Cross-cutting fields

Available on all work entry types.

```
id                  string              MANDATORY -- an identifier for use with complex pincites.
                                                      Auto populated based on abbreviation or bibkey.
hereinafter:        string              OPTIONAL
tribal_citation:    string             OPTIONAL  -- Tribal Nation's own citation
                                                      format for this source;
                                                      freeform; when populated,
                                                      renders as primary citation
                                                      with Bluebook form in square
                                                      brackets following; when
                                                      absent, Bluebook form renders
                                                      directly per R22.2
language:           string             OPTIONAL  -- ISO 639-1 code (e.g., "de",
                                                      "ko", "zh", "fr"); when
                                                      absent, English assumed;
                                                      drives: first-use
                                                      [abbreviation] expansion per
                                                      R20.2.3; name_translation
                                                      bracket per R20.2.2;
                                                      transliteration rules per
                                                      R20.2.4; T2 jurisdiction-
                                                      specific rendering overrides;
                                                      orthogonal to Jurisdiction —
                                                      a Canadian case can be in
                                                      English or French while
                                                      jurisdiction remains "Can."
name_translation:   string             OPTIONAL  -- bracketed English rendering
                                                      of a non-English title or
                                                      name; cross-cutting on all
                                                      entry types; rendered in
                                                      brackets after primary name
                                                      in same typeface; capitalize
                                                      per R8; proper nouns within
                                                      the translation are
                                                      transliterated rather than
                                                      translated (R20.2.4(b));
                                                      personal names reflect
                                                      original-language name order
                                                      without modification;
                                                      supersedes local definitions
                                                      previously on @constitution
                                                      and @statute
org_doc_symbol:     string             OPTIONAL  -- official document symbol issued
                                                      by an international
                                                      organization; e.g., U.N.
                                                      "A/56/PV.1", League of Nations
                                                      "C.216M.85 1927 II", IMF
                                                      "EB/CREED/54/1", WTO
                                                      "WT/DS152/R", IAEA
                                                      "INFCIRC/206"; renderer
                                                      derives the "U.N. Doc." /
                                                      "WTO Doc." / "IAEA Doc."
                                                      prefix from entry context
                                                      rather than storing it in
                                                      the field
org_sales_number:   string             OPTIONAL  -- sales number for publications
                                                      sold by international
                                                      organizations; e.g.,
                                                      "E.80.XVI.3"; for IMF, U.N.,
                                                      and other IGO sales
                                                      publications
```

Relation entry types carry their own cross-cutting shape — `id`,
`description_long`, and the directed `source`/`target` endpoint pair
on the inheriting types — defined under §Relation entry types.

---

## Work entry types

### R15 — Books

---

#### `@book`

```
author:       Author    COND      -- mandatory unless editor or translator
                                       present; when all three absent,
                                       publisher becomes mandatory
editor:       Author    OPTIONAL
translator:   Author    OPTIONAL
publisher:    string    COND      -- mandatory when author, editor, and
                                       translator all absent; otherwise
                                       optional except when edition is by
                                       a different publisher
title:        string    MANDATORY
subtitle:     string    OPTIONAL
date:         Date      MANDATORY
edition:      string    OPTIONAL  -- publisher's own terminology per T14
printing:     string    OPTIONAL  -- sub-edition identifier per R15.4(a)(i)
volume:       string    OPTIONAL  -- present when per-volume authorial
                                       attribution applies (e.g., 2 Kent,
                                       Commentaries on American Law); otherwise
                                       absent — multi-volume series with
                                       invariant attribution are entered as
                                       a single @book and located through the
                                       host's pagination
series:       Series    OPTIONAL
original_date: Date     OPTIONAL  -- when edition is by different publisher and
                                       work is not regularly updated; BIB judgment;
                                       used when the original is not separately
                                       keyed (Pattern B/C/D); when the original
                                       is keyed, use @Edition instead
place:        string    OPTIONAL  -- pre-1900 works only; "n.p." if unavailable
pincite_scheme: SchemeRef OPTIONAL -- reference to a named TextLocator-tier
                                       scheme that survives collection context
                                       (Bekker for Aristotle, chapter:verse for
                                       Bible-adjacent works); bare key for default
                                       behavior, nested record for per-work
                                       survives override
```

Typical relations attaching to `@book`:

- `@Edition` (as base) — different-publisher reprints, new editions
- `@Translation` (as base) — translated editions
- `@PhotoReprint` (as base) — photoduplicated reprints
- `@Supplements` (as base) — supplement volume(s)
- `@namedpart` (as host) — named functional sections (Introduction, Foreword)
- `@PublishedIn` (as host) — pieces collected in an anthology
- `@ReprintedIn` (as host or workId) — reprinted works

Named works recognized at cite time from title and host fields;
no `named_work` flag needed.

---

#### `@incollection`

`@incollection` describes a piece whose host relationship is expressed
via `@PublishedIn` (see §Publication and access). The piece's location
within the host is the `BoundLocator` on that edge, not a field here.

```
piece_author:  Author    MANDATORY
piece_title:   string    MANDATORY
same_author:   bool      OPTIONAL  -- true when piece_author equals the host
                                        @book's author/editor; informs renderer
                                        of the R15.5.1 collapse
```

Required relation: exactly one `@PublishedIn` edge with `workId =
@incollection` key, `hostId = @book` key, and `locator: BoundLocator`
carrying the piece's first page.

---

#### `@religioustext`

```
title:   string   MANDATORY  -- e.g., "Bible", "Quran", "Book of Mormon"
pincite_scheme: SchemeRef OPTIONAL -- typically chapter_verse
```

Version/translation is INVOKE. Pincite grammar (book chapter:verse)
handled at cite time via the referenced scheme.

---

#### `@supplement`

A thin delta record representing one issued supplement to a base
work. Carries only the fields that distinguish this supplement from
its base; all other display fields (title, author/editor, publisher,
series) are inherited from the base via the mandatory `@Supplements`
relation. A `@supplement` entry cannot exist without an accompanying
`@Supplements` edge pointing to its base.

Primary anticipated use: legal treatises and practice guides. Base
works of other types are not excluded but unconfirmed.

```
date:      Date    MANDATORY  -- date of this supplement issue; typically
                                   year only; renders as "Supp. [year]" in
                                   the conjunctive date parenthetical
sequence:  string  OPTIONAL   -- sequential identifier when multiple
                                   supplements are issued in the same year;
                                   e.g., "I", "II"; renders as part of the
                                   "Supp." parenthetical: "Supp. 1991 I",
                                   "Supp. 1992 II"
```

Required relation: exactly one `@Supplements` edge with `supplementId
= @supplement` key and `baseId` to the base work.

---

#### `@namedpart`

An independently citable named section of a work whose authorship is
distinct from the host work's authorship. Canonical cases:
Introduction, Foreword, Preface. The same-author collapse rule —
when section author equals work author, cite as a plain `@book` with
a front-matter pincite — means every `@namedpart` entry has an author
distinct from the host author by definition.

The host is the *subject* of the named part, not merely its
container. The "to" connector (rendering behavior of this entry type)
makes this explicit.

```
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
                                              on the host entry; scheme
                                              uniqueness on work entries means
                                              BoundLocator.scheme is a
                                              sufficient selector
workId:         key           OPTIONAL   -- base work when hostId is an
                                              edition entry; renderer pulls
                                              base title from here
```

> L. Maria Child, Introduction to Harriet A. Jacobs, Incidents in the Life of
> a Slave Girl 3, 3–4.

---

### R16 — Periodicals

---

#### `@article`

Volume, page, journal-name, and journal-abbreviation fields have moved
off `@article`: the journal is now a `JournalFragment` reference, and
volume + first_page are slot values in a `BoundLocator` on the
`@PublishedIn(article, journal)` edge. Annual-volume-series metadata
moves to the journal fragment. See `locator_design.md` migration
table for the full list.

```
author:        Author    OPTIONAL
title:         string    MANDATORY
date:          Date      MANDATORY
special_pagination_prefix: string OPTIONAL
special_issue_designation: string OPTIONAL
student_written: bool    OPTIONAL
designation:   string    OPTIONAL  -- taken verbatim from publication;
                                        also home for Pattern K2 "Book Note"
                                        prefix
symposium_whole: bool    OPTIONAL
```

Required relation: exactly one `@PublishedIn` edge with `workId =
@article` key, `hostId = JournalFragment` key, and `locator:
BoundLocator { scheme: "page", slot_values: [volume, first_page] }`.

Typical relations:

- `@Reviewing` (as reviewId) — book reviews
- `@MultiPart` (as part) — multi-part articles

---

#### `@magazine`

```
author:    Author    OPTIONAL
title:     string    MANDATORY
date:      Date      MANDATORY  -- primary locator
volume:    string    COND       -- fallback when date unavailable
issue:     string    COND       -- paired with volume as fallback
```

Required relation: exactly one `@PublishedIn` edge with `workId =
@magazine` key, `hostId` to the magazine's fragment (or to a `@book`
host for collected reprints), and `locator: BoundLocator` carrying
first_page.

---

#### `@newspaper`

```
author:       Author    OPTIONAL
title:        string    COND      -- mandatory unless designation substitutes
designation:  string    OPTIONAL
place:        string    OPTIONAL
date:         Date      MANDATORY
section:      string    OPTIONAL
```

Required relation: exactly one `@PublishedIn` edge with `workId =
@newspaper` key, `hostId` to the newspaper's fragment, and `locator:
BoundLocator` carrying first_page only.

---

### R17 — Unpublished materials

---

#### `@manuscript`

```
author:      Author    OPTIONAL
title:       Title     OPTIONAL
doctype:     enum      MANDATORY
               manuscript | unpublished_comment | unpublished_note
               | phd_dissertation | jsd_dissertation
               | ba_thesis | llm_thesis
institution: string    COND      -- mandatory for dissertations and theses
date:        Date      OPTIONAL
location:    string    OPTIONAL
pincite_scheme: SchemeRef OPTIONAL -- typically `manuscript` (system-supplied);
                                       survives forthcoming-publication context
                                       so "(manuscript at N)" surfaces with
                                       "(forthcoming [date])"
```

---

#### `@correspondence`

Covers letters, memoranda, personal emails, listserv postings, and
regulatory comment letters. `@regulatorycomment` is an alias that
resolves to this type at parse time — see Aliases section.

`title` is optional on all doctypes. When populated on a letter,
renders in place of or preceding "Letter from..." phrase. Rendering
order when both title and parties are present is deferred pending
further R17 rule text review.

```
doctype:          enum      MANDATORY
                    letter | memo | email | listserv
title:            string    OPTIONAL   -- formal or descriptive title;
                                            for letter doctype, renders in
                                            place of or preceding "Letter
                                            from..." phrase
from_party:       Author    MANDATORY
to_party:         Author    OPTIONAL   -- omit silently when no addressee
date:             Date      MANDATORY
sender_email:     string    COND       -- mandatory when doctype = listserv;
                                            optional when doctype = email
listserv_address: string    COND       -- mandatory when doctype = listserv
location:         string    OPTIONAL
```

---

#### `@pressrelease`

```
institution:  Author    MANDATORY
title:        string    OPTIONAL
date:         Date      MANDATORY
location:     string    OPTIONAL
```

---

#### `@interview`

```
interviewee:    Author    MANDATORY
interview_type: enum      MANDATORY  in_person | telephone
location:       string    COND       -- mandatory when interview_type = in_person
interviewer:    Author    COND       -- mandatory when author did not conduct
date:           Date      MANDATORY
```

---

#### `@speech`

```
author:     Author    MANDATORY
title:      string    OPTIONAL   -- descriptive fallback required when absent;
                                      omission not permitted
event:      string    OPTIONAL
date:       Date      MANDATORY
published:  bool      MANDATORY
```

---

#### `@workingpaper`

```
author:       Author    MANDATORY
title:        string    MANDATORY
organization: string    MANDATORY -- abbreviated per R15.1(e)
number:       string    OPTIONAL  -- absence triggers R17.2.1 fallback
date:         Date      MANDATORY -- year only
```

---

### R18 — Online and media

---

#### `@online`

```
author:             Author    OPTIONAL
site_title:         string    MANDATORY
subdivision_title:  string    OPTIONAL
title:              Title     OPTIONAL
date:               Date      OPTIONAL
url:                string    MANDATORY
```

Typical relations:

- `@PreservedAt` — perma.cc, DOI, Wayback
- `@webcomment` (as host) — comments attached to this page
- `@ReprintedBy` (as reproducerId) — when this online entry is the
  reproducing platform of an earlier work

---

#### `@webcomment`

A comment posted on a web page. Not a subtype of `@online`: no title
field ("Comment" is a rendered type label), mandatory host reference,
and URL inheritance from the host. To be formally added at R18
renovation.

```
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

---

#### `@film`

```
title:             string    MANDATORY  -- small caps
commercial:        bool      MANDATORY
creator:           Author    COND       -- mandatory when commercial = false
production_entity: string    COND       -- present only when commercial = true
medium:            string    MANDATORY
date:              Date      MANDATORY
```

---

#### `@tvseries`

```
title:        string    MANDATORY  -- small caps
episode_title: string   OPTIONAL
date_type:     enum     MANDATORY  aired | released | accessed
distributor:   string   MANDATORY
date:          Date     MANDATORY
```

---

#### `@onlinevideo`

```
creator:     Author    MANDATORY
title:       string    MANDATORY
platform:    string    MANDATORY
date:        Date      MANDATORY
live:        bool      MANDATORY
commercial:  bool      COND       -- meaningful when live = true
url:         string    COND       -- mandatory when live = false;
                                       absent when live = true
```

---

#### `@audio`

```
creator:      Author    COND       -- mandatory when published = true
nature:       string    COND       -- mandatory when published = false
track_title:  string    MANDATORY
album_title:  string    OPTIONAL
label:        string    OPTIONAL
medium:       string    MANDATORY
commercial:   bool      MANDATORY
subtype:      enum      MANDATORY  track | single | episodic
series_title: string    COND       -- mandatory when subtype = episodic
date:         Date      OPTIONAL
published:    bool      MANDATORY
```

---

#### `@image`

```
author:       Author    OPTIONAL   -- BIB relevance judgment
title:        Title     MANDATORY
type:         string    MANDATORY
date:         Date      OPTIONAL
```

Source/reprint relationships are expressed via `@PublishedIn` (when
the host is the publication where the image first appeared) or
`@ReprintedIn` / `@ReprintedBy` (for reprints). The draft 1
`source_relationship`, `host_key`, `reprint_publisher`, and
`reprint_date` fields are accordingly absent.

---

#### `@emoji`

```
unicode:       string    MANDATORY
official_name: string    MANDATORY
variation:     string    OPTIONAL
omitted:       bool      OPTIONAL
```

---

#### `@socialmediapost`

```
proper_name:        string    OPTIONAL
handle:             string    MANDATORY
platform:           string    MANDATORY
content_type:       enum      MANDATORY  text | image | video
title:              Title     OPTIONAL
date:               Date      MANDATORY
url:                string    MANDATORY
post_type:          enum      MANDATORY  post | profile | repost | federated
repost_from_name:   string    COND       -- mandatory when post_type = repost
repost_from_handle: string    COND       -- mandatory when post_type = repost
instance:           string    COND       -- federated instance handling
```

---

#### `@hardware`

```
manufacturer:  string    MANDATORY
model_name:    string    MANDATORY
model_number:  string    OPTIONAL
sku:           string    OPTIONAL
```

---

#### `@software`

```
developer:   string    OPTIONAL
name:        string    MANDATORY
version:     string    OPTIONAL
platform:    string    OPTIONAL
```

Typical relation: `@EmulatedVia` (both endpoints), when the software
runs through an emulator on a non-native platform.

---

### R19 — Services

---

Services are not a distinct work entry type. A looseleaf or bound
service is a `ReporterFragment` with `service_publisher` populated; the
renderer emits the ownership parenthetical per R19 when that field is
present. Works reported in services — cases, articles, legislative
materials — use their normal entry types (`@case`, `@article`, etc.)
with `@PublishedIn` edges to the service's `ReporterFragment`,
identical in structure to any other reporter citation.

The `volume`, `report_number`, and `first_page` slot values live on
the `BoundLocator` of the `@PublishedIn` edge. Single-case volumes
are handled by `LocatorSlot.optional: true` on `first_page` in the
fragment's `UnboundLocator`. The bound/looseleaf distinction is
captured by which reporter fragment is targeted; when the same
material is issued both ways, a relation between the two reporter
fragments records the correspondence.

---

### R10 — Cases

---

#### `@opinion`

Embedded within `@case.opinions`. Not independently entered in bib
file; referenced by sidecar at invocation time.

```
author:       Author    OPTIONAL
opinion_type: enum      MANDATORY
                majority | plurality | concurrence
                | concurrence_in_judgment | dissent
                | per_curiam | seriatim | in_chambers
```

---

#### `@case`

Source/location data (parallel reporters, public domain citation
position) has moved off `@case` into `@PublishedIn` edges and onto
the case's jurisdiction fragment. The `unpublished` flag migrates
here from the draft 1 `ReporterCitation` — it is a fact about the
case, not about any reporter. The case-history and treatment
relationships (`bankruptcy_parent`, `disposition`) are expressed via
`@LinkedCases`, `@CaseHistory`, and `@Treatment`.

```
parties:             Parties              COND
alternative_name:    AlternativeName      OPTIONAL
formal_name:         string               OPTIONAL  -- official case name as it
                                                       appears on first page of
                                                       the report; used for
                                                       international courts where
                                                       case name differs from the
                                                       party-derived name; renderer
                                                       emits formal_name (parties)
                                                       form
court_abbreviation:  string               OPTIONAL  -- short form of non-English
                                                       court name (e.g., "BGH");
                                                       language field triggers
                                                       first-use expansion per
                                                       R20.2.3
court_translation:   string               OPTIONAL  -- English rendering of non-English
                                                       court name
court:               string               COND      -- mandatory when not inferable
jurisdiction:        JurisdictionFragment OPTIONAL  -- fragment key
date:                Date                 MANDATORY
docket:              string               OPTIONAL
public_case_number:  string               OPTIONAL  -- sequential number assigned
                                                       by court under jurisdiction's
                                                       public domain citation
                                                       scheme; provides the value
                                                       for the case_no slot in
                                                       the jurisdiction fragment's
                                                       public domain UnboundLocator;
                                                       populated only when
                                                       jurisdiction declares
                                                       public_domain_locator
unpublished:         bool                 OPTIONAL  -- fact about the case, not
                                                       any particular reporter
opinions:            list<@opinion>       OPTIONAL
en_banc:             bool                 OPTIONAL
vote_count:          string               OPTIONAL
publication_status:  enum                 OPTIONAL
                       unpublished_table | no_opinion
enslaved_party_status: enum               OPTIONAL
                       enslaved_party | enslaved_person_at_issue | other
enslaved_party_description: string        COND
arbitrator:          string               OPTIONAL  -- surname only; rendered as
                                                       "(Surname, Arb.)"
```

Typical relations:

- `@PublishedIn` (as source) — one edge per parallel reporter
- `@CaseHistory` (either end) — appeal/affirmance/reversal chain
- `@Treatment` (either end) — independent later treatment
- `@LinkedCases` (member) — shared bankruptcy or multi-opinion proceeding
- `@FiledIn` (as proceedingId) — court filings within this case
- `@AccessedVia` (as source) — Westlaw/Lexis/database access

Tribal cases use `@case` with tribal-specific renderer notes: source
preference is inverted (URL primary, reporter optional parallel);
Tribal Nation party names are not abbreviated per R22 general rule;
docket number suppressed when reporter citation present.

---

#### `@courtfiling`

The case relationship is expressed via `@FiledIn`. The reporter
location data, where the parent case is a decided case, lives on the
parent case's `@PublishedIn` edges; the renderer composes the form
described under §`@FiledIn`.

```
title:            string   OPTIONAL
filing_date:      Date     OPTIONAL
court_doc_number: string   OPTIONAL
```

Required relation: exactly one `@FiledIn` edge with `filingId =
@courtfiling` key and `proceedingId` to the parent `@case` or
`@admincase`.

---

### R11 — Constitutions

---

#### `@constitution`

Provision history (amendment/repeal chain) is expressed via
`@Amended` and `@Repealed` instances of `@Treatment`. Database/
location infrastructure is expressed via `@AccessedVia` and
`@PublishedIn`.

```
jurisdiction:        JurisdictionFragment MANDATORY  -- fragment key; full name
                                                          for tribal nations
                                                          renders unabbreviated
                                                          per JurisdictionFragment
                                                          metadata; renderer
                                                          appends "Const."
nongovernmental:     bool                 OPTIONAL   -- true triggers T6 abbreviation
                                                          rather than T10; not set
                                                          for tribal constitutions
                                                          where full name applies
in_force:            bool                 MANDATORY
adoption_year:       Date                 COND       -- mandatory when in_force = false
provision_year:      Date                 OPTIONAL
```

Tribal constitutions use `@constitution` with tribal-specific renderer
notes: tribal nation names are never abbreviated; "Constitution"
anywhere in the title string is abbreviated to "Const." at render
time; `tribal_citation` cross-cutting field available when tribe has
established its own format. The translation bracket rule applies when
the constitution's name is in the tribe's indigenous language — not
triggered by Spanish colonial names absorbed into English-language
legal usage (e.g., "Pueblo de San Ildefonso").

---

### R12 — Statutes

---

#### `@statute`

The codified-form location records (`citations`) are expressed via
`@Codified` (or `@Superseded` / `@WillBeCodified` per status); the
amendment history (`section_histories`) is expressed via `@Amended`
and `@Repealed` instances of `@Treatment`.

The session-law location — `Pub. L. No. 94-12, 89 Stat. 26`;
`ch. 323, 38 Stat. 730` — is a `@PublishedIn` edge to the
session-laws fragment (Stat. or a state compilation), with volume and
first_page as `edge_datum` slots. The leading law-number designation
splits by the publication-independence test. A public law number is
intrinsic to the statute — "Pub. L. No. 94-12" is the 12th law passed
by the 94th Congress, a scheme whose domain is the legislature, not
the publication's volume structure — and lives in the `law_number`
work field, consumed by the fragment's UnboundLocator via a
`work_field` slot, exactly as `public_case_number` feeds a
public-domain citation. A pre-1957 chapter number, assigned within
the Statutes at Large compilation and restarting with it, is
publication-positional and is supplied as an `edge_datum` slot
instead. The same render position takes either source because slot
`source` is declared per template: the pre-/post-1957 shift is
template selection by volume range, with no new machinery. A
slip-law-only citation (public law number assigned, Stat. pagination
pending) renders the number from the work entry; the pending
volume/page is a `@WillBePublishedIn` edge. The session-laws fragment
template itself is deferred; see `Schema_ToDo.md`.

```
statute_name:         string    OPTIONAL   -- full form of popular or
                                                official name; for tribal
                                                codes, never abbreviated
statute_abbreviation: string    OPTIONAL   -- short form (e.g., "BGB",
                                                "C. civ."); when language
                                                is non-English, renderer
                                                emits full form
                                                [abbreviation] on first
                                                use per R20.2.3
cite_by_name:         bool      OPTIONAL
law_number:           string    OPTIONAL   -- serial identifier assigned by
                                                the enacting process under a
                                                scheme whose domain is the
                                                legislature, not a publication
                                                ("Pub. L. No. 94-12" = 12th
                                                law of the 94th Congress);
                                                meaningful standalone (slip
                                                law); consumed by the
                                                session-laws fragment's
                                                UnboundLocator via a
                                                work_field slot; the
                                                public_case_number analogue;
                                                NOT for pre-1957 Stat.
                                                chapter numbers, which are
                                                publication-positional edge
                                                data; storage format (raw
                                                value vs. labeled string)
                                                resolved with the fragment
                                                template (Schema_ToDo.md)
enacted_date:         Date      OPTIONAL   -- date of passage by the
                                                legislature; the year drives
                                                the R12.4(e) session-law date
                                                parenthetical; renderer omits
                                                it when the same year already
                                                appears in statute_name or in
                                                a year-based session-laws
                                                volume; full precision names
                                                date-named acts ("Act of
                                                June 25, 1948") when
                                                statute_name is absent
effective_date:       Date      OPTIONAL   -- R12.4(e) fallback: rendered in
                                                place of enacted_date when no
                                                date of enactment is
                                                identified
pincite_scheme:       SchemeRef            OPTIONAL   -- reference to a section-shaped
                                                TextLocator-tier scheme;
                                                survives codification context
                                                so `§ 301(a)` (Taft-Hartley)
                                                surfaces alongside the
                                                codified locator at U.S.C.;
                                                concrete list of system-
                                                supplied section schemes
                                                deferred (Schema_ToDo.md)
jurisdiction:         JurisdictionFragment OPTIONAL   -- state and foreign statutes;
                                                U.S. federal statutes leave
                                                absent; renderer emits
                                                parenthetical per R20.1
```

Tribal codes use `@statute` with tribal-specific renderer notes:
tribal nation names and code names are never abbreviated; code name
in indigenous language requires `name_translation` field (rendered
in square brackets); `tribal_citation` cross-cutting field available.

---

#### `@rule`

```
ruleset:         string               MANDATORY
jurisdiction:    JurisdictionFragment OPTIONAL   -- state and foreign court
                                                      rules; federal rules
                                                      (FRCP, FRE, Sup. Ct. R.)
                                                      leave absent
```

Enabling-statute and repeal history are expressed via `@Codified`
and `@Repealed` (a `@Treatment` subtype).

---

#### `@modelcode`

```
title:            string    MANDATORY
institution:      Author    MANDATORY
adoption_year:    Date      COND
publication_year: Date      COND
last_amended:     Date      OPTIONAL
draft_status:     string    OPTIONAL
draft_year:       Date      COND
```

Codified-form location records and amendment history are expressed
via `@Codified` and `@Amended` / `@Repealed` (`@Treatment` subtypes).

---

#### `@ethicsopinion`

```
body:          string    MANDATORY
opinion_type:  enum      MANDATORY  formal | informal
number:        string    MANDATORY
date:          Date      MANDATORY  -- year only
```

---

### R13 — Legislative materials

---

#### `@bill`

Bills, resolutions, ordinances, and similar legislative instruments
at federal, state, territorial, municipal, and tribal levels. Enacted
bills and joint resolutions cited for operative content use `@statute`
instead. `@tribalresolution` is an alias — see Aliases section.

`doc_type` is a plain string storing the type label as it appears in
the source. The renderer maintains a lookup table for well-known
federal abbreviations (H.R., S., H.R. Res., etc.); unknown values
are emitted as-is.

Parallel-citation relations (formerly `parallel_citations`) are
expressed via `@PublishedIn` edges to each parallel host. Hearing
membership is expressed via `@HeardIn`.

```
doc_type:         string               MANDATORY  -- type label as it appears in source
name:             string               OPTIONAL   -- popular or official name; BIB
                                                      judgment; never abbreviated for
                                                      tribal materials
number:           string               MANDATORY
level:            enum                 MANDATORY
                    federal | state | tribal | municipal
                    | territorial | international
congress:         string               COND       -- mandatory when level = federal
legislature_type: enum                 COND       -- mandatory when level = state,
                                                      territorial, or municipal
                    ordinal
                    year_based
                    named
legislature:      string               COND       -- mandatory when legislature_type
                                                      = ordinal or named
session:          string               OPTIONAL
jurisdiction:     JurisdictionFragment COND       -- mandatory when level = state,
                                                      territorial, municipal, or
                                                      tribal
date:             Date                 MANDATORY
enacted:          bool                 OPTIONAL
in_force:         bool                 OPTIONAL   -- false triggers "(no longer in
                                                      force)" parenthetical
versions:         list<BillVersion>    OPTIONAL
```

---

#### `@hearing`

```
title:            string               MANDATORY
subcommittee:     string               OPTIONAL
committee:        string               MANDATORY
level:            enum                 MANDATORY  federal | state
congress:         string               COND
legislature_type: enum                 COND
                    ordinal | year_based
legislature:      string               COND
session:          string               OPTIONAL
jurisdiction:     JurisdictionFragment COND
date:             Date                 MANDATORY
```

Bill membership is expressed via `@HeardIn` edges with `hearingId =
@hearing` key and `billId = @bill` key. One edge per bill; multiple
edges sharing the same `hearingId` express the one-to-many structure.

---

#### `@report`

Numbered federal and state reports and documents.

```
doc_type:         enum                 MANDATORY
                    house_report | senate_report | house_document
                    | senate_document | house_misc_document
                    | senate_exec_document | senate_treaty_document
                    | state_report | state_document
conference:       bool                 OPTIONAL
title:            string               OPTIONAL   -- when present, author mandatory
author:           Author               COND       -- mandatory when title present
number:           string               MANDATORY
level:            enum                 MANDATORY  federal | state
congress:         string               COND
legislative_body: string               COND       -- mandatory when level = state
legislature_type: enum                 COND
                    ordinal | year_based
legislature:      string               COND
session:          string               OPTIONAL
jurisdiction:     JurisdictionFragment COND
date:             Date                 MANDATORY
```

---

#### `@committeeprint`

```
author:      Author    MANDATORY
congress:    string    MANDATORY  -- placed after author name with comma
title:       string    MANDATORY
date:        Date      MANDATORY
designation: string    OPTIONAL   -- default "Comm. Print"; year appended
                                       by renderer
```

---

#### `@congressionaljournal`

```
chamber:   enum      MANDATORY  house | senate
congress:  string    MANDATORY
session:   string    MANDATORY  -- ordinal; e.g., "1st", "2d", "3d"
date:      Date      MANDATORY
```

---

#### `@debate`

Legislative debates in named periodicals. Extends `@article` — all
`@article` fields available and follow the same rules unless
overridden here.

Rendering differences from `@article`:
- `author` and `title` suppressed for well-known legislative
    periodicals; renderer maintains known-publication list
- `date` always publication year; debate year never stored
- `daily = true` triggers `(daily ed. Month DD, YYYY)` parenthetical;
    page locator values carry chamber prefix (H/S/E) stored as
    part of locator value and retained in output
- when `congress`/`session` present, these replace `volume`

```
daily:        bool                 OPTIONAL
issue_date:   Date                 COND      -- mandatory when daily = true
congress:     string               OPTIONAL  -- when present replaces volume
session:      string               COND      -- mandatory when congress present
level:        enum                 MANDATORY federal | state | international
jurisdiction: JurisdictionFragment COND      -- mandatory when level = state
```

---

### R14 — Administrative and executive materials

---

#### `@regulation`

The codified-form location records (`citations`) are expressed via
`@Codified` edges to the regulation's C.F.R. or other code location.
The entry's remaining fields capture its name and issuing body; the
identity of a regulation is largely carried by those plus its
codification edges.

Federal Register publication is a `@PublishedIn` edge to the Fed.
Reg. fragment. The issue date (`(Sep. 29, 1995)`) and the
rulemaking-status designation (`proposed`, `interim final`) are
publication-side data on that pathway — slots in the Fed. Reg.
fragment's template — and the C.F.R. year (`(2024)`) is the annual
revision consulted, likewise edge-side. The entry deliberately
carries no date field: unlike R12.4(e)'s enactment-year
parenthetical on statutes, every date in a regulation citation
belongs to a publication pathway. Fragment templates are deferred;
see `Schema_ToDo.md`.

```
name:          string               OPTIONAL   -- commonly used name; BIB judgment;
                                         may be shortened if unambiguous;
                                         leads citation
issuing_body:  string               OPTIONAL   -- abbreviated per R15.1(e)
jurisdiction:  JurisdictionFragment OPTIONAL   -- state and foreign regulations;
                                         C.F.R.-cited federal regulations
                                         leave absent
```

---

#### `@regulatorypetition`

```
title:    string    MANDATORY
agency:   string    MANDATORY  -- abbreviated per T6; in parenthetical with date
date:     Date      MANDATORY  -- filing date
url:      string    MANDATORY
```

---

#### `@admincase`

Administrative adjudications and arbitrations. Covers AG opinions
and Revenue Rulings (cited per T1.2 as adjudications under R14.3).

Source/location data is expressed via `@PublishedIn` edges; filings
within an `@admincase` proceeding are expressed via `@FiledIn`
(R14.3 routes administrative-case filings through R10).

```
name_type:          enum                 MANDATORY
                      party | subject_matter
party_name:         string               COND      -- mandatory when name_type
                                                      = party
title:              string               COND      -- mandatory when name_type
                                                      = subject_matter
agency:             string               OPTIONAL  -- property of proceeding,
                                                      not reporter; parallel to
                                                      court on @case; INVOKE for
                                                      federal; unconditional for
                                                      unreported state cases
adjudicatory_body:  string               OPTIONAL
arbitrator:         string               OPTIONAL  -- surname only; "(Surname,
                                                      Arb.)"
case_number:        string               OPTIONAL  -- case or investigation
                                                      number
publication_number: string               OPTIONAL
jurisdiction:       JurisdictionFragment OPTIONAL
date:               Date                 MANDATORY
```

---

### R21 — Treaties and International Agreements

---

#### `@treaty`

Named founding documents (U.N. Charter, League of Nations Covenant)
are recognized-title exceptions handled at render time — cited by
short title and subdivision only, no date or sources. Renderer
maintains recognized-title list; no schema flag needed.

Bilateral vs. multilateral: parties list present = bilateral;
absent = multilateral.

Treaty repositories (T4 sources) are expressed via `@PublishedIn`
edges — one per repository, with the BoundLocator carrying the
volume + first_page of that source. Successor-instrument renumbering
(EC Treaty → TFEU) is expressed via `@RedesignatedSuccessor`;
identity-asserting structural position within a parent (DSU as Annex
2 of the Marrakesh Agreement) is expressed via `@StructuralComponent`.

```
organization:  string              OPTIONAL  -- organization name when
                                                  extrinsic to the agreement
                                                  name
name:          string              MANDATORY -- full official English-language
                                                  name; form designation first
parties:       list<string>        COND      -- bilateral only; absent for
                                                  multilateral; full
                                                  unabbreviated names stored
dates:         list<TreatyDate>    MANDATORY -- signing and ratification
                                                  history
```

---

### R22 — Tribal Nation legal materials

Tribal materials use existing entry types with tribal-specific
renderer notes documented on each type. The `tribal_citation`
cross-cutting field (R22.1) is available on all entry types.

No new entry types are introduced by R22 — all tribal materials
map onto existing types: `@constitution`, `@statute`, `@bill`
(via `@tribalresolution` alias), and `@case`.

---

### R23 — Archival

---

#### `@archival`

```
author:       Author    OPTIONAL
title:        Title     OPTIONAL
date:         Date     MANDATORY
prepared_for: string    OPTIONAL
```

Custody is expressed via `@ArchivedAt`.

---

#### `@courtpaper`

The case relationship is expressed via `@FiledIn`. Rendering form
is parameterized by `court_tier` (see §`@FiledIn`).

```
author:        Author    MANDATORY
court_tier:    enum      MANDATORY  scotus_federal | other
docket:        string    COND
law_clerk:     bool      OPTIONAL
title:         string    MANDATORY
date:          Date     MANDATORY
```

Required relation: exactly one `@FiledIn` edge with `filingId =
@courtpaper` key and `proceedingId` to the parent `@case`.

---

#### `@adminproceeding`

The proceeding membership is expressed via `@FiledIn`: R14.3 routes
administrative-case filings through R10, making `@adminproceeding` a
valid `filingId` source type. The keyed `proceedingId` edge supersedes
the draft 1 inline `tribunal` and `case_number` string fields, which
are accordingly absent.

```
title:        string    MANDATORY
date:         Date     MANDATORY
```

Required relation: exactly one `@FiledIn` edge with `filingId =
@adminproceeding` key and `proceedingId` to the parent `@admincase`.

---

#### `@tangibleobject`

```
title:    Title     OPTIONAL
creator:  string    OPTIONAL
type:     string    OPTIONAL
date:     Date     MANDATORY
```

---

## Relation entry types

Relations are directed-edge (or, in the `@LinkedCases` case, set-valued)
entries that connect work entries. Each relation entry is independently
keyed and addressable as a cite target. Concrete relations inherit
the base fields below by domain-specific aliasing of `source`/`target`.

---

### `BaseRelation`

Abstract base for directed relation entry types. Concrete edge types
provide semantically named aliases for `source` and `target`
appropriate to their domain (`subjectId`/`byId` for authority
relations, `pieceId`/`hostId` for containment, etc.). The alias
mapping is declared in each concrete type's definition.

`source` and `target` accept either a bib key or an inline value.
Not all relation types use both endpoints as keyed entries — access
relations in particular may have a target that is an inline platform
name rather than a fragment key. Concrete types document which form
each endpoint takes.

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

In Rust, `BaseRelation` is a trait with `source()`, `target()`, `id()`,
and `description_long()` methods; each concrete relation struct
implements the trait by mapping its named fields to these methods.
The `source` and `target` return types are `RefTarget`, a
discriminated enum:

```rust
enum RefTarget {
    Key(String),
    Inline(String),
}
```

In TypeScript, `source` and `target` are typed as `string | { key:
string }`; a computed `_isInlined` field on access relation types
signals inline vs. fragment-key resolution and is never persisted to
the .bib file.

#### Set- and clique-valued relations

`BaseRelation` describes the directed-edge shape that most relation
entry types follow. `@LinkedCases` is set-valued and n-ary — no
designated source/target endpoints, just a list of member keys. The
shared relation-entry properties (`id`, `description_long`,
addressable-as-cite-target) survive across both shapes; the
source/target convention does not. `@MultiPart` (see §Composition
rollup) is the same shape.

---

### Case-to-case relations

---

#### `@CaseHistory`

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
`degree` as defaults. The bibliographer may populate
`description_long` on any subtype; other defaulted fields should not
normally be overridden but the schema does not prohibit it.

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

##### Pre-boiled `@CaseHistory` subtypes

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

Cert. relations — `@CertGranted`, `@CertDenied`, `@RehearingDenied` —
are all characterized as `neutral`. The distinction between cert.
denial as "weakest strengthening" and true neutrality does not
warrant a separate enum value.

---

#### `@Treatment`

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

##### Pre-boiled `@Treatment` subtypes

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

`@Recognized` renders as "as recognized in [byId]" appended to the
referenced edge's rendered string (Wards Cove → Civil Rights Act of
1991, *as recognized in* Raytheon v. Hernandez). Standalone rendering
of the witness relation as an independent parenthetical is outside
the scope of reliable INVOKE judgment; bibliographers needing that
form enter the parenthetical manually. The primary value of
`@Recognized` is as a BIB record.

The schema permits `@Recognized.subjectId` to point to another
`@Recognized` key but rendering convention caps chain depth at two
(consistent with Bluebook advice against A-quoting-B-quoting-C
constructions). Enforcement is a rendering decision, not a schema
constraint.

##### Cross-reference: polarity and degree across both case-relation types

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

#### `@LinkedCases`

A set-valued relation entry recording that a group of independently
citable case opinions all belong to the same underlying proceeding.
Departs from the `BaseRelation` source/target template — symmetric
and n-ary, with no designated endpoints.

Pure BIB context record. The set is passed to the Stage 2 LLM as
context when any member is cited; no automatic rendering of
related-case parentheticals follows from the relation itself.
Whether to surface the linked-context at any particular cite site is
a pure INVOKE judgment.

Anticipated primary use: bankruptcy proceedings producing multiple
separately reported opinions over time. Generalization to
multidistrict litigation, large class actions, or RICO matters is
not anticipated; the type's existence does not preclude such use.

```
@LinkedCases:
  id:               string      OPTIONAL  -- user override of synthetic key;
                                               when absent, generated from
                                               alphabetically-first linkedId
                                               plus "--linked" suffix
  linkedIds:        list<key>   MANDATORY -- two or more keys; entries must
                                               resolve to @case or @admincase;
                                               order-irrelevant; schema error
                                               if any key resolves to another
                                               entry type or if the list has
                                               fewer than two members
  description_long: string      OPTIONAL  -- bibliographer notes about the
                                               shared proceeding (e.g., "Drexel
                                               Burnham Lambert Chapter 11
                                               reorganization"); not rendered;
                                               passed to Stage 2 LLM as context
                                               when any member is cited
```

**Membership uniqueness invariant.** Each `@case` or `@admincase` key
may appear in at most one `@LinkedCases` entry. If a bibliographer
creates a second entry containing an already-linked key, the schema
errors and demands they merge.

**Scope.** Case opinions only. Court filings and court papers express
their proceeding membership via `@FiledIn` directly. The
proceeding-wide docket number (e.g., "Ch. 7 Case No. 84-00170-G") is
not a field on this relation — every linked entry has its own
independently filed docket on its own `@case` entry.

**Render-time composition (R10.2 / R10.8.1(b)).** Where the Bluebook
surfaces a dual-name or dual-docket form on a single citation — e.g.,
`Brown v. Sachs (In re Brown), Ch. 7 Case No. 84-00170-G, Adv. No.
85-1190, slip op. at 5 (E.D. Mich. Jan. 24, 1986)` — the composition
is performed by the Rust render layer from two independently stored
`@case` entries linked by `@LinkedCases`. The bibliographer enters a
single-party petition-form main-bankruptcy `@case`, a two-party `X v.
Y` adversary `@case`, and a `@LinkedCases` connecting them; the
renderer infers role by structure and does chronological composition
at cite time. This is an experimental allocation — first-pass
Rust-layer responsibility — and may move into a within-entry concern
if render-time composition proves insufficient in practice.

---

### Codification and succession

These three relation types share an L1-shaped structure (prior form ↔
current form), with distinct semantics for what the "prior" status
means.

---

#### `@Codified`

Records the codification relation between a prior form of a law —
session law, Federal Register publication, or historical treaty
provision — and its current operative form: U.S.C. provision, C.F.R.
section, or successor instrument provision. The edge is
bidirectionally traversable: the connector phrase changes participial
form depending on which end is the primary citation target, but the
underlying directed edge is the same.

The two endpoints carry independent locators. The section or article
number at the prior end and at the current end frequently differ —
the Taft-Hartley § 301(a) vs. 29 U.S.C. § 185(a) case is the
canonical instance — and both must be representable as independent
datums on the relation.

**Endpoint kinds are slippery.** The typical statute case has
`priorId` as an `@statute` work entry (the session-law-shaped form)
and `currentId` as a publication fragment (the USC fragment for
federal codifications, a state-code fragment for state codifications).
Either endpoint may also be a work entry of another shape — a town
council ordinance codified into an `@online` entry has `currentId`
pointing at that work, not at a fragment. The locators bind to
whatever UnboundLocator the targeted entity declares: `priorLocator`
typically binds to a work-intrinsic section scheme on the `@statute`
(parallel to how Bekker binds on a `@book`); `currentLocator`
typically binds to the fragment's title+section UnboundLocator.

**`positive_law` is the relation-side escape hatch** in the two-layer
positive-law placement scheme. Fragments hosting codified citations
carry `positive_law_policy` (the fragment-side authoritative source);
per-subdivision metadata (per-Title for USC) fills in for fragments
with policy `deferred`. `@Codified.positive_law` is consulted only
when no fragment-side data covers the codification's location, and is
a parse-time error when fragment data does cover it. See
`Schema_ToDo.md` for the full resolution rules.

```
@Codified:
  priorId:        key          MANDATORY -- the prior/historical form. Typically
                                              an @statute or @bill work entry
                                              (the session-law-shaped form);
                                              may also be other work shapes;
                                              aliases BaseRelation.source

  currentId:      key          MANDATORY -- the current operative form. Typically
                                              a publication fragment (USC, CFR,
                                              state-code fragment); may also be
                                              a work entry (e.g., an @online
                                              town code); aliases
                                              BaseRelation.target

  priorLocator:   BoundLocator OPTIONAL  -- bound locator at the prior end.
                                              Typically binds to a work-intrinsic
                                              section scheme on `priorId` (e.g.,
                                              `statute_section` for @statute
                                              entries); independent of
                                              currentLocator; expected whenever
                                              the cited provision is identified
                                              at the section level at the prior
                                              end

  currentLocator: BoundLocator OPTIONAL  -- bound locator at the current end.
                                              Typically binds to a fragment-level
                                              UnboundLocator on `currentId`
                                              (e.g., USC's title+section
                                              scheme); independent of
                                              priorLocator; may be partially
                                              bound when distribution is
                                              scattered_sections

  distribution:   enum         OPTIONAL  -- absent: single current provision
                                              (default)
                    scattered_sections -- codified material distributed
                                              across multiple sections of the
                                              identified title; currentLocator
                                              carries title only; renderer emits
                                              "scattered sections of [title]"

  amended:        bool         OPTIONAL  -- when true, forward connector is
                                              "codified as amended at"; when
                                              absent or false, connector is
                                              "codified at"; BIB judgment

  positive_law:   bool         OPTIONAL  -- relation-side escape hatch for
                                              statutory positive-law status; see
                                              description above for the
                                              mutual-exclusion rules with
                                              fragment-side `positive_law_policy`
```

**Rendering by traversal direction.**

Forward (priorId is primary citation target):
- → "(codified as amended at [currentId citation])"
- with `distribution: scattered_sections` → "(codified as amended in
  scattered sections of [title])"

Reverse (currentId is primary citation target):
- → "(originally enacted as [priorId citation])"

The forward-pointer parenthetical is a BIB judgment (R12.4(f)): it
may be omitted "if the statute is not being cited for its present
application." The `@Codified` edge is always present as a fact about
the statute; whether to surface it is INVOKE.

**Canonical instances.**

L1a — Session law primary, forward pointer to current code:
> Tax Reduction Act of 1975, Pub. L. No. 94-12, 89 Stat. 26 (codified as
> amended in scattered sections of 26 U.S.C.).

L1a reverse — Code primary, backward pointer:
> 28 U.S.C. § 1652 (originally enacted as Act of June 25, 1948, ch. 646,
> § 1652, 62 Stat. 869, 944).

---

#### `@Superseded`

Records that a prior form of a law has been replaced by a current
operative form and is no longer independently effective.
Structurally parallel to `@Codified`; semantically distinct in that
the prior endpoint is no longer independently operative. A session
law cited via `@Superseded` is cited as history; via `@Codified` it
retains its status as a current enactment fact.

```
@Superseded:
  priorId:        key          MANDATORY -- the prior, now-superseded form;
                                              aliases BaseRelation.source

  currentId:      key          MANDATORY -- the current operative form that has
                                              superseded the prior;
                                              aliases BaseRelation.target

  priorLocator:   BoundLocator OPTIONAL
  currentLocator: BoundLocator OPTIONAL
```

**Rendering.** Forward: "(current version at [currentId citation])".
Reverse: "(original version at [priorId citation])".

**Canonical instance.**

L1b — Session law primary, superseded form:
> Clayton Act, ch. 323, § 7, 38 Stat. 730, 731–32 (1914) (current version at
> 15 U.S.C. § 18).

---

#### `@RedesignatedSuccessor`

Records that a provision of one instrument has been redesignated as a
provision of a successor instrument, with substantive continuity
across the reorganization. Distinct from `@Superseded` (the prior
provision is not replaced by something new — it is the same provision
at a new address) and from `@Codified` (both endpoints are operative
provisions of their respective instruments, not session-law-to-code).

```
@RedesignatedSuccessor:
  priorId:        key          MANDATORY -- aliases BaseRelation.source
  currentId:      key          MANDATORY -- aliases BaseRelation.target
  priorLocator:   BoundLocator OPTIONAL  -- expected in virtually all instances
  currentLocator: BoundLocator OPTIONAL  -- expected in virtually all instances
```

**Rendering.** Forward: "(now [currentId citation])". Reverse: no
Bluebook-specified connector documented; conventional "(formerly
[priorId citation])" is not confirmed by example.

**Canonical instance.** EC Treaty renumbering (R21.9(c)):
> EC Treaty art. 49 (as in effect 2005) (now TFEU art. 56).

---

#### `@WillBeCodified`

Prospective counterpart to `@Codified`. Records that a prior form of
a law — session law or Federal Register publication — will be
codified into a current operative form whose codified location is
not yet fully assigned. Covers L1c (session law to anticipated
U.S.C. location), R1b (Fed. Reg. to anticipated C.F.R. location),
and R2 (proposed rules to anticipated C.F.R. location).

Structurally parallel to `@Codified`. Difference: relaxed
completeness on `currentLocator`. The section slot at the current end
is structurally unavailable until codification completes; `title` may
or may not be known in advance. A locator carrying only `title` (no
`section`) is valid; a locator carrying neither is expressed by
omitting the field entirely. The granularity ordering rule still
holds.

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

  priorLocator:     BoundLocator OPTIONAL  -- bound locator at the prior end;
                                                same conventions as
                                                @Codified.priorLocator

  currentLocator:   BoundLocator OPTIONAL  -- partial bound locator at the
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
                                                @Codified.amended

  positive_law:     bool         OPTIONAL  -- relation-side escape hatch; same
                                                mutual-exclusion rules with
                                                fragment-side
                                                `positive_law_policy` as
                                                @Codified.positive_law
```

The "forthcoming" or "to be codified" marker is a rendering
consequence of the relation type, not a stored field.

---

### Editions and reprints

---

#### `@Edition`

Records that a work entry is a derived form of a base work — reprint
by a different publisher, new edition, translated version,
photoduplicated reproduction, or any other edition event that leaves
the work's intellectual identity continuous with the original while
introducing new publication-level facts. The entry carries only the
delta: fields that differ from the base. The full bibliographic
picture is assembled at render time by overlaying the edition entry's
fields onto the base entry's fields; edition fields take precedence.

The base entry is always a full, independently keyed work entry. The
edition entry itself is also independently keyed and citable.

**Cardinality.** One base work may have many edition entries, one per
edition event. One edition entry has exactly one base. Chaining
(`@Edition` pointing to another `@Edition`) is structurally
permitted; the renderer traverses to the root to resolve the
original-date parenthetical.

**Original-date parenthetical.** The trailing date — `(1853)` in
`(Norman Page ed., Penguin Books 1971) (1853)` — is the root entry's
publication date. No `original_date` field is needed on the edition
entry; the `baseId` pointer provides it.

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

#### `@Translation`

Pre-boiled subtype of `@Edition`. Structurally identical but signals
explicit translation intent and enforces at parse time that
`translators` is populated. Using `@Translation` is valid wherever
`@Edition` would be valid; the more general type is not prohibited.

```
@Translation:
  -- inherits all @Edition fields, with one constraint change:

  translators: Author[]  MANDATORY -- at least one translator required;
                                        parse-time error if absent
```

Scope is entry-type-agnostic: applies wherever the base entry type
supports a translated form — `@book`, `@article`, `@statute`,
`@treaty`, foreign `@case`, etc.

---

#### `@PhotoReprint`

Pre-boiled subtype of `@Edition` for photoduplicated reprints. The
type name is the photoreprint assertion; the renderer emits "photo.
reprt." from the type, not from a stored field. `publisher` and
`editors` are absent by constraint — photoduplication introduces
neither. `date` is the only meaningful delta over `baseId`.

```
@PhotoReprint:
  -- inherits all @Edition fields, with the following constraint changes:

  date:        Date      MANDATORY -- reprint date; parse-time error if absent
  edition:     string    ABSENT    -- type name supplies the descriptor
  publisher:   string    ABSENT    -- no distinct publisher
  editors:     Author[]  ABSENT    -- no editorial apparatus
```

---

#### `@ReprintedIn`

Records a verbatim reprint of a work within a physically distinct
host container — an anthology, legislative history compilation,
U.S.C.C.A.N., or similar. The host is always independently keyed as
a full work entry; it may appear elsewhere in the document as its
own citation target.

The first page of the piece within the host is an edge-level datum:
it locates the piece within the container prior to any pincite and
belongs on this relation, not on either endpoint entry.

`@ReprintedIn` and `@ReprintedBy` are distinct named types with
structurally similar schemas; the connector phrase and context of
reproduction distinguish them. Either or both may appear on the same
source entry simultaneously, and either may coexist with other
relation types (e.g., a citation carrying both a `@ReprintedIn` and
a `@Codified` pointer).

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

**Microform reproduction (R18.5)** routes through this type:
"microformed on" is the connector; the Bluebook explicitly routes
microform citations through R1.6 (related authority), the same
framework as `@ReprintedIn`. `hostId` is the microform collection
entry; `first_page` carries the fiche or document identifier as a
BoundLocator with scheme `fiche_id` or `collection_id`.

> Cal. Code Regs. tit. 26, § 23-2631(g) (Barclay's 1990), microformed on
> Cal. Code of Reg. 1990 Revised Format, Fiche 143 (Univ. Microforms Int'l).

---

#### `@ReprintedBy`

Records reproduction of a work by a named entity — digital platform,
commercial publisher, graphics distributor, or similar. The
reproducer is always keyed; it may be a full work entry (`@online`,
publisher entry) or a fragment (a named reproducer carrying date and
minimal metadata but no independent citation identity). Unlike
`@ReprintedIn`, the target is never a full independently-citable
container; unlike `@AccessedVia`, the target is never an inline
string.

No first-page locator — the reproducer is not a paginated container.
URL is present for digital reproduction; absent for physical.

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

### Publication and access

---

#### `@PublishedIn`

Records the work's place in the published record: the host in which
the work appears and through which it is located in standard citation
form. The distinguishing criterion from `@AccessedVia` is constitutive
vs. supplementary: removing a `@PublishedIn` edge leaves the primary
entry without a complete standard-form citation; removing an
`@AccessedVia` edge leaves it citable by its publication record
alone.

For print sources, publication and access coincide — a case in a
reporter is both published there and accessed there — and
`@PublishedIn` covers both aspects without requiring a principled
separation.

**Coverage.** Pattern G (piece in host collection), C5 (case in
reporter), C9 (case in newspaper, the lowest T1 tier), U.L.A.
(uniform act in compilation), session-law location (statute in Stat.
or a state session-laws compilation — volume and first_page as edge
data; the leading law-number slot's source is per-template, see
§`@statute`), and Fed. Reg. publication of a regulation (issue date
and rulemaking status as publication-side slots, see
§`@regulation`). Patterns A (multivolume), F
(supplement), I (named section), EP (episodic series), and DSU
(structural component) do not fit — see the non-relation closures
section in `relational_schema.md` and the dedicated relation types
for F, I, and DSU.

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

**Connector is derivable.** Cases in reporters and articles in
journals — the most common instances — render with no connector word:
`187 A.2d 152`, `102 Harv. L. Rev. 4`. The full connector space is:
none (fragment hosts — reporter, journal), "in" (collection hosts —
`@book`, `@online`), "on" (`@audio` album hosts). Derivable from the
host's type at render time; no connector field on the relation.

**No preference field.** The T1 preference ordering among parallel
instances of this relation on a single work entry (official reporter
> public domain > regional > unofficial > database > service > slip >
internet > newspaper) is derivable from the target's type and
classification metadata at render time. The ordering is a property of
what the host is, not of the edge.

---

#### `@WillBePublishedIn`

Prospective counterpart to `@PublishedIn`. Records that a work is
anticipated to appear in a given host but has not yet been paginated
there. Covers R17.3 forthcoming publications, A16 slip opinions, and
S2 looseleaf to anticipated bound form — same-work-different-
publication cases where the eventual pagination is the missing datum.

The codification-shaped prospective cases — L1c, R1b, R2 — moved to
`@WillBeCodified` (see §Codification and succession).

**Partial BoundLocator.** The locator is always incomplete at BIB
time: `first_page` is structurally unavailable until the work is
paginated; `volume` may or may not be known. A locator carrying only
`volume` (no `first_page`) is valid; a locator carrying neither is
expressed by omitting the field entirely. The granularity ordering
rule still holds: `volume` may be present without `first_page`, but
not the reverse.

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

The "forthcoming" marker is a rendering consequence of the relation
type, not a stored field.

---

#### `@AccessedVia`

Records a retrieval pathway to a primary entry — the named database
or primary URL through which a work is accessed. Covers J1 (named
repository + document identifier: Westlaw, LexisNexis, DIALOG, etc.)
and J2 (primary URL). Multiple `@AccessedVia` entries may exist for a
single primary entry, one per retrieval pathway.

Scope is strictly retrieval: the primary entry is fully citable by
its publication record without any `@AccessedVia` edge. Archival and
preservation records (J3 perma.cc/DOI, J4 "on file with" custodians)
are distinct relation types — see `@ArchivedAt` and `@PreservedAt`.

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
resolution rather than silently promoting entries. Fragment
resolution is authoritative in Rust; the TypeScript `_isInlined`
discriminant is a computed field derived from Rust's current fragment
table, never persisted to the .bib file.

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

  document_id: BoundLocator    OPTIONAL  -- database-specific document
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

### Custody and preservation

---

#### `@ArchivedAt`

Records physical custody of a unique object — the "on file with"
parenthetical across its full range of specificity, from "on file
with author" to the complete R23.6 three-component institutional
hierarchy. Multiple `@ArchivedAt` entries may exist for the same work
when multiple custody records are relevant (e.g., original held by
one institution and a copy by another).

The custodian field records only current physical responsibility,
never a possessor or previous owner (R23.11). Creator goes in the
author/creator field; possessor goes in a title string or explanatory
parenthetical; custodian goes here and nowhere else.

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

#### `@PreservedAt`

Records a digital persistence guarantee for a work — a permalink,
DOI, or other stable identifier asserting the work will remain
accessible. Multiple `@PreservedAt` entries are valid when a work
carries more than one preservation guarantee.

Anticipated primarily for `@online` entries. Not structurally
constrained to primary work entries — may target `@AccessedVia`
entries when the URL being preserved lives on an access record rather
than the work entry itself.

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

### Aboutness

---

#### `@HeardIn`

Records the K-type aboutness relation between a bill and the
congressional hearing at which it was considered. Multiple `@HeardIn`
entries express the one-to-many structure naturally: one entry per
bill-hearing pair, all sharing the same `hearingId`.

The optional `first_page` locator doubles as the M1 access-aid
parallel citation (R13.2(a)), where the hearing print is cited to
help the reader locate the bill text. M1 is thereby resolved as a
peer relation rather than J-type subordination: both endpoints are
independently keyed, and the locator is an edge-level datum. When
`first_page` is absent the entry expresses pure K aboutness (R13.3);
when present it additionally serves as the M1 parallel citation.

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

#### `@Reviewing`

Records the K-type aboutness relation between a book review or book
note and the work it reviews. Name matches the Bluebook's own
connector phrase ("reviewing [Author, Title (Date)]"). Source is the
reviewing piece; target is the reviewed work.

The relation is always semantically present in a book review, but
whether to surface the "reviewing" parenthetical is INVOKE judgment:
when the reviewed work is named in the article title, the
parenthetical is redundant and suppressed (R16). The `@Reviewing`
edge is stored regardless — the BIB record is complete; the renderer
decides whether to emit it.

The "Book Note" designation prefix (Pattern K2) belongs on
`@article.designation`, not on this relation.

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

No `polarity`, `degree`, or `connector` field. The "reviewing"
connector and parenthetical structure are rendering behaviors of the
type.

> Jane E. Stromseth, Understanding Constitutional War Powers Today: Why
> Methodology Matters, 106 Yale L.J. 845 (1996) (reviewing Louis Fisher,
> Presidential War Power (1995)).

---

### Filing within proceeding

---

#### `@FiledIn`

Records that a document was filed within a case or administrative
proceeding. The filed document is the source; the parent proceeding
is the target. Covers R10.8.3 (court filings and transcripts) and
R14.3 (administrative-case filings, which R14.3 explicitly routes
through R10).

The optional `document_number` field carries the court-assigned
per-document docket identifier (e.g., PACER's "Dkt. No. 14"). It is
an edge-level datum: meaningful only in the context of the specific
proceeding, with no value independent of `proceedingId`. Distinct
from the case docket number on the parent `@case` entry (which
identifies the case as a whole) and from `@AccessedVia.document_id`
(which is a database-assigned retrieval identifier).

**Rendering** is parameterized by two independent signals, neither of
which is a field on this relation:

- For `@courtfiling` sources: whether the parent `@case` carries a
  `@PublishedIn` reporter access record determines the form. Decided
  case: reporter citation primary, docket parenthetical — `[doc],
  [case cite] (No. ...)`. Pending case: docket primary, court and
  filing date parenthetical — `[doc], [case name], No. ... ([court]
  [date])`.
- For `@courtpaper` sources: `court_tier` on the filing entry
  determines the form. SCOTUS/federal: case name + docket primary,
  reporter suppressed unless unavailable. Other courts: reporter
  citation primary per R10.4, docket as fallback.

R14.3 is explicit that filings in administrative cases conform to
R10, making `@adminproceeding` a third valid source type. The
`@admincase` entry type is the natural target for `@adminproceeding`
sources.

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

### Structural and extension

---

#### `@Supplements`

Records the extension of a base work by a supplement. The supplement
is the source; the base work is the target. Both are independently
key-bearing and independently pincitable.

Rendering: the base work's edition and date appear with the
supplement's date in a conjunctive parenthetical — `(4th ed. 1993 &
Supp. 1999)` — derived from the base entry's edition/date fields and
the supplement entry's `date` field. The `&` connector and "Supp."
marker are rendering behaviors.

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

#### `@StructuralComponent`

Records that an independently registered instrument's full citation
form requires naming its structural position within a parent treaty
or institutional architecture. The two facts are distinct: the
component has its own access record, and separately its legal
identity includes an explicit structural position within the parent.

Confirmed case: the DSU (Dispute Settlement Understanding) is
registered at `1869 U.N.T.S. 401` independently of the Marrakesh
Agreement (`1867 U.N.T.S. 154`), yet its full citation requires
`Marrakesh Agreement..., Annex 2`. The `@PublishedIn` edge to the
U.N.T.S. entry is separate; `@StructuralComponent` carries only the
identity-asserting parent reference and designation.

Short form (`DSU art. 3.7`) does not surface this relation — the
hereinafter establishes independent citation identity and the
structural position is not required once a short form is in play.

Both endpoints unconstrained pending schema exercise; primary
confirmed case is international treaty instruments.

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

### Software-specific

---

#### `@EmulatedVia`

Records that a software work runs via an emulator on a non-native
platform. The emulated software is the primary citation target; the
emulator is the access pathway. Both endpoints are constrained to
`@software` entries. The only confirmed relation type in the schema
where an edge carries a mandatory attribute field.

Platform belongs to the emulation event, not to either software
entry: the same emulator emulating the same title on a different
platform is the same two endpoints with a different platform
attribute.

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

### Open-ended

---

#### `@StatuteRelatesTo`

Records an open-ended relation from a statute to any other keyed
work, expressed via a bibliographer-supplied connector phrase. Covers
the cases R12.7.4 and R12.8 leave explicitly open — connector phrases
that do not fit any closed typed relation (`@Codified`, `@Repealed`,
`@Amended`, `@InvalidatedBy`, etc.). The source constraint is
encoded in the type name: only R12 entry types may carry this
relation.

Purely descriptive R12.8 parentheticals with no secondary work
("requiring agencies to publish notice of proposed rulemaking") are
not instances of this type — they are annotation fields on the
statute entry itself. `@StatuteRelatesTo` only applies when the
parenthetical references another independently keyed work.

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

### Composition rollup

---

#### `@MultiPart`

A rollup relation entry that binds N independently-citable parts —
multi-part articles, multi-volume books, or other homogeneous-parts
works — into a jointly-citable whole. Departs from the `BaseRelation`
source/target template — symmetric and n-ary, with no designated
endpoints.

Whole-vs-part is the bibliographer's key choice, not INVOKE. The
`@MultiPart` entry has its own bib key; citing the whole means citing
that key, citing a part means citing the part's key. No cite-time
inference required.

```
@MultiPart:
  id:               string      OPTIONAL  -- user override of synthetic key;
                                               when absent, generated from
                                               alphabetically-first part key
                                               plus "--multipart" suffix
  parts:            list<key>   MANDATORY -- two or more keys to part entries;
                                               all parts share the same entry
                                               type (parse-time validation);
                                               part-number ordinality is the
                                               list order — "pt. 1", "pts.
                                               1–3", "pts. 1 & 2" rendered
                                               from list order; no part_number
                                               field on parts or rollup
  title:            string      OPTIONAL -- title of the overall work, if omitted will 
                                               attempt to be filled by inference from the parts   
  description_long: string      OPTIONAL  -- bibliographer notes
```

**Homogeneity constraint.** All parts within a single `@MultiPart`
share an entry type. Parse-time validation; no mixing `@article`
parts with `@book` parts in one rollup.

**Metadata: just the parts list.** No project-level date,
host, or other fields — all derivable from the parts. Project-level
dates are rejected as YAGNI; per-part dates live naturally on each
part's own entry.

**Canonical instances.**

Multi-part article (whole-project citation):
> Stone, The Equitable Rights and Liabilities of Strangers to a Contract
> (pts. 1 & 2), 18 Colum. L. Rev. 291 (1918), 19 Colum. L. Rev. 177 (1919).

Multi-part article with date range (whole-project citation):
> Fuller, Legal Fictions (pts. 1–3), 25 Ill. L. Rev. 363, 513, 877
> (1930–1931).

Single-part citation (cite the part's own key, not the rollup):
> Fuller, Legal Fictions (pt. 2), 25 Ill. L. Rev. 513, 514 (1931).

Multi-volume book:
> Rahe, Republics Ancient and Modern (1989–94).

---

## Aliases

User-facing entry types resolved at parse time. No distinct schema
implementation.

```
@regulatorycomment  → @correspondence (doctype = letter)
                        title: comment letter name
                        to_party: the agency
                        url: filing URL per R18.2

@agencypublication  → @book
                        institutional author mandatory per R15.1(c);
                        target always @book per R14.2(d)

@agencyreport       → NOT an alias; bibliographer uses @article or
                        @magazine directly; target type encodes
                        meaningful pagination structure; alias
                        pattern inapplicable

@tribalresolution   → @bill (level = tribal)
                        retained as user-facing type to signal intent;
                        doc_type carries the resolution type label
                        as a free string; propounding_body maps to
                        legislature field; tribal nation name never
                        abbreviated; tribal_citation cross-cutting
                        field available
```

---

## Cross-reference: which work types use which compound types

```
Author          @book, @incollection, @article, @magazine, @newspaper,
                @manuscript, @correspondence, @pressrelease, @interview,
                @speech, @workingpaper, @online, @film, @tvseries,
                @onlinevideo, @audio, @archival, @courtpaper, @namedpart,
                @webcomment (commenter), @opinion (embedded in @case),
                @modelcode (institution),
                @report (institution + list<Individual>),
                @committeeprint (institution + list<Individual>)

BillVersion     @bill (versions list)

TreatyDate      @treaty (dates list)

JurisdictionFragment
                @case, @statute, @constitution, @regulation, @admincase,
                @bill, @treaty, @hearing, @report, @committeeprint,
                @debate, @article (via journal fragment), @newspaper
                (via newspaper fragment)

Parties         @case

Party           Parties, Party (relator)

AlternativeName @case

Title (struct)  @manuscript, @online, @image, @archival, @tangibleobject

Date            With certainty optional:  @book, @supplement, @article, @magazine,
                @newspaper, @manuscript, @correspondence, @pressrelease, @speech,
                @interview, @workingpaper, @online, @webcomment, @film, @tvseries,
                @onlinevideo, @audio, @image, @socialmediapost, @case, @courtfiling,
                @PublishedIn, @modelcode, @ethicsopinion, @bill, @hearing, @report,
                @committeeprint, @debate, @regulatorypetition, @admincase, @WillBeCodified,
                @statute (enacted_date, effective_date), @Edition, @PhotoReprint
                With certainty mandatory: @archival, @courtpaper, @adminproceeding, @tangibleobject

BoundLocator    @PublishedIn (locator), @WillBePublishedIn (locator),
                @ReprintedIn (first_page), @HeardIn (first_page),
                @Codified (priorLocator, currentLocator),
                @Superseded (priorLocator, currentLocator),
                @RedesignatedSuccessor (priorLocator, currentLocator),
                @WillBeCodified (priorLocator, currentLocator),
                @AccessedVia (document_id), @namedpart (first_page);
                all invocation-time pincites are TextLocator-tier slot
                values, not stored

UnboundLocator  ReporterFragment, JournalFragment, JurisdictionFragment
                (public_domain_locator); @scheme entries; work entries
                via pincite_scheme reference

AccessCurrency  @AccessedVia (currency)

ArchivalLocation all types (cross-cutting, legacy; prefer @ArchivedAt
                for new entries)

Series          @book only
```

---

## Cross-reference: relation types by primary endpoint type

```
@case                @CaseHistory (both ends), @Treatment (either end),
                     @LinkedCases (member), @PublishedIn (source),
                     @WillBePublishedIn (source), @AccessedVia (source),
                     @Treatment.@InvalidatedBy (byId),
                     @FiledIn (proceedingId)

@statute             @PublishedIn (source — session-law location),
                     @WillBePublishedIn (source — slip law pending
                     Stat. pagination),
                     @Codified, @Superseded, @WillBeCodified,
                     @Treatment.@SupersededByStatute,
                     @Treatment.@Repealed, @Treatment.@Amended,
                     @Treatment.@InterpretedIn (subjectId),
                     @StatuteRelatesTo (sourceId)

@regulation          @PublishedIn (source — Fed. Reg.), @Codified,
                     @Treatment.@Amended, @Treatment.@Repealed,
                     @Treatment.@InvalidatedBy (subjectId)

@bill                @HeardIn (billId), @Treatment.@SupersededByStatute (byId),
                     @StatuteRelatesTo (sourceId)

@hearing             @HeardIn (hearingId)

@article             @Reviewing (reviewId), @PublishedIn (source),
                     @MultiPart (part)

@book                @Edition (baseId), @Translation (baseId),
                     @PhotoReprint (baseId), @Supplements (baseId),
                     @namedpart (hostId), @MultiPart (part),
                     @PublishedIn (host), @ReprintedIn (host or workId)

@treaty              @RedesignatedSuccessor, @StructuralComponent (parentId),
                     @PublishedIn (source)

@courtfiling         @FiledIn (filingId)
@courtpaper          @FiledIn (filingId)
@adminproceeding     @FiledIn (filingId)
@admincase           @FiledIn (proceedingId), @LinkedCases (member)

@online              @PublishedIn (host or source), @PreservedAt,
                     @ReprintedBy (reproducerId),
                     @webcomment (hostId)

@software            @EmulatedVia (both ends)

@supplement          @Supplements (supplementId)
@namedpart           @PublishedIn implicit; pagination resolves against host
@webcomment          @PreservedAt (when comment has its own preservation)
```

---

## Pattern → relation crosswalk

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
| L1c — session law → anticipated U.S.C. (R12) | `@WillBeCodified` |
| Session-law location — law no. + Stat. vol/page (R12.4) | `@PublishedIn` (law_number work field post-1957; chapter edge datum pre-1957) |
| Slip law pending Stat. pagination (R12.4) | `@WillBePublishedIn` |
| Fed. Reg. publication of a rule (R14.2) | `@PublishedIn` (issue date + status as publication-side slots) |
| R1b — Fed. Reg. → anticipated C.F.R. (R14) | `@WillBeCodified` |
| R2 — proposed rules → anticipated C.F.R. (R14) | `@WillBeCodified` |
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
| Pattern A — multivolume | not a relation; separate per-volume entries; rollup via `@MultiPart` for whole-project citation |
| Pattern E — pre-1900 preference | not a relation; BIB judgment |
| Pattern EP — episodic series | not a relation; entry type field |
| Bankruptcy adversary/nonadversary dual name | not a relation; within-entry composition |
| Bankruptcy multi-opinion proceeding membership | `@LinkedCases` |
| Open-ended R12.7.4 / R12.8 statute parentheticals | `@StatuteRelatesTo` |
| Software emulation (R18 W10) | `@EmulatedVia` |
| Reproduction by named entity | `@ReprintedBy` |
| W2 — web comment | `@webcomment` entry type |
| Multi-part article / multi-volume book whole-project | `@MultiPart` |

---

## Status of remaining open items

No open and blocking items as of draft 2 prep. Six deferred items
ride along into the test drive: `@FragmentAlias` sub-decisions
(volume-correspondence representation, `pagination_identical`
implicit/explicit, `nominative_full_name` mandatory/optional);
system-supplied work-intrinsic section schemes; USC fragment's
UnboundLocator and per-Title `positive_law` metadata; session-laws
and Fed. Reg. / C.F.R. fragment templates (including the UK
regnal-year question); inline journal/jurisdiction string
ergonomics; `@service` user-facing-entry shape. See `Schema_ToDo.md`
for the canonical live list.
