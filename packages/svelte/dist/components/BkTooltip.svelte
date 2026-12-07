<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    text: string;
    position?: 'top' | 'bottom' | 'left' | 'right' | null;
    class?: string;
    children?: Snippet;
  }

  let {
    text,
    position = null,
    class: className = '',
    children,
    ...rest
  }: Props = $props();
</script>

<span
  class={['bk-tooltip-wrap', className]}
  data-tooltip={text}
  data-tooltip-pos={position ?? undefined}
  {...rest}
>
  {@render children?.()}
</span>
