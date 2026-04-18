<!--
  ProvisionHistoryField.stories.svelte
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ProvisionHistoryField from './ProvisionHistoryField.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/ProvisionHistoryField',
    component: ProvisionHistoryField,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: {
          component:
            'Editor for one `ProvisionHistory` entry. ' +
            'Used in the `@constitution`, `@statute`, `@rule`, and `@modelcode` forms. ' +
            '`RelatedAuthority` is currently an inline stub.',
        },
      },
    },
  });
</script>

<!-- Empty — just a locator, nothing else set -->
<Story name="Empty">
  <ProvisionHistoryField value={{ locator: '' }} index={0} />
</Story>

<!-- Populated — 18th Amendment repealed and replaced -->
<Story name="Repeal + amendment">
  <ProvisionHistoryField
    value={{ locator: 'amend. XVIII', repeal_year: '1933', amendment_year: '1933' }}
    index={0}
  />
</Story>

<!-- With related authority (connector stub visible) -->
<Story name="With related authority">
  <ProvisionHistoryField
    value={{
      locator: 'art. I, § 8, cl. 3',
      related_authority: {
        connector: 'construed in',
        authority: 'wickard-v-filburn',
      },
    }}
    index={2}
  />
</Story>

<!-- With remove button -->
<Story name="Removable">
  <ProvisionHistoryField
    value={{ locator: 'art. IV, § 2, cl. 3' }}
    index={0}
    onremove={() => console.log('remove clicked')}
  />
</Story>
