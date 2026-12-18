<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import type { BkSelectOption } from '../types.js';

  interface Props extends Omit<HTMLSelectAttributes, 'size' | 'value'> {
    value?: string | number | null;
    options?: Array<string | BkSelectOption> | null;
    placeholder?: string | null;
    emptyLabel?: string | null;
    clearable?: boolean;
    size?: string | null;
    invalid?: boolean;
    valid?: boolean;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
  }

  let {
    value = $bindable(''),
    options = null,
    placeholder = null,
    emptyLabel = null,
    clearable = false,
    size = null,
    invalid = false,
    valid = false,
    disabled = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  const classes = $derived([
    'bk-select',
    size ? `bk-select-${size}` : '',
    invalid ? 'is-invalid' : '',
    valid ? 'is-valid' : '',
    className,
  ]);
</script>

<select class={classes} {disabled} bind:value {...rest}>
  {#if placeholder}
    <option value="" disabled>{placeholder}</option>
  {/if}
  {#if options && options.length}
    {#each options as opt}
      {@const optVal = typeof opt === 'string' ? opt : opt.value}
      {@const optLabel = typeof opt === 'string' ? opt : opt.label}
      {@const optDisabled = typeof opt === 'string' ? false : Boolean(opt.disabled)}
      <option value={optVal} disabled={optDisabled}>{optLabel}</option>
    {/each}
  {:else}
    {@render children?.()}
  {/if}
</select>
