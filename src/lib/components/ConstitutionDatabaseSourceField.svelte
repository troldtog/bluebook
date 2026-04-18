<!--
  ConstitutionDatabaseSourceField.svelte
  Editor for `ConstitutionDatabaseSource` (R11-only compound).
  Manages its own enabled/disabled toggle so the parent entry form
  can simply bind:value={entry.database_source} — no separate
  `enabled` prop is needed.

  When the toggle is turned off, value is set to undefined.
  When turned on, value is initialised with empty mandatory strings.

  Props
  ─────
  value   ConstitutionDatabaseSource | undefined  bindable
-->
<script lang="ts">
  import type { ConstitutionDatabaseSource } from '$lib/types';

  interface Props {
    value?: ConstitutionDatabaseSource;
  }

  let { value = $bindable<ConstitutionDatabaseSource | undefined>() }: Props = $props();

  let enabled = $state(!!value);

  function toggle() {
    enabled = !enabled;
    value = enabled ? { database_name: '', database_currency: '' } : undefined;
  }
</script>

<div class="db-source-field space-y-3">
  <!-- Toggle row -->
  <label class="flex items-center gap-2 cursor-pointer select-none">
    <input
      class="checkbox"
      type="checkbox"
      checked={enabled}
      onchange={toggle}
    />
    <span class="text-sm font-medium">Database source</span>
  </label>

  {#if enabled && value}
    <div class="pl-5 border-l-2 border-surface-300/60 space-y-3 text-sm">
      <!-- database_name — MANDATORY -->
      <label class="label">
        <span>Database name <span class="text-error-500" aria-hidden="true">*</span></span>
        <input
          class="input text-sm"
          type="text"
          placeholder="HeinOnline"
          aria-required="true"
          bind:value={value.database_name}
        />
      </label>

      <!-- database_currency — MANDATORY -->
      <label class="label">
        <span>
          Database currency
          <span class="text-error-500" aria-hidden="true">*</span>
          <span class="font-normal text-surface-400">(through date or supplement)</span>
        </span>
        <input
          class="input text-sm"
          type="text"
          placeholder="through 2024 Supp."
          aria-required="true"
          bind:value={value.database_currency}
        />
      </label>

      <!-- publisher — OPTIONAL -->
      <label class="label">
        <span>Publisher <span class="text-surface-400 font-normal">(optional)</span></span>
        <input
          class="input text-sm"
          type="text"
          placeholder="William S. Hein &amp; Co."
          bind:value={value.publisher}
        />
      </label>
    </div>
  {/if}
</div>
