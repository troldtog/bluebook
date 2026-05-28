<!--
  SoftwareEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import SoftwareEntry from './SoftwareEntry.svelte';
	import { SoftwareViewModel } from '$lib/models/SoftwareViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Software',
		component: SoftwareEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	const graphWithEmulation = new MockBibLookup({
		entries: {
			'dosbox': { label: 'DOSBox' }
		},
		relations: [
			{ type: '@EmulatedVia', source: 'wordperfect-5', target: 'dosbox', inverseConnectorLabel: 'Emulated via' }
		]
	});

	function emptyVM() {
		const vm = new SoftwareViewModel();
		vm.id = 'untitled-software';
		return vm;
	}

	function wordVM() {
		return SoftwareViewModel.from({
			type: 'software',
			id: 'microsoft-word-365',
			developer: 'Microsoft',
			name: 'Word',
			version: '365',
			platform: 'Windows'
		});
	}

	function emacsVM() {
		return SoftwareViewModel.from({
			type: 'software',
			id: 'gnu-emacs',
			developer: 'Free Software Foundation',
			name: 'GNU Emacs',
			version: '29.1',
			platform: 'Linux/macOS/Windows'
		});
	}

	function wordPerfectVM() {
		return SoftwareViewModel.from({
			type: 'software',
			id: 'wordperfect-5',
			developer: 'WordPerfect Corporation',
			name: 'WordPerfect',
			version: '5.1',
			platform: 'DOS'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-software', lookup: baseLookup }}>
	{#snippet template(args)}
		<SoftwareEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Microsoft Word 365" args={{ entryKey: 'microsoft-word-365', lookup: baseLookup }}>
	{#snippet template(args)}
		<SoftwareEntry viewModel={wordVM()} {...args} />
	{/snippet}
</Story>

<Story name="GNU Emacs (open source)" args={{ entryKey: 'gnu-emacs', lookup: baseLookup }}>
	{#snippet template(args)}
		<SoftwareEntry viewModel={emacsVM()} {...args} />
	{/snippet}
</Story>

<Story name="WordPerfect 5.1 (with @EmulatedVia relation)" args={{ entryKey: 'wordperfect-5', lookup: graphWithEmulation }}>
	{#snippet template(args)}
		<SoftwareEntry viewModel={wordPerfectVM()} {...args} />
	{/snippet}
</Story>
