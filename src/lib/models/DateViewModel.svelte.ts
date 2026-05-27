/**
 * DateViewModel.svelte.ts
 *
 * View-model for the core_types.ts `Date` struct.
 *
 * Implements `BibDate` so TypeScript enforces that the class stays in sync
 * with the schema interface (which will eventually be generated from the
 * authoritative Rust struct via ts-rs). Mandatory field drift → compile
 * error. Optional field drift → visible omission in the UI; acceptable risk.
 *
 * Fields are typed as `number | undefined` to match what Svelte's
 * `bind:value` produces for `type="number"` inputs — undefined when the
 * field is empty, a number when it has a value. The model is the linguistic
 * bridge between numeric form inputs and ISO 8601 string bib output; all
 * string conversion lives in the getters and from(), not in the component.
 *
 * $state fields are declared as class properties, making instances directly
 * usable as Svelte 5 reactive state without wrapping. The file must have the
 * .svelte.ts extension for runes to be available outside .svelte files.
 *
 * Usage
 * ─────
 *   // In a parent component or entry ViewModel:
 *   const dateModel = DateViewModel.from(entry.date);
 *
 *   // On save:
 *   entry.date = dateModel.toBibEntry();
 */

import type { Date as BibDate, DateCertainty } from '$lib/models/bib';

// ---------------------------------------------------------------------------
// Precision
// ---------------------------------------------------------------------------

export type Precision = 'year' | 'day' | 'minute' | 'second';

export const PRECISION_LEVELS: Precision[] = ['year', 'day', 'minute', 'second'];

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

export interface ValidationError {
  field: string;
  message: string;
}

// ---------------------------------------------------------------------------
// DateViewModel
// ---------------------------------------------------------------------------

export class DateViewModel implements BibDate {

  // ── Editable fields ($state — reactive in Svelte components) ───────────
  //
  // Numeric fields are `number | undefined`: undefined = empty input,
  // number = user-entered value. This matches what Svelte binds for
  // type="number" inputs with no extra conversion in the component.
  // timezone stays string since it's a freeform TZ abbreviation.

  year      = $state<number | undefined>(undefined);
  month     = $state<number | undefined>(undefined);
  day       = $state<number | undefined>(undefined);
  hour      = $state<number | undefined>(undefined);
  minute    = $state<number | undefined>(undefined);
  second    = $state<number | undefined>(undefined);
  timezone  = $state('');
  precision = $state<Precision>('year');
  bce       = $state(false);
  certainty = $state<DateCertainty | undefined>(undefined);

  // ── BibDate interface satisfaction ─────────────────────────────────────
  //
  // TypeScript checks these getters against the interface. If BibDate gains
  // a new mandatory field this class will fail to compile, forcing a sync.

  get value(): string {
    if (this.year === undefined) return '';
    // ISO 8601 astronomical year numbering: n BCE = ISO year (1 - n).
    // 1 BCE → 0 → "0000", 44 BCE → -43 → "-0043", 350 BCE → -349 → "-0349".
    const isoYear = this.bce ? (1 - this.year) : this.year;
    const absStr  = String(Math.abs(isoYear)).padStart(4, '0');
    let s = isoYear < 0 ? `-${absStr}` : absStr;
    const idx = PRECISION_LEVELS.indexOf(this.precision);
    if (idx >= 1 && this.month !== undefined) {
      s += `-${String(this.month).padStart(2, '0')}`;
      if (this.day !== undefined) {
        s += `-${String(this.day).padStart(2, '0')}`;
      }
    }
    return s;
  }

  get timestamp(): string | undefined {
    const idx = PRECISION_LEVELS.indexOf(this.precision);
    if (idx < 2 || this.hour === undefined || this.minute === undefined) return undefined;
    let t = `${String(this.hour).padStart(2, '0')}:${String(this.minute).padStart(2, '0')}`;
    if (idx >= 3 && this.second !== undefined) {
      t += `:${String(this.second).padStart(2, '0')}`;
    }
    if (this.timezone.trim()) t += ` ${this.timezone.trim()}`;
    return t;
  }

  // ── Input readiness ────────────────────────────────────────────────────
  //
  // Whether a precision group's prerequisite data is present.
  // A model concern: it's about data state, not UI rendering.
  // The component combines these with its own `disabled` prop.
  //
  // Note: hour/minute/second use `!== undefined` not truthiness,
  // because 0 is a valid value (midnight, top of the hour, etc.).

  /** Day/month inputs are only meaningful once a year exists. */
  get dayReady(): boolean {
    return this.year !== undefined;
  }

  /** Time inputs are only meaningful once a full date exists. */
  get timeReady(): boolean {
    return this.month !== undefined && this.day !== undefined;
  }

  /** Seconds input is only meaningful once hour and minute exist. */
  get secondReady(): boolean {
    return this.hour !== undefined && this.minute !== undefined;
  }

  // ── Data integrity ─────────────────────────────────────────────────────

  /**
   * Clear all fields finer than `to`. Called by the component's collapse()
   * before setting model.precision, ensuring toBibEntry() never serializes
   * values that are no longer visible in the UI.
   *
   * Belongs on the model rather than the component because it directly
   * affects what value/timestamp return — a data concern, not a UI one.
   */
  clearBelow(to: Precision): void {
    const toIdx = PRECISION_LEVELS.indexOf(to);
    if (toIdx < 1) { this.month  = undefined;  this.day      = undefined; }
    if (toIdx < 2) { this.hour   = undefined;  this.minute   = undefined;  this.timezone = ''; }
    if (toIdx < 3) { this.second = undefined; }
  }

  // ── Validation ─────────────────────────────────────────────────────────

  get errors(): ValidationError[] {
    const errs: ValidationError[] = [];
    const idx = PRECISION_LEVELS.indexOf(this.precision);

    // Year
    if (this.year !== undefined) {
      if (!Number.isInteger(this.year) || this.year < 1 || this.year > 9999) {
        errs.push({ field: 'year', message: 'Year must be a number between 1 and 9999' });
      }
    }

    // Month / day
    if (idx >= 1) {
      if (this.month !== undefined && (this.month < 1 || this.month > 12)) {
        errs.push({ field: 'month', message: 'Month must be 1–12' });
      }
      if (this.day !== undefined) {
        // JS Date: day 0 of month m+1 = last day of month m. Handles leap years.
        // For BCE years this.year is the historical year (e.g. 44 for 44 BCE),
        // which JS Date misreads as 1944 — an acceptable edge case since BCE
        // citations virtually never carry month/day precision.
        const daysInMonth = (this.month !== undefined && this.year !== undefined)
          ? new globalThis.Date(this.year, this.month, 0).getDate()
          : 31;
        if (this.day < 1 || this.day > daysInMonth) {
          errs.push({ field: 'day', message: `Day must be 1–${daysInMonth} for this month` });
        }
      }
    }

    // Hour / minute
    if (idx >= 2) {
      if (this.hour !== undefined && (this.hour < 0 || this.hour > 23)) {
        errs.push({ field: 'hour', message: 'Hour must be 0–23' });
      }
      if (this.minute !== undefined && (this.minute < 0 || this.minute > 59)) {
        errs.push({ field: 'minute', message: 'Minute must be 0–59' });
      }
    }

    // Second
    if (idx >= 3) {
      if (this.second !== undefined && (this.second < 0 || this.second > 59)) {
        errs.push({ field: 'second', message: 'Second must be 0–59' });
      }
    }

    return errs;
  }

  get isValid(): boolean {
    return this.errors.length === 0;
  }

  errorFor(field: string): string | undefined {
    return this.errors.find(e => e.field === field)?.message;
  }

  // ── Factory ────────────────────────────────────────────────────────────

  /**
   * Construct from a raw BibDate (e.g. from the Rust backend or a saved
   * bib entry). Returns a new DateViewModel at year precision if raw is
   * absent or has no value.
   */
  static empty(): DateViewModel { return new DateViewModel(); }

  static from(raw?: BibDate): DateViewModel {
    const vm = new DateViewModel();
    if (!raw) return vm;

    if (raw.certainty) vm.certainty = raw.certainty;

    if (!raw.value) return vm;

    // Detect BCE: string starts with '-' (e.g. "-0043") or is exactly "0000" (1 BCE).
    // A leading '-' means split gives ['', 'NNNN', ...] so we strip it first.
    const isBce    = raw.value.startsWith('-') || raw.value === '0000';
    const stripped = raw.value.startsWith('-') ? raw.value.slice(1) : raw.value;
    const dateParts = stripped.split('-');

    if (isBce) {
      // isoYear is 0 or negative; historical BCE year = 1 - isoYear.
      const isoYear = raw.value.startsWith('-')
        ? -parseInt(dateParts[0], 10)   // e.g. "-0043" → -43
        : 0;                            // "0000" → 0
      vm.year = 1 - isoYear;           // -43 → 44, 0 → 1
      vm.bce  = true;
    } else {
      vm.year = dateParts[0] ? parseInt(dateParts[0], 10) : undefined;
      vm.bce  = false;
    }

    vm.month = dateParts[1] ? parseInt(dateParts[1], 10) : undefined;
    vm.day   = dateParts[2] ? parseInt(dateParts[2], 10) : undefined;

    if (raw.timestamp) {
      // Format: "HH:mm TZ" or "HH:mm:ss TZ"
      const tsBody  = raw.timestamp.replace(/\s+\S+$/, '');
      const tsParts = tsBody.split(':');
      const tzMatch = raw.timestamp.match(/(\S+)$/);
      vm.hour      = tsParts[0] ? parseInt(tsParts[0], 10) : undefined;
      vm.minute    = tsParts[1] ? parseInt(tsParts[1], 10) : undefined;
      vm.second    = tsParts[2] ? parseInt(tsParts[2], 10) : undefined;
      vm.timezone  = tzMatch?.[1] ?? '';
      vm.precision = tsParts.length > 2 ? 'second' : 'minute';
    } else {
      vm.precision = dateParts.length >= 3 ? 'day' : 'year';
    }

    return vm;
  }

  // ── Serialization ──────────────────────────────────────────────────────

  /**
   * Serialize back to a raw BibDate for the Rust backend or bib file.
   * Returns undefined when no year has been entered, preserving the
   * schema distinction between "not populated" and "empty".
   */
  toSnapshot(): BibDate | undefined {
    if (this.certainty === 'unavailable') {
      const snap: BibDate = { certainty: 'unavailable' };
      if (this.timestamp) snap.timestamp = this.timestamp;
      return snap;
    }
    if (!this.value) return undefined;
    const snap: BibDate = { value: this.value };
    if (this.timestamp) snap.timestamp = this.timestamp;
    if (this.certainty) snap.certainty = this.certainty;
    return snap;
  }
}
