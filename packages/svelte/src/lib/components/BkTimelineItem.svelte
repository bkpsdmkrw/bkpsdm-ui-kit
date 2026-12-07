<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    title?: string | null;
    text?: string | null;
    time?: string | null;
    color?: 'primary' | 'success' | 'info' | 'warning' | string;
    class?: string;
    children?: Snippet;
  }

  let {
    title = null,
    text = null,
    time = null,
    color = 'primary',
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<div class={['bk-timeline-item', className]} {...rest}>
  <span class={['bk-timeline-dot', color]}></span>
  {#if title}
    <div class="bk-timeline-title">{title}</div>
  {/if}
  {#if text}
    <div class="bk-timeline-text">{text}</div>
  {/if}
  {@render children?.()}
  {#if time}
    <div class="bk-timeline-time">
      <BkIcon name="clock" />
      {time}
    </div>
  {/if}
</div>
