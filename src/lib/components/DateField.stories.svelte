<!--
  DateField.stories.svelte
  Stories construct DateViewModel instances directly, mirroring how a parent
  entry component would use the field in practice.
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import DateField from './DateField.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/DateField',
    component: DateField,
    tags: ['autodocs'],
    parameters: {
      docs: {
        description: {
          component:
            'Progressive-precision date editor. Binds to a `DateViewModel` instance. ' +
            'All parsing, assembly, and validation lives in the model; ' +
            'this component is pure presentation.',
        },
      },
    },
  });
</script>

<script>
  import { DateViewModel } from '$lib/models/DateViewModel.svelte';
</script>

<!-- Year only — empty starting state -->
<Story name="Empty" args={{
  model: new DateViewModel(),
  label: "Date",
  required: true
}}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Pre-populated: year only -->
<Story name="Pre-populated: year" args={{
   model: DateViewModel.from({ value: '1789' }),
   label: "Date" 
}}>
  {#snippet template(args)}
    <DateField {...args}/>
  {/snippet}
</Story>


<!-- Day precision -->
<Story name="Day precision" args={{
 model: DateViewModel.from({ value: '2024-03-15' }),
 label: "Filing date"
}}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Minute precision with TZ -->
<Story name="Minute precision (with TZ)" args={{
  model: DateViewModel.from({ value: '2024-11-07', timestamp: '09:14 EST' }),
  label: "Posted"
}}>
  {#snippet template(args)}
    <DateField {...args}/>
  {/snippet}
</Story>

<!-- Second precision -->
<Story name="Second precision" args={{
  model: DateViewModel.from({ value: '2023-06-01', timestamp: '14:32:08 UTC' }),
  label: "Sent"
}}>
  {#snippet template(args)}
    <DateField {...args}/>
  {/snippet}
</Story>

<!-- Validation errors visible — February 30th -->
<Story name="Validation error (Feb 30)" args={{
  model: DateViewModel.from({ value: '2024-02-30' }),
  label: "Date"
}}>
  {#snippet template(args)}
    <DateField {...args}  />
  {/snippet}
</Story>

<!-- BCE year — Plato, ca. 350 BCE -->
<Story name="BCE year (Plato)" args={{
  model: DateViewModel.from({ value: '-0349' }),
  label: "Date"
}}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- 1 BCE edge case — ISO 0000 -->
<Story name="With ISO 0000 (1 BCE)" args={{
  model: DateViewModel.from({ value: '0000-00-00' }),
  label: "Date"
}}>
  {#snippet template(args)}
    <DateField {...args} />
  {/snippet}
</Story>

<!-- Disabled -->
<Story name="Disabled" args={{
  model: DateViewModel.from({ value: '1988-06-01' }),
  label: "Date",
  disabled: true
}}>
  {#snippet template(args)}
    <DateField
      {...args}
    />
  {/snippet}
</Story>
