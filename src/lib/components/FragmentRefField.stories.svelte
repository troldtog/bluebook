<!--
  FragmentRefField.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import FragmentRefField from './FragmentRefField.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Atoms/FragmentRefField',
		component: FragmentRefField,
		tags: ['autodocs']
	});

	const lookup = new MockBibLookup({
		entries: {
			'jurisdiction-us': { label: 'U.S.' },
			'scheme-statute-section': { label: 'statute_section' }
		}
	});
</script>

<Story name="Unset" args={{ value: undefined, label: 'Jurisdiction', lookup, required: false }}>
	{#snippet template(args)}
		<FragmentRefField {...args} />
	{/snippet}
</Story>

<Story
	name="Resolved label"
	args={{ value: 'jurisdiction-us', label: 'Jurisdiction', lookup, required: true }}
>
	{#snippet template(args)}
		<FragmentRefField {...args} />
	{/snippet}
</Story>

<Story
	name="Required + unset"
	args={{ value: undefined, label: 'Jurisdiction', lookup, required: true }}
>
	{#snippet template(args)}
		<FragmentRefField {...args} />
	{/snippet}
</Story>

<Story
	name="Statute pincite scheme"
	args={{ value: 'scheme-statute-section', label: 'Pincite scheme', lookup }}
>
	{#snippet template(args)}
		<FragmentRefField {...args} />
	{/snippet}
</Story>
