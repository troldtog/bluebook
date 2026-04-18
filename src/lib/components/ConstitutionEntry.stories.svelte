<!--
  ConstitutionEntry.stories.svelte
  Covers: default empty, US Constitution (in_force), repealed (adoption_year
  visible), non-English (language + name_translation), tribal.
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ConstitutionEntry from './ConstitutionEntry.svelte';
 
  const { Story } = defineMeta({
    title: 'Entries/ConstitutionEntry',
    component: ConstitutionEntry,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: {
          component:
            'Entry-type form for `@constitution` (R11). ' +
            'COND logic: `adoption_year` is shown and required when `in_force = false`. ' +
            '`archival_method` is shown and required when `url` is populated.',
        },
      },
    },
  });
 
  // Named consts keep the Story args declarations readable.
  const empty = { type: 'constitution', id: '', jurisdiction: '', in_force: true };
 
  const usConst = {
    type: 'constitution', id: 'us-const', jurisdiction: 'U.S.', in_force: true,
    provision_histories: [
      { locator: 'amend. I' },
      { locator: 'amend. XIV', amendment_year: '1868' },
      { locator: 'amend. XVIII', repeal_year: '1933', amendment_year: '1933' },
    ],
  };
 
  const confederate = {
    type: 'constitution', id: 'confederate-const',
    jurisdiction: 'Confederate States', in_force: false,
    adoption_year: { value: '1861' },
  };
 
  const grundgesetz = {
    type: 'constitution', id: 'gg', jurisdiction: 'Germany', in_force: true,
    language: 'de',
    name_translation: 'Basic Law for the Federal Republic of Germany',
    database_source: {
      database_name: 'Gesetze im Internet',
      database_currency: 'current through Jan. 2025',
    },
  };
 
  const sanIldefonso = {
    type: 'constitution', id: 'san-ildefonso-const',
    jurisdiction: 'Pueblo de San Ildefonso', in_force: true,
    tribal_citation: 'Pueblo de San Ildefonso Const. art. IV, § 2',
  };
 
  const abaConst = {
    type: 'constitution', id: 'aba-const',
    jurisdiction: 'American Bar Association', nongovernmental: true, in_force: true,
  };
</script>
 
<!-- Empty / default -->
<Story name="Empty" args={{ entry: empty }}>
  {#snippet template(args)}
    <ConstitutionEntry {...args} />
  {/snippet}
</Story>
 
<!-- U.S. Constitution — standard in-force example -->
<Story name="U.S. Constitution" args={{ entry: usConst }}>
  {#snippet template(args)}
    <ConstitutionEntry {...args} />
  {/snippet}
</Story>
 
<!-- COND branch: in_force = false → adoption_year required and visible -->
<Story name="Repealed constitution (in_force = false)" args={{ entry: confederate }}>
  {#snippet template(args)}
    <ConstitutionEntry {...args} />
  {/snippet}
</Story>
 
<!-- Non-English: German Basic Law — language + name_translation -->
<Story name="Non-English (Grundgesetz)" args={{ entry: grundgesetz }}>
  {#snippet template(args)}
    <ConstitutionEntry {...args} />
  {/snippet}
</Story>
 
<!-- Tribal constitution -->
<Story name="Tribal constitution (Pueblo de San Ildefonso)" args={{ entry: sanIldefonso }}>
  {#snippet template(args)}
    <ConstitutionEntry {...args} />
  {/snippet}
</Story>
 
<!-- Nongovernmental — T6 abbreviation flag -->
<Story name="Nongovernmental (T6 abbreviation)" args={{ entry: abaConst }}>
  {#snippet template(args)}
    <ConstitutionEntry {...args} />
  {/snippet}
</Story>
 