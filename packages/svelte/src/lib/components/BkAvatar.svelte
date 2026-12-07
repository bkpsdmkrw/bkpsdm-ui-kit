<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    label?: string | null;
    color?: string | null;
    size?: string | null;
    square?: boolean;
    status?: string | null;
    class?: string;
    children?: Snippet;
  }

  let {
    label = null,
    color = null,
    size = null,
    square = false,
    status = null,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  const classes = $derived([
    'bk-avatar',
    color ? `bk-avatar-${color}` : '',
    size ? `bk-avatar-${size}` : '',
    square ? 'bk-avatar-square' : '',
    className,
  ]);
</script>

<span class={classes} {...rest}>
  {#if children}
    {@render children()}
  {:else if label}
    {label}
  {/if}
  {#if status}
    <span class={['bk-avatar-status', status]}></span>
  {/if}
</span>
