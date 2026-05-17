# Inter-Work Relationship Examples: R23 Bank
## Working draft — R23.2 through R23.8

Tracks citation patterns from R23 that involve a relationship between
two works, between an archival document and a containing or locating
structure, or between an archival document and an access pathway.
Cross-references to earlier banks are noted where a pattern appears
analogous, but each pattern is first recorded on its own terms.

R23's primary structural contributions to the bank are: a new
connector phrase ("reprinted by") distinguishing digital republication
from compilation reprinting; confirmation and refinement of the
ArchivalLocation component hierarchy; confirmation of the
filing-within-proceeding case relation on court paper entries; and
the conceptual separation of archival custody from J-type access
infrastructure. R23 introduces no new entry types — its routing rules
for letters, memoranda, press releases, and court papers back to R17
and R10 confirm that those documents retain their existing entry types
and gain archival provenance records rather than becoming a new type.
Sections of R23 containing only formatting, capitalization, or
abbreviation rules are not documented here.

---

## "Reprinted by" — digital republication as distinct connector phrase

> James Madison, For the National Gazette (c. Dec. 19, 1791),
> reprinted by Nat'l Archives: Founders Online,
> https://founders.archives.gov/documents/Madison/01-14-02-0145
> [https://perma.cc/69FP-7WVZ].

The connector phrase here is "reprinted by," not "reprinted in." The
distinction is load-bearing and extends the typed connector vocabulary
established across the prior banks.

All nine prior confirmed contexts for "reprinted in" share the same
structural character: authoritative primary entry, independently keyed
verbatim host, independent page locators at each end of the edge
(first page in host + pincite within host). The host in every prior
case is a physical or structured compilation that the reader locates
by volume, page, or section — it has its own pagination and its own
independent citable identity.

"Reprinted by" has none of these features. No page locator appears at
the secondary entity; the URL immediately follows as the access
pathway. "Nat'l Archives: Founders Online" is an institution and its
named digital platform — a repository, not a compilation. It has made
the Madison essay available but has not paginated it into a host
volume alongside other essays. The secondary entity is J-type access
infrastructure (named repository + URL) rather than a keyed
compilation host.

The connector phrase is the reliable distinguishing marker not only
between J-type access and Pattern H reprinting (as established in the
R13 bank), but between two reprint-adjacent connectors with different
structural characters. The set of typed reprint-adjacent connectors is
now confirmed across the banks:

- "reprinted in" — verbatim compilation host; keyed; independent
  locators at each end; nine confirmed contexts across R15, R12, R13,
  R14, and R21
- "reprinted by" — digital republication by named
  institution/platform; J-type; URL follows; no host-side page
  locators
- "translated in" — access accommodation for an unavailable original
  (Pattern F20.2, R20 bank); primary is always the original

All three occupy adjacent semantic territory (a work made available
through another vehicle) but encode structurally distinct
relationships. The connector is the sole schema-visible marker of
which relation is present.

---

## Archival custody as a relation type distinct from J-type access

Throughout R15–R22, physical custodian records ("on file with")
have been filed under J-type access infrastructure as J4 — the
non-digital end of the access record spectrum alongside named
database identifiers (J1), primary URLs (J2), and archive URLs (J3).
R23 exposes a categorical difference that the J4 label obscures.

J-type access infrastructure describes pathways to a *reproducible*
work. A Westlaw identifier, a perma.cc URL, a library holding a
transcript — in each case the work exists in multiple places or could
exist in multiple places, and the access record tells the reader which
pathway to use. The work and its location are separable.

An archival custodian record describes the location of a *unique
physical object*. The Lewis F. Powell Papers at Wash. & Lee are not
a pathway to the document — they *are* where the document exists.
The relation is one of custody over a singular thing, not access to
a reproducible one. The structured hierarchy (owner → collection →
location) is not a retrieval address but a provenance description: it
records who has physical responsibility for the object and where
within their holdings it sits.

This makes archival custody a conceptually distinct relation type:
not access infrastructure but physical provenance. The secondary
entity is not a database or repository offering a copy but an
institution asserting custody over the original. A document can have
both an archival custody record and J-type access records
simultaneously — the R23.8 Chronicling America example has an "on
file with" custodian record that contains a URL as its location
value, which is J4-adjacent in form but archival-provenance in
character.

The distinction has one practical consequence confirmed by R23: the
archival custody record is always present for unique physical objects
(it is how the reader replicates the author's archival research) and
is never substituted for by J-type access records even when a digital
surrogate exists. The two are additive, not alternatives.

---

## Archival custody record — component hierarchy

R23.6 specifies three components of the "on file with" parenthetical
in fixed order:

**Owner.** The main institution overseeing the archive — the
university, not a library within it, unless university and library
share the same name (redundancy collapse). The boundary between owner
and collection is a BIB judgment: the bibliographer reads the archive's
own organizational structure and places the highest non-redundant
institutional identifier in the owner position. This is structurally
parallel to the W1 site/subdivision boundary from R18 — the rule
provides criteria but the bibliographer determines which level of a
hierarchical institution belongs where.

**Collection.** The principal archive name and the appropriate
subcollection, if any, ordered largest-to-smallest, comma-separated.
The Yale/Beinecke example is the most layered confirmed instance:

> Yale Univ., Beinecke Rare Book & Manuscript Library Repository,
> Abraham Lincoln Collection

Owner = "Yale Univ."; collection spans repository and named
sub-collection as two levels in a single ordered string. The
collection component encodes a hierarchy in its content but presents
it as a single string — the comma-separated ordering convention is
the only structural marker of the levels within it.

**Location.** The filing location of the specific document or object:
box/folder for paper documents, reel numbers for microfiche, record
group numbers, or increasingly discrete subcollection paths depending
on the archive's own system. Call numbers used only when the sole
available categorization. Freeform string; no fixed scheme.

The Chronicling America example (R23.8) confirms that a URL is a
valid location value when the archive "only exists online and has no
physical equivalent" — the URL is serving as the document-level
address within the named archival database, functioning as a
stable image-level identifier rather than as a general retrieval
pathway.

---

## R23 entry type routing — archival as residual

R23.2(d) and R23.3(c) route archived letters, memoranda, and press
releases back to R17.2.3, and R23.7 routes court papers back to R10
and the existing court paper entry type. These routing rules confirm
that typed documents retain their existing entry types when found in
archives. What R23 adds is the archival custody record, which is
composable with any entry type.

This reframes @archival as a residual entry type: for documents whose
nature is indeterminate or does not fit any existing entry type —
reports, ledgers, diary entries, objects, and fragmentary documents
sui generis to R23. A letter with a known sender and recipient is
always @correspondence with an archival custody record attached; it
does not become @archival because it lives in a box.

---

## K-type aboutness in archival descriptive titles (R23.3(b))

> Jules Verne, Diary Entry Regarding Twenty Thousand Leagues Under
> the Seas (Oct. 31, 1868) (on file with Dutch Jules Verne Soc'y,
> Jules Verne Archive, Reel 312).

When a document lacks a formal title, the bibliographer composes a
descriptive one. The Verne example shows a descriptive title encoding
a K-type aboutness relation in title-embedded mode: "Regarding Twenty
Thousand Leagues Under the Seas" names the work the diary entry
concerns. The novel holds no bib key; the relation exists only in the
prose of the descriptive title string.

This is K2/K3-mode aboutness — the same title-embedded form
established in the R15–17 bank for book reviews where the reviewed
work is named in the article title. The schema footprint is identical:
no secondary key, no relation field; the connection lives in the title
string alone.

What is specific to the archival context is that this mode is the
only available mode for K-type aboutness in a descriptive title.
A document without a formal title cannot have aboutness baked into
its actual text — the relation can only appear in a
bibliographer-composed descriptor. The structured "reviewing"
parenthetical form (K1, requiring a secondary key) is unavailable for
the @archival entry type: the descriptive title is both the only title
and the only surface available to carry the aboutness relation.

---

## @courtpaper case relation — two rendering variants by court tier

R23.7 confirms the case relation on @courtpaper as a mandatory
identity component, not access infrastructure. The case information
appears after the document name and pincite — it completes the
document's identity in the same way a court parenthetical completes
a case citation. A draft opinion or case notes cannot be identified
without knowing which case they belong to.

Two rendering variants of the same underlying relation are determined
by which court the document belongs to:

**SCOTUS and federal courts:** Case name + docket number; reporter
citation suppressed unless docket number is unavailable:

> Justice William Rehnquist, Third Draft Opinion 13, Edelman v.
> Jordan, No. 72-1410 (Jan. 17, 1974)...

**Other courts (state, foreign, international, non-Article III):**
Reporter citation per R10.4; docket number as fallback when reporter
unavailable:

> Judge Benjamin Cardozo, Case Notes, In re Adler,
> 173 N.E. 265 (N.Y. 1930)...

This is the same underlying case relation with inverted preference
ordering based on court tier — the third confirmed instance across
the banks of preference ordering being controlled by a field on the
primary entry rather than by a property of the access record itself.
The other two are C5's reporter-implies-court-and-jurisdiction
suppression and R22's tribal URL-primary inversion.

The case relation itself is structurally identical to the stripped
case_key on @courtfiling: a directed filing-within-proceeding edge
to a parent @case entry. R23.7 is the clearest rule-text confirmation
that this relation is genuinely directed and key-bearing. Both entry
types currently represent it as string fields; R23.7 confirms that
the relation is shared across both and should be expressed as a single
typed edge type in the redesigned model, with rendering behavior
parameterized by court tier.

---

## @adminproceeding — tribunal and case number confirmed

R23.7.2(a) routes archived administrative documents to institutional
affiliation handling where the agency tribunal name and case number
occupy the prepared_for position. The Brooklyn Borough Gas example
confirms both datums carry real load in archival administrative
citations:

> Brooklyn Borough Gas Co. Contract, Exhibit No. 12, N.Y. Pub.
> Serv. Comm'n, No. 15309 (Feb. 28, 1951)...

The exhibit designation ("Exhibit No. 12") is absorbed into the title
string — a title-level datum, not a relation. State abbreviation
prefixes the tribunal name for state agency materials. No new
relational structure; confirms the existing tribunal and case_number
fields.

---

## prepared_for suppression — redundancy collapse (R23.4)

The prepared_for field records the institution a document was
prepared for when that information aids identification. The rule's
condition "not archived with that institution" is the suppression
trigger: when the document is archived with the institution it was
prepared for, the archival custody owner field already carries that
information and prepared_for is omitted. This is a conditional
suppression parallel to C5's reporter-implies-court-and-jurisdiction:
two fields that would be redundant when pointing to the same entity
are collapsed, with the archival custody record winning as the
expressed datum.

---

## "Reprinted by" — scope boundary (R23.9)

R23.9 confirms the "reprinted by" connector established in R23.2 and
adds an explicit negative definition. "Reprinting" does not refer to
databases that display original images of documents. Image display — a
photographic or scanned surrogate of the physical original — does not
constitute republication in the sense that triggers "reprinted by."
Those citations remain in standard archival citation format: the
physical custodian is still the primary provenance record, and the
image database appears as the archival location value (as in the
Chronicling America example from R23.8), not as a "reprinted by"
secondary entity.

This draws a line within what might otherwise appear as a single
category of online access to archival material:

**Transcribed/encoded republication** — the database owner has
processed the document into a new digital form (transcription, markup,
editorial apparatus). The database has constituted a new digital
object. "Reprinted by" is the connector; the database is J-type access
infrastructure with a named-repository character; the original physical
custodian record may or may not appear.

**Image display** — the database is a surrogate window onto the
physical original. The physical custodian record remains the primary
provenance datum. The image database appears as the archival location
value within that custodian record. No connector phrase.

The distinction tracks an editorially meaningful difference: a
transcribed Founders Online document has been constituted as a new
digital object with its own editorial decisions; a Chronicling America
newspaper image is a photograph of the physical page. This also
sharpens the archival custody / J-type distinction recorded above.
Image-display databases sit closer to the archival custody end: they
mediate access to a unique physical object. Transcription databases
sit closer to the J-type end: they have produced a reproducible
digital object that exists independently of any particular physical
copy.

R23.10 (handwritten and typewritten documents) contains no relational
content — typeface conventions, deleted text rendering, and
unintelligible passage markers are quotation integrity conventions on
the citing document, not relations between cited works.

---

## Creator, possessor, and custodian as distinct roles (R23.11)

R23.11's exclusion of the "mere possessor" from the author field
sharpens the archival custody relation. Three roles are implicitly
distinguished for physical objects:

**Creator** — who made the object; goes in the author/creator field
when known and relevant. A BIB judgment about relevance, not a
mandatory field.

**Possessor** — a previous or notable owner, not the current
institutional custodian; goes in a parenthetical, a textual sentence,
or the title string when relevant, never in the author field.

**Custodian** — the institution with current physical responsibility
for the object; goes in the archival custody record. This is what
the "on file with" parenthetical always and exclusively encodes.

The rule's explicit exclusion of the possessor from the author field
confirms that the archival custody relation records one specific role
(current physical custody) and no other. Previous ownership, donation
history, and chain of possession are provenance information that
belongs elsewhere in the citation or not at all. The custodian and
the possessor can be different entities; only the custodian belongs
in the archival custody record. This is the sharpest confirmation in
R23 of the conceptual distinction between archival custody and the
other roles an institution or person might play in relation to a
unique physical object.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| "Reprinted by" — digital republication | J-type access | archival document | named repository/platform | no (infrastructure; J-type with URL) |
| Archival custody record | physical provenance | any entry type | custodian institution + collection + location | no (provenance; distinct from J-type) |
| K (descriptive title) — aboutness in @archival | aboutness | archival document | named work | yes (no key; title-embedded only) |
| @courtpaper → case (SCOTUS/federal) | directed filing-within-proceeding | court paper | parent case (docket-primary) | yes (keyed; reporter suppressed unless unavailable) |
| @courtpaper → case (other courts) | directed filing-within-proceeding | court paper | parent case (reporter-primary) | yes (keyed; reporter per R10.4; docket as fallback) |
| @adminproceeding → tribunal/case | directed filing-within-proceeding | admin document | agency tribunal + case number | no (string fields; same structure as @courtfiling gap) |
| "Reprinted by" (transcription) — digital republication | J-type access | archival document | named repository/platform | no (infrastructure; J-type with URL; constitutive editorial act) |
| Image-display database — surrogate access | archival custody (location value) | archival document | image database | no (provenance; location value within custody record) |

**Archival custody note.** The archival custody record is not J4
access infrastructure in the sense established across R15–R22. J-type
records describe pathways to reproducible works. Archival custody
records describe physical provenance of unique objects. The two are
additive and not alternatives — a digitized archival document may
carry both simultaneously — but they are conceptually distinct
relation types. This distinction is deferred to the redesign stage
but should be reflected in the final relation type taxonomy.

**"Reprinted by" note.** The typed connector vocabulary now has three
members in the reprint-adjacent neighborhood: "reprinted in" (keyed
compilation host; nine confirmed contexts); "reprinted by" (J-type
digital republication; URL follows); "translated in" (access
accommodation for unavailable original; R20 bank). The connector
phrase remains the sole reliable marker of which relation is present.

**@courtpaper gap reconfirmed.** The filing-within-proceeding case
relation is shared by @courtpaper and @courtfiling and is currently
represented as string fields on both. R23.7 is the strongest rule-text
confirmation that the relation is genuinely directed and key-bearing.
The redesigned model should express it as a single typed edge type
shared across both entry types, rendering parameterized by court tier.

**@archival as residual note.** R23's routing rules for letters,
memoranda, press releases, and court papers back to their existing
entry types confirm that @archival is a residual for documents that
genuinely have no better type. The archival custody record is
composable with any entry type and is not what makes a document
@archival.

**Creator/possessor/custodian note.** Three roles are confirmed as
distinct for physical objects: creator (author/creator field, BIB
judgment), possessor (title string or explanatory parenthetical, never
author field), and custodian (archival custody record exclusively).
The archival custody relation records only current physical
responsibility. Previous ownership and chain of possession belong
elsewhere or not at all.