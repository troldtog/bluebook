<!--
  OnlineEntry.svelte
  Entry-type form for `@online` (R18) on the draft-2 shape.

  Fields:
    Author       — author (OPTIONAL)
    Identity     — site_title, subdivision_title, title (Title struct),
                   date, url
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel
                         (@PreservedAt, @webcomment host, @ReprintedBy)

  Author (Author) is rendered as a single-individual name input; the full
  AuthorField subcomponent is a follow-up.

  Props
  ─────
  viewModel        OnlineViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { OnlineViewModel } from '$lib/models/OnlineViewModel.svelte';
	import DateField from './DateField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: OnlineViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="online-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@online</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Author (optional) -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Author</h3>

		<label class="label text-sm">
			<span>Name</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Author name — leave blank if no individual author"
				bind:value={viewModel.authorVM.individualsVMs[0].full_name}
				oninput={(e) => {
					viewModel.authorVM.partiesMode = e.currentTarget.value.trim() ? 'individuals' : 'none';
				}}
			/>
			<p class="mt-1 text-xs text-surface-400">BIB judgment. Omit when the site itself is the author or author is unknown.</p>
		</label>
	</section>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Site title <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="U.S. Department of Justice · Brookings Institution"
				bind:value={viewModel.site_title}
			/>
		</label>

		<label class="label text-sm">
			<span>Subdivision title</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Blog · News · Reports"
				bind:value={viewModel.subdivision_title}
			/>
			<p class="mt-1 text-xs text-surface-400">Named section, blog, or subdivision of the site, if applicable.</p>
		</label>

		<!-- Article/page title (Title struct: text + real flag) -->
		<div class="space-y-3">
			<label class="label text-sm">
				<span>Article / page title</span>
				<input
					class="input text-sm"
					type="text"
					placeholder="Title of the specific page or article"
					bind:value={viewModel.titleVM.text}
				/>
			</label>
			{#if viewModel.titleVM.text.trim()}
				<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none pl-1">
					<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.titleVM.real} />
					<span>
						Real title
						<span class="font-normal text-surface-400">— taken from the page heading; uncheck if bibliographer-composed</span>
					</span>
				</label>
			{/if}
		</div>

		<DateField label="Date" model={viewModel.dateVM} />

		<label class="label text-sm">
			<span>URL <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input font-mono text-sm"
				type="url"
				placeholder="https://www.justice.gov/..."
				bind:value={viewModel.url}
			/>
		</label>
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
