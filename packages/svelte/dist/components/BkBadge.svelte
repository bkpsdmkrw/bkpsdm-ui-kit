<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    type?: string;
    soft?: boolean;
    dot?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    type = 'primary',
    soft = false,
    dot = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  const variant = $derived(soft ? `bk-badge-soft-${type}` : `bk-badge-${type}`);
</script>

<span class={['bk-badge', variant, className]} {...rest}>
  {#if dot}
    <span class="bk-badge-dot"></span>
  {/if}
  {@render children?.()}
</span>
