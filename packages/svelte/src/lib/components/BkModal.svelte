<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    open?: boolean;
    title?: string | null;
    size?: 'sm' | 'lg' | null;
    closeOnBackdrop?: boolean;
    onclose?: () => void;
    footer?: Snippet;
    class?: string;
    children?: Snippet;
  }

  let {
    open = $bindable(false),
    title = null,
    size = null,
    closeOnBackdrop = true,
    onclose,
    footer,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  function close() {
    if (!open) return;
    open = false;
    onclose?.();
  }

  $effect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) close();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_noninteractive_element_interactions -->
<div
  class={['bk-modal-backdrop', open ? 'is-open' : '', className]}
  role="dialog"
  aria-modal="true"
  tabindex="-1"
  onclick={(e) => {
    if (closeOnBackdrop && e.target === e.currentTarget) close();
  }}
  {...rest}
>
  <div class={['bk-modal', size ? `bk-modal-${size}` : '']}>
    {#if title}
      <div class="bk-modal-header">
        <div class="bk-modal-title">{title}</div>
        <button
          type="button"
          class="bk-icon-btn bk-ms-auto"
          aria-label="Tutup"
          onclick={close}
        >
          <BkIcon name="x" />
        </button>
      </div>
    {/if}
    <div class="bk-modal-body">
      {@render children?.()}
    </div>
    {#if footer}
      <div class="bk-modal-footer">
        {@render footer()}
      </div>
    {/if}
  </div>
</div>
