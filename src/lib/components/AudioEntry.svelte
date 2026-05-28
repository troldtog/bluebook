<!--
  AudioEntry.svelte
  Entry-type form for `@audio` (R18) on the draft-2 shape.

  Fields:
    Publication  — published (bool)
    Creator      — creator (COND: mandatory when published = true)
    Nature       — nature (COND: mandatory when published = false)
    Identity     — track_title, album_title, label, medium, commercial,
                   subtype (track | single | episodic),
                   series_title (COND: mandatory when subtype = episodic),
                   date
    Cross-cutting — hereinafter, language, name_translation, tribal_citation,
                    org_doc_symbol, org_sales_number
    Incoming relations — read-only chip panel

  Creator (Author) is rendered as a single-individual name input; the full
  AuthorField subcomponent is a follow-up.

  Props
  ─────
  viewModel        AudioViewModel
  lookup           BibLookup
  entryKey         BibKey
  onOpenRelation   (relationKey: BibKey) => void       optional
-->
<script lang="ts">
	import type { BibKey } from '$lib/models/bib';
	import type { BibLookup } from '$lib/models/BibLookup';
	import type { AudioViewModel } from '$lib/models/AudioViewModel.svelte';
	import DateField from './DateField.svelte';
	import IncomingRelationsPanel from './IncomingRelationsPanel.svelte';

	interface Props {
		viewModel: AudioViewModel;
		lookup: BibLookup;
		entryKey: BibKey;
		onOpenRelation?: (relationKey: BibKey) => void;
	}

	let { viewModel, lookup, entryKey, onOpenRelation }: Props = $props();
</script>

<div class="audio-entry space-y-0 divide-y divide-surface-300/40">
	<header class="flex items-center gap-2.5 pb-4">
		<span class="variant-filled-tertiary chip px-2 py-0.5 font-mono text-xs">@audio</span>
		<span class="text-xs font-medium tracking-wide text-surface-400">R18</span>
	</header>

	<!-- Publication status -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Publication</h3>

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.published} />
			<span>
				Published recording
				<span class="font-normal text-surface-400">— commercially released or formally distributed; uncheck for archival, oral argument, or other unpublished recordings</span>
			</span>
		</label>

		{#if viewModel.published}
			<div class="space-y-3 border-l-2 border-primary-500/30 pl-5">
				<label class="label text-sm">
					<span>Creator <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
					<input
						class="input text-sm"
						type="text"
						placeholder="Performer, artist, or band name"
						bind:value={viewModel.creatorVM.individualsVMs[0].full_name}
						oninput={(e) => {
							viewModel.creatorVM.partiesMode = e.currentTarget.value.trim() ? 'individuals' : 'none';
						}}
					/>
				</label>
			</div>
		{:else}
			<div class="space-y-3 border-l-2 border-warning-500/40 pl-5">
				<label class="label text-sm">
					<span>Nature <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
					<input
						class="input text-sm"
						type="text"
						placeholder="oral argument recording · field recording · court audio"
						bind:value={viewModel.nature}
					/>
					<p class="mt-1 text-xs text-surface-400">Describe what the recording is; used in place of creator for unpublished audio.</p>
				</label>
			</div>
		{/if}
	</section>

	<!-- Identity -->
	<section class="space-y-4 py-5">
		<h3 class="text-xs font-semibold tracking-widest text-surface-400 uppercase">Identity</h3>

		<label class="label text-sm">
			<span>Track title <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Respect · Serial Podcast S1E01"
				bind:value={viewModel.track_title}
			/>
		</label>

		<label class="label text-sm">
			<span>Album title</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="I Never Loved a Man the Way I Love You"
				bind:value={viewModel.album_title}
			/>
		</label>

		<label class="label text-sm">
			<span>Label</span>
			<input
				class="input text-sm"
				type="text"
				placeholder="Atlantic Records · Columbia Records"
				bind:value={viewModel.label}
			/>
		</label>

		<label class="label text-sm">
			<span>Medium <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
			<input
				class="input text-sm"
				type="text"
				placeholder="digital download · vinyl record · audio podcast · CD"
				bind:value={viewModel.medium}
			/>
		</label>

		<label class="flex cursor-pointer items-start gap-2.5 text-sm select-none">
			<input class="mt-0.5 checkbox" type="checkbox" bind:checked={viewModel.commercial} />
			<span>Commercial release</span>
		</label>

		<div class="space-y-1.5">
			<span class="block text-sm font-medium">
				Subtype <span class="text-error-500 ml-0.5" aria-hidden="true">*</span>
			</span>
			<div class="flex gap-4 text-sm">
				{#each ['track', 'single', 'episodic'] as sub}
					<label class="flex cursor-pointer items-center gap-1.5 select-none">
						<input
							class="radio"
							type="radio"
							name="audio-subtype-{entryKey}"
							value={sub}
							bind:group={viewModel.subtype}
						/>
						<span class="capitalize">{sub}</span>
					</label>
				{/each}
			</div>
		</div>

		{#if viewModel.subtype === 'episodic'}
			<div class="space-y-3 border-l-2 border-warning-500/40 pl-5">
				<label class="label text-sm">
					<span>Series title <span class="text-error-500 ml-0.5" aria-hidden="true">*</span></span>
					<input
						class="input text-sm"
						type="text"
						placeholder="Serial · This American Life · Radiolab"
						bind:value={viewModel.series_title}
					/>
					<p class="mt-1 text-xs text-surface-400">Required for episodic audio such as podcasts.</p>
				</label>
			</div>
		{/if}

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
