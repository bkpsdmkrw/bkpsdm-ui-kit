<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    items?: string[];
    active?: number;
    class?: string;
  }

  let {
    items = [],
    active = 0,
    class: className = '',
    ...rest
  }: Props = $props();
</script>

<div class={['bk-steps', className]} aria-label="Tahapan" {...rest}>
  {#each items as label, i}
    {@const done = i < active}
    {@const current = i === active}
    <div class={['bk-step', done ? 'is-done' : '', current ? 'is-active' : '']}>
      <div class="bk-step-head">
        <span class="bk-step-num">
          {#if done}
            <BkIcon name="check" />
          {:else}
            {i + 1}
          {/if}
        </span>
        {#if i < items.length - 1}
          <span class="bk-step-line"></span>
        {/if}
      </div>
      <div class="bk-step-label">{label}</div>
    </div>
  {/each}
</div>
