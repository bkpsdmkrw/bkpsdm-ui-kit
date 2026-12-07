<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import type { BkTabItem } from '../types.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    value?: string | number | null;
    tabs?: BkTabItem[];
    pill?: boolean;
    onchange?: (key: string | number) => void;
    class?: string;
  }

  let {
    value = $bindable(null),
    tabs = [],
    pill = false,
    onchange,
    class: className = '',
    ...rest
  }: Props = $props();

  function selectTab(key: string | number) {
    value = key;
    onchange?.(key);
  }
</script>

<div class={['bk-tabs', className]} {...rest}>
  {#each tabs as tab}
    {@const active = tab.key === value}
    <button
      type="button"
      class={['bk-tab', pill ? 'bk-tab-pill' : '', active ? 'is-active' : '']}
      onclick={() => selectTab(tab.key)}
    >
      {#if tab.icon}
        <BkIcon name={tab.icon} />
      {/if}
      {tab.label}
    </button>
  {/each}
</div>
