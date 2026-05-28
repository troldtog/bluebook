import type { Author, Date as BibDate, OnlineVideoEntry, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';
import { AuthorViewModel } from './AuthorViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class OnlineVideoViewModel extends CrossCuttingViewModel implements OnlineVideoEntry {
	readonly type = 'onlinevideo' as const;

	readonly creatorVM = new AuthorViewModel();
	title              = $state('');
	platform           = $state('');
	readonly dateVM    = new DateViewModel();
	live               = $state(false);
	commercial         = $state<boolean | undefined>(undefined);
	url                = $state('');

	get creator(): Author { return this.creatorVM.toSnapshot() ?? {}; }
	get date(): BibDate   { return this.dateVM.toSnapshot() ?? {}; }

	override get errors() {
		const errs = super.errors;
		if (!this.creatorVM.toSnapshot())
			errs.push({ field: 'creator', message: 'Creator is required' });
		else
			for (const e of this.creatorVM.errors)
				errs.push({ field: `creator.${e.field}`, message: e.message });
		if (!this.title.trim())             errs.push({ field: 'title',    message: 'Title is required' });
		if (!this.platform.trim())          errs.push({ field: 'platform', message: 'Platform is required' });
		if (!this.dateVM.toSnapshot())      errs.push({ field: 'date',     message: 'Date is required' });
		if (!this.live && !this.url.trim()) errs.push({ field: 'url',      message: 'URL is required for non-live videos' });
		return errs;
	}

	static from(raw?: OnlineVideoEntry): OnlineVideoViewModel {
		const vm = super.from(raw) as OnlineVideoViewModel;
		if (!raw) return vm;
		vm.creatorVM.hydrate(raw.creator);
		vm.title    = raw.title;
		vm.platform = raw.platform;
		Object.assign(vm.dateVM, DateViewModel.from(raw.date));
		vm.live     = raw.live;
		if (raw.commercial !== undefined) vm.commercial = raw.commercial;
		vm.url      = raw.url ?? '';
		return vm;
	}

	toSnapshot(): Snapshot<OnlineVideoEntry> {
		const snap: Snapshot<OnlineVideoEntry> = {
			type:     'onlinevideo',
			id:       this.id,
			title:    this.title,
			platform: this.platform,
			live:     this.live,
		};
		const creator = this.creatorVM.toSnapshot();
		if (creator)                        snap.creator    = creator;
		const date = this.dateVM.toSnapshot();
		if (date)                           snap.date       = date;
		if (this.commercial !== undefined)  snap.commercial = this.commercial;
		if (!this.live && this.url.trim())  snap.url        = this.url;
		this.snapCrossCutting(snap);
		return snap;
	}
}
