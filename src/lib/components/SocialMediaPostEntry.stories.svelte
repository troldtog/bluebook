<!--
  SocialMediaPostEntry.stories.svelte
-->
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { fn } from 'storybook/test';
	import SocialMediaPostEntry from './SocialMediaPostEntry.svelte';
	import { SocialMediaPostViewModel } from '$lib/models/SocialMediaPostViewModel.svelte';
	import { MockBibLookup } from '$lib/models/MockBibLookup';

	const { Story } = defineMeta({
		title: 'Entries/SocialMediaPost',
		component: SocialMediaPostEntry,
		tags: ['autodocs'],
		args: { onOpenRelation: fn() }
	});

	const baseLookup = new MockBibLookup();

	function emptyVM() {
		const vm = new SocialMediaPostViewModel();
		vm.id = 'untitled-smp';
		return vm;
	}

	function tweetVM() {
		return SocialMediaPostViewModel.from({
			type: 'socialmediapost',
			id: 'potus-tweet-jan6',
			proper_name: 'Donald J. Trump',
			handle: '@realDonaldTrump',
			platform: 'Twitter/X',
			content_type: 'text',
			title: {
				text: 'These are the things and events that happen when a sacred landslide election victory is so unceremoniously & viciously stripped away from great patriots who have been badly & unfairly treated for so long.',
				real: true
			},
			date: { value: '2021-01-06', timestamp: '14:24 ET' },
			url: 'https://x.com/realDonaldTrump/status/1346948955443130368',
			post_type: 'post'
		});
	}

	function repostVM() {
		return SocialMediaPostViewModel.from({
			type: 'socialmediapost',
			id: 'retweet-legal-scholar',
			handle: '@LegalScholar',
			platform: 'Twitter/X',
			content_type: 'text',
			date: { value: '2024-03-15', timestamp: '10:30 EST' },
			url: 'https://x.com/LegalScholar/status/example',
			post_type: 'repost',
			repost_from_name: 'Jane Smith',
			repost_from_handle: '@JaneSmithLaw'
		});
	}

	function mastodonVM() {
		return SocialMediaPostViewModel.from({
			type: 'socialmediapost',
			id: 'mastodon-law-builders',
			proper_name: 'Legal Tech Lab',
			handle: '@legaltechlab',
			platform: 'Mastodon',
			content_type: 'text',
			title: { text: 'Excited to announce our new open-source brief analyzer!', real: true },
			date: { value: '2024-05-10', timestamp: '09:00 UTC' },
			url: 'https://law.builders/@legaltechlab/example',
			post_type: 'federated',
			instance: 'law.builders'
		});
	}

	function profileVM() {
		return SocialMediaPostViewModel.from({
			type: 'socialmediapost',
			id: 'scotus-profile',
			proper_name: 'Supreme Court of the United States',
			handle: '@SCOTUSblog',
			platform: 'Twitter/X',
			content_type: 'text',
			date: { value: '2024' },
			url: 'https://x.com/SCOTUSblog',
			post_type: 'profile'
		});
	}
</script>

<Story name="Empty" args={{ entryKey: 'untitled-smp', lookup: baseLookup }}>
	{#snippet template(args)}
		<SocialMediaPostEntry viewModel={emptyVM()} {...args} />
	{/snippet}
</Story>

<Story name="Twitter/X post (text, timestamped)" args={{ entryKey: 'potus-tweet-jan6', lookup: baseLookup }}>
	{#snippet template(args)}
		<SocialMediaPostEntry viewModel={tweetVM()} {...args} />
	{/snippet}
</Story>

<Story name="Repost (repost_from fields required)" args={{ entryKey: 'retweet-legal-scholar', lookup: baseLookup }}>
	{#snippet template(args)}
		<SocialMediaPostEntry viewModel={repostVM()} {...args} />
	{/snippet}
</Story>

<Story name="Mastodon / federated (with instance)" args={{ entryKey: 'mastodon-law-builders', lookup: baseLookup }}>
	{#snippet template(args)}
		<SocialMediaPostEntry viewModel={mastodonVM()} {...args} />
	{/snippet}
</Story>

<Story name="Profile citation (post_type = profile)" args={{ entryKey: 'scotus-profile', lookup: baseLookup }}>
	{#snippet template(args)}
		<SocialMediaPostEntry viewModel={profileVM()} {...args} />
	{/snippet}
</Story>
