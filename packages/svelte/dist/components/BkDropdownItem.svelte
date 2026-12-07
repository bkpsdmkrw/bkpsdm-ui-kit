<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import { getDropdownContext } from '../context.js';
  import { visitWithInertia } from '../inertia.js';
  import type { InertiaVisitOptions } from '../types.js';

  interface Props {
    icon?: string | null;
    danger?: boolean;
    href?: string | null;
    inertia?: boolean | InertiaVisitOptions;
    closeOnClick?: boolean;
    class?: string;
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    icon = null,
    danger = false,
    href = null,
    inertia = true,
    closeOnClick = true,
    class: className = '',
    onclick,
    children,
    ...rest
  }: Props = $props();

  const dropdown = getDropdownContext();

  function handleClick(event: MouseEvent) {
    onclick?.(event);
    if (closeOnClick) dropdown?.close();
    if (event.defaultPrevented || !href || inertia === false) return;
    const opts = typeof inertia === 'object' ? inertia : undefined;
    visitWithInertia(href, opts, event);
  }
</script>

{#if href}
  <a
    {...(rest as HTMLAnchorAttributes)}
    {href}
    class={['bk-dropdown-item', danger ? 'is-danger' : '', className]}
    onclick={handleClick}
  >
    {#if icon}
      <BkIcon name={icon} />
    {/if}
    {@render children?.()}
  </a>
{:else}
  <button
    {...(rest as HTMLButtonAttributes)}
    type="button"
    class={['bk-dropdown-item', danger ? 'is-danger' : '', className]}
    onclick={handleClick}
  >
    {#if icon}
      <BkIcon name={icon} />
    {/if}
    {@render children?.()}
  </button>
{/if}
