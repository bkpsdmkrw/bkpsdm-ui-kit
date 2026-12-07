<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    title?: string | null;
    subtitle?: string | null;
    footer?: string | Snippet | null;
    flush?: boolean;
    actions?: Snippet;
    class?: string;
    children?: Snippet;
  }

  let {
    title = null,
    subtitle = null,
    footer = null,
    flush = false,
    actions,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  const hasHeader = $derived(Boolean(title || subtitle || actions));
</script>

<div class={['bk-card', className]} {...rest}>
  {#if hasHeader}
    <div class="bk-card-header">
      <div>
        {#if title}
          <div class="bk-card-title">{title}</div>
        {/if}
        {#if subtitle}
          <div class="bk-card-sub">{subtitle}</div>
        {/if}
      </div>
      {#if actions}
        <div class="bk-flex bk-gap-2">
          {@render actions()}
        </div>
      {/if}
    </div>
  {/if}
  <div class={['bk-card-body', flush ? 'bk-flush' : '']}>
    {@render children?.()}
  </div>
  {#if footer}
    <div class="bk-card-footer">
      {#if typeof footer === 'string'}
        {footer}
      {:else}
        {@render footer()}
      {/if}
    </div>
  {/if}
</div>
