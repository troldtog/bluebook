<!--
  FilmEntry.svelte
  Entry-type form for `@film` (R18) on the draft-2 shape.

  Fields:
    Identity     — title, commercial, creator (COND: mandatory when commercial = false),
                   production_entity (COND: present only when commercial = true), medium, date
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel

  Creator (Author) is rendered as a single-individual name input; the full
  AuthorField subcomponent is a follow-up.

  Props
  ─────
  viewModel        FilmViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { FilmViewModel } from '$lib/models/FilmViewModel.svelte';
	import DateField from './DateField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: FilmViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="film-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@film</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Title <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Schindler's List · Harlan County, U.S.A."
				bind:value={viewModel.title}
			/>
		</label>

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.commercial} />
			<span>
				Commercial release
				<span class="font-normal text-surface-400">— uncheck for student, amateur, or archival films requiring creator attribution</span>
			</span>
		</label>

		{#if !viewModel.commercial}
			<div class="space-y-3 border-l-2 border-warning-500/40 pl-5">
				<p class="text-xs text-surface-400">Creator is required for non-commercial films.</p>
				<label class="label text-sm">
					<span>Creator name <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
					<input
						class="input text-sm"
						type="text"
						placeholder="Full name as it appears on the film"
						bind:value={viewModel.creatorVM.individualsVMs[0].full_name}
						oninput={(e) => {
							viewModel.creatorVM.partiesMode = e.currentTarget.value.trim() ? 'individuals' : 'none';
						}}
					/>
				</label>
			</div>
		{/if}

		{#if viewModel.commercial}
			<label class="label text-sm">
				<span>Production entity</span>
				<input
					class="input text-sm"
					type="text"
					placeholder="Universal Pictures · BBC Films"
					bind:value={viewModel.production_entity}
				/>
			</label>
		{/if}

		<label class="label text-sm">
			<span>Medium <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="35mm film · documentary film · Blu-ray"
				bind:value={viewModel.medium}
			/>
			<p class="mt-1 text-xs text-surface-400">Physical or distribution medium as appropriate for citation context.</p>
		</label>

		<DateField label="Date" required model={viewModel.dateVM} />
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
