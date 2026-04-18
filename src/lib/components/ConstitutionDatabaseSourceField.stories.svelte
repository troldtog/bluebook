<!--
  ConstitutionDatabaseSourceField.stories.svelte
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ConstitutionDatabaseSourceField from './ConstitutionDatabaseSourceField.svelte';
 
  const { Story } = defineMeta({
    title: 'Atoms/ConstitutionDatabaseSourceField',
    component: ConstitutionDatabaseSourceField,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: {
          component:
            'R11-specific compound for `ConstitutionDatabaseSource`. ' +
            'Manages its own toggle — the parent binds `value` and this ' +
            'field sets it to `undefined` when the toggle is off.',
        },
      },
    },
  });
</script>
 
<!-- Off (no database source) -->
<Story name="Off" args={{ value: undefined }}>
  {#snippet template(args)}
    <ConstitutionDatabaseSourceField {...args} />
  {/snippet}
</Story>
 
<!-- On — fully populated (HeinOnline) -->
<Story
  name="HeinOnline"
  args={{
    value: {
      database_name: 'HeinOnline',
      database_currency: 'through 2024 Supp.',
      publisher: 'William S. Hein & Co.',
    },
  }}
>
  {#snippet template(args)}
    <ConstitutionDatabaseSourceField {...args} />
  {/snippet}
</Story>
 
<!-- On — mandatory fields only -->
<Story
  name="Westlaw (mandatory fields only)"
  args={{ value: { database_name: 'Westlaw', database_currency: 'current through Apr. 2025' } }}
>
  {#snippet template(args)}
    <ConstitutionDatabaseSourceField {...args} />
  {/snippet}
</Story>