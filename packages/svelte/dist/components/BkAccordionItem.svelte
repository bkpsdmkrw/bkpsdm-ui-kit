<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import { getAccordionContext } from '../context.js';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    name: string | number;
    title?: string | null;
    icon?: string | null;
    titleSnippet?: Snippet;
    class?: string;
    children?: Snippet;
  }

  let {
    name,
    title = null,
    icon = null,
    titleSnippet,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  const accordion = getAccordionContext();
  let localOpen = $state(false);

  const isOpen = $derived(accordion ? accordion.isOpen(name) : localOpen);

  function toggle() {
    if (accordion) {
      accordion.toggle(name);
    } else {
      localOpen = !localOpen;
    }
  }
</script>

<div class={['bk-accordion-item', isOpen ? 'is-open' : '', className]} {...rest}>
  <button
    type="button"
    class="bk-accordion-header"
    aria-expanded={isOpen ? 'true' : 'false'}
    onclick={toggle}
  >
    {#if icon}
      <BkIcon name={icon} />
    {/if}
    {#if titleSnippet}
      {@render titleSnippet()}
    {:else if title}
      {title}
    {/if}
    <BkIcon name="chevron-down" class="chev" />
  </button>
  <div class="bk-accordion-content">
    <div class="bk-accordion-body">
      {@render children?.()}
    </div>
  </div>
</div>
