<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'checked'> {
    checked?: boolean;
    label?: string | null;
    success?: boolean;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    checked = $bindable(false),
    label = null,
    success = false,
    disabled = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<label class={['bk-switch', success ? 'bk-switch-success' : '', className]}>
  <input type="checkbox" bind:checked {disabled} {...rest} />
  <span class="bk-switch-track"></span>
  {#if children}
    {@render children()}
  {:else if label}
    {label}
  {/if}
</label>
