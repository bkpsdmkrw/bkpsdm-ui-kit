<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    label?: string | null;
    hint?: string | null;
    error?: string | null;
    required?: boolean;
    forId?: string | null;
    class?: string;
    children?: Snippet;
  }

  let {
    label = null,
    hint = null,
    error = null,
    required = false,
    forId = null,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<div class={['bk-field', error ? 'has-error' : '', className]} {...rest}>
  {#if label}
    <label class="bk-label" for={forId || undefined}>
      {label}{#if required}<span class="bk-req"> *</span>{/if}
    </label>
  {/if}
  {@render children?.()}
  {#if error}
    <span class="bk-error">{error}</span>
  {:else if hint}
    <span class="bk-hint">{hint}</span>
  {/if}
</div>
