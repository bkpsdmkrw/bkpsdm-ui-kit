<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    icon?: string | null;
    title?: string | null;
    sub?: string | null;
    hover?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    icon = null,
    title = null,
    sub = null,
    hover = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<div class={['bk-list-item', hover ? 'is-hover' : '', className]} {...rest}>
  {#if icon}
    <BkIcon name={icon} />
  {/if}
  <div class="bk-flex-col bk-gap-1" style="flex: 1">
    {#if title}
      <span class="bk-list-item-title">{title}</span>
    {/if}
    {#if sub}
      <span class="bk-list-item-sub">{sub}</span>
    {/if}
  </div>
  {@render children?.()}
</div>
