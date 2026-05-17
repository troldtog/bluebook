# Inter-Work Relationship Examples: R20 Bank
## Working draft — R20.1 through R20.6

Tracks citation patterns from R20 that involve a relationship between
two works, between a work and a containing structure, or between a
work and an access pathway. Cross-references to earlier banks are
noted where a pattern appears analogous, but each pattern is first
recorded on its own terms.

R20 is largely a rendering and transliteration rule set; most of its
instructions modify how existing entry types are cited rather than
introducing new relational structures. Patterns are recorded only
where genuine relational content is present. R20.6 (foreign and
non-English-language periodicals) adds no new relational patterns:
its abbreviation-expansion and country-parenthetical instructions
apply the conventions established in R20.2.3 and R20.1 to periodical
names, and the hereinafter form is a cross-cutting field on all entry
types.

---

## Pattern F20.1 — English-version parallel with original-location note

> UNESCO, Basic Texts of the 2003 Convention for the Safeguarding of
> the Intangible Cultural Heritage (2022),
> https://ich.unesco.org/doc/src/2003_Convention_Basic_Texts-_2022_version-EN.pdf
> [https://perma.cc/3HFV-G9M8].

Where a document is published in multiple languages and an English
version is authoritative or co-authoritative, the English version is
the citation target. A parenthetical noting where the original-language
version can be found is permitted. The original-language version is
not independently cited and requires no bib key.

No new edge type. Recorded because it confirms version-selection
priority (English preferred when co-authoritative) as a BIB datum,
not a relation.

---

## Pattern F20.2 — Translation as access accommodation (R20.2.5)

> Ley Federal de Derechos de Autor [LFDA], Diario Oficial de la
> Federación [DOF] 21-12-1963 (Mex.), translated in Copyright Laws
> and Treaties of the World 521 (UNESCO et al. eds., 1992).

The original is the primary citation target, cited in full. The
translated reprint is a parallel access record introduced by
"translated in," provided because the original is not widely
available to U.S. researchers.

**Comparison with Pattern B (R15–17 bank).** In Pattern B the
translated work is the citation target and the source is acknowledged
only by an original-date parenthetical with no bib key. Here the
direction is inverted: the original is always primary; the translation
is always the access accommodation. The "translated in" secondary
entity (Copyright Laws and Treaties of the World) has full independent
bib identity and could hold its own key — structurally Pattern H
territory — but the relationship semantics are access rather than
containment or derivation.

**Authority-mode observation.** The translation relation is doing
different things depending on the authority structure of the underlying
source, and those differences determine which end of the edge is the
citation target:

- *Single controlling variant* (laws, treaties, official instruments):
  one language version is authoritative; the translation is always
  access infrastructure regardless of how key-bearing it may be.
  F20.2 is this mode.
- *Functionally equivalent variants* (standard assumption for literary
  and philosophical works — faithful translation, language not
  load-bearing to the claim): the translation is a fully legitimate
  citation target in its own right. Pattern B is this mode.
- *Scholarship-sensitive variants* (original language is load-bearing
  for the specific claim being supported — e.g., Aristotle when a
  word's meaning in Greek is at issue): the original reasserts
  priority and the translation drops back toward the F20.2
  access-accommodation mode. This is an INVOKE condition, not a
  BIB datum: the same physical translation can be a Pattern B
  citation target for one footnote and a secondary access record
  for another within the same document.

The translation edge therefore has a default-target attribute
(which end is normally cited) that is source-type-dependent, and an
INVOKE override condition that can invert the default for literary
and philosophical sources but not for legal ones.

---

## Pattern K (extended) — Annotation on a case or code (R20.3.2(d), R20.5.2)

**Case annotation**

> Cour de cassation [Cass.] [Supreme Court for Judicial Matters]
> 1e civ., Dec. 14, 1982, Bull. civ. I, No. 360 note (Fr.)
> (note of Aynès).

**Code annotation**

> Code civil [C. civ.] [Civil Code] art. 1098 (64th ed. Petits
> Codes Dalloz 1965) (Fr.).

Pattern K (aboutness), first established in the R15–17 bank for book
reviews, is confirmed here for two additional contexts: civil law
case annotations and code annotations. The semantic structure is
identical across all three — this piece critically engages with that
primary source — but the annotation form has structural features that
distinguish it from the book review:

**Mandatory subject relation.** A book review can suppress the
"reviewing" parenthetical when the title makes the subject clear
(K2 in the R15–17 bank). An annotation cannot: its subject is
constitutive of its identity. An annotation without a named subject
is uncitable. The K relation is mandatory rather than variably
expressed for annotations.

**Physical embedding.** The Aynès annotation appears as part of the
case report; the Dalloz annotation is inside the annotated code
edition. The annotation and its subject share a publication vehicle.
This places annotations between Pattern G (containment) and Pattern K
(aboutness): the annotation is both *in* the host publication and
*about* the primary legal source. The rendering consequence — include
publisher/edition when citing the annotation; suppress when citing
the code itself — is determined by which relationship is being
expressed.

**Rendering trigger.** The instruction to give publisher/edition
"only when citing an annotation rather than the code itself" is a
rendering rule triggered by the presence of the K relation, not by
a property of the code entry. This confirms the K relation for
annotations must be a structured field, not inferred from context.

**K pattern confirmed across three contexts:**
- Book reviews (R16 bank)
- Civil law case annotations (R20.3.2(d))
- Code annotations (R20.5.2)

---

## Access record observations

**Civil law case source fallback hierarchy (R20.3.2(b)).**
Where civil law cases do not appear in official reporters, the
Bluebook specifies an explicit priority ordering for access records:
(1) official reporter; (2) jurisdiction-local journal or periodical;
(3) reprint per R1.6(a); (4) translation per R20.2.5. The access
record list is not unordered — it has a preference hierarchy. The
hierarchy is a property of the access record list as a whole; the
bibliographer selects the highest available tier. Recorded here
because it constrains the access record model: the list must be
capable of expressing which tier was selected and why a lower tier
was used.

**Canada Act jurisdiction split (R20.1).**
`Canada Act, 1982, c 11 (U.K.), reprinted in R.S.C. 1985, app II,
no 44 (Can.).` Two jurisdiction parentheticals appear — (U.K.) on
the enacting instrument, (Can.) on the reprint location — representing
different jurisdictions on the same citation. If jurisdiction is only
a field on the primary entry, this cannot be represented correctly.
Jurisdiction may need to be an attribute of individual access records,
not only of the primary entry. Awaits R12 for full treatment.

---

## Schema gap noted

No `@note` or annotation entry type exists in the current schema, and
none of the legal source entry types (`@case`, `@statute`,
`@constitution`, `@rule`, `@modelcode`, `@regulation`) carry a note
or annotation field. Annotations are currently either forced into
`@article` (losing the mandatory subject relation) or are not
representable. Recorded as a gap for the redesign: an annotation
entry needs at minimum a mandatory subject-entry relation field
pointing to the primary source being annotated. Tracked in the
schema observations document.

---

## Summary table

| Pattern | Direction | Citation target | Secondary entity | Secondary is a work? |
|---------|-----------|----------------|-----------------|---------------------|
| F20.1 — English version preferred | version selection | English version | original-language version | yes (no key needed) |
| F20.2 — Translation as access accommodation | access | original | translated reprint | yes (keyed; access semantics) |
| K (extended) — Case annotation | aboutness | annotation | annotated case | yes (keyed; mandatory) |
| K (extended) — Code annotation | aboutness + containment | annotation | annotated code | yes (keyed; mandatory) |

**F20.2 note — authority-mode dependent direction.** The translation
edge's default citation target is source-type-dependent. For legal
sources the original is always primary. For literary and philosophical
sources the translation may be the primary citation target (Pattern B),
with an INVOKE override available when the original language is
load-bearing for a specific claim.

**K extension note.** The K relation for annotations differs from
book reviews in two ways: (1) the subject relation is mandatory, not
variably expressed; (2) the annotation is physically embedded in its
host publication, placing it between Pattern G and Pattern K
structurally. The rendering trigger (include publisher/edition for
annotations; suppress for primary source) depends on which
relationship is active.