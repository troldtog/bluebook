# Inter-Work Relationship Examples: R22 Bank
## Working draft — R22.1 through R22.2.5

Tracks citation patterns from R22 that involve a relationship between
two works, between a work and a containing structure, or between a
work and an access pathway. Cross-references to earlier banks are
noted where a pattern appears analogous, but each pattern is first
recorded on its own terms.

R22 introduces no new relation types. All tribal materials map onto
existing entry types with tribal-specific renderer notes. The one
structural observation worth recording — the dual-citation-system
pattern in R22.1 — is stronger than any parallel citation form
confirmed elsewhere in the bank and is noted below. Sections reviewed
and found to contain only rendering rule modifications to existing
patterns are not documented here.

---

## Pattern TC1 — Dual-citation-system parallel (R22.1)

> Section 1, SNI Constitution of 1848 (amended 1993), [Const. of the
> Seneca Nation of Indians of 1848, § 1, (amended 1993)].

When a Tribal Nation has an established citation format, that format
is used as the primary citation and a parallel Bluebook citation is
provided in square brackets.

This is structurally distinct from all parallel citation forms
confirmed elsewhere in the bank. In every prior parallel citation —
reporter parallels (C5), service parallels (S3), session law plus
code (L1), U.N. document symbol plus U.N.T.S. — the two citations
are two access records or two locator schemes pointing to the same
work via different publication vehicles or identifier systems within
a single citation system. One or both ends may be preferred; one may
be prospective; they may carry different textual authority; but they
are always expressions of the same citation system applied to
different access records.

The tribal citation structure is different in kind. The tribal format
and the Bluebook format are two complete, parallel, authoritative
citation forms for the same primary source, each expressing the
work's full identity according to a distinct legal citation system.
Neither is an access record for the other. The tribal format is
designated primary by the Tribal Nation's own authority; the Bluebook
parallel is provided as a cross-system navigation aid for readers
unfamiliar with the tribal format.

This is stronger than any parallel locator pair or parallel access
record confirmed elsewhere in the bank: two complete citation-system
expressions of the same source, with priority determined by the
source's own legal system rather than by publication preference
ordering.

The `tribal_citation` cross-cutting field in the schema was designed
for this: when populated, it renders as the primary citation with the
Bluebook form in square brackets following. The SNI example confirms
the field's design is correct.

---

## Confirmations of existing patterns

**N1/N2 — Amendment and repeal confirmed for tribal constitutions and
codes (R22.2.1(b), R22.2.2(c), R22.2.2(d)).**
The same two-form BIB-judgment alternative (parenthetical year vs.
full citation of modifying instrument) from R11 and R12 applies
without modification. The "amended by" and "repealed by" connector
phrases are the same typed edge vocabulary. Multiple simultaneous
repealing instruments (Waganakising Odawak example) are joined as
parallel targets, consistent with the C12 branching structure from
R10.

**L1 INVOKE fork — resolution enacting a code (R22.2.3(b)).**
The "(enacting...)" parenthetical is K3-mode aboutness — the enacted
code named in a parenthetical without a structured key. The same
INVOKE fork as R13's M13: whether to cite the resolution for its
legislative-history character or the enacted code for its operative
content is a cite-time judgment. No new structure.

**C5 access record with inverted preference ordering (R22.2.4).**
Tribal court decisions use URL as the primary access record with
reporter citation as optional parallel — the opposite of the T1
preference ordering for federal and state cases. Docket number is
suppressed when a reporter citation is present. Both notes already
in the schema's tribal case renderer documentation.

**C12 subsequent history confirmed for tribal cases (R22.2.4(d)).**
The Port Gamble chain (aff'd, with appellate reporter citation and
URL) is standard C12 topology. No structural difference from domestic
subsequent history chains.

**R21.4 for tribal treaties (R22.2.5).**
No modification to the treaty citation form. `tribal_citation`
cross-cutting field available when the Tribal Nation has its own
format.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| TC1 — Dual-citation-system parallel | co-primary (system-designated) | tribal-format citation | Bluebook-format citation | yes (same work; two citation systems) |

**TC1 note.** All other parallel citation forms in the bank express
two access records or two locators within a single citation system.
TC1 expresses two complete citation-system expressions of the same
source. Priority is determined by the Tribal Nation's own legal
authority, not by a publication preference hierarchy. This is the
only confirmed pattern where citation-system authority, rather than
publication preference, governs which form is primary.