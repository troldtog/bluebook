<!--
  DateField.svelte
  Atom for the core_types.ts `Date` struct (value + optional timestamp).

  Props
  ─────
  value          BibDate | undefined  bindable; the full Date struct
  label          string               visible field label
  required       boolean              appends * and aria-required
  showTimestamp  boolean              reveal the HH:MM TZ input; mandatory
                                      for listserv / social media sources —
                                      callers set this; DateField never
                                      infers it
  hint           string               optional help text below the inputs;
                                      overrides the default ISO 8601 hint
  disabled       boolean
-->
<script lang="ts">
  import type { Date as BibDate } from '$lib/types';

  interface Props {
    id: string
    value?: BibDate;
    label?: string;
    required?: boolean;
    showTimestamp?: boolean;
    hint?: string;
    disabled?: boolean;
  }

  let {
    id = `date-${Math.random().toString(36).slice(2, 7)}`,
    value = $bindable<BibDate | undefined>(),
    label,
    required = false,
    showTimestamp = false,
    hint,
    disabled = false,
  }: Props = $props();

  // Mirror the bound struct into local strings so inputs stay controlled.
  let dateStr = $state(value?.value ?? '');
  let tsStr   = $state(value?.timestamp ?? '');

  // Keep local mirrors in sync when the parent replaces value externally.
  $effect(() => {
    dateStr = value?.value ?? '';
    tsStr   = value?.timestamp ?? '';
  });

  function emit() {
    const trimmed = dateStr.trim();
    value = trimmed
      ? { value: trimmed, timestamp: tsStr.trim() || undefined }
      : undefined;
  }

  const defaultHint = showTimestamp
    ? 'ISO 8601 date · 24-hour time with TZ (e.g. 14:32 EST)'
    : 'ISO 8601 — YYYY, YYYY-MM, or YYYY-MM-DD';
</script>

<div class="date-field space-y-1">
  {#if label}
    <label class="label" for={id}>
      <span class="text-sm font-medium">
        {label}{#if required}<span class="text-error-500 ml-0.5" aria-hidden="true">*</span>{/if}
      </span>
    </label>
  {/if}

  <div class="flex gap-2">
    <input
      {id}
      class="input font-mono text-sm flex-1"
      type="text"
      placeholder="YYYY"
      aria-label={label ?? 'Date'}
      aria-required={required}
      {disabled}
      bind:value={dateStr}
      oninput={emit}
    />
    {#if showTimestamp}
      <input
        class="input font-mono text-sm w-36"
        type="text"
        placeholder="HH:MM TZ"
        aria-label="Timestamp"
        aria-required={required}
        {disabled}
        bind:value={tsStr}
        oninput={emit}
      />
    {/if}
  </div>

  <p class="text-xs text-surface-400">{hint ?? defaultHint}</p>
</div>
