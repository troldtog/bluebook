# Inter-Work Relationship Examples: R13 Bank
## Working draft — R13.2 through R13.7 (Legislative Materials)

Tracks citation patterns from R13 that involve a relationship between
two works, between a legislative instrument and a containing or
locating structure, or between a legislative instrument and an access
pathway. Cross-references to earlier banks are noted where a pattern
appears analogous, but each pattern is first recorded on its own
terms.

R13's primary relational content is the parallel citation relation
between bills and legislative documents used as access aids (M1), the
K-type aboutness relation between hearings and their subject bills,
and the "reprinted in" relation confirmed across multiple new contexts
(M2, M3). Sections of R13 containing no inter-work relations are not
documented here.

---

## Pattern M1 — Parallel citation to legislative repository as
J-type access record (R13.2(a))

> [bill citation], [parallel citation to hearing, report, or
> Congressional Record].

A parallel citation to a published committee hearing (R13.3), a
legislative report (R13.4), or the Congressional Record (R13.5) may
be provided to assist the reader in locating the bill. The bill is
the primary citation target; the parallel citation is the access
pathway.

What distinguishes M1 from prior J-type patterns is that the access
pathway in M1a may be a separately citable legislative document
(hearing, report) that holds its own bib key under R13.3 or R13.4 —
unlike prior J patterns where the access pathway was a database, URL,
reporter, or physical repository with no independent citable identity.
This structural position — keyed secondary entity functioning as
access infrastructure — has one prior analogue: W10's emulation
relation in the R18 bank.

**M1 open question.** Whether M1 (hearing or report as access record
for a bill) is better modeled as J-type access infrastructure
subordinate to the bill entry, or as a directed peer relation between
two independently keyed entries with an access-aid edge attribute,
remains unresolved. No example in R13.2 or R13.3 shows the combined
bill + parallel hearing citation form; the rule permits it but does
not demonstrate it. The question deferred pending such an example.
R13.3 confirms that hearings are independently keyed, which is a
necessary condition for the peer-relation model but not sufficient to
choose it over J-type subordination.

**M1b — Congressional Record as access record for simple
resolutions (R13.2(b)):**

> S. Res. 218, 83d Cong., 100 Cong. Rec. 2972 (1954) (enacted).

The Congressional Record is the access pathway locating the enacted
simple resolution. The "(enacted)" parenthetical accompanies it
because the Record does not imply enactment.

**M1c — Statutes at Large as access record for concurrent
resolutions (R13.2(b)):**

> S. Con. Res. 97, 94th Cong., 90 Stat. 3024 (1976).

Stat. occupies the access record position for concurrent resolutions.
When Stat. is present, the enactment parenthetical is suppressed
because only enacted resolutions appear in Statutes at Large — the
access record carries enactment-status metadata that makes the flag
redundant. This is the same implicit-suppression phenomenon as C5's
reporter-implies-court-and-jurisdiction in the R10 bank.

**M1d — State session laws as access record for enacted state
resolutions (R13.2(c)):**

> H.R.J. Res. 1, 40th Leg., 2d Spec. Sess., 1974 Utah Laws 7.

State session laws occupy the same access record position for state
resolutions that Stat. occupies for federal concurrent resolutions.
No enactment parenthetical needed when session laws citation is
present, by the same implicit-suppression logic as M1c.

---

## Observation — Bill version parenthetical as within-entry datum
(R13.2(a))

> S. 593, 101st Cong. § 2 (as passed by Senate, May 31, 1989).

> S. 593, 101st Cong. § 2 (as reported by S. Comm. on the Judiciary,
> May 12, 1989).

Multiple versions of the same bill in the same Congress are
distinguished by a stage-and-date parenthetical. This is a
within-entry versioning datum captured by the schema's `BillVersion`
compound type. No inter-work relation.

---

## Observation — Enacted bill as INVOKE fork between L1 and M1
(R13.2(b))

R13.2(b) makes explicit a citation-form fork driven entirely by why
the enacted bill is being cited:

- Cited for operative legal content → statute; cite under R12 as
  `@statute` via the L1 codification relation.
- Cited to document legislative history → cite as unenacted bill
  under R13.2(a) as `@bill`.

The same physical document has two valid citation identities depending
on the purpose of the citation. The BIB record captures both (the
`@bill` entry and, once enacted, the `@statute` entry linked by L1);
which identity is cited is a pure INVOKE judgment about what
proposition is being supported. Stage 2 must know why the bill is
being cited to select the correct form.

---

## Observation — "(enacted)" status parenthetical as entry-level flag
(R13.2(b))

> S. Res. 141, 106th Cong. (1999) (enacted).

For simple and concurrent resolutions that do not become statutes,
the fact of enactment is noted by a status parenthetical when not
otherwise clear from context. This is a within-entry datum — a status
flag on the `@bill` entry — parallel to the `(repealed YEAR)`
parenthetical in N1a. No secondary entity, no relation.

---

## Observation — Bill reference in hearing title as K-type aboutness
(R13.3)

> Protection from Personal Intrusion Act and Privacy Protection Act
> of 1998: Hearing on H.R. 2448 and H.R. 3224 Before the H. Comm.
> on the Judiciary, 105th Cong. 56–57 (1998).

The bill numbers in the hearing title identify the bills the hearing
concerns. This is K-type aboutness — the hearing is about those bills
— expressed in K2 mode (title-embedded): the bill identifiers appear
as part of the title string rather than as a structured relation
field.

The stripped `@hearing.bills` field was encoding precisely this
relation. Its removal as a source relation was correct in that the
bills are not the hearing's location or access pathway — they are its
subject matter. But the relation is real and key-bearing: H.R. 2448
and H.R. 3224 are independently citable entries. The K-type aboutness
relation between a hearing and its subject bills is a structured field
candidate, not merely title prose.

A hearing may concern multiple bills simultaneously, as both examples
in R13.3(a) demonstrate. The relation is one-to-many: one hearing,
list of bill keys. The direction runs from the hearing to each bill,
parallel to the K relation's direction in book reviews.

**Gap noted:** The redesigned model needs a mechanism to express the
hearing-to-bills K-type relation as a structured list of keys.

---

## Observation — Statement parenthetical as locator refinement, not
container (R13.3)

> (statement of Richard Masur, President, Screen Actors Guild)

> (statement of Sen. Ben Nighthorse Campbell, Chairman, S. Comm. on
> Indian Affs.)

The statement parenthetical identifies whose testimony appears on the
cited pages. The page numbers are the primary locator; the statement
parenthetical is identification help for those pages rather than a
named container with its own independent identity.

The statement has no independent citation identity outside the hearing
and the page range that locates it. The speaker's name and role are
locator refinement content, not a secondary bib key. No inter-work
relation.

This is structurally distinct from Pattern I (named functional
section, R15–17 bank), where a section designation identifies a piece
whose author differs from the work's author and which requires a
connector phrase naming the host. A hearing statement has no such
connector phrase and is not independently citable — it is testimony
within a proceeding, not a piece within a collection.

---

## Pattern M2 — Report reprinted in U.S.C.C.A.N. (R13.4(a))

> S. Rep. No. 95-797, at 4 (1978), as reprinted in 1978 U.S.C.C.A.N.
> 9260, 9263.

The report is the primary citation target. U.S.C.C.A.N. is the
secondary entry, a named compilation hosting a verbatim reprint. The
"as reprinted in" connector signals verbatim reproduction, identical
to L3b (statute reprinted in code appendix, R12) and Pattern H
(reprinted piece, R15–17).

U.S.C.C.A.N. has appeared previously as a tier-1 access record for
statutes pending Stat. publication (L1c tier 1, R12.6), where it
occupied the J-type access infrastructure position. Here it occupies
the reprint host position. The same publication plays different
relational roles depending on what is being cited; the connector
phrase signals the distinction — no connector for J-type access
records, "as reprinted in" for reprint relations.

The two locators are independent: "at 4" locates within the report
itself; "9263" locates within U.S.C.C.A.N. Both the first page of
the reprint in the host (9260) and the pincite within the reprint
(9263) are edge-level datums, consistent with the first-page-as-edge-
datum observation from R19.

---

## Observation — Conference report parenthetical as within-entry
status flag (R13.4(a))

> H.R. Rep. No. 98-1037, at 3 (1984) (Conf. Rep.).

The "(Conf. Rep.)" parenthetical identifies the report type. This is
a within-entry datum — a flag on the `@report` entry — not a relation
to another work.

---

## Observation — Senate Executive and Treaty Documents as treaty
access record candidates (R13.4(a))

Senate Executive and Treaty Documents are the legislative vehicles
through which international agreements are transmitted to the Senate
for advice and consent. These document types will likely appear as
J-type access records on `@treaty` entries when R21 is reviewed —
the treaty is the citation target; the Senate document is where it
was published for legislative consideration. Flagged for alignment
with the R21 bank.

---

## Pattern M3 — Legislative material reprinted in separately bound
legislative history (R13.6)

**M3a — Report reprinted in legislative history compilation:**

> H.R. Rep. No. 80-245, at 6 (1947), reprinted in 1 NLRB,
> Legislative History of the Labor-Management Relations Act, 1947,
> at 292, 297 (1948).

The report is the primary citation target. The separately bound
legislative history compilation is the reprint host, cited under R15
as a book-like entry. The "reprinted in" connector signals verbatim
reproduction — the same connector and structural character as L3b,
M2, and Pattern H.

The first page in the host (292) and the pincite within the reprint
(297) are both edge-level datums, consistent with the
first-page-as-edge-datum observation from R19.

**M3b — Session law reprinted in legislative history compilation,
with simultaneous L1 codification pointer:**

> Internal Revenue Amendments, Pub. L. No. 87-834, § 15(a), 76 Stat.
> 960, 1041–42 (1962) (codified at I.R.C. § 1248(a)), reprinted in
> Joint Comm. on Internal Revenue Tax'n, 90th Cong., Legislative
> History of the Internal Revenue Code of 1954, at 473–74 (1967).

The session law is the primary citation target carrying two
simultaneous outgoing relations: an L1a codification pointer
("codified at I.R.C. § 1248(a)") and an M3-type reprint relation
("reprinted in" the Joint Committee compilation). Both attach to the
same primary entry independently and are composable — the L1 edge and
the M3 edge coexist without interaction.

This is the clearest confirmation that multiple outgoing relations
from a single primary entry are additive and independent. The
codification pointer is an INVOKE-conditional BIB datum; the reprint
relation is an access-aid parallel citation. Neither forecloses the
other.

The host compilation is cited with an institutional author and a
Congress number — the same structure as `@committeeprint`. The rule's
instruction to cite separately bound legislative histories "according
to rule 15" means the host entry type is `@book` or `@committeeprint`
depending on the compilation's own character.

---

## Observation — "Reprinted in" connector confirmed across five
contexts (R13.6)

M3 is the fifth confirmed context for the "reprinted in" connector:
Pattern H (piece reprinted in anthology, R15–17), L3b (statute
reprinted in code appendix, R12), M2 (report reprinted in
U.S.C.C.A.N., R13.4), M3a (report reprinted in legislative history
compilation), and M3b (session law reprinted in legislative history
compilation). In all five contexts: verbatim reproduction, primary
entry is authoritative source, host is independently keyed, locators
at each end of the edge are independent. The connector is a stable
typed vocabulary item across entry types.

---

## Observation — J1 database access confirmed for legislative
materials; connector phrase as distinguishing marker (R13.7)

R13.7(a) confirms J1 (named repository + document-specific
identifier) access records for bills, reports, and debates. Two
observations:

The bill database example carries no connector phrase — the database
identifier follows the primary citation as a bare parallel. This
distinguishes J1 access records from M2's "as reprinted in" reprint
relation. The connector phrase continues to be the reliable marker
distinguishing access infrastructure from reprint relations.

The report example carries both an M2 reprint relation ("reprinted in
1971 U.S.C.C.A.N. 1017") and a J1 database identifier ("1971 WL
11312") simultaneously — two outgoing access-pathway records on the
same primary entry, consistent with the additive-independent-edges
observation from M3b.

R13.7(b) confirms J2/J4 (URL + on-file custodian) for legislative
materials with the same preference-for-print rule as W4 (R18 bank).

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| M1 — Parallel citation to legislative repository | access (open) | bill | hearing / report / Cong. Rec. | yes (independently keyed); peer vs. J-type unresolved |
| M1b — Cong. Rec. as access record | access | simple resolution | Congressional Record | yes (effectively keyed; J-type) |
| M1c — Stat. as access record for resolutions | access | concurrent resolution | Statutes at Large | yes (effectively keyed; implies enactment) |
| M1d — State session laws as access record | access | state resolution | state session laws | yes (effectively keyed; J-type) |
| K (hearing) — Hearing about bills | aboutness | hearing | subject bills | yes (independently keyed; K-type; one-to-many) |
| M2 — Report reprinted in U.S.C.C.A.N. | directed reprint | report | U.S.C.C.A.N. | yes (keyed; verbatim reprint host) |
| M3a — Report reprinted in legislative history | directed reprint | report | legislative history compilation | yes (keyed; verbatim reprint host) |
| M3b — Session law reprinted, with L1 | directed reprint + L1 | session law | compilation + code location | yes (keyed; two simultaneous independent outgoing edges) |

**M1 status.** Hearing citation form confirmed as independently keyed;
peer-relation vs. J-type subordination unresolved pending an example
of the combined parallel citation form.

**M1c/M1d note — access record implying status.** When Stat. or state
session laws appear as the access record, the enactment status
parenthetical is suppressed because the publication's selectivity
carries that information implicitly. Parallel to C5's
reporter-implies-court-and-jurisdiction suppression.

**INVOKE fork note.** The enacted-bill INVOKE fork is a Stage 2
decision point: the same `@bill` entry and its linked `@statute`
entry via L1 are both in the BIB record; which is cited depends on
whether the proposition being supported is operative legal content or
legislative history.

**K (hearing) gap note.** The stripped `@hearing.bills` field encoded
a K-type aboutness relation to a list of bill keys. The redesigned
model needs a structured one-to-many hearing-to-bills relation field.

**M2/M3 note — U.S.C.C.A.N. dual role.** U.S.C.C.A.N. appears as
J-type access infrastructure for statutes (L1c tier 1) and as a
verbatim reprint host for legislative reports (M2). The connector
phrase is the reliable distinguishing marker: no connector for
J-type; "as reprinted in" for reprint relations.

**M3b note — additive independent outgoing edges.** A single primary
entry can carry both an L1 codification pointer and an M3 reprint
relation simultaneously. The two edges are independent and composable.
Confirmed as a general property of the model.

**"Reprinted in" convergence note.** Five confirmed contexts across
four rule sections use the same connector with identical structural
character: verbatim reproduction, authoritative primary, keyed host,
independent locators at each end. The connector is entry-type-agnostic
and stable across all confirmed uses.
