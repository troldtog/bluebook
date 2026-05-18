# Claude-Biber entry type field schema
## Working draft — source relations stripped

The following have been removed pending redesign of the source
relation model. Each is noted here so the scope of the redesign
is explicit.

**Compound types removed entirely:**
- `AccessedVia` — scholarly host relation
- `RelatedAuthority` — intellectual/legal history relation
- `ReportedBy` — location infrastructure relation (general)
- `ReporterCitation` — location infrastructure relation (cases)
- `DatabaseCitation` — retrieval identifier relation
- `StatuteCitation` — codified-form location record
- `RegulationCitation` — codified-form location record
- `SectionHistory` / `ProvisionHistory` / `RuleHistory` — amendment
  and repeal history relations

**Cross-cutting fields removed from all entry types:**
- `accessed_via: list<AccessedVia>`
- `related_authority: list<RelatedAuthority>`
- `database_citations: list<DatabaseCitation>`

**Per-entry fields removed:**
- `@incollection.host_key` — defining anthology relation; entry
  retained as a placeholder pending resolution of how piece-in-host
  relationships are modeled
- `@article.reviewed_work`
- `@image.source_relationship`, `.host_key`, `.reprint_publisher`,
  `.reprint_date`
- `@service.bound_form`
- `@case.reporters`, `.bankruptcy_parent`, `.disposition`
- `@courtfiling.case_key`, `.reporters`
- `@constitution.provision_histories`, `.database_source`
- `@statute.citations`, `.section_histories`
- `@rule.rule_histories`
- `@modelcode.citations`, `.section_histories`
- `@regulation.citations`
- `@admincase.reporters`
- `@bill.parallel_citations`
- `@hearing.bills`
- `@treaty.sources`

Fields retained that are candidates for future lifting to
fragmentary types (Author/Individual/Institution, Jurisdiction)
are left in place; that refactor is tracked separately.

---

## Notation

```
MANDATORY   field must be populated; Claude-Biber errors if absent
OPTIONAL    field may be populated; omitted from output if absent
COND        conditional — mandatory or forbidden depending on other
              fields; condition stated inline
BIB         bibliographer judgment at bib-creation time
INVOKE      citation-time judgment by Claude-Biber reading context;
              not stored in the bib entry; listed for reference only
```

---

## Compound types

---

### `Author`

The standard author representation. Used for all author, editor,
translator, and party fields. What is mandatory within the struct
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
  et_al_override:  bool      OPTIONAL  -- force et al. even when ≤3 authors;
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
```

For R23 sources where date certainty is itself a datum, use `Date3`.

---

### `Date3`

```
Date3:
  value:       string    OPTIONAL  -- ISO 8601; omit when certainty = unavailable
  certainty:   enum      MANDATORY
                 certain      -- emit value as-is
                 approximate  -- prefix "c." before value
                 unavailable  -- emit "n.d." regardless of value
```

---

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

### `Locator`

```
Locator:
  value:   string    MANDATORY -- raw locator string; format depends on scheme
  scheme:  string    OPTIONAL  -- hint to the formatter; not yet an enum;
                                    known values: page, section, paragraph,
                                    act_scene_line, chapter_verse, line_number,
                                    following_p, timestamp, manuscript_at,
                                    star_page, part, named_section
                                  named_section: quoted section name within
                                    a document used as a locator (e.g.,
                                    "Decides", "Having Seen", "Resolves");
                                    appears before paragraph pincite;
                                    confirmed in R21.5.5 (Inter-American
                                    Court) and R21.7 (U.N. operative
                                    paragraphs)
```

Multi-scheme simultaneous locators are confirmed in at least two
cases: the Bluebook's own rule-reference + page (R15.8), and report
part + page (R13.4). The renderer must handle ordered pairs of
Locators at invocation time as a general requirement.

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

### `Jurisdiction`

Replaces bare string `jurisdiction` fields on all entry types where
jurisdiction appears. The `name` field serves as the T2 lookup key
for renderer overrides.

```
Jurisdiction:
  name:              string    MANDATORY  -- full country or jurisdiction name
                                               in English; e.g., "Germany",
                                               "Canada", "European Union";
                                               serves as T2 renderer lookup key;
                                               renderer abbreviates per T10
                                               for output
  abbreviation:      string    OPTIONAL   -- override abbreviated form when
                                               T10 result is unsatisfactory;
                                               when absent, renderer derives
                                               from T10
  legal_tradition:   enum      OPTIONAL   -- not derivable from T10 or T2;
                                               bibliographer populates for
                                               non-U.S. sources; drives
                                               common law vs. civil law
                                               rendering fork (R20.3)
                       common_law
                       civil_law
                       mixed       -- e.g., Scotland, Louisiana, Quebec
                       religious   -- e.g., Sharia-based systems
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

## Cross-cutting fields

Available on all entry types.

```
id                  string              MANDATORY -- an identifier for use with complex pincites.
                                                      Auto populated based on abbreviation or bibkey.
hereinafter:        string              OPTIONAL
archival:           ArchivalLocation    OPTIONAL
url:                string              OPTIONAL
archival_method:    enum                COND      -- mandatory when url populated
                      tool    -- archive URL in brackets after url
                      on_file -- saved copy location in parenthetical after url
forthcoming:        bool               OPTIONAL  -- R15 and R16 types only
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

---

## Entry types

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
volume:       string    OPTIONAL
annual_volume_series: bool OPTIONAL
                                  -- true when publication restarts volume
                                       numbering each year; triggers bracketed
                                       year before volume number ([year] vol);
                                       BIB datum, not derivable from fields alone
series:       Series    OPTIONAL
original_date: Date     OPTIONAL  -- when edition is by different publisher and
                                       work is not regularly updated; BIB judgment
place:        string    OPTIONAL  -- pre-1900 works only; "n.p." if unavailable
```

Named works recognized at cite time from title and host fields;
no `named_work` flag needed.

---

#### `@incollection`

Note: `host_key` is the defining source relation for this entry type
and has been stripped along with other source relations. The remaining
fields describe the piece itself; the host relationship is under
redesign.

```
piece_author:  Author    MANDATORY
piece_title:   string    MANDATORY
same_author:   bool      OPTIONAL  -- true when piece_author = host author/editor
piece_pages:   Locator   OPTIONAL
```

---

#### `@religioustext`

```
title:   string   MANDATORY  -- e.g., "Bible", "Quran", "Book of Mormon"
```

Version/translation is INVOKE. Pincite grammar (book chapter:verse)
handled at cite time.

---

### R16 — Periodicals

---

#### `@article`

```
author:        Author    OPTIONAL
title:         string    MANDATORY
journal:       string    MANDATORY -- full form of journal name; renderer
                                        abbreviates per T13 for English
                                        sources; language field triggers
                                        first-use [abbreviation] expansion
                                        for non-English sources per R20.2.3
journal_abbreviation: string OPTIONAL -- short form; when present and language
                                        is non-English, renderer emits full
                                        form [abbreviation] on first use,
                                        abbreviated form thereafter
volume:        string    OPTIONAL  -- year migrates to volume position if absent
annual_volume_series: bool OPTIONAL
date:          Date      MANDATORY
page:          Locator   MANDATORY
special_pagination_prefix: string OPTIONAL
special_issue_designation: string OPTIONAL
student_written: bool    OPTIONAL
designation:   string    OPTIONAL  -- taken verbatim from publication
symposium_whole: bool    OPTIONAL
```

---

#### `@magazine`

```
author:    Author    OPTIONAL
title:     string    MANDATORY
magazine:  string    MANDATORY
date:      Date      MANDATORY  -- primary locator
volume:    string    COND       -- fallback when date unavailable
issue:     string    COND       -- paired with volume as fallback
page:      Locator   MANDATORY
```

---

#### `@newspaper`

```
author:       Author    OPTIONAL
title:        string    COND      -- mandatory unless designation substitutes
designation:  string    OPTIONAL
newspaper:    string    MANDATORY
place:        string    OPTIONAL
date:         Date      MANDATORY
section:      string    OPTIONAL
page:         Locator   MANDATORY -- first page only
```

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

---

#### `@film`

```
title:             string    MANDATORY  -- small caps
commercial:        bool      MANDATORY
creator:           Author    COND       -- mandatory when commercial = false
production_entity: string    OPTIONAL
medium:            string    MANDATORY
date:              Date      MANDATORY
```

---

#### `@tvseries`

```
title:        string    MANDATORY  -- small caps
episode_title: string   OPTIONAL
medium:        enum     MANDATORY  streaming | broadcast | physical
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

Note: `source_relationship`, `host_key`, `reprint_publisher`, and
`reprint_date` have been stripped as source relations. The remaining
fields describe the image itself.

```
author:       Author    OPTIONAL   -- BIB relevance judgment
title:        Title     OPTIONAL
type:         string    MANDATORY
date:         Date      OPTIONAL
```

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

---

### R19 — Services

---

#### `@service`

Looseleaf and bound services. Cases reported in services use `@case`
with a service reporter in the source relations list — no separate
entry type needed for service-reported cases. The `bound_form` field
has been stripped as a source relation; bound/looseleaf relationships
are under redesign.

```
volume:        string    OPTIONAL   -- volume number or date-range volume
                                         designation; renderer wraps in
                                         brackets when value contains words
                                         or a year per R3.1(a); e.g., "29",
                                         "1985–1986 Transfer Binder"
reporter:      string    MANDATORY  -- abbreviated title + publisher
                                         parenthetical; roman type;
                                         abbreviated per T15 or R15.1(e);
                                         e.g., "Bankr. L. Rep. (CCH)",
                                         "Lab. Rel. Rep. (BL)"; publisher
                                         is mandatory — always include
                                         publisher parenthetical
report_number: string    OPTIONAL   -- issue or report number when it aids
                                         location; e.g., "967", "96";
                                         rendered as "No. N" preceding the
                                         pincite at invocation time
date:          Date      MANDATORY  -- full date precision when available;
                                         looseleaf: exact date; bound: year
                                         only — precision derivable at render
                                         time from whether looseleaf or
                                         bound entry is cited
single_case_volumes: bool OPTIONAL  -- true when reporter volumes each
                                         contain only one case; renderer
                                         suppresses first_page and uses
                                         "at" directly for all pincites
                                         within such volumes; BIB datum;
                                         e.g., some early volumes of
                                         Eur. Ct. H.R. (ser. B)
```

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

Note: `reporters` (source location relations) and `bankruptcy_parent`
(relational case history) have been stripped. `disposition` (subsequent
history) has been stripped as a relational history field. `unpublished`
migrates here from `ReporterCitation` — it is a fact about the case,
not about any reporter.

```
parties:           Parties         COND
alternative_name:  AlternativeName OPTIONAL
formal_name:       string          OPTIONAL  -- official case name as it
                                                  appears on first page of
                                                  the report; used for
                                                  international courts where
                                                  case name differs from the
                                                  party-derived name; renderer
                                                  emits formal_name (parties)
                                                  form; articles ("the") and
                                                  the word "Case" omitted by
                                                  bibliographer before storing;
                                                  country names stored in full,
                                                  no T10 abbreviation in this
                                                  field
court_abbreviation: string         OPTIONAL  -- short form of non-English
                                                  court name (e.g., "BGH");
                                                  language field triggers
                                                  first-use expansion per
                                                  R20.2.3
court_translation:  string         OPTIONAL  -- English rendering of non-English
                                                  court name (e.g., "Federal
                                                  Court of Justice"); rendered
                                                  in brackets after abbreviation
                                                  per R20.3.2(a)
court:             string          COND      -- mandatory when not inferable
date:              Date            MANDATORY
docket:            string          OPTIONAL
unpublished:       bool            OPTIONAL  -- migrated from ReporterCitation;
                                                  fact about the case, not the
                                                  reporter
opinions:          list<@opinion>  OPTIONAL
en_banc:           bool            OPTIONAL
vote_count:        string          OPTIONAL
publication_status: enum           OPTIONAL
                      unpublished_table | no_opinion
enslaved_party_status: enum        OPTIONAL
                      enslaved_party | enslaved_person_at_issue | other
enslaved_party_description: string COND
arbitrator:        string          OPTIONAL  -- surname only; rendered as
                                                  "(Surname, Arb.)"
```

Tribal cases use `@case` with tribal-specific renderer notes: source
preference is inverted (URL primary, reporter optional parallel);
Tribal Nation party names are not abbreviated per R22 general rule;
docket number suppressed when reporter citation present.

---

#### `@courtfiling`

Note: `case_key` (relation to parent case) and `reporters` (source
location relations) have been stripped. At least one source relation
of some kind must be present; constraint to be re-expressed under the
redesigned source relation model.

```
title:            string   OPTIONAL
filing_date:      Date     OPTIONAL
court_doc_number: string   OPTIONAL
```

---

### R11 — Constitutions

---

#### `@constitution`

Tribal constitutions use `@constitution` with tribal-specific renderer
notes: tribal nation names are never abbreviated; "Constitution"
anywhere in the title string is abbreviated to "Const." at render
time; `tribal_citation` cross-cutting field available when tribe has
established its own format. The translation bracket rule applies when
the constitution's name is in the tribe's indigenous language — not
triggered by Spanish colonial names absorbed into English-language
legal usage (e.g., "Pueblo de San Ildefonso").

Note: `provision_histories` (amendment/repeal history relations) and
`database_source` (location infrastructure) have been stripped.

```
jurisdiction:        string    MANDATORY  -- abbreviated per T10 for
                                               governmental entities;
                                               per T6 for nongovernmental;
                                               full name for tribal nations;
                                               renderer appends "Const."
nongovernmental:     bool      OPTIONAL   -- true triggers T6 abbreviation
                                               rather than T10; not set for
                                               tribal constitutions where
                                               full name applies
in_force:            bool      MANDATORY
adoption_year:       Date      COND       -- mandatory when in_force = false
provision_year:      Date      OPTIONAL
```

---

### R12 — Statutes

---

#### `@statute`

Tribal codes use `@statute` with tribal-specific renderer notes:
tribal nation names and code names are never abbreviated; code name
in indigenous language requires `name_translation` field (rendered
in square brackets); `tribal_citation` cross-cutting field available.

Note: `citations` (codified-form location records) and
`section_histories` (amendment/repeal history relations) have been
stripped.

```
statute_name:      string    OPTIONAL   -- full form of popular or
                                              official name; for tribal
                                              codes, never abbreviated
statute_abbreviation: string OPTIONAL   -- short form (e.g., "BGB",
                                              "C. civ."); when language
                                              is non-English, renderer
                                              emits full form
                                              [abbreviation] on first
                                              use per R20.2.3
cite_by_name:      bool      OPTIONAL
```

---

#### `@rule`

Note: `rule_histories` (enabling-statute and repeal history relations)
have been stripped.

```
ruleset:         string    MANDATORY
```

---

#### `@modelcode`

Note: `citations` (codified-form location records) and
`section_histories` (amendment/repeal history relations) have been
stripped.

```
title:            string    MANDATORY
institution:      Author    MANDATORY
adoption_year:    Date      COND
publication_year: Date      COND
last_amended:     Date      OPTIONAL
draft_status:     string    OPTIONAL
draft_year:       Date      COND
```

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

Note: `parallel_citations` (source relations to parallel-cited
versions) has been stripped.

```
doc_type:      string    MANDATORY  -- type label as it appears in source
name:          string    OPTIONAL   -- popular or official name; BIB judgment;
                                        never abbreviated for tribal materials
number:        string    MANDATORY
level:         enum      MANDATORY
                 federal | state | tribal | municipal
                 | territorial | international
congress:      string    COND       -- mandatory when level = federal
legislature_type: enum   COND       -- mandatory when level = state, territorial,
                                        or municipal
                    ordinal
                    year_based
                    named
legislature:   string    COND       -- mandatory when legislature_type = ordinal
                                        or named
session:       string    OPTIONAL
jurisdiction:  string    COND       -- mandatory when level = state, territorial,
                                        municipal, or tribal
date:          Date      MANDATORY
enacted:       bool      OPTIONAL
in_force:      bool      OPTIONAL   -- false triggers "(no longer in force)"
                                         parenthetical
versions:      list<BillVersion>    OPTIONAL
```

---

#### `@hearing`

Note: `bills` (relations to bills under consideration) has been
stripped.

```
title:            string    MANDATORY
subcommittee:     string    OPTIONAL
committee:        string    MANDATORY
level:            enum      MANDATORY  federal | state
congress:         string    COND
legislature_type: enum      COND
                    ordinal | year_based
legislature:      string    COND
session:          string    OPTIONAL
jurisdiction:     string    COND
date:             Date      MANDATORY
```

---

#### `@report`

Numbered federal and state reports and documents.

```
doc_type:         enum      MANDATORY
                    house_report | senate_report | house_document
                    | senate_document | house_misc_document
                    | senate_exec_document | senate_treaty_document
                    | state_report | state_document
conference:       bool      OPTIONAL
title:            string    OPTIONAL   -- when present, author mandatory
author:           Author    COND       -- mandatory when title present
number:           string    MANDATORY
level:            enum      MANDATORY  federal | state
congress:         string    COND
legislative_body: string    COND       -- mandatory when level = state
legislature_type: enum      COND
                    ordinal | year_based
legislature:      string    COND
session:          string    OPTIONAL
jurisdiction:     string    COND
date:             Date      MANDATORY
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
daily:       bool    OPTIONAL
issue_date:  Date    COND      -- mandatory when daily = true
congress:    string  OPTIONAL  -- when present replaces volume
session:     string  COND      -- mandatory when congress present
level:       enum    MANDATORY  federal | state | international
jurisdiction: string COND      -- mandatory when level = state
```

---

### R14 — Administrative and executive materials

---

#### `@regulation`

Note: `citations` (codified-form location records) have been stripped.
The entry currently has no remaining non-cross-cutting fields. This
is expected — the entry's identity is entirely expressed through its
name, issuing body, and source relations, all of which are under
redesign.

```
name:          string    OPTIONAL   -- commonly used name; BIB judgment;
                                         may be shortened if unambiguous;
                                         leads citation
issuing_body:  string    OPTIONAL   -- abbreviated per R15.1(e)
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

Note: `reporters` (source location relations) have been stripped.
The temporal collapse rule (print citation suppresses others) and the
unconditional state-agency parenthetical rule both depend on the
source relation model and are noted here for re-expression under
the redesign.

```
name_type:    enum      MANDATORY
                party | subject_matter
party_name:   string    COND      -- mandatory when name_type = party
title:        string    COND      -- mandatory when name_type = subject_matter
agency:       string    OPTIONAL  -- property of proceeding, not reporter;
                                        parallel to court on @case; INVOKE
                                        for federal; unconditional for
                                        unreported state cases
adjudicatory_body: string OPTIONAL
arbitrator:   string    OPTIONAL  -- surname only; "(Surname, Arb.)"
case_number:  string    OPTIONAL  -- case or investigation number
publication_number: string OPTIONAL
jurisdiction: string    OPTIONAL  -- state abbreviation per T10
date:         Date      MANDATORY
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
date:         Date3     MANDATORY
prepared_for: string    OPTIONAL
```

---

#### `@courtpaper`

```
author:        Author    MANDATORY
court_tier:    enum      MANDATORY  scotus_federal | other
docket:        string    COND
case_citation: string    COND
law_clerk:     bool      OPTIONAL
title:         string    MANDATORY
date:          Date3     MANDATORY
```

---

#### `@adminproceeding`

```
title:        string    MANDATORY
tribunal:     string    MANDATORY
case_number:  string    MANDATORY
date:         Date3     MANDATORY
```

---

#### `@tangibleobject`

```
title:    Title     OPTIONAL
creator:  string    OPTIONAL
type:     string    OPTIONAL
date:     Date3     MANDATORY
```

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

### R21 — Treaties and International Agreements

---

#### `@treaty`

Named founding documents (U.N. Charter, League of Nations Covenant)
are recognized-title exceptions handled at render time — cited by
short title and subdivision only, no date or sources. Renderer
maintains recognized-title list; no schema flag needed.

Bilateral vs. multilateral: parties list present = bilateral;
absent = multilateral.

Note: `sources` (location infrastructure relations for treaty
repositories) has been stripped. This is a significant gap — treaty
citations are substantially defined by their source list and T4
preference ordering. Re-expression under the redesigned source
relation model is a priority.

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

## Cross-reference: which types use which compound types

```
Author          @book, @incollection, @article, @magazine, @newspaper,
                @manuscript, @correspondence, @pressrelease, @interview,
                @speech, @workingpaper, @online, @film, @tvseries,
                @onlinevideo, @audio, @archival, @courtpaper,
                @opinion (embedded in @case), @modelcode (institution),
                @report (institution + list<Individual>),
                @committeeprint (institution + list<Individual>)

BillVersion     @bill (versions list)

TreatyDate      @treaty (dates list)

Jurisdiction    @case, @statute, @constitution, @regulation, @admincase,
                @bill, @treaty, @hearing, @report, @committeeprint,
                @debate, @article, @newspaper, @magazine

Parties         @case

Party           Parties, Party (relator)

AlternativeName @case

Title (struct)  @manuscript, @online, @image, @archival, @tangibleobject

Date            all types except those using Date3

Locator         @article (page), @magazine (page), @newspaper (page),
                @incollection (piece_pages); all invocation-time pincites;
                confirmed schemes: page, section, paragraph, act_scene_line,
                chapter_verse, line_number, following_p, timestamp,
                manuscript_at, star_page, part, named_section

Date3           @archival, @courtpaper, @adminproceeding, @tangibleobject

ArchivalLocation all types (cross-cutting)
Series          @book only
```