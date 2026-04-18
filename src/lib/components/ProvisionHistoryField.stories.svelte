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
<Story name="Empty" args={{ value: { locator: '' }, index: 0 }}>
  {#snippet template(args)}
    <ProvisionHistoryField {...args} />
  {/snippet}
</Story>
 
<!-- Populated — 18th Amendment repealed and replaced -->
<Story
  name="Repeal + amendment"
  args={{ value: { locator: 'amend. XVIII', repeal_year: '1933', amendment_year: '1933' }, index: 0 }}
>
  {#snippet template(args)}
    <ProvisionHistoryField {...args} />
  {/snippet}
</Story>
 
<!-- With related authority (connector stub visible) -->
<Story
  name="With related authority"
  args={{
    value: {
      locator: 'art. I, § 8, cl. 3',
      related_authority: { connector: 'construed in', authority: 'wickard-v-filburn' },
    },
    index: 2,
  }}
>
  {#snippet template(args)}
    <ProvisionHistoryField {...args} />
  {/snippet}
</Story>
 
<!-- onremove is a function — can't live in args; wired manually after spread -->
<Story name="Removable" args={{ value: { locator: 'art. IV, § 2, cl. 3' }, index: 0 }}>
  {#snippet template(args)}
    <ProvisionHistoryField {...args} onremove={() => console.log('remove clicked')} />
  {/snippet}
</Story>