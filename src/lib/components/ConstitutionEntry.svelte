<!--
  ConstitutionEntry.svelte
  Entry-type form for `@constitution` (R11).

  Owns all COND logic for this entry type:
    • adoption_year — shown and required when in_force = false
    • archival_method — shown and required when url is populated
    • nongovernmental — modifies jurisdiction abbreviation behaviour (T6 vs T10)

  Cross-cutting fields surfaced here (abbreviated first pass):
    hereinafter, language, name_translation, tribal_citation,
    url + archival_method, org_doc_symbol, org_sales_number

  Cross-cutting fields deferred (need their own atoms or list wrappers):
    accessed_via, reported_by, related_authority, database_citations, archival

  INVOKE fields are omitted entirely per project convention.

  Props
  ─────
  entry   ConstitutionEntry  bindable — parent should use bind:entry
-->
<script lang="ts">
  import type { ConstitutionEntry } from '$lib/types';
  import DateField from '$lib/components/atoms/DateField.svelte';
  import ProvisionHistoryList from '$lib/components/atoms/ProvisionHistoryList.svelte';
  import ConstitutionDatabaseSourceField from '$lib/components/atoms/ConstitutionDatabaseSourceField.svelte';

  interface Props {
    entry: ConstitutionEntry;
  }

  let { entry = $bindable<ConstitutionEntry>() }: Props = $props();

  // COND: adoption_year mandatory when in_force = false
  let requiresAdoptionYear = $derived(!entry.in_force);

  // COND: archival_method mandatory when url is populated
  let requiresArchivalMethod = $derived(!!entry.url?.trim());
</script>

<div class="constitution-entry space-y-0 divide-y divide-surface-300/40">

  <!-- ── Entry type badge ─────────────────────────────────────────────── -->
  <header class="pb-4 flex items-center gap-2.5">
    <span class="chip variant-filled-tertiary font-mono text-xs px-2 py-0.5">@constitution</span>
    <span class="text-xs text-surface-400 font-medium tracking-wide">R11</span>
  </header>

  <!-- ── Identity ─────────────────────────────────────────────────────── -->
  <section class="py-5 space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-widest text-surface-400">Identity</h3>

    <!-- jurisdiction — MANDATORY -->
    <label class="label text-sm">
      <span class="font-medium">
        Jurisdiction
        <span class="text-error-500" aria-hidden="true">*</span>
      </span>
      <input
        class="input"
        type="text"
        placeholder="U.S. · Germany · Pueblo de San Ildefonso"
        aria-required="true"
        bind:value={entry.jurisdiction}
      />
      <p class="text-xs text-surface-400 mt-1">
        Abbreviated per T10 (governmental) or T6 (nongovernmental).
        Full name for tribal nations — never abbreviated.
      </p>
    </label>

    <!-- nongovernmental — OPTIONAL; changes abbreviation table used -->
    <label class="flex items-start gap-2.5 cursor-pointer select-none text-sm">
      <input
        class="checkbox mt-0.5"
        type="checkbox"
        bind:checked={entry.nongovernmental}
      />
      <span>
        Nongovernmental
        <span class="text-surface-400 font-normal">— use T6 abbreviation instead of T10</span>
      </span>
    </label>
  </section>

  <!-- ── Status ───────────────────────────────────────────────────────── -->
  <section class="py-5 space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-widest text-surface-400">Status</h3>

    <!-- in_force — MANDATORY -->
    <label class="flex items-start gap-2.5 cursor-pointer select-none text-sm">
      <input
        class="checkbox mt-0.5"
        type="checkbox"
        bind:checked={entry.in_force}
      />
      <span class="font-medium">Currently in force</span>
    </label>

    <!-- adoption_year — COND: mandatory when !in_force -->
    {#if requiresAdoptionYear}
      <div class="pl-5 border-l-2 border-warning-500/40 space-y-1">
        <DateField
          label="Adoption year"
          required
          hint="Year this constitution was adopted; required when no longer in force."
          bind:value={entry.adoption_year}
        />
      </div>
    {/if}

    <!-- provision_year — OPTIONAL -->
    <DateField label="Provision year" bind:value={entry.provision_year} />
  </section>

  <!-- ── Database source ──────────────────────────────────────────────── -->
  <section class="py-5">
    <h3 class="text-xs font-semibold uppercase tracking-widest text-surface-400 mb-4">
      Database source
    </h3>
    <ConstitutionDatabaseSourceField bind:value={entry.database_source} />
  </section>

  <!-- ── Provision histories ──────────────────────────────────────────── -->
  <section class="py-5">
    <ProvisionHistoryList
      label="Provision histories"
      bind:value={entry.provision_histories}
    />
  </section>

  <!-- ── Cross-cutting fields ─────────────────────────────────────────── -->
  <section class="py-5 space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-widest text-surface-400">Cross-cutting</h3>

    <label class="label text-sm">
      <span>Hereinafter</span>
      <input
        class="input text-sm"
        type="text"
        placeholder="short form for subsequent citations"
        bind:value={entry.hereinafter}
      />
    </label>

    <label class="label text-sm">
      <span>Language <span class="text-surface-400 font-normal">(ISO 639-1)</span></span>
      <input
        class="input font-mono text-sm"
        type="text"
        placeholder="de · fr · zh · ko"
        bind:value={entry.language}
      />
      <p class="text-xs text-surface-400 mt-1">
        Drives first-use [abbreviation] expansion (R20.2.3) and T2 rendering overrides.
        Omit for English sources.
      </p>
    </label>

    <label class="label text-sm">
      <span>Name translation</span>
      <input
        class="input text-sm"
        type="text"
        placeholder="English translation of non-English title"
        bind:value={entry.name_translation}
      />
      <p class="text-xs text-surface-400 mt-1">
        Rendered in brackets after primary name per R20.2.2.
        Proper nouns are transliterated, not translated (R20.2.4(b)).
      </p>
    </label>

    <label class="label text-sm">
      <span>Tribal citation</span>
      <input
        class="input text-sm"
        type="text"
        placeholder="Tribal Nation's own citation format for this source"
        bind:value={entry.tribal_citation}
      />
      <p class="text-xs text-surface-400 mt-1">
        When populated, renders as primary citation; Bluebook form follows in square brackets (R22.2).
      </p>
    </label>

    <!-- URL + conditional archival_method -->
    <label class="label text-sm">
      <span>URL</span>
      <input
        class="input font-mono text-sm"
        type="text"
        placeholder="https://"
        bind:value={entry.url}
      />
    </label>

    {#if requiresArchivalMethod}
      <label class="label text-sm pl-4 border-l-2 border-surface-300/60">
        <span>
          Archival method
          <span class="text-error-500" aria-hidden="true">*</span>
          <span class="text-surface-400 font-normal">— required when URL is populated</span>
        </span>
        <select class="select text-sm" bind:value={entry.archival_method}>
          <option value={undefined} disabled selected>Select method…</option>
          <option value="tool">tool — archive URL appended in brackets</option>
          <option value="on_file">on_file — saved copy location parenthetical</option>
        </select>
      </label>
    {/if}

    <label class="label text-sm">
      <span>Org. document symbol</span>
      <input
        class="input font-mono text-sm"
        type="text"
        placeholder="A/56/PV.1 · WT/DS152/R"
        bind:value={entry.org_doc_symbol}
      />
      <p class="text-xs text-surface-400 mt-1">
        Official symbol issued by an international organization.
        Renderer derives the "U.N. Doc." / "WTO Doc." prefix from entry context.
      </p>
    </label>

    <label class="label text-sm">
      <span>Org. sales number</span>
      <input
        class="input font-mono text-sm"
        type="text"
        placeholder="E.80.XVI.3"
        bind:value={entry.org_sales_number}
      />
    </label>

    <!-- Deferred cross-cutting atoms — placeholder notes for next session -->
    <div class="text-xs text-surface-400 italic space-y-0.5 pt-2 border-t border-surface-300/30">
      <p>⟶ accessed_via — needs AccessedViaList atom</p>
      <p>⟶ reported_by — needs ReportedByList atom</p>
      <p>⟶ related_authority — needs RelatedAuthorityList atom</p>
      <p>⟶ database_citations — needs DatabaseCitationList atom</p>
      <p>⟶ archival — needs ArchivalLocationField atom</p>
    </div>
  </section>

</div>
