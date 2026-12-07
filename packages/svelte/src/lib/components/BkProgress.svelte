<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    value?: number;
    color?: 'success' | 'info' | 'warning' | 'danger' | 'gradient' | string | null;
    size?: 'sm' | 'lg' | string | null;
    striped?: boolean;
    label?: string | null;
    showValue?: boolean;
    class?: string;
  }

  let {
    value = 0,
    color = null,
    size = null,
    striped = false,
    label = null,
    showValue = true,
    class: className = '',
    ...rest
  }: Props = $props();

  const clamped = $derived(Math.max(0, Math.min(100, value)));
</script>

<div class={className} {...rest}>
  {#if label}
    <div class="bk-progress-label">
      <span>{label}</span>
      {#if showValue}
        <span class="bk-mono">{clamped}%</span>
      {/if}
    </div>
  {/if}
  <div class={['bk-progress', size ? `bk-progress-${size}` : '']}>
    <div
      class={[
        'bk-progress-bar',
        color ? `bk-${color}` : '',
        striped ? 'is-striped' : '',
      ]}
      style={`width: ${clamped}%`}
    ></div>
  </div>
</div>
