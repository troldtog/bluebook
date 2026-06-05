import type { Date as BibDate, TVSeriesEntry, TVDateType, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class TVSeriesViewModel extends CrossCuttingViewModel implements TVSeriesEntry {
	readonly type = 'tvseries' as const;

	title          = $state('');
	episode_title  = $state('');
	date_type      = $state<TVDateType>('aired');
	distributor    = $state('');
	readonly dateVM = new DateViewModel();

	get date(): BibDate { return this.dateVM.toSnapshot() ?? {}; }

	override get errors() {
		const errs = super.errors;
		if (!this.title.trim())        errs.push({ field: 'title',       message: 'Title is required' });
		if (!this.distributor.trim())  errs.push({ field: 'distributor', message: 'Distributor is required' });
		if (!this.dateVM.toSnapshot()) errs.push({ field: 'date',        message: 'Date is required' });
		return errs;
	}

	static from(raw?: TVSeriesEntry): TVSeriesViewModel {
		const vm = super.from(raw) as TVSeriesViewModel;
		if (!raw) return vm;
		vm.title         = raw.title;
		vm.episode_title = raw.episode_title ?? '';
		vm.date_type     = raw.date_type;
		vm.distributor   = raw.distributor;
		Object.assign(vm.dateVM, DateViewModel.from(raw.date));
		return vm;
	}

	toSnapshot(): Snapshot<TVSeriesEntry> {
		const snap: Snapshot<TVSeriesEntry> = {
			type:        'tvseries',
			id:          this.id,
			title:       this.title,
			date_type:   this.date_type,
			distributor: this.distributor,
		};
		const date = this.dateVM.toSnapshot();
		if (date)                      snap.date          = date;
		if (this.episode_title.trim()) snap.episode_title = this.episode_title;
		this.snapCrossCutting(snap);
		return snap;
	}
}
