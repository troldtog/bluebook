/**
 * CrossCuttingViewModel.svelte.ts
 *
 * Base class for all work-entry ViewModels.  Holds the draft-2 cross-cutting
 * field set and provides shared `from()` / `toSnapshot()` helpers so subclasses
 * handle only their entry-type-specific fields.
 *
 * `implements CrossCuttingFields` gives compile-time drift detection: if the
 * shared field set changes, this class fails to compile before any subclass is
 * touched.
 *
 * Subclass pattern
 * ────────────────
 *   class FooViewModel extends CrossCuttingViewModel implements FooEntry {
 *     readonly type = 'foo' as const;
 *     // entry-specific $state fields...
 *
 *     static from(raw?: FooEntry): FooViewModel {
 *       const vm = super.from(raw) as FooViewModel; // cross-cutting fields hydrated
 *       if (raw) { vm.bar = raw.bar; ... }
 *       return vm;
 *     }
 *
 *     toSnapshot(): Snapshot<FooEntry> {
 *       const snap: Snapshot<FooEntry> = { type: 'foo', id: this.id, ... };
 *       this.snapCrossCutting(snap);                // cross-cutting fields serialized
 *       return snap;
 *     }
 *   }
 */

import type { CrossCuttingFields, Snapshot } from './bib';

// Shared across all ViewModels — import from here rather than redefining.
export interface ValidationError {
	field: string;
	message: string;
}

export class CrossCuttingViewModel implements CrossCuttingFields {
	// ── Cross-cutting $state fields ────────────────────────────────────────
	id              = $state('');
	hereinafter     = $state('');
	tribal_citation = $state('');
	language        = $state('');
	name_translation = $state('');
	org_doc_symbol  = $state('');
	org_sales_number = $state('');

	// ── Default validation API ─────────────────────────────────────────────
	//
	// Subclasses override `errors` only; `isValid` and `errorFor` are derived
	// from it automatically so they never need to be overridden.

	get errors(): ValidationError[] {
		return [];
	}

	get isValid(): boolean {
		return this.errors.length === 0;
	}

	errorFor(field: string): string | undefined {
		return this.errors.find((e) => e.field === field)?.message;
	}

	// ── Factory ────────────────────────────────────────────────────────────
	//
	// `new this()` is polymorphic: when called via super.from() from a
	// subclass static method, `this` at runtime is the subclass constructor,
	// so the returned instance is already the right concrete type.  The
	// subclass casts the return to its own type (one cast, one place).

	static from(raw?: Partial<CrossCuttingFields>): CrossCuttingViewModel {
		const vm = new this();
		if (!raw) return vm;
		vm.id               = raw.id               ?? '';
		vm.hereinafter      = raw.hereinafter       ?? '';
		vm.tribal_citation  = raw.tribal_citation   ?? '';
		vm.language         = raw.language          ?? '';
		vm.name_translation = raw.name_translation  ?? '';
		vm.org_doc_symbol   = raw.org_doc_symbol    ?? '';
		vm.org_sales_number = raw.org_sales_number  ?? '';
		return vm;
	}

	// ── Serialization helper ───────────────────────────────────────────────
	//
	// Called from subclass toSnapshot() after the mandatory fields are set.
	// `snap` only needs to structurally satisfy CrossCuttingFields, which all
	// draft-2 and v1 entry types do via structural compatibility.

	protected snapCrossCutting(snap: Snapshot<CrossCuttingFields>): void {
		if (this.hereinafter.trim())      snap.hereinafter      = this.hereinafter;
		if (this.tribal_citation.trim())  snap.tribal_citation  = this.tribal_citation;
		if (this.language.trim())         snap.language         = this.language;
		if (this.name_translation.trim()) snap.name_translation = this.name_translation;
		if (this.org_doc_symbol.trim())   snap.org_doc_symbol   = this.org_doc_symbol;
		if (this.org_sales_number.trim()) snap.org_sales_number = this.org_sales_number;
	}
}
