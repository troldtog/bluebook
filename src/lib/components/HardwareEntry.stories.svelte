<!--
  HardwareEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import HardwareEntry from './HardwareEntry.svelte';
	import { HardwareViewModel } from '$lib/models/HardwareViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Hardware',
		component: HardwareEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	function emptyVM() {
		const vm = new HardwareViewModel();
		vm.id = 'untitled-hardware';
		return vm;
	}

	function iPhoneVM() {
		return HardwareViewModel.from({
			type: 'hardware',
			id: 'apple-iphone-15-pro',
			manufacturer: 'Apple',
			model_name: 'iPhone 15 Pro',
			model_number: 'A3290',
			sku: 'MTQQ3LL/A'
		});
	}

	function labelWriterVM() {
		return HardwareViewModel.from({
			type: 'hardware',
			id: 'dymo-lw450-turbo',
			manufacturer: 'DYMO',
			model_name: 'LabelWriter 450 Turbo',
			model_number: '1750283'
		});
	}

	function arduinoVM() {
		return HardwareViewModel.from({
			type: 'hardware',
			id: 'arduino-uno-r3',
			manufacturer: 'Arduino',
			model_name: 'Uno R3',
			hereinafter: 'Arduino Uno'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-hardware', lookup: baseLookup }}>
	{#snippet template(args)}
		<HardwareEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Apple iPhone 15 Pro (with model number and SKU)" args={{ entryKey: 'apple-iphone-15-pro', lookup: baseLookup }}>
	{#snippet template(args)}
		<HardwareEntry viewModel={iPhoneVM()} {...args} />
	{/snippet}
</Story>

<Story name="DYMO LabelWriter 450 Turbo (model number only)" args={{ entryKey: 'dymo-lw450-turbo', lookup: baseLookup }}>
	{#snippet template(args)}
		<HardwareEntry viewModel={labelWriterVM()} {...args} />
	{/snippet}
</Story>

<Story name="Arduino Uno R3 (with hereinafter)" args={{ entryKey: 'arduino-uno-r3', lookup: baseLookup }}>
	{#snippet template(args)}
		<HardwareEntry viewModel={arduinoVM()} {...args} />
	{/snippet}
</Story>
