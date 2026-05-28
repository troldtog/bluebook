<!--
  FilmEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import FilmEntry from './FilmEntry.svelte';
	import { FilmViewModel } from '$lib/models/FilmViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Film',
		component: FilmEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	function emptyVM() {
		const vm = new FilmViewModel();
		vm.id = 'untitled-film';
		return vm;
	}

	function schindlersListVM() {
		return FilmViewModel.from({
			type: 'film',
			id: 'schindlers-list-1993',
			title: "Schindler's List",
			commercial: true,
			production_entity: 'Universal Pictures',
			medium: '35mm film',
			date: { value: '1993' }
		});
	}

	function harlancountyVM() {
		return FilmViewModel.from({
			type: 'film',
			id: 'harlan-county-usa',
			title: 'Harlan County, U.S.A.',
			commercial: false,
			creator: {
				parties: [{ full_name: 'Barbara Kopple' }]
			},
			medium: 'documentary film',
			date: { value: '1976' }
		});
	}

	function foreignFilmVM() {
		return FilmViewModel.from({
			type: 'film',
			id: 'das-leben-der-anderen',
			title: 'Das Leben der Anderen',
			commercial: true,
			production_entity: 'Wiedemann & Berg Filmproduktion',
			medium: '35mm film',
			date: { value: '2006' },
			language: 'de',
			name_translation: 'The Lives of Others'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-film', lookup: baseLookup }}>
	{#snippet template(args)}
		<FilmEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Schindler's List (commercial)" args={{ entryKey: 'schindlers-list-1993', lookup: baseLookup }}>
	{#snippet template(args)}
		<FilmEntry viewModel={schindlersListVM()} {...args} />
	{/snippet}
</Story>

<Story name="Harlan County, U.S.A. (non-commercial documentary with creator)" args={{ entryKey: 'harlan-county-usa', lookup: baseLookup }}>
	{#snippet template(args)}
		<FilmEntry viewModel={harlancountyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Das Leben der Anderen (non-English)" args={{ entryKey: 'das-leben-der-anderen', lookup: baseLookup }}>
	{#snippet template(args)}
		<FilmEntry viewModel={foreignFilmVM()} {...args} />
	{/snippet}
</Story>
