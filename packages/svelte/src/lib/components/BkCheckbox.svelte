<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'checked'> {
    checked?: boolean;
    label?: string | null;
    color?: string | null;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    checked = $bindable(false),
    label = null,
    color = null,
    disabled = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<label class={['bk-check', color ? `bk-check-${color}` : '', className]}>
  <input type="checkbox" bind:checked {disabled} {...rest} />
  <span class="bk-check-box">
    <BkIcon name="check" />
  </span>
  {#if children}
    {@render children()}
  {:else if label}
    {label}
  {/if}
</label>
