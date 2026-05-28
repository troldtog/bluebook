<!--
  ImageEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import ImageEntry from './ImageEntry.svelte';
	import { ImageViewModel } from '$lib/models/ImageViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Image',
		component: ImageEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup({
		entries: {
			'nytimes-article-1936': { label: 'New York Times, Nov. 3, 1936' }
		}
	});

	function emptyVM() {
		const vm = new ImageViewModel();
		vm.id = 'untitled-image';
		return vm;
	}

	function standalonePhotoVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'dorothea-lange-migrant-mother',
			author: { parties: [{ full_name: 'Dorothea Lange' }] },
			title: { text: 'Migrant Mother', real: true },
			type_label: 'Photograph',
			date: { value: '1936' },
			source_relationship: 'standalone'
		});
	}

	function inWorkFigureVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'census-fig-2',
			title: { text: 'Figure 2: Population Distribution by State', real: true },
			type_label: 'Figure',
			source_relationship: 'in_work',
			host_key: 'nytimes-article-1936'
		});
	}

	function reprintChartVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'gdp-chart-reprint',
			title: { text: 'GDP Growth 2000–2024', real: true },
			type_label: 'Chart',
			date: { value: '2024' },
			source_relationship: 'reprint',
			reprint_publisher: 'Harvard Law Review',
			reprint_date: { value: '2024-06' }
		});
	}

	function composedTitleVM() {
		return ImageViewModel.from({
			type: 'image',
			id: 'map-voting-districts',
			title: { text: 'Voting District Map for the 2024 General Election', real: false },
			type_label: 'Map',
			date: { value: '2024-10' },
			source_relationship: 'standalone',
			hereinafter: 'Voting District Map'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-image', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Migrant Mother (standalone photograph with author)" args={{ entryKey: 'dorothea-lange-migrant-mother', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={standalonePhotoVM()} {...args} />
	{/snippet}
</Story>

<Story name="Figure in work (in_work, references host)" args={{ entryKey: 'census-fig-2', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={inWorkFigureVM()} {...args} />
	{/snippet}
</Story>

<Story name="Chart reprint (reprint_publisher + reprint_date)" args={{ entryKey: 'gdp-chart-reprint', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={reprintChartVM()} {...args} />
	{/snippet}
</Story>

<Story name="Bibliographer-composed title (real = false)" args={{ entryKey: 'map-voting-districts', lookup: baseLookup }}>
	{#snippet template(args)}
		<ImageEntry viewModel={composedTitleVM()} {...args} />
	{/snippet}
</Story>
