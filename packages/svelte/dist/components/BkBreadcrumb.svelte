<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import { visitWithInertia } from '../inertia.js';
  import type { BkBreadcrumbItem, InertiaVisitOptions } from '../types.js';

  interface Props extends HTMLAttributes<HTMLElement> {
    items?: BkBreadcrumbItem[];
    home?: boolean;
    inertia?: boolean | InertiaVisitOptions;
    onnavigate?: (item: BkBreadcrumbItem, event: MouseEvent) => void;
    class?: string;
  }

  let {
    items = [],
    home = true,
    inertia = true,
    onnavigate,
    class: className = '',
    ...rest
  }: Props = $props();

  function handleClick(item: BkBreadcrumbItem, event: MouseEvent) {
    onnavigate?.(item, event);
    if (event.defaultPrevented || !item.href || item.href === '#' || inertia === false) return;
    const opts = typeof inertia === 'object' ? inertia : undefined;
    visitWithInertia(item.href, opts, event);
  }
</script>

<nav class={['bk-breadcrumb', className]} aria-label="Breadcrumb" {...rest}>
  {#each items as item, i}
    {#if i > 0}
      <span class="sep">/</span>
    {/if}
    {#if i === items.length - 1}
      <span class="current">{item.label}</span>
    {:else}
      <a href={item.href || '#'} onclick={(e) => handleClick(item, e)}>
        {#if i === 0 && home}
          <BkIcon name="home" />
        {/if}
        {item.label}
      </a>
    {/if}
  {/each}
</nav>
