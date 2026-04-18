<!--
  ProvisionHistoryField.svelte
  Atom for one `ProvisionHistory` (alias: `SectionHistory`) entry.

  Props
  ─────
  value     ProvisionHistory  bindable
  index     number            display index (0-based); optional
  onremove  () => void        callback to remove this entry from the list
-->
<script lang="ts">
  import type { ProvisionHistory } from '$lib/types';

  interface Props {
    value: ProvisionHistory;
    index?: number;
    onremove?: () => void;
  }

  let { value = $bindable<ProvisionHistory>(), index, onremove }: Props = $props();

  // RelatedAuthority is a future atom; we surface connector + bib_key here
  // as plain inputs and note that RelatedAuthorityField will replace this
  // when that atom is built.
  let showRelated = $state(!!value.related_authority);

  function toggleRelated() {
    showRelated = !showRelated;
    value = showRelated
      ? { ...value, related_authority: { connector: '', authority: '' } }
      : { ...value, related_authority: undefined };
  }
</script>

<div class="card variant-ghost-surface p-3 space-y-3 text-sm">
  <!-- Row header -->
  <div class="flex items-center justify-between">
    <span class="text-xs font-semibold uppercase tracking-widest text-surface-400">
      {index !== undefined ? `Provision ${index + 1}` : 'Provision'}
    </span>
    {#if onremove}
      <button
        class="btn btn-icon btn-sm variant-ghost-error"
        type="button"
        aria-label="Remove this provision history"
        onclick={onremove}
      >
        ✕
      </button>
    {/if}
  </div>

  <!-- Locator — MANDATORY -->
  <label class="label">
    <span>Locator <span class="text-error-500" aria-hidden="true">*</span></span>
    <input
      class="input font-mono text-sm"
      type="text"
      placeholder="art. I, § 3 · amend. XIV · art. 79"
      aria-required="true"
      bind:value={value.locator}
    />
  </label>

  <!-- Repeal / amendment years -->
  <div class="grid grid-cols-2 gap-3">
    <label class="label">
      <span>Repeal year</span>
      <input
        class="input font-mono text-sm"
        type="text"
        placeholder="1919"
        bind:value={value.repeal_year}
      />
    </label>
    <label class="label">
      <span>Amendment year</span>
      <input
        class="input font-mono text-sm"
        type="text"
        placeholder="1933"
        bind:value={value.amendment_year}
      />
    </label>
  </div>

  <!-- RelatedAuthority (inline stub — replace with RelatedAuthorityField atom) -->
  <div>
    <button
      class="btn btn-sm variant-ghost-surface"
      type="button"
      onclick={toggleRelated}
    >
      {showRelated ? '− Remove related authority' : '+ Add related authority'}
    </button>

    {#if showRelated && value.related_authority}
      <div class="mt-2 pl-3 border-l-2 border-surface-300/60 space-y-2">
        <p class="text-xs text-surface-400 italic">
          Stub — replace with &lt;RelatedAuthorityField&gt; when that atom is built.
        </p>
        <label class="label">
          <span>Connector</span>
          <input
            class="input text-sm"
            type="text"
            placeholder='e.g. "amended by", "repealed by", "superseded by statute"'
            bind:value={value.related_authority.connector}
          />
        </label>
        <label class="label">
          <span>Authority <span class="font-mono text-surface-400">(bib key)</span></span>
          <input
            class="input font-mono text-sm"
            type="text"
            placeholder="cite-key"
            bind:value={value.related_authority.authority}
          />
        </label>
      </div>
    {/if}
  </div>
</div>
