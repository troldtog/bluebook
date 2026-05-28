<!--
  OnlineVideoEntry.svelte
  Entry-type form for `@onlinevideo` (R18) on the draft-2 shape.

  Fields:
    Identity     — creator (MANDATORY), title, platform, date, live,
                   commercial (COND: meaningful when live = true),
                   url (COND: mandatory when live = false)
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel

  Creator (Author) is rendered as a single-individual name input; the full
  AuthorField subcomponent is a follow-up.

  Props
  ─────
  viewModel        OnlineVideoViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { OnlineVideoViewModel } from '$lib/models/OnlineVideoViewModel.svelte';
	import DateField from './DateField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: OnlineVideoViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="onlinevideo-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@onlinevideo</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Creator -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Creator</h3>

		<label class="label text-sm">
			<span>Name <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Channel or creator name as displayed on platform"
				bind:value={viewModel.creatorVM.individualsVMs[0].full_name}
				oninput={(e) => {
					viewModel.creatorVM.partiesMode = e.currentTarget.value.trim() ? 'individuals' : 'none';
				}}
			/>
		</label>
	</section>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Title <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Title as it appears on the platform"
				bind:value={viewModel.title}
			/>
		</label>

		<label class="label text-sm">
			<span>Platform <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="YouTube · Vimeo · TikTok"
				bind:value={viewModel.platform}
			/>
		</label>

		<DateField label="Date" required model={viewModel.dateVM} />

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.live} />
			<span>
				Live stream
				<span class="font-normal text-surface-400">— video was streamed in real time; URL typically unavailable</span>
			</span>
		</label>

		{#if viewModel.live}
			<div class="space-y-3 border-l-2 border-primary-500/30 pl-5">
				<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
					<input
						class="mt-0.5 checkbox"
						type="checkbox"
						checked={viewModel.commercial === true}
						onchange={(e) => {
							viewModel.commercial = e.currentTarget.checked ? true : undefined;
						}}
					/>
					<span>Commercial live stream</span>
				</label>
			</div>
		{:else}
			<label class="label text-sm">
				<span>URL <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
				<input
					class="input font-mono text-sm"
					type="url"
					placeholder="https://www.youtube.com/watch?v=..."
					bind:value={viewModel.url}
				/>
			</label>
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
				placeholder="English translation of non-English title"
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
