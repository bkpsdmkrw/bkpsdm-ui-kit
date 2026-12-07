<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    icon?: string;
    title?: string;
    text?: string | null;
    class?: string;
    children?: Snippet;
  }

  let {
    icon = 'folder',
    title = 'Belum ada data',
    text = null,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<div class={['bk-empty', className]} {...rest}>
  <div class="bk-empty-icon">
    <BkIcon name={icon} />
  </div>
  <div class="bk-empty-title">{title}</div>
  {#if text}
    <div class="bk-empty-text">{text}</div>
  {/if}
  {@render children?.()}
</div>
