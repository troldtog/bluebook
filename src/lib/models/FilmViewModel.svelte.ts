import type { Author, Date as BibDate, FilmEntry, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';
import { AuthorViewModel } from './AuthorViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class FilmViewModel extends CrossCuttingViewModel implements FilmEntry {
	readonly type = 'film' as const;

	title              = $state('');
	commercial         = $state(true);
	readonly creatorVM = new AuthorViewModel();
	production_entity  = $state('');
	medium             = $state('');
	readonly dateVM    = new DateViewModel();

	get creator(): Author | undefined { return this.creatorVM.toSnapshot(); }
	get date(): BibDate               { return this.dateVM.toSnapshot() ?? {}; }

	override get errors() {
		const errs = super.errors;
		if (!this.title.trim())        errs.push({ field: 'title',  message: 'Title is required' });
		if (!this.medium.trim())       errs.push({ field: 'medium', message: 'Medium is required' });
		if (!this.dateVM.toSnapshot()) errs.push({ field: 'date',   message: 'Date is required' });
		if (!this.commercial) {
			if (!this.creatorVM.toSnapshot())
				errs.push({ field: 'creator', message: 'Creator is required for non-commercial films' });
			else
				for (const e of this.creatorVM.errors)
					errs.push({ field: `creator.${e.field}`, message: e.message });
		}
		return errs;
	}

	static from(raw?: FilmEntry): FilmViewModel {
		const vm = super.from(raw) as FilmViewModel;
		if (!raw) return vm;
		vm.title             = raw.title;
		vm.commercial        = raw.commercial;
		vm.creatorVM.hydrate(raw.creator);
		vm.production_entity = raw.production_entity ?? '';
		vm.medium            = raw.medium;
		Object.assign(vm.dateVM, DateViewModel.from(raw.date));
		return vm;
	}

	toSnapshot(): Snapshot<FilmEntry> {
		const snap: Snapshot<FilmEntry> = {
			type:       'film',
			id:         this.id,
			title:      this.title,
			commercial: this.commercial,
			medium:     this.medium,
		};
		const date = this.dateVM.toSnapshot();
		if (date)                          snap.date              = date;
		const creator = this.creatorVM.toSnapshot();
		if (creator)                       snap.creator           = creator;
		if (this.commercial && this.production_entity.trim()) snap.production_entity = this.production_entity;
		this.snapCrossCutting(snap);
		return snap;
	}
}
