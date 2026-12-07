<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { visitWithInertia } from '../inertia.js';
  import type { InertiaVisitOptions } from '../types.js';

  interface Props extends HTMLAnchorAttributes {
    href: string;
    inertia?: boolean | InertiaVisitOptions;
    active?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    href,
    inertia = true,
    active = false,
    class: className = '',
    onclick,
    children,
    ...rest
  }: Props = $props();

  function handleClick(event: MouseEvent & { currentTarget: EventTarget & HTMLAnchorElement }) {
    onclick?.(event);
    if (event.defaultPrevented || inertia === false) return;
    const opts = typeof inertia === 'object' ? inertia : undefined;
    visitWithInertia(href, opts, event);
  }
</script>

<a
  {href}
  class={[className, active ? 'is-active' : '']}
  aria-current={active ? 'page' : undefined}
  onclick={handleClick}
  {...rest}
>
  {@render children?.()}
</a>
