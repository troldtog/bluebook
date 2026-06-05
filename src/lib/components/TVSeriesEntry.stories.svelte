<!--
  TVSeriesEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import TVSeriesEntry from './TVSeriesEntry.svelte';
	import { TVSeriesViewModel } from '$lib/models/TVSeriesViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/TVSeries',
		component: TVSeriesEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	function emptyVM() {
		const vm = new TVSeriesViewModel();
		vm.id = 'untitled-tvseries';
		return vm;
	}

	function breakingBadVM() {
		return TVSeriesViewModel.from({
			type: 'tvseries',
			id: 'breaking-bad',
			title: 'Breaking Bad',
			date_type: 'released',
			distributor: 'Netflix',
			date: { value: '2013' }
		});
	}

	function successionEpisodeVM() {
		return TVSeriesViewModel.from({
			type: 'tvseries',
			id: 'succession-s4e3',
			title: 'Succession',
			episode_title: "Connor's Wedding",
			date_type: 'aired',
			distributor: 'HBO',
			date: { value: '2023-04-17' }
		});
	}

	function crownPhysicalVM() {
		return TVSeriesViewModel.from({
			type: 'tvseries',
			id: 'the-crown-dvd',
			title: 'The Crown',
			date_type: 'released',
			distributor: 'Netflix',
			date: { value: '2017' },
			hereinafter: 'The Crown'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-tvseries', lookup: baseLookup }}>
	{#snippet template(args)}
		<TVSeriesEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Breaking Bad (released, series-level)" args={{ entryKey: 'breaking-bad', lookup: baseLookup }}>
	{#snippet template(args)}
		<TVSeriesEntry viewModel={breakingBadVM()} {...args} />
	{/snippet}
</Story>

<Story name="Succession — 'Connor's Wedding' (broadcast episode)" args={{ entryKey: 'succession-s4e3', lookup: baseLookup }}>
	{#snippet template(args)}
		<TVSeriesEntry viewModel={successionEpisodeVM()} {...args} />
	{/snippet}
</Story>

<Story name="The Crown (released / DVD)" args={{ entryKey: 'the-crown-dvd', lookup: baseLookup }}>
	{#snippet template(args)}
		<TVSeriesEntry viewModel={crownPhysicalVM()} {...args} />
	{/snippet}
</Story>
