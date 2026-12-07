<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'title' | 'avatar' | string;
    width?: string | null;
    class?: string;
    style?: string;
  }

  let {
    variant = 'text',
    width = null,
    class: className = '',
    style = '',
    ...rest
  }: Props = $props();

  const mergedStyle = $derived(
    [width ? `width: ${width}` : '', style].filter(Boolean).join('; ') || undefined,
  );
</script>

<div
  class={['bk-skeleton', `bk-skeleton-${variant}`, className]}
  style={mergedStyle}
  {...rest}
></div>
