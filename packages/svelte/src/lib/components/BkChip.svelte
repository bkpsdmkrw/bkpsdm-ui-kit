<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    type?: string | null;
    removable?: boolean;
    onremove?: () => void;
    class?: string;
    children?: Snippet;
  }

  let {
    type = null,
    removable = false,
    onremove,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<span class={['bk-chip', type ? `bk-chip-${type}` : '', className]} {...rest}>
  {@render children?.()}
  {#if removable}
    <button
      type="button"
      class="bk-chip-remove"
      aria-label="Hapus chip"
      onclick={() => onremove?.()}
    >
      <BkIcon name="x" />
    </button>
  {/if}
</span>
