<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'value' | 'group'> {
    group?: string | number | boolean | null;
    value: string | number | boolean;
    name?: string | null;
    label?: string | null;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    group = $bindable(null),
    value,
    name = null,
    label = null,
    disabled = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<label class={['bk-radio', className]}>
  <input
    type="radio"
    name={name ?? undefined}
    checked={group === value}
    {disabled}
    onchange={() => {
      group = value;
    }}
    {...rest}
  />
  <span class="bk-radio-box"></span>
  {#if children}
    {@render children()}
  {:else if label}
    {label}
  {/if}
</label>
