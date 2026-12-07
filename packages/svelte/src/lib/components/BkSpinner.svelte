<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    size?: 'sm' | 'lg' | string | null;
    light?: boolean;
    primary?: boolean;
    class?: string;
  }

  let {
    size = null,
    light = false,
    primary = false,
    class: className = '',
    ...rest
  }: Props = $props();

  const classes = $derived([
    'bk-spinner',
    size ? `bk-spinner-${size}` : '',
    light ? 'bk-spinner-light' : '',
    primary ? 'bk-spinner-primary' : '',
    className,
  ]);
</script>

<span class={classes} role="status" aria-label="Memuat" {...rest}></span>
