<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import { toast, toastState } from '../toast.svelte.js';
  import type { BkFlashBag, BkToastKind } from '../types.js';

  const TYPE_ICONS: Record<BkToastKind, string> = {
    success: 'check-circle',
    danger: 'x-circle',
    warning: 'alert',
    info: 'info',
    primary: 'bell',
  };

  interface Props extends HTMLAttributes<HTMLDivElement> {
    position?: 'tr' | 'tl' | 'br' | 'bl';
    flash?: BkFlashBag | null;
    class?: string;
  }

  let {
    position = 'tr',
    flash = null,
    class: className = '',
    ...rest
  }: Props = $props();

  const tlStyle = $derived(
    position === 'tl'
      ? 'top: calc(var(--bk-topbar-h) + 12px); inset-inline-start: var(--bk-sp-4); align-items: flex-start;'
      : undefined,
  );

  $effect(() => {
    if (typeof window === 'undefined') return;
    toast.fromFlash(flash);
  });
</script>

<div
  class={['bk-toast-wrap', `bk-${position}`, className]}
  style={tlStyle}
  {...rest}
>
  {#each toastState.items as item (item.id)}
    <div
      class={['bk-toast', `bk-toast-${item.type}`, item.leaving ? 'is-leaving' : '']}
      role="status"
    >
      <span class="bk-toast-icon">
        <BkIcon name={TYPE_ICONS[item.type] ?? 'bell'} />
      </span>
      <div class="bk-flex-col" style="gap: 0">
        <div class="bk-toast-title">{item.title}</div>
        {#if item.message}
          <div class="bk-toast-msg">{item.message}</div>
        {/if}
      </div>
      <button
        type="button"
        class="bk-toast-close"
        aria-label="Tutup"
        onclick={() => toast.dismiss(item.id)}
      >
        <BkIcon name="x" />
      </button>
    </div>
  {/each}
</div>
