import type { EmojiEntry, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class EmojiViewModel extends CrossCuttingViewModel implements EmojiEntry {
	readonly type = 'emoji' as const;

	unicode       = $state('');
	official_name = $state('');
	variation     = $state('');
	omitted       = $state<boolean | undefined>(undefined);

	override get errors() {
		const errs = super.errors;
		if (!this.unicode.trim())       errs.push({ field: 'unicode',       message: 'Unicode is required' });
		if (!this.official_name.trim()) errs.push({ field: 'official_name', message: 'Official name is required' });
		return errs;
	}

	static from(raw?: EmojiEntry): EmojiViewModel {
		const vm = super.from(raw) as EmojiViewModel;
		if (!raw) return vm;
		vm.unicode       = raw.unicode;
		vm.official_name = raw.official_name;
		vm.variation     = raw.variation ?? '';
		if (raw.omitted !== undefined) vm.omitted = raw.omitted;
		return vm;
	}

	toSnapshot(): Snapshot<EmojiEntry> {
		const snap: Snapshot<EmojiEntry> = {
			type: 'emoji', id: this.id, unicode: this.unicode, official_name: this.official_name,
		};
		if (this.variation.trim())      snap.variation = this.variation;
		if (this.omitted !== undefined)  snap.omitted   = this.omitted;
		this.snapCrossCutting(snap);
		return snap;
	}
}
