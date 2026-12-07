<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    label: string;
    value?: string | number;
    delta?: string | null;
    deltaUp?: boolean;
    icon?: string | null;
    color?: string;
    foot?: string | null;
    class?: string;
  }

  let {
    label,
    value = '',
    delta = null,
    deltaUp = true,
    icon = null,
    color = 'primary',
    foot = null,
    class: className = '',
    ...rest
  }: Props = $props();
</script>

<div class={['bk-card bk-stat', className]} {...rest}>
  <div class="bk-card-body">
    <div class="bk-stat-top">
      <div>
        <div class="bk-stat-label">{label}</div>
        <div class="bk-stat-value">{value}</div>
        {#if delta}
          <span class={['bk-stat-delta', deltaUp ? 'up' : 'down']}>
            <BkIcon name={deltaUp ? 'trend-up' : 'trend-down'} />
            {delta}
          </span>
        {/if}
      </div>
      {#if icon}
        <div class={['bk-stat-icon', `bk-stat-icon-${color}`]}>
          <BkIcon name={icon} />
        </div>
      {/if}
    </div>
    {#if foot}
      <div class="bk-stat-foot">{foot}</div>
    {/if}
  </div>
</div>
