<!--
  DateField.svelte

  Progressive-precision date editor. All parsing, assembly, and validation
  logic lives in DateViewModel — this component is pure presentation.

  Props
  ─────
  model     DateViewModel   the reactive view-model; caller owns creation
                            and serialization (model.toBibEntry())
  label     string
  required  boolean
  disabled  boolean

  Typical usage
  ─────────────
    <script>
      import { DateViewModel } from '$lib/models/DateViewModel.svelte';
      const dateModel = DateViewModel.from(entry.date);
    </script>
    <DateField {model} label="Date" required />
    <!-- on save: entry.date = dateModel.toBibEntry() -->
-->
<script lang="ts">
  import { type DateViewModel, PRECISION_LEVELS } from '$lib/models/DateViewModel.svelte';
  import type { Precision } from '$lib/models/DateViewModel.svelte';

  interface Props {
    model: DateViewModel;
    label?: string;
    required?: boolean;
    disabled?: boolean;
  }

  let { model, label, required = false, disabled = false }: Props = $props();

  // ── Precision — UI concern; lives here, not on the model ────────────────

  let levelIndex = $derived(PRECISION_LEVELS.indexOf(model.precision));
  let canExpand  = $derived(levelIndex < PRECISION_LEVELS.length - 1);

  let showDay    = $derived(levelIndex >= 1);
  let showMinute = $derived(levelIndex >= 2);
  let showSecond = $derived(levelIndex >= 3);

  function expand(): void {
    if (canExpand) model.precision = PRECISION_LEVELS[levelIndex + 1];
  }

  function collapse(to: Precision): void {
    model.clearBelow(to);   // data integrity: clears fields finer than `to`
    model.precision = to;
  }

  // ── Input enable/disable ────────────────────────────────────────────────
  // Readiness conditions live on the model; disabled prop is UI-only.

  let dateDisabled   = $derived(disabled || !model.dayReady);
  let hourDisabled   = $derived(disabled || !model.timeReady);
  let secondDisabled = $derived(disabled || !model.secondReady);
</script>

<div class="date-field space-y-1.5">

  {#if label}
    <span class="text-sm font-medium block">
      {label}{#if required}<span class="text-error-500 ml-0.5" aria-hidden="true">*</span>{/if}
    </span>
  {/if}

  <div class="flex flex-wrap items-center gap-x-1 gap-y-2">

    <!-- ── Date group: year [· month day] — never breaks internally ──────── -->
    <div class="flex flex-nowrap items-center gap-1" style="flex-shrink: 0;">

      <input
        class="input font-mono text-sm text-center"
        class:input-error={!!model.errorFor('year')}
        style="width: 5rem;"
        type="number"
        placeholder="YYYY"
        aria-label="Year"
        aria-required={required}
        {disabled}
        bind:value={model.year}
      />

      <!-- BCE checkbox — sits with the year since it modifies the year's meaning -->
      <label class="bce-label" title="Before Common Era">
        <input
          class="checkbox"
          type="checkbox"
          aria-label="BCE (Before Common Era)"
          {disabled}
          bind:checked={model.bce}
        />
        <span class="text-xs text-surface-400 select-none">BCE</span>
      </label>

      {#if !showDay}
        <button
          class="prec-btn prec-expand"
          type="button"
          title="Add day precision"
          aria-label="Add day precision"
          {disabled}
          onclick={expand}
        >+</button>
      {:else}
        <span class="sep" aria-hidden="true">·</span>

        <input
          class="input font-mono text-sm text-center"
          class:input-error={!!model.errorFor('month')}
          style="width: 4rem;"
          type="number"
          placeholder="Mo"
          aria-label="Month"
          disabled={dateDisabled}
          bind:value={model.month}
        />
        <input
          class="input font-mono text-sm text-center"
          class:input-error={!!model.errorFor('day')}
          style="width: 4rem;"
          type="number"
          placeholder="DD"
          aria-label="Day of month"
          disabled={dateDisabled}
          bind:value={model.day}
        />

        {#if !showMinute}
          <button
            class="prec-btn prec-expand"
            type="button"
            title="Add time precision"
            aria-label="Add time precision"
            {disabled}
            onclick={expand}
          >+</button>
          <button
            class="prec-btn prec-collapse"
            type="button"
            title="Remove day precision"
            aria-label="Remove day precision"
            {disabled}
            onclick={() => collapse('year')}
          >−</button>
        {/if}
      {/if}

    </div>

    <!-- Preferred break point — loose separator between date and time groups -->
    {#if showMinute}
      <span class="sep" aria-hidden="true">·</span>

      <!-- ── Time group: HH:mm TZ [:ss] — never breaks internally ─────── -->
      <div class="flex flex-nowrap items-center gap-1" style="flex-shrink: 0;">

        <input
          class="input font-mono text-sm text-center"
          class:input-error={!!model.errorFor('hour')}
          style="width: 4rem;"
          type="number"
          placeholder="HH"
          aria-label="Hour"
          disabled={hourDisabled}
          bind:value={model.hour}
        />
        <span class="font-mono text-sm text-surface-400 select-none" aria-hidden="true">:</span>
        <input
          class="input font-mono text-sm text-center"
          class:input-error={!!model.errorFor('minute')}
          style="width: 4rem;"
          type="number"
          placeholder="mm"
          aria-label="Minute"
          disabled={hourDisabled}
          bind:value={model.minute}
        />
        <input
          class="input font-mono text-sm text-center"
          style="width: 3.5rem;"
          type="text"
          placeholder="TZ"
          aria-label="Timezone"
          disabled={hourDisabled}
          bind:value={model.timezone}
        />

        {#if showSecond}
          <span class="font-mono text-sm text-surface-400 select-none" aria-hidden="true">:</span>
          <input
            class="input font-mono text-sm text-center"
            class:input-error={!!model.errorFor('second')}
            style="width: 4rem;"
            type="number"
            placeholder="ss"
            aria-label="Second"
            disabled={secondDisabled}
            bind:value={model.second}
          />
          <button
            class="prec-btn prec-collapse"
            type="button"
            title="Remove seconds precision"
            aria-label="Remove seconds precision"
            {disabled}
            onclick={() => collapse('minute')}
          >−</button>
        {:else}
          <button
            class="prec-btn prec-expand"
            type="button"
            title="Add seconds precision"
            aria-label="Add seconds precision"
            {disabled}
            onclick={expand}
          >+</button>
          <button
            class="prec-btn prec-collapse"
            type="button"
            title="Remove time precision"
            aria-label="Remove time precision"
            {disabled}
            onclick={() => collapse('day')}
          >−</button>
        {/if}

      </div>
    {/if}

  </div>

  <!-- Validation errors -->
  {#if model.errors.length > 0}
    <ul class="space-y-0.5">
      {#each model.errors as err (err.field)}
        <li class="text-xs text-error-500">{err.message}</li>
      {/each}
    </ul>
  {/if}

  <!-- Active precision hint (only when no errors) -->
  {#if model.isValid}
    <p class="text-xs text-surface-400 tabular-nums">
      {#if !showDay}Year only — use + to add day precision{/if}
      {#if showDay && !showMinute}Year · Month · Day{/if}
      {#if showMinute && !showSecond}Year · Month · Day · Hour · Minute · TZ{/if}
      {#if showSecond}Year · Month · Day · Hour · Minute · Second · TZ{/if}
    </p>
  {/if}

</div>

<style>
  .bce-label {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    cursor: pointer;
    flex-shrink: 0;
  }

  .sep {
    color: rgb(var(--color-surface-400));
    font-size: 0.875rem;
    user-select: none;
    flex-shrink: 0;
  }

  .prec-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.25rem;
    height: 1.25rem;
    border-radius: 0.25rem;
    font-size: 0.8rem;
    font-weight: 700;
    line-height: 1;
    cursor: pointer;
    transition: background-color 0.1s, color 0.1s;
    border: none;
    background: transparent;
    flex-shrink: 0;
  }

  .prec-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .prec-expand {
    color: rgb(var(--color-primary-500));
  }
  .prec-expand:not(:disabled):hover {
    background-color: rgb(var(--color-primary-500) / 0.12);
  }

  .prec-collapse {
    color: rgb(var(--color-surface-400));
  }
  .prec-collapse:not(:disabled):hover {
    color: rgb(var(--color-error-500));
    background-color: rgb(var(--color-error-500) / 0.1);
  }
</style>
