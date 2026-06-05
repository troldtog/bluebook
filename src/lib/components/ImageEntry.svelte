<!--
  ImageEntry.svelte
  Entry-type form for `@image` (R18) on the draft-2 shape.

  Fields:
    Author            — author (OPTIONAL; BIB judgment)
    Identity          — title (Title struct, MANDATORY), type_label, date
    Cross-cutting     — hereinafter, language, name_translation, tribal_citation,
                        org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel

  Author (Author) is rendered as a single-individual name input; the full
  AuthorField subcomponent is a follow-up.

  Props
  ─────
  viewModel        ImageViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { ImageViewModel } from '$lib/models/ImageViewModel.svelte';
	import DateField from './DateField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: ImageViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="image-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@image</span>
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
				placeholder="Photographer or artist name — omit if not relevant"
				bind:value={viewModel.authorVM.individualsVMs[0].full_name}
				oninput={(e) => {
					viewModel.authorVM.partiesMode = e.currentTarget.value.trim() ? 'individuals' : 'none';
				}}
			/>
			<p class="mt-1 text-xs text-surface-400">BIB judgment — include when the author's identity is legally or scholastically relevant.</p>
		</label>
	</section>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<!-- Title type toggle (Named work / Unnamed work) -->
		<div class="space-y-1.5">
			<span class="block text-sm font-medium">Title type</span>
			<div class="flex gap-4 text-sm">
				<label class="flex cursor-pointer items-center gap-1.5 select-none">
					<input
						class="radio"
						type="radio"
						name="image-title-type-{entryKey}"
						checked={viewModel.titleVM.real}
						onchange={() => (viewModel.titleVM.real = true)}
					/>
					<span>Named work</span>
				</label>
				<label class="flex cursor-pointer items-center gap-1.5 select-none">
					<input
						class="radio"
						type="radio"
						name="image-title-type-{entryKey}"
						checked={!viewModel.titleVM.real}
						onchange={() => (viewModel.titleVM.real = false)}
					/>
					<span>Unnamed work</span>
				</label>
			</div>
		</div>

		<!-- Title / Description (always required) -->
		<label class="label text-sm">
			<span>
				{viewModel.titleVM.real ? 'Title' : 'Description'}
				<span class="text-error-500 ml-0.5" aria-hidden="true">*</span>
			</span>
			<input
				class="input text-sm"
				type="text"
				placeholder={viewModel.titleVM.real
					? 'Title as it appears with the image'
					: 'Bibliographer-composed descriptive phrase (e.g., Photograph of Bill Clinton)'}
				bind:value={viewModel.titleVM.text}
			/>
		</label>

		<label class="label text-sm">
			<span>Image type <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Photograph · Map · Figure · Chart · Illustration"
				bind:value={viewModel.type_label}
			/>
		</label>

		<DateField label="Date" model={viewModel.dateVM} />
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
