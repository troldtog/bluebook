<!--
  SocialMediaPostEntry.svelte
  Entry-type form for `@socialmediapost` (R18) on the draft-2 shape.

  Fields:
    Identity     — proper_name, handle, platform, content_type (text|image|video),
                   title (Title struct; OPTIONAL), date, url,
                   post_type (post|profile|repost|federated),
                   repost_from_name (COND: mandatory when post_type = repost),
                   repost_from_handle (COND: mandatory when post_type = repost),
                   instance (COND: federated instance for Mastodon-style platforms)
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel

  Props
  ─────
  viewModel        SocialMediaPostViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { SocialMediaPostViewModel } from '$lib/models/SocialMediaPostViewModel.svelte';
	import DateField from './DateField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: SocialMediaPostViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="socialmediapost-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@socialmediapost</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Poster identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Poster</h3>

		<label class="label text-sm">
			<span>Proper name</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Display name as shown on profile"
				bind:value={viewModel.proper_name}
			/>
			<p class="mt-1 text-xs text-surface-400">Real name or organization name when known; omit when the handle is the sole identifier.</p>
		</label>

		<label class="label text-sm">
			<span>Handle <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="@potus · @scotus · @legalscholar"
				bind:value={viewModel.handle}
			/>
		</label>

		<label class="label text-sm">
			<span>Platform <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Twitter/X · Mastodon · Facebook · Instagram"
				bind:value={viewModel.platform}
			/>
		</label>
	</section>

	<!-- Post content -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Content</h3>

		<div class="space-y-1.5">
			<span class="block text-sm font-medium">
				Content type <span class="text-error-500 ml-0.5" aria-hidden="true">*</span>
			</span>
			<div class="flex gap-4 text-sm">
				{#each ['text', 'image', 'video'] as ct}
					<label class="flex cursor-pointer items-center gap-1.5 select-none">
						<input
							class="radio"
							type="radio"
							name="smp-content-type-{entryKey}"
							value={ct}
							bind:group={viewModel.content_type}
						/>
						<span class="capitalize">{ct}</span>
					</label>
				{/each}
			</div>
		</div>

		<!-- Title (Title struct: text + real flag) -->
		<div class="space-y-3">
			<label class="label text-sm">
				<span>Title / first line</span>
				<input
					class="input text-sm"
					type="text"
					placeholder="First line of the post or descriptive label"
					bind:value={viewModel.titleVM.text}
				/>
			</label>
			{#if viewModel.titleVM.text.trim()}
				<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none pl-1">
					<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.titleVM.real} />
					<span>
						Real title
						<span class="font-normal text-surface-400">— taken verbatim from the post; uncheck if bibliographer-composed</span>
					</span>
				</label>
			{/if}
		</div>

		<DateField label="Date" required model={viewModel.dateVM} />

		<label class="label text-sm">
			<span>URL <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input font-mono text-sm"
				type="url"
				placeholder="https://x.com/potus/status/..."
				bind:value={viewModel.url}
			/>
		</label>
	</section>

	<!-- Post type and conditional fields -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Post type</h3>

		<div class="space-y-1.5">
			<span class="block text-sm font-medium">
				Type <span class="text-error-500 ml-0.5" aria-hidden="true">*</span>
			</span>
			<div class="flex flex-wrap gap-4 text-sm">
				{#each ['post', 'profile', 'repost', 'federated'] as pt}
					<label class="flex cursor-pointer items-center gap-1.5 select-none">
						<input
							class="radio"
							type="radio"
							name="smp-post-type-{entryKey}"
							value={pt}
							bind:group={viewModel.post_type}
						/>
						<span class="capitalize">{pt}</span>
					</label>
				{/each}
			</div>
		</div>

		{#if viewModel.post_type === 'repost'}
			<div class="space-y-3 border-l-2 border-warning-500/40 pl-5">
				<label class="label text-sm">
					<span>Original poster name <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
					<input
						class="input text-sm"
						type="text"
						placeholder="Name of the original poster"
						bind:value={viewModel.repost_from_name}
					/>
				</label>
				<label class="label text-sm">
					<span>Original poster handle <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
					<input
						class="input font-mono text-sm"
						type="text"
						placeholder="@originalhandle"
						bind:value={viewModel.repost_from_handle}
					/>
				</label>
			</div>
		{/if}

		{#if viewModel.post_type === 'federated'}
			<div class="space-y-3 border-l-2 border-primary-500/30 pl-5">
				<label class="label text-sm">
					<span>Instance</span>
					<input
						class="input font-mono text-sm"
						type="text"
						placeholder="mastodon.social · law.builders"
						bind:value={viewModel.instance}
					/>
					<p class="mt-1 text-xs text-surface-400">Home instance for federated / ActivityPub platforms.</p>
				</label>
			</div>
		{/if}
	</section>

	<!-- Cross-cutting -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Cross-cutting</h3>

		<label class="label text-sm">
			<span>Hereinafter</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="short form for subsequent citations"
				bind:value={viewModel.hereinafter}
			/>
		</label>

		<label class="label text-sm">
			<span>Language <span class="font-normal text-surface-400">(ISO 639-1)</span></span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="de · fr · zh · ko"
				bind:value={viewModel.language}
			/>
		</label>

		<label class="label text-sm">
			<span>Name translation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="English translation of non-English content"
				bind:value={viewModel.name_translation}
			/>
		</label>

		<label class="label text-sm">
			<span>Tribal citation</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Tribal Nation's own citation format"
				bind:value={viewModel.tribal_citation}
			/>
		</label>

		<label class="label text-sm">
			<span>Org. document symbol</span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="A/56/PV.1 · WT/DS152/R"
				bind:value={viewModel.org_doc_symbol}
			/>
		</label>

		<label class="label text-sm">
			<span>Org. sales number</span>
			<input
				class="input font-mono text-sm"
				type="text"
				placeholder="E.80.XVI.3"
				bind:value={viewModel.org_sales_number}
			/>
		</label>
	</section>

	<!-- Incoming relations -->
	<section class="py-5">
		<IncomingRelationsPanel {entryKey} {lookup} {onOpenRelation} />
	</section>
</div>
