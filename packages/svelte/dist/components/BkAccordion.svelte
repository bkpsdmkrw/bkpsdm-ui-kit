<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { setAccordionContext } from '../context.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    value?: Array<string | number>;
    single?: boolean;
    onchange?: (value: Array<string | number>) => void;
    class?: string;
    children?: Snippet;
  }

  let {
    value = $bindable([]),
    single = false,
    onchange,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  setAccordionContext({
    isOpen: (name) => (value ?? []).includes(name),
    toggle: (name) => {
      const cur = value ?? [];
      const next = cur.includes(name)
        ? cur.filter((k) => k !== name)
        : single
          ? [name]
          : [...cur, name];
      value = next;
      onchange?.(next);
    },
  });
</script>

<div class={['bk-accordion', className]} {...rest}>
  {@render children?.()}
</div>
