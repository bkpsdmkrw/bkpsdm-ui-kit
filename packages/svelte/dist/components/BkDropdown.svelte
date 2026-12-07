<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { setDropdownContext } from '../context.js';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    open?: boolean;
    alignStart?: boolean;
    trigger?: Snippet;
    class?: string;
    children?: Snippet;
  }

  let {
    open = $bindable(false),
    alignStart = false,
    trigger,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  let root: HTMLDivElement | undefined = $state();

  function close() {
    open = false;
  }

  setDropdownContext({ close });

  $effect(() => {
    if (typeof document === 'undefined') return;
    const onDocClick = (e: MouseEvent) => {
      if (root && !root.contains(e.target as Node)) open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) open = false;
    };
    const onNav = () => {
      open = false;
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    document.addEventListener('bk:navigate', onNav);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('bk:navigate', onNav);
    };
  });
</script>

<div bind:this={root} class={['bk-dropdown', open ? 'is-open' : '', className]} {...rest}>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <span
    class="bk-dropdown-trigger"
    onclick={(e) => {
      e.stopPropagation();
      open = !open;
    }}
  >
    {@render trigger?.()}
  </span>
  <div class={['bk-dropdown-menu', alignStart ? 'bk-start' : '']}>
    {@render children?.()}
  </div>
</div>
