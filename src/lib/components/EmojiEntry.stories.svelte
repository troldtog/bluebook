<!--
  EmojiEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import EmojiEntry from './EmojiEntry.svelte';
	import { EmojiViewModel } from '$lib/models/EmojiViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/Emoji',
		component: EmojiEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	function emptyVM() {
		const vm = new EmojiViewModel();
		vm.id = 'untitled-emoji';
		return vm;
	}

	function thumbsUpVM() {
		return EmojiViewModel.from({
			type: 'emoji',
			id: 'emoji-thumbs-up',
			unicode: 'U+1F44D',
			official_name: 'THUMBS UP SIGN'
		});
	}

	function heartOnFireVM() {
		return EmojiViewModel.from({
			type: 'emoji',
			id: 'emoji-heart-on-fire',
			unicode: 'U+2764 U+FE0F U+200D U+1F525',
			official_name: 'HEART ON FIRE',
			variation: 'emoji presentation (U+FE0F variation selector)'
		});
	}

	function omittedVM() {
		return EmojiViewModel.from({
			type: 'emoji',
			id: 'emoji-omitted',
			unicode: 'U+1F923',
			official_name: 'ROLLING ON THE FLOOR LAUGHING',
			omitted: true
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-emoji', lookup: baseLookup }}>
	{#snippet template(args)}
		<EmojiEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Thumbs Up (U+1F44D)" args={{ entryKey: 'emoji-thumbs-up', lookup: baseLookup }}>
	{#snippet template(args)}
		<EmojiEntry viewModel={thumbsUpVM()} {...args} />
	{/snippet}
</Story>

<Story name="Heart on Fire (compound sequence)" args={{ entryKey: 'emoji-heart-on-fire', lookup: baseLookup }}>
	{#snippet template(args)}
		<EmojiEntry viewModel={heartOnFireVM()} {...args} />
	{/snippet}
</Story>

<Story name="Omitted (not rendered in cited context)" args={{ entryKey: 'emoji-omitted', lookup: baseLookup }}>
	{#snippet template(args)}
		<EmojiEntry viewModel={omittedVM()} {...args} />
	{/snippet}
</Story>
