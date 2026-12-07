<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import { visitWithInertia } from '../inertia.js';
  import type { InertiaVisitOptions } from '../types.js';

  interface Props {
    type?: string;
    size?: 'xs' | 'sm' | 'lg' | 'xl' | null;
    icon?: string | null;
    href?: string | null;
    block?: boolean;
    pill?: boolean;
    iconOnly?: boolean;
    loading?: boolean;
    disabled?: boolean;
    nativeType?: 'button' | 'submit' | 'reset';
    inertia?: boolean | InertiaVisitOptions;
    class?: string;
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    type = 'primary',
    size = null,
    icon = null,
    href = null,
    block = false,
    pill = false,
    iconOnly = false,
    loading = false,
    disabled = false,
    nativeType = 'button',
    inertia = true,
    class: className = '',
    onclick,
    children,
    ...rest
  }: Props = $props();

  const classes = $derived([
    'bk-btn',
    `bk-btn-${type}`,
    size ? `bk-btn-${size}` : '',
    block ? 'bk-btn-block' : '',
    pill ? 'bk-btn-pill' : '',
    iconOnly ? 'bk-btn-icon' : '',
    loading ? 'is-loading' : '',
    className,
  ]);

  function handleLinkClick(event: MouseEvent) {
    onclick?.(event);
    if (event.defaultPrevented || !href || inertia === false || disabled || loading) return;
    const opts = typeof inertia === 'object' ? inertia : undefined;
    visitWithInertia(href, opts, event);
  }
</script>

{#if href}
  <a
    {...(rest as HTMLAnchorAttributes)}
    href={disabled ? undefined : href}
    class={classes}
    aria-disabled={disabled || loading ? 'true' : undefined}
    aria-busy={loading ? 'true' : undefined}
    onclick={handleLinkClick}
  >
    {#if loading}
      <span class="bk-spinner bk-spinner-sm" aria-hidden="true"></span>
    {:else if icon}
      <BkIcon name={icon} />
    {/if}
    {@render children?.()}
  </a>
{:else}
  <button
    {...(rest as HTMLButtonAttributes)}
    type={nativeType}
    class={classes}
    disabled={disabled || loading}
    aria-busy={loading ? 'true' : undefined}
    {onclick}
  >
    {#if loading}
      <span class="bk-spinner bk-spinner-sm" aria-hidden="true"></span>
    {:else if icon}
      <BkIcon name={icon} />
    {/if}
    {@render children?.()}
  </button>
{/if}
