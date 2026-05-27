/**
 * TitleViewModel.svelte.ts
 *
 * View-model for the core_types.ts `Title` struct.
 * Used by @online, @image, @archival, @tangibleobject (and @socialmediapost).
 *
 * The real/descriptive fork is the key BIB decision: real = title taken from
 * the source; false = bibliographer-composed, always roman regardless of
 * entry type's normal title typeface.
 */

import type { Title } from '$lib/models/bib';

export class TitleViewModel implements Title {
	text     = $state('');
	real     = $state(true);
	subtitle = $state('');

	static empty(): TitleViewModel { return new TitleViewModel(); }

	static from(raw?: Title): TitleViewModel {
		const vm = new TitleViewModel();
		if (!raw) return vm;
		vm.text     = raw.text;
		vm.real     = raw.real;
		vm.subtitle = raw.subtitle ?? '';
		return vm;
	}

	toSnapshot(): Title | undefined {
		if (!this.text.trim()) return undefined;
		const snap: Title = { text: this.text, real: this.real };
		if (this.subtitle.trim()) snap.subtitle = this.subtitle;
		return snap;
	}
}
