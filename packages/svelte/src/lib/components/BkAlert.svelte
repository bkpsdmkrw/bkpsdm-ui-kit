<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  const TYPE_ICONS: Record<string, string> = {
    success: 'check-circle',
    danger: 'x-circle',
    warning: 'alert',
    primary: 'bell',
    info: 'info',
  };

  interface Props extends HTMLAttributes<HTMLDivElement> {
    type?: 'info' | 'success' | 'warning' | 'danger' | 'primary';
    title?: string | null;
    dismissible?: boolean;
    onclose?: () => void;
    class?: string;
    children?: Snippet;
  }

  let {
    type = 'info',
    title = null,
    dismissible = false,
    onclose,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  let closed = $state(false);
  const iconName = $derived(TYPE_ICONS[type] ?? 'info');

  function handleClose() {
    closed = true;
    onclose?.();
  }
</script>

{#if !closed}
  <div class={['bk-alert', `bk-alert-${type}`, className]} role="alert" {...rest}>
    <span class="bk-alert-icon">
      <BkIcon name={iconName} />
    </span>
    <div>
      {#if title}
        <div class="bk-alert-title">{title}</div>
      {/if}
      <div class="bk-alert-body">
        {@render children?.()}
      </div>
    </div>
    {#if dismissible}
      <button
        type="button"
        class="bk-alert-close"
        aria-label="Tutup"
        onclick={handleClose}
      >
        <BkIcon name="x" />
      </button>
    {/if}
  </div>
{/if}
