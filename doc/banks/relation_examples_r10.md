# Inter-Work Relationship Examples: R10 Bank
## Working draft — R10.2 through R10.8

Tracks citation patterns from R10 that involve a relationship between
two works, between a case and a containing or locating structure, or
between a case and an access pathway. Cross-references to the R15–R18
bank are noted where a pattern appears analogous, but each pattern is
first recorded on its own terms.

Sections of R10 reviewed and found to contain no inter-work relations
are not documented here. These include: R10.8.2 (Fifth Circuit split —
court parenthetical rendering rules for transitional-period cases;
attributes of the primary case entry only); R10.8.4 (court
administrative orders — no inter-work relation present; see schema gap
note below).

---

## Pattern C1 — Adversary/nonadversary dual name

> Wallingford's, Inc. v. Waning (In re Waning), 120 B.R. 607 (Bankr. D. Me. 1990).
> State v. Powers (In re Interest of Powers), 493 N.W.2d 167 (Neb. 1992).

A single case carries two simultaneously valid names arising from its
dual procedural character: the adversarial dispute and the underlying
nonadversarial matter. Both names appear at the beginning of the
opinion. Neither supersedes the other; neither is obscure or secondary.
Rendering order (adversary first, nonadversary parenthetical) is
established by rule but does not establish a primary/secondary identity
hierarchy.

This is distinct from every `AlternativeName.mode` in the schema.
`known_as`, `better_known_as`, `also_known_as`, and `mandamus` all
describe cases where one name is more or less prominent than another.
Here both names are co-primary and encode different aspects of the same
proceeding — the adversarial posture and the underlying nonadversarial
matter are both legally operative and citation-relevant simultaneously.
The parenthetical is not an alternative name in the `AlternativeName`
sense; it is a second required name with a rule-specified rendering
position.

The pattern is also distinct from the stripped `bankruptcy_parent`
field, which was a relation to a *different* case. The dual name here
is intrinsic to the single entry — both names describe the same
proceeding.

**Notes.** When only one name appears at the beginning of the opinion —
adversary only or nonadversary only — the rule collapses to a standard
single-name case and this pattern does not apply. The dual-name
structure is triggered by the dual appearance in the reporter, not by
the bankruptcy or custody context alone.

**Annotation from R10.8.1(b) — bankruptcy adversary proceeding dual
docket.** A bankruptcy adversary proceeding requires two case numbers
simultaneously in the citation: the underlying nonadversary proceeding
number and the adversary proceeding number:

> Brown v. Sachs (In re Brown), Ch. 7 Case No. 84-00170-G, Adv.
> No. 85-1190, slip op. at 5 (E.D. Mich. Jan. 24, 1986).

This is not a relation between two separate cases. It is a
dual-identifier requirement on a single case entry, arising from the
procedural structure of bankruptcy litigation where an adversary
proceeding is formally embedded within a parent nonadversary case. C1
required two names; this requires two docket numbers. Both requirements
co-occur in the Brown example — the C1 dual name ("Brown v. Sachs (In
re Brown)") and the dual docket appear simultaneously on the same
entry and are independent of each other.

---

## Pattern C2 — Consolidation suppression

> Shelley v. Kraemer (not: Shelley v. Kraemer, McGhee v. Sipes)

A consolidated case is multiple actions joined into a single
proceeding. The citation form retains only the first-listed action and
suppresses all others. The consolidated-with relation is not expressed
in the citation and is not recoverable from it.

This is the one confirmed pattern in the R10 bank where relational
information the bibliographer possesses is definitively discarded by
citation convention rather than modeled. The suppressed actions are
real cases with their own parties and independent legal identity; their
relation to the cited case is substantive, not merely nominal. The
citation convention treats the first-listed name as sufficient for
identification and provides no mechanism to surface the rest.

This differs from all R15–R18 suppression patterns. In those banks, a
suppressed secondary entity is either acknowledged by parenthetical
(Patterns B, C, K) or is access infrastructure with no citable
identity (Pattern J). Here the suppressed entities are fully citable
works — independently reportable cases — and the suppression is total
and unconditional. No schema field records the suppressed actions; the
loss is by design.

**Notes.** Whether a bibliographer should be permitted to record
consolidated-with relations for disambiguation purposes, even when
citation convention will not surface them, is a question for the
redesign stage.

---

## Pattern C3 — In rem object as party

> In re Three Pink Cadillacs
> United States v. 6109 Grubb Road

In an in rem proceeding the party slot is occupied by a physical object
or parcel of real property. The party is not a person, institution, or
entity capable of legal personality; it is the subject of the
proceeding, not a participant in it. The name in the party position is
the object's identifier: a street address for real property, a
description for chattel.

The existing `party_type` enum (`business_firm`, `surname_abbreviated`,
`union`) has no value covering this case. The in rem party is
categorically distinct from all three: it is not an entity at all in
the legal-personality sense. Rendering rules specific to in rem parties
— use common street address when available; omit all but the
first-listed item or group — apply to this party type only.

**Notes.** The in rem pattern interacts with the consolidation rule:
"omit all but the first-listed item or group of items" is the in rem
analogue of the C2 consolidation suppression. The suppressed entities
here are object descriptions rather than case names — they are not
independently citable and the suppression raises no schema-loss concern
of the kind flagged in C2.

---

## Pattern C4 — Relator as directed within-party relation

> Massachusetts ex rel. Alison v. Pauly

The `ex rel.` construction encodes a directed legal relation within the
first party slot: the nominal prosecuting party (the state) proceeds on
behalf of the relator, who is the real party in interest. The two are
not co-equal parties; the relator is not independently listed on either
side of the `v.`. The relation is directional: nominal party →
acts-on-behalf-of → relator.

The relator receives privileged citation treatment relative to all
other sub-party information: it is the one element explicitly preserved
in full even when other parties are reduced or dropped. This signals
that the relator relation is load-bearing identity information — the
citation cannot be adequately identified without it — rather than
descriptive elaboration of the nominal party.

The existing `Party.relator: Party OPTIONAL` field records the
structural fact. What is noted here for the relation bank is the
directional and semantic specificity of the relation: it is not a
generic "associated party" or alias but a specific legal claim that one
party is acting in the legal interest of another. The `ex parte` form
is the limiting case: the proceeding is unilateral, one party is
absent, and the procedural phrase is the only marker of that structure
— there is no relator to record because the absent party is not
represented at all.

**Notes.** `ex rel.` survives the procedural-phrase pruning rule that
eliminates `In re` when adversary parties are named. This differential
treatment reflects the relational content: `ex rel.` cannot be
reconstructed from party names alone, while a nonadversarial `In re`
designation is recoverable from the absence of adversary parties in the
proceeding structure.

---

## Pattern C5 — Reporter as case location relation

> Swedloff v. Phila. Transp. Co., 187 A.2d 152 (Pa. 1963).
> United States v. Carlisle, No. 90-2465SI, 1991 U.S. App. LEXIS 5863,
>   at *3 (8th Cir. Apr. 10, 1991).

The reporter citation is a directed relation from a case entry to its
published location. A case may have multiple simultaneous location
relations — the parallel citation structure — each pointing to a
different reporter. These are co-primary: no parallel citation is "more
the case" than another. The T1 preference ordering (official reporter >
public domain citation > regional reporter > unofficial reporter >
database > service > slip opinion > internet source > newspaper) is a
property of the relation type, not of the case entry itself. It governs
which location relations must or may be expressed in a given citation
context, not which one identifies the case.

This is the core of the stripped `reporters` field. What the stripping
removed was the list of location relations; the preference ordering
logic attached to those relations is equally stripped and must be
re-expressed in the redesigned model.

**Annotation from R10.4 — reporter as implicit court and jurisdiction
carrier.** A reporter location relation carries informational content
beyond mere access location: a reporter title may unambiguously imply
both the deciding court and its jurisdiction, suppressing the need to
state either explicitly in the court parenthetical.

> DiLucia v. Mandelker, 493 N.Y.S.2d 769 (App. Div. 1985).
>   [jurisdiction suppressed — implied by N.Y.S.2d]
> Dubreuil v. Witt, 80 Conn. App. 410 (2003).
>   [court suppressed — implied by Conn. App.]
> Bates v. Tappan, 99 Mass. 376 (1868).
>   [both suppressed — Mass. reporter implies highest court]

The suppression is a rendering consequence of the C5 relation's
informational content, not a separate relation. A reporter entry must
be capable of carrying court and jurisdiction metadata that the renderer
can use to suppress redundant fields in the court parenthetical. The
relation does more work than access location alone.

**Annotation from R10.5 — location record per chain node.** Each node
in a subsequent history chain (C12) carries its own independent
location record of the same type as a primary case citation: reporter
or database citation, court parenthetical, and date. The year-sharing
rule — omit the year from earlier nodes when all decisions fall within
the same year — is a rendering economy, not a structural simplification.
The year is present at the schema level for every node; the renderer
suppresses redundant repetition. When exact dates are required
(looseleaf, database, slip opinion), both dates must appear regardless
of year identity, confirming that each node's date is an independent
datum, not derived from the chain's primary entry.

**Annotation from R10.8.1(a) — database access record for unreported
cases.** When a case is unreported the database citation is not a
parallel citation alongside a reporter but the sole access pathway. The
docket number shifts from optional to mandatory: it is the case's own
court-level identifier, independent of any database, and required
alongside the database identifier because neither alone is sufficient
for identification. The docket number is a datum on the `@case` entry;
the database identifier is a datum on the access record.

Some databases assign multiple interchangeable identifiers to the same
case — LexisNexis introduced an alternative short form usable
alongside the legacy form. The access record for a database citation
can therefore carry more than one valid identifier for the same
document, rather than a single canonical code. This is structurally
parallel to C10's nominative reporter dual designation but within the
J1 access record rather than between two reporter series.

When the database identifier string does not make the database identity
self-evident, the database name appears in a trailing parenthetical.
The database name is a property of the access record's named-repository
subfield. Whether it needs to be stated is a rendering judgment:
when the identifier prefix is self-identifying (WL, BL, LEXIS), the
name is suppressed; when it is not, the name is given. The underlying
access record carries the database name regardless.

When a database has not assigned a unique identifier to a case, the
document-identifier subfield is replaced by a hierarchical path through
the database's own organizational structure — database name plus
library or collection name. This is a degraded form of the J1
document-identifier subfield: a path to the collection rather than
a code for the specific document. It confirms the observation from the
R15–17 bank that the J1 document-identifier subfield is a slot that
different repositories fill with different identifier structures, not
a standardized format.

**Annotation from R10.8.1(b) — slip opinion access record.** Slip
opinions are an access pathway type occupying J4 position (physical
print copy) rather than J1 (named electronic repository). The minimum
access record is docket number + court + date, with no repository
identifier. The docket number is again mandatory as the case's
court-level identifier.

Two pagination schemes apply depending on the slip opinion's own
structure. When separately paginated the locator is "slip op. at N":
the "slip op." prefix signals the pagination scheme and "at" is the
convention for pinciting within a document whose page sequence is
independent of any surrounding collection. When not separately
paginated the case appears within a continuously paginated collection
and both the first page of the case and the pincite page must be given.
The first-page-as-edge-datum observation from the R19 bank applies
directly: the first page locates where the case begins within the
collection; the pincite locates within the case. The two locators
operate at different levels and are not interchangeable.

The date in the court parenthetical is presumptively the decision date.
When it is not, the date's significance must be stated inside the
parenthetical ("filed Sep. 18, 1990"). This is the same structure as
the pending-case date labels from R10.5(c) — procedural event labels
that disambiguate dates that would otherwise be read as decision dates.

**Annotation from R10.8.1(b) — docket renumbering as within-entry
identity datum.** When a docket number changes between courts or terms
— a common occurrence when cases are renumbered upon transfer to the
Supreme Court — both numbers must be recorded with the renumbering
noted:

> United States v. Johnson, 425 F.2d 630 (9th Cir. 1970), cert.
> granted, 403 U.S. 956 (1971) (No. 577, 1970 Term; renumbered
> No. 70-8, 1971 Term).

This is structurally parallel to C10's nominative reporter dual
designation — two identifiers for the same object where both must be
surfaced — but here the identifiers are temporal rather than parallel:
the earlier docket is superseded by the later one, and the renumbering
notation records the transition. The case entry must accommodate docket
number history, not merely a single current number.

**Notes.** The preference ordering is context-dependent: state court
filings follow local rules rather than T1; all other documents follow
T1. The same case entry may therefore produce different sets of
expressed location relations depending on citation context. This is an
INVOKE judgment, not a BIB datum — the bibliographer records all
available location relations; the renderer selects which to express
based on context.

---

## Pattern C6 — Public domain citation as mandatory parallel

When a public domain (medium-neutral) citation exists, it must be
provided, and a parallel regional reporter citation must accompany it
if available.

Reporter citations (C5) and public domain citations are structurally
different kinds of relations that present similarly in output.

A reporter citation is a location relation to a published instance of
the case: the case as it appears in a particular volume and page of a
particular reporter. The reporter is a secondary entity — a publication
that has reproduced the case — and the relation is access-typed.
Multiple reporter citations on a single case entry are co-primary
access relations, preference-ordered by T1 for rendering purposes.

A public domain citation is better understood as an advanced locator
schema intrinsic to the case itself. A jurisdiction-issued
medium-neutral citation identifies the decision and its enumerated
paragraphs independently of any publication. It travels with the case
rather than pointing to a publisher. The paragraph numbers it provides
are first-class locators that remain valid regardless of where the case
is subsequently reproduced. The relation is therefore not access-typed
in the way a reporter citation is — it does not point to a secondary
entity that has published the case. It is closer to a persistent
identifier (analogous to a DOI on a journal article) that the case
carries as its own datum.

The co-mandatory parallel requirement — when a public domain citation
exists, it must be cited, and the regional reporter must accompany it
if available — reflects this distinction: the public domain citation
and the reporter citation are not alternatives within the same relation
type. They are different relation types that happen to render in the
same citation position. The mandatory co-citation requirement is the
Bluebook's acknowledgment that neither substitutes for the other
because neither does the same thing.

---

## Pattern C9 — Newspaper as J-type access pathway for cases

> United States v. Palermo, N.Y. Times, Aug. 27, 1957, at 24
>   (S.D.N.Y. Aug. 26, 1957).

A newspaper occupies the access pathway position for a case with no
reporter citation. The newspaper is not a reporter — it is the
last-resort access pathway in the T1 preference ordering. The case's
own identity (court, decision date) is preserved in the court
parenthetical and is distinct from the newspaper's publication date:
the decision was handed down August 26; the newspaper reported it
August 27. The two dates are not interchangeable and the citation
encodes both.

This is the J-type access infrastructure pattern applied to cases: the
newspaper is a means of reaching the case, not a source that gives the
case its legal identity. The distinction from a reporter citation (C5)
is that reporters are authoritative publications of the legal text
itself; a newspaper account is secondary and potentially incomplete.
The court parenthetical does the work of identifying the case's
authoritative identity independently of the newspaper's publication
date.

**Notes.** The date disambiguation here — decision date in the court
parenthetical, publication date with the newspaper — is specific to
newspaper citations for cases and has no analogue in the J patterns
from the R15–R18 bank. In those patterns the access record carries a
visit date or archive date that is clearly supplementary to the work's
own date. Here both dates are primary identifiers of different things:
the case's legal event and the newspaper's publication record. The
redesigned access record for case-newspaper citations must accommodate
both.

---

## Pattern C10 — Nominative reporter as alias of official series volume

> Green v. Biddle, 21 U.S. (8 Wheat.) 1 (1823).
> Hall v. Bell, 47 Mass. (6 Met.) 431 (1843).

Early U.S. Supreme Court reporters through 90 U.S. (23 Wall.), and
certain early state reporters listed in T1.3, were originally published
under the name of the reporter's editor rather than under the
jurisdiction's official series. The official jurisdiction-named reprint
series later assigned these volumes continuous numbering. Both
identifiers — the official volume number and the nominative
editor-named volume — are required simultaneously in the citation: the
official series number leads, the nominative designation follows in
parentheses.

This is an alias relation on the reporter itself, not on the case. The
two designations identify the same physical volume: `21 U.S.` and
`8 Wheat.` are the same book. Neither supersedes the other for citation
purposes; the official number provides continuity within the series
while the nominative designation preserves the historically used
identifier by which the volume was originally known and cited. The
parenthetical is not a "better known as" or access-infrastructure note
— it is a co-required identity label on the same object.

This is structurally distinct from C1 (adversary/nonadversary dual
name), where two names describe different aspects of the same
proceeding. Here both names describe the same object from the same
angle — its volume identity within a publication series — using two
different numbering systems that coexist because of the historical
transition from nominative to official reporting.

**Notes.** When the pagination of the official reprint and the original
nominative reporter is the same, the two designations are aliases of
the same volume and the pattern applies as described. When pagination
differs, the official reprint and the nominative reporter are treated
as parallel citations to two distinct publications — the C5 reporter
location pattern applied twice, not the alias relation. The divergence
in pagination is the threshold condition: identical pagination means
one object with two names; divergent pagination means two objects, the
reprint having become a genuinely distinct publication whose page
sequence no longer matches the original. The alias relation collapses
into ordinary parallel citation at exactly the point where the two
series can no longer be treated as the same physical volume.

---

## Pattern C11 — Circuit Justice as role-typed judicial relation

> Redden v. Interstate Com. Comm'n, 956 F.2d 302 (D.C. Cir. 1992)
>   (Thomas, Circuit Justice).

When a Supreme Court Justice sits on a lower court in their capacity as
Circuit Justice, the court parenthetical carries a named judicial
attribution parenthetical identifying the Justice and their capacity.
This is distinct from the `@opinion.author` field, which records who
wrote a particular opinion. Here the attribution is to the presiding
Justice in an administrative capacity — the case is decided by the
circuit court, but the Justice's presence in a non-standard role is
load-bearing identity information, not an opinion authorship record.

The relation is: Justice → sits-in-capacity-of → Circuit Justice →
on → lower court. The capacity is what makes the parenthetical
necessary; without it the court designation alone would misrepresent
the judicial structure of the decision.

**Notes.** This is the only confirmed case in R10 where a named
individual appears in the court parenthetical rather than in the
opinion list. The capacity label ("Circuit Justice") is not a role on
`@opinion` but a property of the court-level attribution.

---

## Pattern C12 — Subsequent history as directed temporal chain

> United States v. Eller, 114 F. Supp. 284 (M.D.N.C.), rev'd,
>   208 F.2d 716 (4th Cir. 1953).
> Bedell v. Nessim, 725 F. Supp. 1407 (D. Mass. 1990), appeal docketed,
>   No. 90-567 (1st Cir. Dec. 20, 1990).
> DiNapoli v. Ne. Reg'l Parole Comm'n, 764 F.2d 143 (2d Cir. 1985),
>   petition for cert. filed, 54 U.S.L.W. 3146 (U.S. Aug. 29, 1985)
>   (No. 85-335).

A case with multiple procedural stages generates a directed temporal
chain: each stage points forward to the next via a connector phrase
("rev'd," "appeal docketed," "petition for cert. filed," "argued,"
"dismissed"). Each node in the chain carries its own full location
record — reporter citation or docket number, court, date — and the
connector phrase encodes the legal relationship between adjacent nodes.

The chain is directed and ordered: earlier decisions point to later
ones, not the reverse. The connector phrase is not decorative; it is
the semantic content of the edge, distinguishing reversal from
affirmance from dismissal from a pending petition. Different connector
phrases encode categorically different legal relations between the same
pair of decisions.

This is the stripped `disposition` field territory. What the stripping
removed was not merely a string field but a typed directed relation with
its own location record, date, and docket at each node. The DiNapoli
example makes this explicit: the cert. petition stage has a reporter
citation (U.S.L.W.), a date (Aug. 29, 1985), a docket number
(No. 85-335), and a court (U.S.) — a full location record in its own
right, not a simple annotation on the originating decision.

**Annotation — connector phrases are unitary T8 vocabulary items.**
The connector phrases between C12 chain nodes are drawn from or conform
to the T8 vocabulary of explanatory phrases. Multi-word phrases such as
"rev'd en banc," "aff'd per curiam," "vacated as moot," and "appeal
dismissed per stipulation" are unitary T8 entries, not a base
disposition term with a programmatically separable qualifier appended.
They render as a single italicized element between citations in the
chain — the same structural position as bare "aff'd" or "rev'd." The
fact that some phrases are multi-word and encode qualifying information
(court composition, opinion type, disposition reason) does not make
them compositionally distinct from single-word connectors; they are
simply longer entries in the same vocabulary.

The T8 vocabulary has entries at varying levels of specificity. "Rev'd"
states only the disposition. "Rev'd en banc" states the disposition and
court composition. "Aff'd per curiam" states the disposition and
opinion type. "Vacated as moot" states the disposition and the reason
it occurred. All are semantically richer than bare "rev'd" or "aff'd"
but the unit of analysis is the whole phrase, not its parts. The schema
should not decompose connector phrases into base plus qualifier as if
those were independently meaningful fields. Whether to represent
connectors as a free string (the phrase verbatim) or as an enum over
T8's entries is a design question for the redesign stage; what is
settled is that the unit is the whole phrase.

**Annotation — bidirectional chains with a middle primary node.** The
primary citation is not necessarily an endpoint of the chain. The
Kubrick example:

> Kubrick v. United States, 581 F.2d 1092 (3d Cir. 1978), aff'g
> 435 F. Supp. 166 (E.D. Pa. 1977), rev'd, 444 U.S. 111 (1979).

The Third Circuit decision is the primary citation. The chain extends
backward (prior history: "aff'g" the Eastern District) and forward
(subsequent history: "rev'd" by the Supreme Court). Rendering order is
prior history first, primary citation second, subsequent history third
— which reverses the chronological order for the prior history segment
but preserves it for the subsequent history segment. The chain traversal
direction in rendered output is not uniformly chronological.

The connector phrase direction follows accordingly: "aff'g" in
prior-history position means the primary citation's decision affirmed
the prior node; "rev'd" in subsequent-history position means the
subsequent node reversed the primary citation. The connector's
directionality is anchored to the primary citation as the reference
point, not to absolute chronological direction.

The C12 chain is therefore not a singly-linked list terminating at the
primary citation but a doubly-traversable chain that can be entered at
any node. The primary citation is the entry point; nodes exist in both
temporal directions from it.

**Annotation — branching: one source node, multiple parallel target
nodes.** The C12 chain can branch from a single source node to multiple
parallel target nodes, joined by "and" in italics. Two contexts confirm
this:

*Multiple overruling decisions* (Olmstead v. United States): one
primary case, two separate subsequent decisions each overruling a
distinct part of the holding. Each target node carries its own full
location record. The "and" connector joins them as co-equal branches
from the same source, not as a continuation of a linear chain.

*Multiple same-court dispositions* (United States v. Baxter): two
separate certiorari applications resolved differently by the same court.
Both are C12 target nodes branching from the primary source at the same
level of the chain.

The "and" joiner is the syntactic marker of a branch. A chain
continuation uses an additional connector phrase without "and" and
starts a new link in the sequence (as in Herbert v. Lando's double
reversal chain). The "and" structure signals that the target nodes are
parallel, not sequential — they do not further chain to each other. The
renderer must distinguish these two topologies.

The C12 structure is therefore a directed acyclic graph rooted at the
primary citation, not strictly a linear chain. Each node may have
multiple outgoing edges (branches) or a single outgoing edge (chain
continuation) or none (terminal node).

**Annotation — semantic type distinctions: overruled vs. abrogated.**
R10.7.1(c) establishes two semantically distinct edge types within the
C12 chain. "Overruled by" means a later decision explicitly repudiates
the earlier one — the repudiation is stated in the opinion. "Abrogated
by" means the earlier decision is effectively but not explicitly
overruled or departed from — the repudiation is functional rather than
stated. Both occupy the same structural position in the chain. The
distinction is an attribute of the edge's semantic type, not a
structural difference in topology. The schema must represent both as
named edge types rather than as free-text connector strings if the
legal distinction is to be preserved.

**Annotation — prior history as compensation for cited node's
informational deficit.** R10.7 states that prior history is given "if
the disposition cited does not intelligibly describe the issues in the
case, as in a Supreme Court 'mem.'" A mem. disposition (C13c — no
opinion written) leaves the citation without substantive content. The
prior history nodes — which do have opinions — supply that content
indirectly. This is the only confirmed case in the R10 bank where the
decision to include C12 nodes of a given type is triggered by a
property of the cited node itself (absence of an opinion) rather than
by the relevance of the prior history to the cited proposition.

**Annotation — sub nom. as name-discontinuity marker on
subsequent-history edges.** A C12 subsequent-history edge can connect
two nodes that bear different case names. "Sub nom." is the marker on
the edge that signals this discontinuity; the target node's name is
then given immediately after it. "Sub nom." appears to be a unitary T8
connector phrase modifier — "rev'd sub nom." and "aff'd sub nom." are
unitary entries — and the name that follows is the target node's own
identity datum.

The Padilla example confirms that sub nom. can attach to a compound
connector phrase leading to a single target node ("aff'd in part,
rev'd in part sub nom."). The subsequent Supreme Court reversal
continues the chain from the Second Circuit node without sub nom.
because the name has stabilized.

For prior history, no sub nom. is used even when the prior node bears
a genuinely different name. For subsequent history, the source node's
name is already established in the primary citation, and the divergence
at the target must be flagged because the reader has an established
expectation to be corrected. For prior history, the prior node is
introduced fresh; its name is simply given. Sub nom. is therefore a
subsequent-history-specific convention.

The four exception conditions of R10.7.2(c) — parties merely reversed;
cert. or rehearing denial; administrative enforcement where private
party name is unchanged; purely stylistic change — define which nominal
differences constitute a genuine name change requiring sub nom. and
which do not. The exceptions encode a positive condition: sub nom. is
triggered by a change in the parties that actually identify the case,
a change that would prevent a reader from recognizing the target node
as the same litigation.

**Annotation — depublication as a subsequent history node type.**
Depublication has two surface forms depending on whether the
depublication order is itself reported.

When there is no reported order, depublication is indicated
parenthetically on the primary citation: "(depublished)". This is a
status flag — a property of the primary case entry rather than an edge
to a subsequent node. It is analogous to the `publication_status` field
already in the schema rather than a C12 chain extension.

When the order is reported, depublication is indicated as subsequent
history per R10.7, with "depublished by" as the connector phrase
leading to the reported order as a full C12 node with its own location
record. "Depublished by" extends the T8 connector vocabulary in the
same semantic territory as "overruled by" and "abrogated by" — a
subsequent action that reduces or eliminates the precedential status of
the primary case. The C15 suppression rules do not appear to apply to
it; a reported depublication order is not presumptively suppressed. The
two-form structure — parenthetical flag when unreported, C12 node when
reported — parallels the "unpublished table decision" treatment already
in the schema.

**Notes.** The pending-case date labels from R10.5(c) — "filed,"
"argued," "dismissed" — are properties of chain nodes rather than a
separate relation type. They label what kind of procedural event a node
represents when it has no opinion and therefore no reporter location,
only a docket number and date.

---

## Pattern C13 — Opinion-level sub-citation

**C13a — Named Justice opinion (non-majority)**

> Parker v. Randolph, 442 U.S. 62, 84 (1979) (Stevens, J., dissenting).
>
> Garcia v. San Antonio Metro. Transit Auth., 469 U.S. 528, 570 (1985)
> (5-4 decision) (Powell, J., dissenting).

The citation is directed not at the case as a whole but at a specific
opinion within it. The `(Lastname, J., opinion-type)` parenthetical is
the syntactic marker of that directed relation: the invocation targets
an `@opinion` node embedded in the `@case` entry, not the case entry
itself. The pincite resolves to within that specific opinion, not
within the case's reported pages generally.

This is always an INVOKE-time judgment — whether the proposition being
supported is drawn from the majority or from a specific non-majority
opinion determines whether the opinion attribution parenthetical
appears. The BIB record captures all opinions via `@case.opinions`;
the choice of which opinion to cite is cite-time, not bib-time.

The vote-count parenthetical ("5-4 decision") in Garcia is separable
from the opinion attribution parenthetical — they are two
simultaneously present annotations in series. The vote count is a
property of the case entry (`@case.vote_count`); the Justice
attribution directs the cite to the opinion node.

**C13b — Seriatim opinion**

> [early SCOTUS cases: "(opinion of Lastname, J.)"]

The seriatim case is structurally the same directed-to-opinion relation
as C13a, but arises where no majority opinion exists: each Justice
wrote separately. The `(opinion of Lastname, J.)` form is the
seriatim-specific syntax the rule prescribes; the underlying relation
is identical. The `@opinion.opinion_type = seriatim` value captures the
nature of the opinion; the direction of the cite is the same
intra-case relation as C13a.

**C13c — Per curiam and mem. as opinion-level nulls**

A per curiam opinion is issued "by the court" as an institution — no
authoring Justice. The `(per curiam)` parenthetical describes the cited
case's own decision: it is a property of the `@opinion` node with
`opinion_type = per_curiam`. There is no individual Justice attribution
to target; the opinion node exists but has no `author` field populated.

"Mem." is the limiting case: no opinion was written at all. A
memorandum disposition signals the absence of an opinion node — the
case was resolved without a written opinion, and no `@opinion`-level
sub-citation target is available. The `(mem.)` parenthetical is the
citation marker of that absence.

**C13d — In-chambers opinion**

> Sacco v. Massachusetts, 1 Rapp 16 (1927) (Holmes, J., in chambers).
>
> Maryland v. King, 567 U.S. 1301 (2012) (Roberts, C.J., in chambers).

The `(Lastname, J., in chambers)` parenthetical is the same
directed-to-opinion relation as C13a — the citation targets a specific
`@opinion` node with `opinion_type = in_chambers`. No new relational
structure.

The access pathway for in-chambers opinions has its own preference
rule: U.S. Reports is the preferred source when the opinion appears
there; the Rapp compilation (*In Chambers Opinions by the Justices of
the Supreme Court of the United States*) is the fallback for opinions
not in U.S. Reports. This is a C5-type preference ordering specific to
this opinion type. The Rapp citation form (`1 Rapp 16`) follows the C5
volume-reporter-page structure, with the opinion attribution
parenthetical appended in the same position as C13a's opinion
attribution. Notably, the rule instructs bibliographers to consult Rapp
first to determine whether U.S. Reports carries the opinion — Rapp is
the comprehensive finding aid even where it is not the preferred
citation source. The preference ordering governs the expressed access
record, not the order of consultation.

**Observation — per curiam as weight-of-authority parenthetical versus
C12 edge attribute.** R10.6.1(a)'s Wersba pair draws a structural
boundary that sharpens both C13c and C12:

> Wersba v. Seiler, 393 F.2d 937 (3d Cir. 1968) (per curiam).
>
> Wersba v. Seiler, 263 F. Supp. 838, 843 (E.D. Pa. 1967), aff'd
> per curiam, 393 F.2d 937 (3d Cir. 1968).

In the first citation, "(per curiam)" is a weight-of-authority
parenthetical on the cited case itself — a property of the `@opinion`
node for the 1968 decision. In the second, "aff'd per curiam" is an
attribute carried by the C12 connector phrase — it describes not only
the legal relation between the two decisions but the manner of the
disposition. The per curiam information in the connector phrase
position belongs to the C12 edge, not to either adjacent node.

The structural test: if per curiam describes the opinion of the case
being cited, it is a parenthetical — a weight-of-authority annotation
on the primary entry. If it describes how a subsequent proceeding
resolved the cited case, it is part of the connector phrase — a
qualifier encoded in the T8 vocabulary entry for that edge. The same
information occupies entirely different structural positions depending
on what it is describing.

**Notes.** The C13 directed cite-to-opinion relation is load-bearing.
A cite to the case as a whole and a cite to a specific dissent differ
in legal significance — the citation form is the only mechanism that
communicates this difference. The opinion attribution parenthetical is
not decorative; it is the semantic content of the citation's claim
about what it is citing. The pincite in C13a resolves to within the
specific opinion that is the sub-citation target, which may be at a
different page than the case's first-reported page.

---

## Pattern C14 — Transitive authority: quoting and citing parentheticals

> Zadvydas v. Davis, 533 U.S. 678, 719 (2001) (Kennedy, J., dissenting)
> (citing Shaughnessy v. United States ex rel. Mezei, 345 U.S. 206 (1953)).

Case A is cited for a proposition. Case A itself quotes or cites Case B
for that same proposition. The `(citing ...)` or `(quoting ...)`
parenthetical encodes a transitive relation: the proposition's authority
runs through Case A to Case B. Case B has full independent citable
identity, is cited with the same typeface, pincite, and short-form
rules as a direct citation, and holds its own bib key.

The relation is directed: Case A → (relied on) → Case B for the
specific proposition in the citing document. The direction is not
symmetric.

**"Quoting" vs. "citing" as edge attribute.** "Quoting" means Case A
reproduced Case B's text; "citing" means Case A relied on Case B
without direct reproduction. Both express the same underlying
transitive relation at the structural level. The distinction is an
attribute of the edge — what kind of reliance occurred — not a
different relation type.

**Recursion ceiling.** The rule makes explicit that only one level of
recursion is required. If Case A cited Case B which itself cited Case C,
the citation need only surface the Case A → Case B edge. A second level
may be added "if the information conveyed is particularly relevant." The
one-level ceiling is a rendering constraint on a relation that may be
deeper in reality. The schema must accommodate the relation at one level
of depth without committing to a fixed ceiling, since the rule permits
going deeper when warranted.

**Nested C14 within explanatory parentheticals.** When the C14
relation arises within an explanatory parenthetical rather than standing
alongside it, the citing or quoting relation is nested inside the
explanatory parenthetical rather than appearing as a sibling:

> Kansas v. Crane, 534 U.S. 407, 409 (2002) ("[T]he statutory
> criterion ... satisfied '"substantive" due process requirements.'"
> (quoting Kansas v. Hendricks, 521 U.S. 346, 356 (1997))).
>
> Fullilove v. Klutznick, 448 U.S. 448, 519 (1980) (Marshall, J.,
> concurring) (noting that conventional strict scrutiny is "strict in
> theory, but fatal in fact" (citing Regents of the Univ. of Cal.
> v. Bakke, 438 U.S. 265, 362 (1978))).

The rendering changes (inner parentheses rather than a following
parenthetical) but the underlying relation is identical. The Fullilove
example stacks three simultaneously: C13a (Marshall, J., concurring)
as a sibling weight-of-authority parenthetical, an explanatory
parenthetical, and a C14 nested within that explanatory parenthetical.
The relation types are independent; their surface rendering positions
are determined by the R10.6.4 ordering rule and the nesting
instruction.

**Observation — C12 appears after parentheticals, not within them.**
R10.6.4's Wolf v. Colorado example confirms that C12 subsequent history
chains appear after all parenthetical phrases, separated by comma,
not enclosed in parentheses. Parentheticals (C13, C14, explanatory)
are annotations on the primary case citation and are closed before
history begins; C12 is a sequential chain following the primary
citation, linked by connector phrases rather than wrapped in
parentheses. They are not the same kind of construction and cannot be
interleaved.

**Notes.** C14 is the first confirmed pattern in R10 where a
parenthetical on a case citation encodes a directed relation to a
second independently-keyed case. This is exclusively an INVOKE-time
relation — whether to include it depends on whether the cited case
quotes or cites another case *for that specific point*. The same cited
case might have a quoting parenthetical for one footnote and none for
another depending on what proposition is being supported. No BIB datum
captures this.

---

## Pattern C15 — Selective C12 chain node suppression

The C12 subsequent history chain is a BIB-level record of known
procedural stages. The rendered chain is a proper subset of the stored
chain: certain node types are presumptively suppressed by rule and
surface only under defined conditions.

**Presumptively suppressed node types:**

*Cert. denial (and analogous discretionary appeal denials).* Suppressed
by default. Two exception conditions restore the node to the rendered
chain: (1) the decision being cited is less than two years old, or (2)
the denial is particularly relevant. Both conditions are INVOKE
judgments — the bibliographer determines at cite time whether the
exception applies. The node exists in the BIB record regardless.

*History on remand.* Suppressed unless relevant to the point for which
the case is cited. INVOKE judgment.

*Denial of rehearing.* Suppressed unless relevant. INVOKE judgment.

**Unconditionally suppressed node type:**

*Withdrawn disposition.* When a disposition is later withdrawn by the
deciding authority — the rule's example is an affirmance followed by a
reversal on rehearing — the withdrawn node is omitted entirely. This is
not an INVOKE judgment; no relevance condition restores it. The
withdrawn disposition is voided by a subsequent node in the chain
rather than suppressed for relevance reasons. The voiding relationship
runs between two C12 nodes — one node retroactively nullifies another.
A withdrawn affirmance followed by a reversal on rehearing means the
affirmance never had legal effect; including it would misrepresent the
case's procedural history.

**Schema implication.** The BIB record is a superset of the rendered
chain in all cases. The C12 chain must be stored completely and
annotated with node type, because suppression decisions are
type-dependent and condition-dependent. A flat list of connector
phrases and location records is not sufficient if the renderer cannot
distinguish a cert. denial node from a reversal node, or identify
which nodes have been withdrawn.

---

## Pattern C16 — Superseded-by-non-case relation

> Wards Cove Packing Co. v. Atonio, 490 U.S. 642 (1989), superseded
> by statute, Civil Rights Act of 1991, Pub. L. No. 102-166,
> 105 Stat. 1074, as recognized in Raytheon Co. v. Hernandez,
> 540 U.S. 44 (2003).
>
> Dred Scott v. Sandford, 60 U.S. (19 How.) 393 (1857) (enslaved
> party), superseded by constitutional amendment, U.S. Const. amend. XIV.

A case is superseded not by a subsequent case decision but by a
legislative or constitutional act enacted with the specific intent of
reversing the outcome of the primary case. The C12 chain here crosses
entry-type boundaries: the target node is a `@statute` or
`@constitution` entry rather than a `@case` entry. This is the first
confirmed pattern in the R10 bank where a C12-like chain connects
entries of different types.

**Connector phrase form.** The connector carries a mandatory type
qualifier: "superseded by statute" or "superseded by constitutional
amendment." Without it, "superseded by" would be ambiguous between a
case supersession and a legislative one. The qualifier encodes the type
of the superseding instrument rather than a property of a case
disposition — a different kind of semantic content than the T8 phrases
in ordinary C12 edges, though the same unitary-phrase structure applies.

**The "as recognized in" secondary citation.** An optional subsequent
case may be cited following the statute or amendment citation. This
case does not supersede the primary case — the statute does that. It
serves as evidence that the supersession relation has been judicially
acknowledged: a *witness* to the C16 edge rather than a node in the
chain. This is a structural role not previously established in the
bank. In all prior patterns a secondary entry is either a chain node
(another event in the procedural sequence), an access pathway
(infrastructure for reaching the primary), or an independently cited
work in a lateral relation (K, C14). The recognizing case is none of
these: it is cited for what it says about the C16 edge itself.

The citation form inside "as recognized in" follows standard case
citation rules. The recognizing case is optional; the statute or
amendment alone satisfies the rule. When present, its court must be
the same court that decided the primary case or a court with appellate
jurisdiction over it — a jurisdiction constraint on which recognizing
cases qualify.

**Pincite on the superseding statute.** Specific sections of the
superseding statute may be cited. When present, the pincite is on the
statute citation within the C16 chain, not on the primary case.
Session-law form is preferred.

**Schema implication.** C16 requires the C12-like chain to accommodate
non-case target nodes. The edge carries a mandatory type qualifier
(statute/constitutional amendment) rather than inferring the target
type from the linked entry. The "as recognized in" case introduces a
structural role — witness to an edge — that the schema has not
previously needed to represent. Whether the witness relation requires
its own edge type or is representable as an attribute on the C16 edge
is an open question for the redesign.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| C1 — Adversary/nonadversary dual name | co-primary dual identity | single case | — | n/a (same entry) |
| C2 — Consolidation suppression | multi-case, structurally discarded | first-listed action | suppressed actions | yes (independently citable); suppression total |
| C3 — In rem object as party | subject-of-proceeding | case | object or property | no (not a legal entity) |
| C4 — Relator within party | directed within-party | nominal party | relator | no (within Party struct) |
| C5 — Reporter location | directed access | case | reporter | yes (effectively keyed); preference-ordered; carries implicit court/jurisdiction metadata |
| C6 — Public domain citation | intrinsic case locator | case | — | n/a (datum on case, not pointer to publisher) |
| C9 — Newspaper as access pathway | J-type access | case | newspaper account | yes (effectively keyed); last-resort; dual-date |
| C10 — Nominative reporter alias | volume identity | reporter volume | nominative designation | yes (same object, two names); collapses to C5 parallel on pagination divergence |
| C11 — Circuit Justice attribution | role-typed judicial | case | presiding Justice | no (person, not a work) |
| C12 — Subsequent history chain | directed temporal (DAG) | each chain node | next node(s) | yes (each node fully located); connector phrase is typed T8 vocabulary item; branches via "and" |
| C13 — Opinion-level sub-citation | intra-case directed | specific @opinion node | — | n/a (embedded in @case) |
| C14 — Transitive authority | case-to-case reliance | Case A | Case B relied on | yes (independently keyed); INVOKE only; one level required |
| C15 — C12 chain node suppression | — | suppressed node | — | yes (fully located); suppression type-dependent and condition-dependent |
| C16 — Superseded by non-case | cross-type directed | case | statute or const. amendment | yes (keyed; different entry type); optional recognizing-case witness |

---

## Cross-cutting observations

**C5 and C6 — two distinct relation types with convergent rendering.**
Reporter citations and public domain citations present similarly but
are structurally different. A reporter citation is an access relation
to a published instance — J-type, pointing to a secondary entity that
has reproduced the case. A public domain citation is an intrinsic
locator on the case itself, analogous to a DOI, independent of any
publisher. The mandatory co-citation requirement when both exist
reflects that neither substitutes for the other because neither does
the same thing. The preference ordering that governs C5 relations among
reporters does not apply between C5 and C6 — they are not alternatives
within the same relation type.

**C2 and the R15–R18 banks — the only total suppression of a citable
work.** Consolidation suppression (C2) is the only pattern across all
four banks where the suppressed secondary entity is a fully citable
work and the suppression is total and unconditional. All other
suppression patterns either acknowledge the secondary entity by
parenthetical (R15–R18 Patterns B, C, K) or involve access
infrastructure with no independent citable identity (Pattern J).

**C12 and C5 — subsequent history nodes are fully located cases.**
Each node in a C12 chain carries a complete C5-type location record.
The chain is not a list of annotations on a primary entry but a
sequence of independently located case events joined by typed edges.
The year-sharing rendering economy (R10.5(d)) does not reduce the
nodes' structural independence; it is a display optimization only.

**C12 as a directed acyclic graph.** The characterization of C12 as
a linear chain was an understatement. Subsequent history is a directed
acyclic graph rooted at the primary citation. The chain can be
traversed in both temporal directions (prior history and subsequent
history); it can branch from a single source to multiple parallel
target nodes; and a single target node can be reached by a compound
connector phrase that encodes multiple simultaneous dispositions. The
"and" joiner is the syntactic marker of a branch; a continuation uses
an additional connector phrase without "and."

**C15 — the BIB record and the rendered chain are distinct.** The
C12 chain stored in the BIB record is a superset of the rendered chain.
Certain node types (cert. denials, remand history, rehearing denials)
are presumptively suppressed at render time subject to INVOKE
exceptions; one type (withdrawn disposition) is unconditionally voided.
This requires node-type annotation on stored chain nodes — the renderer
cannot make type-dependent suppression decisions from connector phrases
and location records alone.

**C16 crosses entry-type boundaries.** The C12-like chain in C16
connects a `@case` entry to a `@statute` or `@constitution` entry.
This is the only confirmed pattern where a procedural history chain
crosses entry type. The mandatory connector phrase qualifier
("superseded by statute," "superseded by constitutional amendment")
encodes the target entry type as part of the edge, since it cannot be
inferred from a position in the chain alone. C16 also introduces the
witness role — a case cited not for its own holding but for its
acknowledgment of a cross-type edge — as a new structural position
that the schema has not previously needed to represent.