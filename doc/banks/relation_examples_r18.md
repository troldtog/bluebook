# Inter-Work Relationship Examples: R18 Bank
## Working draft — R18.2.1 through R18.11

Tracks citation patterns from R18 that involve a relationship between
two works, between a work and a containing structure, or between a
work and an access pathway. Cross-references to the R15–R17 bank are
noted where a pattern appears analogous, but each pattern is first
recorded on its own terms.

Sections of R18 reviewed and found to contain no inter-work relations
are not documented here. These include: R18.11.2(b) (open-source
repositories — single-entry citation with J2-type URL; file/line
pincite is a new Locator scheme, not a relation), R18.11.2(c) (payment
software — software cited inline as medium of transaction, not as a
keyed relational entity), and R18.11.3 (blockchain transactions and
smart contracts — network, sender, receiver, and hash are all string
or identifier fields on single entries). R18.4 through R18.6 are
deferred pending further review.

---

## Pattern W1 — Site/page hierarchy (R18.2.2(a))

**W1a — Named page within a named site or section**

> Randy E. Barnett, What the Declaration of Independence Said and
> Meant, Reason: Volokh Conspiracy (July 4, 2024, at 10:13 ET),
> https://reason.com/volokh/...

> Applications of Big Data in the Casino Industry, Glide Mag.
> (July 2, 2024), https://glidemagazine.com/...

A page title sits within a named host site or section. The site or
section has enough identity to be labeled ("Reason: Volokh Conspiracy,"
"Glide Mag.") but is not itself the citation target. The cited page
is the target; the site is its container.

The Barnett example adds a further complication: "Reason: Volokh
Conspiracy" is itself compound — the magazine "Reason" hosting the
blog section "Volokh Conspiracy." The site_title field carries this
as a single string, but the compound identity suggests the container
may itself have internal structure that a flat string does not capture.

**W1b — Institution as site owner, page as citation target**

> Davis Family Butterfly Vivarium, Am. Museum Nat. Hist.,
> https://www.amnh.org/exhibitions/butterflies [https://perma.cc/...]
> (last visited July 20, 2024).

The institution (AMNH) is the domain owner, not the page author.
The page ("Davis Family Butterfly Vivarium") is the citation target.
The institution appears in author position but the relationship is
ownership of the containing site rather than authorship of the page.

**W1c — Institution as site, no page title**

> Krispy Kreme, https://www.krispykreme.com/ [https://perma.cc/...]
> (last visited July 20, 2024).

The site as a whole is the citation target. No page title; no
subdivision. The institution and the site are coextensive — domain
ownership is clear from the site's own title, so the institutional
name is suppressed per the rule.

**W1d — Subdivision as named intermediate container**

> Ella Wiley, Unraveling the Many Costs of Discriminatory
> Redistricting, Legal Def. Fund: Blog (Oct. 30, 2023),
> https://www.naacpldf.org/...

> Transcript of Sam Bankman-Fried's Interview at the DealBook Summit,
> N.Y. Times: DealBook (Dec. 1, 2022), https://www.nytimes.com/...

The subdivision (": Blog," ": DealBook") is a named section within
the larger site with, in the rule's own words, "its own content and
presence." It has enough identity to require a label but is not
independent of the site. The colon-preceded form is rule-mandated.

**Notes.** All three subtypes share the site/page container structure
but vary in how many levels are present and how the institution
relates to them. The pass-1 schema captures this as three flat fields:
`site_title`, `subdivision_title`, `title`. These handle rendering
but express no relational structure between levels.

R18.2.2(b) now confirms at rule level — not merely by example — that
the subdivision is an intermediate container: something with "its own
content and presence within a larger web-based source" that is
nonetheless not independently citable. This is the Bluebook's own
characterization of the intermediate container problem noted for
multivolume treatises and symposia in the R15–17 bank.

The Beauchamps correct/incorrect pair shows that the page title
belongs in the title position, not the site position — that much is
fixed. But how the site and subdivision levels are divided is a BIB
judgment: Beauchamps folds "Amicus Blog" into a compound site title
("Harv. C.R.-C.L. L. Rev. Amicus Blog"), while the Wiley example
separates it as a subdivision ("Legal Def. Fund: Blog"). Both are
presented as correct. The bibliographer judges whether the subdivision
has enough distinct identity to warrant the colon-separated form or
whether it reads more naturally absorbed into the site title string.

**Confirmed nesting depth — subdivision with internal series/episode
structure (R18.8.4).** The New Yorker Radio Hour example:

> The New Yorker Radio Hour, Mass Incarceration, Then and Now,
> New Yorker, at 01:03 (Jan. 17, 2020), https://...

Three levels: episode ("Mass Incarceration, Then and Now") →
show ("The New Yorker Radio Hour") in the subdivision position →
site ("New Yorker") as main page title. The subdivision here is
not merely a blog section — it is an episodic series with its own
internal piece/container structure. The flat fields accommodate the
rendered output, but the subdivision's internal structure is opaque
to the schema. Deepest confirmed W1 nesting instance.

The `title: Title` field on `@online` correctly accommodates both
real titles (from the title bar) and descriptive titles
(bibliographer-composed, roman type) via the `Title` struct's
`real: bool`. The `site_title` and `subdivision_title` fields are
plain strings — a descriptive site title has no equivalent
representation. Probably not a practical problem since descriptive
titles are a page-level phenomenon, but noted.

Open question: whether the flat fields are sufficient depends on
whether the renderer ever needs to treat the site or subdivision as
an independently referenceable entity (e.g., for a supra to the site
rather than the page). Holding open.

---

## Pattern W2 — Comment on a web article (R18.2.2(a))

> Comment, Fancher Gotesky (June 5, 2024, at 12:04 ET), on Clellan
> Coe, Camouflage, Am. Scholar (June 5, 2024),
> https://theamericanscholar.org/camouflage-2/ [https://perma.cc/...].

A comment is cited by: type label ("Comment"), commenter identity,
timestamp, "on" connector, and a full citation to the article on
which the comment was posted. The host article (Coe, "Camouflage,"
*Am. Scholar*) has full independent citable identity and would
hold its own bib key.

The comment's identity is completed by the host: it cannot be cited
without specifying what it was posted on. The "on" connector is the
syntactic marker of the containment relation, parallel to "in" in
piece-in-collection forms.

**Notes.** The comment has no independent title — "Comment" is a
type label, not a title, in the same position as "Foreword" or
"Preface" in Pattern I. The host is independently key-bearing.
The pass-1 schema has no entry type for web comments and no mechanism
to express the host relation.

The URL in this citation belongs to the host article page, not to
the comment itself — comments on most platforms do not have
independent URLs. This means the URL is a property of the host
entry, not of the comment, which has implications for how the
access record attaches.

Open question: should a web comment be a distinct entry type with
a host relation, or a subtype of `@online` with a mandatory host
relation? The type-label-as-identity structure suggests the former;
the access record question (URL belongs to host) reinforces that
the comment and host need to be separable records.

---

## Pattern W3 — Primary URL with archive record (R18.2.1(b)(ii), (d))

> Rebecca J. Rose, The Law as Justice Gorsuch Sees It, Atlantic
> (Aug. 5, 2024), https://www.theatlantic.com/...
> [https://perma.cc/PT32-56LR].

> Jens Frankenreiter et al., Sex & Startups 25–29 (Eur. Corp.
> Governance Inst., Working Paper No. 759/2024, 2024),
> https://ssrn.com/abstract=4730878
> [https://dx.doi.org/10.2139/ssrn.4730878].

A primary URL (live retrieval endpoint) is followed by a bracketed
archive record. The two are structurally distinct: the primary URL
is the current access pathway; the archive record is the preservation
guarantee. They render in different positions (primary inline, archive
in brackets immediately following) and serve different functions.

The Frankenreiter example carries a DOI in the archive bracket
position rather than a perma.cc URL. Both occupy the same schema
position and serve the same preservation function; the identifier
format differs.

**Notes.** The current schema has a single `url: string` field and
`archival_method: enum (tool | on_file)`. This cannot represent the
primary/archive distinction or carry both identifiers simultaneously.
The access record for a web citation needs at minimum two identifier
slots: primary pathway and archival pathway.

The archival pathway may be: a perma.cc-style URL, a DOI, or an
"on file with" custodian (per R18.2.1(d)). All three occupy the same
archive slot; the subtype determines rendering.

---

## Pattern W4 — URL-absent citation to authenticated/official source (R18.2.1(a))

No URL appears in citations to authenticated, official, or exact-copy
online sources. The source is treated as equivalent to print; the
online access pathway is not recorded.

**Notes.** URL absence is a meaningful BIB decision, not a schema
gap. The schema should not treat `url` as implicitly mandatory for
any entry type. Whether an online source meets the
authenticated/official/exact-copy threshold is a bibliographer
judgment; the outcome is captured by whether `url` is populated.

This pattern has no secondary entity and no relational structure —
it is recorded here because it constrains the access record model:
the absence of an access record must be valid and meaningful.

---

## Pattern W5 — Aggregation page (R18.2.2(b)(iii))

**W5a — Author archive**

> Archive of Columns by Pete Wells, N.Y. Times,
> https://www.nytimes.com/by/pete-wells (on file with the University
> of Pennsylvania Law Review) (last visited July 16, 2024).

**W5b — Review aggregate**

> Reviews of "The Proposal," Rotten Tomatoes,
> https://www.rottentomatoes.com/m/10010458-proposal
> [https://perma.cc/...] (last visited Jan. 28, 2024).

A page that aggregates other content — an author's collected columns,
a film's collected reviews — is cited as a single `@online` entry.
The individual items in the aggregate are not cited. No inter-work
relation to the aggregated items is expressed or needed.

Both examples use descriptive titles (bibliographer-composed, roman
type per the rule), mapping to `Title.real = false`.

**Notes.** The Rotten Tomatoes example has a latent aboutness
relation: "The Proposal" is the film under review, named in the
descriptive title but assigned no bib key. The relation exists only
in the title string — the K3 (type-label-only) mode of aboutness
from the R15–17 bank, where the secondary entity is acknowledged
but not structured. No schema field is needed or appropriate; the
title string carries the reference as prose.

---

## Pattern W7 — Image in publication (R18.9)

> Photograph of Bill Clinton and President Kennedy, in David Maraniss,
> First in His Class (1994), following p. 134.

> Ansel Adams, Bridalveil Fall (photograph), in Edward Weston,
> Omnibus (1984), following p. 21.

> Civil Court Structure (illustration), in Structure of the Courts,
> NYCOURTS.GOV (Feb. 15, 2013), https://www.nycourts.gov/courts/
> structure.shtml (on file with the author).

The "in" connector appears explicitly. The host (book or webpage) has
full independent citable identity and holds its own bib key. The image
is the piece; the host is the container. This is Pattern G confirmed
for visual art — piece-in-host, both effectively key-bearing — with
the host being either a print publication or a web page.

The `following p.` locator is a `Locator` with `scheme: following_p`,
already in the schema.

**Notes.** The pass-1 schema stripped `host_key` from `@image` as a
source relation. These examples confirm the host relation is genuine
and key-bearing. The relationship type is containment — the image
appears within the host publication as a piece within a container.
This edge character, along with the equivalent relationships in
`@incollection`, published `@speech`, and `@webcomment` (W2), are
all candidates for the same edge type in the redesigned relationship
model: directed containment from piece to host.

---

## Pattern W8 — Repost (R18.10.1(d))

> Scott Shapiro (@scottjshapiro), X, Yes, we should wait till it's
> 9-0 and we have to go to Canada to buy condoms. (Oct. 15, 2021,
> at 11:26 ET), https://x.com/scottjshapiro/status/1449033840333369352
> [https://perma.cc/FH25-T3K3] (reposted from CNN Politics,
> @CNNPolitics).

A repost is a redistribution of content originally posted by a
different account. The repost entry is a first-class citation target:
it participates in document-order citation sequencing and generates
its own supra. The original post is acknowledged in a trailing
parenthetical by name and handle.

The pattern is a hybrid of H and C, but the two analogies attach to
*different ends* of the same edge:

**The repost end behaves like H.** The repost is an independently
citable event with its own identity — when, by whom, and on what
platform the redistribution occurred are all bibliographically
meaningful. It participates in the citation graph, generates its own
supra, and is not merely access infrastructure or a derivation note
on the original.

**The original end behaves like C.** The original is acknowledged as
the prior source in a parenthetical; whether it is independently
cited elsewhere in the document is a BIB judgment. At minimum the
acknowledgment is string attribution (name and handle). At maximum
the original is itself a supra-eligible citation target with its own
graph node. The acknowledgment form does not change between these two
cases; what varies is whether the original also participates in the
citation graph.

This makes the repost the first confirmed pattern where the source
end of an edge always participates in the citation graph but the
target end's participation is variable — unlike H proper, where both
ends are key-bearing by definition, and unlike C, where the original
never independently participates in the same citation.

**Attribution parenthetical survives into short form.** The supra
form preserves the attribution parenthetical:

> @dril, supra note 12 (reposted from President Ranier Wolfcastle,
> @potuhs).

Most supra forms drop parenthetical details. Here the attribution is
load-bearing: it is part of what makes the repost a distinct citation
target from the original. The edge is not decorative — it is part of
the cited object's identity, and the renderer must carry it through
short-form resolution.

**BIB judgment scope.** The bibliographer judges: (1) whether the
original post warrants independent citation treatment anywhere in the
document; (2) whether the repost's significance lies precisely in the
identity of who redistributed what — in which case both ends are
citation targets — or whether the attribution parenthetical is merely
provenance notation. The citation form is the same in either case;
the graph structure is not.

**Notes.** The Bluebook establishes the minimum acknowledgment form
only. The relational character of the repost edge is richer than that
minimum implies, and the schema must accommodate the full range from
string-only attribution to fully graph-participating original without
requiring the bibliographer to choose a different entry type or
citation form.

---

## Pattern W9 — Platform subdivision (R18.10.1(a))

> Image posted by u/orhazelw, Reddit (r/LawSchool), When Roe v. Wade
> gets overturned on the night before your con law exam. (2022),
> https://www.reddit.com/r/LawSchool/comments/uh49q6/...
> (on file with the Yale Law Journal).

A named subdivision within a social media platform — Reddit's
r/LawSchool, or analogously a Facebook Group — carries enough
identity to appear in the citation parenthetical alongside the
platform name but cannot hold an independent bib key. The subdivision
is location infrastructure: it tells the reader where on the platform
the content lives. It is not a citable work and does not participate
in a directed relation between two entries.

This is the social media analogue of W1d (named subdivision within a
website). The structural position is the same: a named intermediate
container with its own identity that is nonetheless not independently
citable and requires no secondary entry.

**Schema note.** A `platform_subdivision: string OPTIONAL` field on
`@socialmediapost` covers the subreddit, community, group, or
analogous named unit. Rendered in a parenthetical immediately after
the platform name, parallel to the colon-separated subdivision form
in W1d. Silently omitted when absent.

---

## Pattern W10 — Emulation (R18.11.2(a))

> Nintendo, Super Smash Bros. Melee, Ver. 1.02 NTSC (Dec. 3, 2001),
> emulated on MacOS using Dolphin Emulator Project, Dolphin,
> Rel. 2407 (July 2, 2024).

> Atlus, Summon Night: Swordcraft Story, Ver. 1 (July 25, 2006),
> emulated on Windows using VBA Dev. Team, VisualBoyAdvance,
> Ver. 2.1.9 (Feb. 3, 2024).

The emulated software is the primary citation target. The emulator
is the access pathway — the means by which the emulated software
runs on a non-native platform. The relation is a mediation or
execution relation: "this software runs via this other software."

The emulator is the first confirmed case where the access pathway
holds full independent bibliographic identity as its own `@software`
entry: developer, name, version, date. This breaks the pattern
established across J1–J4 that access infrastructure never holds a
bib key. The emulation relation is therefore a directed edge between
two `@software` entries, not a J-type string annotation on the
primary entry.

**Platform as edge attribute.** MacOS and Windows do not appear in
either entry's version parenthetical. In the Melee example, MacOS
is not Melee's native platform (GameCube) and is not Dolphin's sole
platform. In both examples the platform appears in the connector
phrase itself — "emulated on MacOS using Dolphin" — as a property
of the emulation event rather than of either participant.

Platform is therefore an attribute of the edge, not of either node.
A second citation to Dolphin Rel. 2407 emulating a different title
on Windows would connect the same two categories of `@software`
entry via the same edge type with a different platform attribute.
Neither `@software` entry changes; only the edge attribute differs.

This is the only confirmed case in the R18 bank where an edge
carries its own attribute field. All prior edge types are bare
directed relations; the emulation edge requires platform as a
mandatory attributed qualifier to be fully specified.

**Notes.** The emulation edge is also the only R18 relation where
the access pathway is unambiguously a citable work in its own right.
Whether the emulator is independently cited elsewhere in the document
— and therefore whether it participates in the citation graph beyond
its role as access pathway — is a BIB judgment of the same kind as
W8's variable target-end participation. The emulation relation is
always structured; the emulator's independent graph participation is
not always required.

---

## Federated instance (R18.10.1(e)) — access infrastructure

Federated platform instances are location infrastructure, not citable
works, and introduce no new pattern type. Two rendering sub-cases
based on whether the handle encodes the instance:

**E1 — Instance encoded in handle.** Handle carries both local
username and instance domain; no additional field needed.

> Eugen Rochko (@Gargron@mastodon.social), Mastodon (Feb. 29, 2024,
> at 00:43 ET), https://mastodon.social/@Gargron/112013176709238652
> (on file with the Yale Law Journal).

**E2 — Instance not encoded in handle.** Instance supplied in a
parenthetical following the platform name, parallel to the W9
subdivision parenthetical.

> Image posted by @dansup, Pixelfed (pixelfed.social), 😎 (May 3,
> 2024, at 20:22 ET), https://pixelfed.social/p/dansup/...
> (on file with the author).

**Schema note.** The existing `instance: string COND` field handles
E2. The COND trigger should be sharpened: mandatory when
`post_type = federated` *and* the handle does not encode the instance
domain; omit when the full compound handle makes the instance
implicit. The subdivision and instance parentheticals are composable
— a federated platform can also have a named community, as the
Pixelfed example suggests.

---

## Observation — "Reprinted by" as Pattern D in visual art (R18.9)

> Vincent Van Gogh, Sunflowers (painting 1888), reprinted by
> Huntington Graphics (2025).

The original is the primary citation target; "reprinted by Huntington
Graphics (2025)" is the access notation. This is Pattern D
(photoduplicated reprint) in visual art context: the reproduction
note is about physical access to the original, not a declaration of
a new citable identity. No secondary bib key is needed or appropriate.

The direction of citation here is the opposite of Pattern C
(different-publisher book reprint), where the reprint is cited as
primary because it carries scholarly apparatus. For visual art, the
original is always the authoritative work; the reproduction is always
access infrastructure.

**Schema implication.** The stripped `reprint_publisher` and
`reprint_date` fields on `@image` are the natural home for this
data. They are access infrastructure fields on the primary entry,
not source relations. Their removal as source relations should be
reconsidered — not as relational fields pointing to a secondary
key, but as access record fields in J-type position on `@image`.

---

## Observation — Series name in television citations (R18.7.2)

> Community: Remedial Chaos Theory (NBC television broadcast, aired
> Oct. 13, 2011).

> The Queen's Gambit (Netflix, accessed Nov. 7, 2024).

The series name appears in small caps; the episode title in italics.
The series name is a named container for the episode but accumulates
no independent bibliographic data — no first-broadcast date, no
platform, no editor — and does not participate in document-order
citation machinery the way a Pattern G host does.

The series name is therefore closer to the `Series` compound type on
`@book` — a named container that provides rendering context but does
not hold an independent bib entry. The access medium (NBC broadcast,
Netflix, DVD) occupies the J-type access infrastructure position.

---

## Observation — Album as Pattern G host (R18.8.1(a))

> Gang of Youths, Achilles Come Down, on Go Farther In Lightness
> (CD, Sony Aug. 18, 2017).

The rule explicitly instructs citation of individual tracks "by
analogy to shorter works in a collection according to rule 15.5.1,"
drawing the Pattern G connection in rule text. The album accumulates
independent bibliographic data (label, release date, per-compiler
credited parties in compilation cases), is independently citable
without any track specified, and the "on" connector is present by
rule-text instruction. The open question from the R15–17 bank is
resolved in favor of Pattern G treatment.

**The single as degenerate containment.** Piece and container
coextensive; the `[Single]` bracket is the schema trace that a
container exists. Parallel to the Federalist whole-paper form.

---

## Observation — Version floor: update by date substitution (R18.2.2(c))

The date field absorbs corrections and updates that do not change
publisher, editor, or title. No new entry, no new bib key, no
relation field. This is the floor of what the schema treats as a
version relation — below this threshold no structured version
relation is expressed or needed.

The "last visited" date and archival capture timestamp are properties
of the access record, not of the work. They are temporally distinct
from the work's own publication date and belong on the J-type access
record alongside the URL.

---

## Access infrastructure taxonomy (R18 confirmations)

R18.2.1 and R18.2.2 confirm and refine the J-type access
infrastructure taxonomy first developed in the R15–R17 bank. The
following subtypes are now established across both banks:

**Subtype J1 — Named repository + document identifier.**
Westlaw WL number, DIALOG File Number, Factiva Doc. Number, PQDT
identifier, DOI when used as retrieval code. Repository name and
document-specific identifier are the two required subfields.

**Subtype J2 — Primary URL.** Live retrieval endpoint. May appear
alone or alongside a J3 archive record. Renders inline following
the citation body.

**Subtype J3 — Archive record.** Perma.cc URL, DOI when used as
preservation guarantee, or "on file with" custodian. Renders in
brackets immediately following the J2 URL when an archival tool is
used; renders as a following parenthetical when the custodian
("on file with") form is used.

**Subtype J4 — Physical custodian.** "On file with [person or
institution]," "transcript available in [library]." Names a holder
rather than a retrieval endpoint. Renders as a parenthetical.
May coexist with J2 on the same entry.

All four subtypes occupy the same schema position (no secondary bib
key). A single entry may carry records of multiple subtypes
simultaneously. The access record structure must be a list.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| W1 — Site/page hierarchy | containment | page | site / subdivision | no (infrastructure) |
| W2 — Web comment | containment | comment | host article | yes (keyed) |
| W3 — URL + archive record | access | primary work | archive record | no (infrastructure) |
| W4 — URL-absent citation | — | primary work | — | — |
| W5 — Aggregation page | — | aggregate page | aggregated items | no (unstructured) |
| W7 — Image in publication | containment | image | host publication | yes (keyed) |
| W8 — Repost | attribution/derivation | repost event | original post | variable (see note) |
| W9 — Platform subdivision | access/location | post | named subdivision | no (infrastructure) |
| W10 — Emulation | mediation | emulated software | emulator software | yes (keyed); platform is edge attribute |
| Federated instance (E1/E2) | access/location | post | instance | no (infrastructure) |

**W8 note — variable target participation.** The repost end of the
W8 edge always participates in the citation graph. The original
end's participation is a BIB judgment: at minimum string attribution
(name and handle only); at maximum a fully graph-participating entry
with its own supra. The attribution parenthetical is load-bearing
and survives into the short form regardless of whether the original
holds its own graph node. W8 is the only confirmed pattern where
source-end graph participation is mandatory but target-end graph
participation is variable.

**W10 note — attributed edge.** W10 is the only confirmed pattern
where the edge itself carries a mandatory attribute (platform). All
other edge types are bare directed relations between entries.

**Gap note.** W6 is unassigned. The numbering reflects a gap in the
reviewed material; no pattern was found or assigned that number
during the current review pass.