<!--
  DateField.svelte
  Progressive-precision date editor for the core_types.ts `Date` struct.

  UX model
  ────────
  Four precision levels, each revealed incrementally:
    year    →  [YYYY]
    day     →  [YYYY] · [Mo] [DD]
    minute  →  [YYYY] · [Mo] [DD] · [HH]:[mm] [TZ]
    second  →  [YYYY] · [Mo] [DD] · [HH]:[mm]:[ss] [TZ]

  The + button on the rightmost active group expands to the next level.
  The − button on each non-Year group collapses it and all finer levels.

  Output
  ──────
  value.value     ISO 8601 string: "YYYY", "YYYY-MM-DD" (no year-month-only;
                  day precision always produces full YYYY-MM-DD when both
                  month and day are present)
  value.timestamp "HH:mm TZ" or "HH:mm:ss TZ"; absent at year/day precision

  Props
  ─────
  value     BibDate | undefined   bindable
  label     string
  required  boolean
  disabled  boolean
-->
<script lang="ts">
  import type { Date as BibDate } from '$lib/types';

  type Precision = 'year' | 'day' | 'minute' | 'second';

  const LEVELS: Precision[] = ['year', 'day', 'minute', 'second'];

  interface Fields {
    year: string;
    month: string;
    day: string;
    hour: string;
    minute: string;
    second: string;
    timezone: string;
  }          
  //                    > TZ
  // year > month & day > hour & minute > second
  interface Props {
    value?: BibDate;
    label?: string;
    required?: boolean;
    disabled?: boolean;
  }

  let {
    value = $bindable<BibDate | undefined>(),
    label,
    required = false,
    disabled = false,
  }: Props = $props();

  // ── Parse the incoming BibDate into editable fields ─────────────────────

  function parseFields(v: BibDate | undefined): Fields {
    const dateParts = (v?.value ?? '').split('-');
    const ts = v?.timestamp ?? '';
    // timestamp format: "HH:mm TZ" or "HH:mm:ss TZ"
    const tsBody = ts.replace(/\s+\S+$/, '');   // strip trailing TZ token
    const tsParts = tsBody ? tsBody.split(':') : [];
    const tzMatch = ts.match(/(\S+)$/);
    return {
      year:     dateParts[0] ?? '',
      month:    dateParts[1] ?? '',
      day:      dateParts[2] ?? '',
      hour:     tsParts[0] ?? '',
      minute:   tsParts[1] ?? '',
      second:   tsParts[2] ?? '',
      timezone: tzMatch?.[1] ?? '',
    };
  }

  function inferPrecision(v: BibDate | undefined): Precision {
    if (!v?.value) return 'year';
    if (!v.timestamp) {
      return v.value.split('-').length >= 3 ? 'day' : 'year';
    }
    const tsBody = v.timestamp.replace(/\s+\S+$/, '');
    return tsBody.split(':').length > 2 ? 'second' : 'minute';
  }

  let f = $state<Fields>(parseFields(value));
  let precision = $state<Precision>(inferPrecision(value));

  // ── Derived visibility flags ─────────────────────────────────────────────

  let levelIdx   = $derived(LEVELS.indexOf(precision));
  let showDay    = $derived(levelIdx >= 1);
  let showMinute = $derived(levelIdx >= 2);
  let showSecond = $derived(levelIdx >= 3);
  let canExpand  = $derived(levelIdx < LEVELS.length - 1);
  let dateDisabled = $derived(disabled || !f.year);
  let hourDisabled = $derived(disabled || !f.day || !f.month);
  let secondDisabled = $derived(disabled || !f.hour || !f.minute);
  // ── Precision controls ───────────────────────────────────────────────────

  function expand() {
    if (canExpand) precision = LEVELS[levelIdx + 1];
  }

  function collapse(to: Precision) {
    precision = to;
    const toIdx = LEVELS.indexOf(to);
    if (toIdx < 1) { f.month = ''; f.day = ''; }
    if (toIdx < 2) { f.hour = ''; f.minute = ''; f.timezone = ''; }
    if (toIdx < 3) { f.second = ''; }
    emit();
  }
  // -- Date Functions for Day of Mo. Validation -----
  let limitForDay = $derived.by(() => {
    if (f.month === 2) {
      if (f.year % 400 == 0) return 29;
      if (f.year % 100 == 0) return 28;
      if (f.year % 4 == 0)   return 29;
      return 28;
    }
    const firstHalfOfYear = f.month <= 7;
    const monthOdd = f.month % 2 == 0;

    return firstHalfOfYear == monthOdd ? 30 : 31;
  });
  // ── Emit: assemble BibDate from fields + current precision ───────────────

  function emit() {
    const idx = LEVELS.indexOf(precision);

    let date = f.year.trim();
    if (idx >= 1 && date) {
      const m = f.month.trim().padStart(2, '0');
      const d = f.day.trim().padStart(2, '0');
      if (m !== '00') date += `-${m}`;
      if (d !== '00' && m !== '00') date += `-${d}`;
    }

    let ts: string | undefined;
    if (idx >= 2) {
      const hh = f.hour.trim().padStart(2, '0');
      const mm = f.minute.trim().padStart(2, '0');
      let t = `${hh}:${mm}`;
      if (idx >= 3 && f.second.trim()) {
        t += `:${f.second.trim().padStart(2, '0')}`;
      }
      if (f.timezone.trim()) t += ` ${f.timezone.trim()}`;
      ts = t || undefined;
    }

    value = dateStr ? { value: dateStr, timestamp: ts } : undefined;
  }
</script>

<!-- ── Markup ─────────────────────────────────────────────────────────────── -->

<div class="date-field space-y-1.5">

  {#if label}
    <span class="text-sm font-medium block">
      {label}{#if required}<span class="text-error-500 ml-0.5" aria-hidden="true">*</span>{/if}
    </span>
  {/if}

  <!--
    Outer row wraps, but only at the boundary between the date group and the
    time group. Each inner group is flex-nowrap + shrink-0 so it is always
    kept together on one line. The loose · separator between the two groups
    is the only point the browser will choose to break.
  -->
  <div class="flex flex-wrap items-center gap-x-1 gap-y-2">

    <!-- ── Date group: year [· month day] — never breaks internally ──────── -->
    <div class="flex flex-nowrap items-center gap-1" style="flex-shrink: 0;">

      <!-- Year -->
      <input
        class="input font-mono text-sm text-center"
        style="width: 5rem;"
        type="number"
        placeholder="YYYY"
        maxlength="4"
        aria-label="Year"
        aria-required={required}
        {disabled}
        bind:value={f.year}
        oninput={emit}
      />

      {#if !showDay}
        <!-- + to expand to day precision; sits inside date group -->
        <button
          class="prec-btn prec-expand"
          type="button"
          title="Add day precision"
          aria-label="Add day precision"
          {disabled}
          onclick={expand}
        >+</button>
      {:else}
        <!-- · between year and month; inside the date group so it never orphans -->
        <span class="sep" aria-hidden="true">·</span>

        <input
          class="input font-mono text-sm text-center"
          style="width: 4rem;"
          type="number"
          placeholder="Mo"
          maxlength="2"
          min="1"
          max="12"
          aria-label="Month"
          disabled={dateDisabled}
          bind:value={f.month}
          oninput={emit}
        />
        <input
          class="input font-mono text-sm text-center"
          style="width: 4rem;"
          type="number"
          placeholder="DD"
          maxlength="2"
          min="1"
          max={limitForDay}
          aria-label="Day of month"
          disabled={dateDisabled}
          bind:value={f.day}
          oninput={emit}
        />

        {#if !showMinute}
          <!-- +/− only when time group is not yet shown -->
          <button
            class="prec-btn prec-expand"
            type="button"
            title="Add time precision"
            aria-label="Add time precision"
            disabled={disabled}
            onclick={expand}
          >+</button>
          <button
            class="prec-btn prec-collapse"
            type="button"
            title="Remove day precision"
            aria-label="Remove day precision"
            disabled={disabled}
            onclick={() => collapse('year')}
          >−</button>
        {/if}
      {/if}

    </div>
    <!-- ── end date group ────────────────────────────────────────────────── -->

    <!-- Preferred break point: this loose · sits between the two groups.
         When the line is too narrow the browser wraps here, keeping the
         date group and time group each intact on their own line. -->
    {#if showMinute}
      <span class="sep" aria-hidden="true">·</span>

      <!-- ── Time group: HH:mm TZ [:ss] — never breaks internally ─────── -->
      <div class="flex flex-nowrap items-center gap-1" style="flex-shrink: 0;">

        <input
          class="input font-mono text-sm text-center"
          style="width: 4rem;"
          type="number"
          placeholder="HH"
          maxlength="2"
          aria-label="Hour"
          disabled={hourDisabled}
          bind:value={f.hour}
          oninput={emit}
        />
        <span class="font-mono text-sm text-surface-400 select-none" aria-hidden="true">:</span>
        <input
          class="input font-mono text-sm text-center"
          style="width: 4rem;"
          type="number"
          placeholder="mm"
          maxlength="2"
          aria-label="Minute"
          disabled={hourDisabled}
          bind:value={f.minute}
          oninput={emit}
        />
        <input
          class="input font-mono text-sm text-center"
          style="width: 3.5rem;"
          type="text"
          placeholder="TZ"
          maxlength="8"
          aria-label="Timezone"
          disabled={hourDisabled}
          bind:value={f.timezone}
          oninput={emit}
        />

        {#if showSecond}
          <!-- Seconds live inside the time group so the : never orphans -->
          <span class="font-mono text-sm text-surface-400 select-none" aria-hidden="true">:</span>
          <input
            class="input font-mono text-sm text-center"
            style="width: 4rem;"
            type="number"
            placeholder="ss"
            maxlength="2"
            aria-label="Second"
            disabled={secondDisabled}
            bind:value={f.second}
            oninput={emit}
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
      <!-- ── end time group ──────────────────────────────────────────────── -->
    {/if}

  </div>

  <!-- Active precision hint -->
  <p class="text-xs text-surface-400 tabular-nums">
    {#if !showDay}Year only — use + to add day precision{/if}
    {#if showDay && !showMinute}Year · Month · Day{/if}
    {#if showMinute && !showSecond}Year · Month · Day · Hour · Minute · TZ{/if}
    {#if showSecond}Year · Month · Day · Hour · Minute · Second · TZ{/if}
  </p>

</div>

<style>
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
