# Inter-Work Relationship Examples: R11 Bank
## Working draft — R11 (Constitutions, pp. 124–25)

Tracks citation patterns from R11 that involve a relationship between
two works, between a constitutional provision and a modifying
instrument, or between a constitution and an access pathway.
Cross-references to earlier banks are noted where a pattern appears
analogous, but each pattern is first recorded on its own terms.

R11 is structurally sparse — constitutional citations are mostly
single-entry with locator-level pincites — but two genuine inter-work
relations appear: the repeal relation and the amendment relation. Both
have a two-form structure (parenthetical vs. full citation) that is a
direct analogue of patterns already established in the R10 bank. A
third pattern, electronic database access, applies J-type
infrastructure with constitution-specific rendering variations. These
are documented below; sections of R11 containing no inter-work
relations are not documented here.

---

## Pattern N1/N2 — Repeal and amendment as provision-to-provision directed relations

**N1a/N2a — Parenthetical flag, secondary not cited**

> U.S. Const. amend. XVIII (repealed 1933).

> U.S. Const. art. I, § 3, cl. 1 (amended 1913).

The modified or voided provision is the primary citation target. The
subsequent legal act is acknowledged by a status parenthetical
carrying only the year. No secondary entry is cited, no secondary key
is assigned. The repealing or amending instrument is entirely
suppressed.

**N1b/N2b — Full citation of repealing or amending provision**

> U.S. Const. amend. XVIII, repealed by, U.S. Const. amend. XXI.

> U.S. Const. art. I, § 3, cl. 1, amended by, U.S. Const. amend. XVII.

Both the primary provision and the modifying or repealing provision
are fully cited. In both examples the secondary provision has full
independent constitutional-provision identity — it is another
provision of the same document type, not access infrastructure and
not a different entry type. The connector phrase ("repealed by,"
"amended by") is the typed edge marker between them.

**Notes.** N1a/N2a and N1b/N2b are BIB-judgment alternatives of
equal standing: the rule states "either indicate parenthetically the
fact and year... or cite the [modifying] provision in full." Neither
form is the default; the bibliographer selects between suppressed
acknowledgment and full directed citation based on whether the
modifying instrument's own identity is bibliographically relevant.
This is structurally unlike C12's cert-denial suppression rule, where
one form is the default and the other the exception condition.

N1a/N2a maps to the K3 (type-label-only) mode from the R15–17 bank:
the relation is present and semantically real, but the secondary
entity is not structured. N1b/N2b is the constitutional analogue of
C16 (superseded by non-case) from the R10 bank, with two differences:
(1) here the modifying instrument is the same entry type as the
primary (constitution → constitution), whereas C16 crosses entry
types (case → statute or constitutional amendment); (2) C16's
"recognizing case" witness structure has no equivalent here — the
modification citation stands alone.

The structural form is shared; the semantic types are distinct.
"Repealed by" means the provision is voided by an explicit legal act.
"Amended by" means the provision is modified without being voided —
it remains in force, but its text has changed. This distinction has
practical consequence for citation: a repealed provision is cited
with the "repealed" parenthetical while an amended provision is cited
with the "amended" parenthetical, and the reader's interpretation of
the cited text differs depending on which type of subsequent history
is disclosed. Both "repealed by" and "amended by" must therefore be
treated as named typed edge types — not free-text connector strings —
for the same reason as the C12 "overruled by" / "abrogated by"
distinction. The schema must represent both to preserve the legal
distinction.

---

## Cross-cutting observation — Provision locator as edge anchor

The amendment and repeal relations in N1/N2 attach to specific
provisions (art. I, § 3, cl. 1), not to the whole constitution. The
locator that identifies the primary cited provision is simultaneously
the anchor for the N1/N2 edge: the edge does not run from the
constitution as a whole to the repealing or amending provision, but
from a specific provision within the constitution to a specific
provision in the amending or repealing instrument.

This has the same structure as the first-page-as-edge-datum
observation from the R19 bank and the C5 annotation about
reporter-as-implicit-court-carrier from R10: the locator on the
primary entry carries edge-relevant meaning beyond its role as a
positional address within a document. The provision locator is both
the cite-time pincite to the primary entry and the identity datum
that specifies which provision is the edge's source node.

The implication for the redesigned model: an N1 or N2 edge must carry
the source provision locator as part of its specification, not merely
attach to the `@constitution` entry at the document level. Whether
this is expressed by anchoring the edge to a locator field or by
treating provisions as sub-entry objects is an open question for the
redesign stage.

---

## Pattern N3 — Electronic database access for constitutions

> Wash. Const. art. I, § 2 (West, Westlaw through Nov. 2024 amendments).

> P.R. Const. art. II, § 1 (LexisNexis, LEXIS through June 2024).

The constitution is the citation target. The database is the access
pathway. The access parenthetical carries three subfields in fixed
order: (1) publisher/editor/compiler name when not a federal or state
official, (2) database name, (3) currentness information as provided
by the database itself.

This is J1-type access infrastructure — named repository with
database-specific metadata — applied to constitutional citations. No
new relation type is introduced. What is constitution-specific is the
conditional suppression of the publisher name: when the constitution
is "published, edited, or compiled by or under the supervision of,
federal or state officials," the publisher subfield is suppressed
entirely. The database name and currentness remain; only the
attribution is affected.

**Comparison to J2 from R15–17 bank.** The update-date parenthetical
on J2 citations ("Westlaw (database updated May 2014)") records when
the database was last updated as a general datum. Here the currentness
notation is provision-specific: "through Nov. 2024 amendments" means
the database reflects all amendments to this constitution through that
date. The currentness datum is more legally precise than a generic
update timestamp — it is an assertion about the completeness of the
specific legal text, not merely a database maintenance record.

**Notes.** The stripped `database_source` field on `@constitution`
was a source relation field. These examples confirm the underlying
datum is access infrastructure rather than a source relation: it
describes how and from where the constitution was retrieved, not a
second independently citable work. The field's restoration should be
as a J-type access record field, not as a source relation pointer to
a secondary key-bearing entry.

The conditional suppression rule (suppress publisher when
government-supervised) is a rendering rule on a populated-vs.-absent
field, not a schema field requiring a `supervised_by_official: bool`
flag. The bibliographer's judgment about whether the publication meets
the threshold determines whether the publisher subfield is populated;
the renderer emits whatever is present. A missing publisher subfield
is a valid and meaningful state, not a schema gap.

---

## Observation — Superseded constitution as temporal self-contained entry

> Articles of Confederation of 1781, art. IX, para. 1.

> Ark. Const. of 1868, art. III, § 2 (1873).

A wholly superseded or defunct constitution is cited by its year of
adoption as part of the short title. The schema's `in_force: bool`
and `adoption_year: Date` fields capture this at the entry level.

The Arkansas example surfaces a two-date problem: the constitution
was adopted in 1868, but the specific provision cited was adopted in
1873. The provision adoption year differs from the constitution
adoption year, and both are required. The existing
`provision_year: Date OPTIONAL` field captures the provision-level
date. No inter-work relation is introduced — both dates are properties
of the single `@constitution` entry. This is noted here because the
provision-year datum, like the provision locator in the N1/N2
observation, is granular at the provision level rather than the
document level, and the two will interact when the N1/N2 edge anchor
question is resolved.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| N1a/N2a — Repeal/amendment, parenthetical | status flag | primary provision | — | yes (suppressed; year only) |
| N1b/N2b — Repeal/amendment, full citation | directed | primary provision | repealing/amending provision | yes (keyed; same entry type) |
| N3 — Database access | J-type access | constitution | database | no (infrastructure) |

**N1/N2 note — typed connector vocabulary.** "Repealed by" and
"amended by" are distinct typed edge types, not free-text connector
strings. The legal distinction between voiding and modifying a
provision must be preserved in the schema, parallel to the "overruled
by" / "abrogated by" distinction in C12. Both forms (N1a/N2a
parenthetical and N1b/N2b full citation) are BIB-judgment
alternatives of equal standing; neither is a default with the other
as an exception.

**N1/N2 note — same-type directed edge.** Unlike C16, where the
superseding instrument crosses entry types (case → statute or
constitutional amendment), the N1/N2 edges run between two
constitutional provisions of the same entry type. The secondary in
N1b/N2b is another `@constitution` provision, not a statute or case.

**Provision locator note.** The N1/N2 edges anchor at the provision
level, not the document level. The source node of the edge is a
specific provision (art. I, § 3, cl. 1), not the whole constitution.
How to express provision-level edge anchoring — whether via a locator
field on the edge or by treating provisions as sub-entry objects —
is an open question for the redesign stage.

**N3 note — conditional publisher suppression.** The database access
parenthetical conditionally suppresses the publisher subfield when
the constitution is compiled under government supervision. This is a
rendering rule on a populated-vs.-absent field, not a schema flag.
The currentness subfield in N3 is legally more precise than the
generic update timestamps in J2: it is an assertion about the
completeness of the legal text through a specific date of amendments,
not merely a database maintenance timestamp.