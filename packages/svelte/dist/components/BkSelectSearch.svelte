<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import type { BkSelectOption } from '../types.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    value?: string | number;
    options?: BkSelectOption[];
    placeholder?: string;
    emptyText?: string;
    disabled?: boolean;
    name?: string;
    onchange?: (value: string | number, option: BkSelectOption | null) => void;
    class?: string;
  }

  let {
    value = $bindable(''),
    options = [],
    placeholder = 'Cari & pilih…',
    emptyText = 'Tidak ditemukan. Coba kata kunci lain.',
    disabled = false,
    name,
    onchange,
    class: className = '',
    ...rest
  }: Props = $props();

  const menuId = $props.id();
  let open = $state(false);
  let query = $state('');
  let active = $state(-1);
  let root: HTMLDivElement | undefined = $state();

  const filtered = $derived.by(() => {
    const q = query.toLowerCase().trim();
    if (!q) return options;
    return options.filter((o) => String(o.label).toLowerCase().includes(q));
  });

  const selectedLabel = $derived.by(() => {
    const found = options.find((o) => o.value === value);
    return found ? found.label : '';
  });

  const display = $derived(open ? query : selectedLabel);
  const hasValue = $derived(value !== '' && value !== null && value !== undefined);

  function choose(option: BkSelectOption) {
    value = option.value;
    open = false;
    query = '';
    active = -1;
    onchange?.(option.value, option);
  }

  function clear() {
    value = '';
    query = '';
    active = -1;
    onchange?.('', null);
  }

  function handleInput(e: Event) {
    const target = e.currentTarget as HTMLInputElement;
    query = target.value;
    open = true;
    active = -1;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      open = true;
      active = Math.min(active + 1, filtered.length - 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      active = Math.max(active - 1, 0);
    } else if (e.key === 'Enter' && active >= 0 && filtered[active]) {
      e.preventDefault();
      choose(filtered[active]);
    } else if (e.key === 'Escape') {
      open = false;
    }
  }

  $effect(() => {
    if (typeof document === 'undefined') return;
    const onDocClick = (e: MouseEvent) => {
      if (root && !root.contains(e.target as Node)) {
        open = false;
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  });
</script>

<div
  bind:this={root}
  class={['bk-select-search', open ? 'is-open' : '', className]}
  {...rest}
>
  {#if name}
    <input type="hidden" {name} value={String(value ?? '')} />
  {/if}
  <input
    class="bk-input"
    type="text"
    value={display}
    {placeholder}
    {disabled}
    role="combobox"
    aria-controls={menuId}
    aria-expanded={open ? 'true' : 'false'}
    oninput={handleInput}
    onfocus={() => {
      if (!disabled) open = true;
    }}
    onkeydown={handleKeydown}
  />
  <button
    type="button"
    data-select-clear=""
    class={hasValue ? 'is-visible' : ''}
    aria-label="Bersihkan pilihan"
    {disabled}
    onclick={clear}
  >
    <BkIcon name="x" />
  </button>
  <button
    type="button"
    data-select-toggle=""
    aria-label="Buka daftar pilihan"
    {disabled}
    onclick={() => {
      if (!disabled) open = !open;
    }}
  >
    <BkIcon name="chevron-down" />
  </button>
  <div id={menuId} class="bk-select-menu" role="listbox">
    {#if filtered.length}
      {#each filtered as opt, i}
        <button
          type="button"
          class={[
            'bk-select-option',
            opt.value === value ? 'is-selected' : '',
            i === active ? 'is-active' : '',
          ]}
          onclick={() => choose(opt)}
        >
          <span>{opt.label}</span>
          <BkIcon name="check" />
        </button>
      {/each}
    {:else}
      <div class="bk-select-empty is-visible">{emptyText}</div>
    {/if}
  </div>
</div>
