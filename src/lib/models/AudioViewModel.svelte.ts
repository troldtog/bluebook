import type { Author, Date as BibDate, AudioEntry, AudioSubtype, Snapshot } from '$lib/models/bib';
import { CrossCuttingViewModel } from './CrossCuttingViewModel.svelte';
import { DateViewModel } from './DateViewModel.svelte';
import { AuthorViewModel } from './AuthorViewModel.svelte';

export type { ValidationError } from './CrossCuttingViewModel.svelte';

export class AudioViewModel extends CrossCuttingViewModel implements AudioEntry {
	readonly type = 'audio' as const;

	readonly creatorVM = new AuthorViewModel();
	nature             = $state('');
	track_title        = $state('');
	album_title        = $state('');
	label              = $state('');
	medium             = $state('');
	commercial         = $state(true);
	subtype            = $state<AudioSubtype>('track');
	series_title       = $state('');
	readonly dateVM    = new DateViewModel();
	published          = $state(true);

	get creator(): Author | undefined  { return this.creatorVM.toSnapshot(); }
	get date():    BibDate | undefined { return this.dateVM.toSnapshot(); }

	override get errors() {
		const errs = super.errors;
		if (!this.track_title.trim()) errs.push({ field: 'track_title', message: 'Track title is required' });
		if (!this.medium.trim())      errs.push({ field: 'medium',      message: 'Medium is required' });
		if (this.published) {
			if (!this.creatorVM.toSnapshot())
				errs.push({ field: 'creator', message: 'Creator is required for published audio' });
			else
				for (const e of this.creatorVM.errors)
					errs.push({ field: `creator.${e.field}`, message: e.message });
		}
		if (!this.published && !this.nature.trim())
			errs.push({ field: 'nature', message: 'Nature is required for unpublished audio' });
		if (this.subtype === 'episodic' && !this.series_title.trim())
			errs.push({ field: 'series_title', message: 'Series title is required for episodic audio' });
		return errs;
	}

	static from(raw?: AudioEntry): AudioViewModel {
		const vm = super.from(raw) as AudioViewModel;
		if (!raw) return vm;
		vm.creatorVM.hydrate(raw.creator);
		vm.nature       = raw.nature       ?? '';
		vm.track_title  = raw.track_title;
		vm.album_title  = raw.album_title  ?? '';
		vm.label        = raw.label        ?? '';
		vm.medium       = raw.medium;
		vm.commercial   = raw.commercial;
		vm.subtype      = raw.subtype;
		vm.series_title = raw.series_title ?? '';
		Object.assign(vm.dateVM, DateViewModel.from(raw.date));
		vm.published    = raw.published;
		return vm;
	}

	toSnapshot(): Snapshot<AudioEntry> {
		const snap: Snapshot<AudioEntry> = {
			type:        'audio',
			id:          this.id,
			track_title: this.track_title,
			medium:      this.medium,
			commercial:  this.commercial,
			subtype:     this.subtype,
			published:   this.published,
		};
		const creator = this.creatorVM.toSnapshot();
		if (creator)                  snap.creator      = creator;
		if (this.nature.trim())       snap.nature       = this.nature;
		if (this.album_title.trim())  snap.album_title  = this.album_title;
		if (this.label.trim())        snap.label        = this.label;
		if (this.series_title.trim()) snap.series_title = this.series_title;
		const date = this.dateVM.toSnapshot();
		if (date)                     snap.date         = date;
		this.snapCrossCutting(snap);
		return snap;
	}
}
