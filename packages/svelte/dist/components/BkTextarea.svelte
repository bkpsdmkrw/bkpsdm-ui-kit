<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLTextareaAttributes, 'value' | 'rows'> {
    value?: string;
    placeholder?: string | null;
    rows?: number | string;
    invalid?: boolean;
    valid?: boolean;
    disabled?: boolean;
    class?: string;
  }

  let {
    value = $bindable(''),
    placeholder = null,
    rows = 4,
    invalid = false,
    valid = false,
    disabled = false,
    class: className = '',
    ...rest
  }: Props = $props();

  const classes = $derived([
    'bk-textarea',
    invalid ? 'is-invalid' : '',
    valid ? 'is-valid' : '',
    className,
  ]);
</script>

<textarea
  class={classes}
  rows={typeof rows === 'string' ? Number(rows) || 4 : rows}
  placeholder={placeholder ?? undefined}
  {disabled}
  bind:value
  {...rest}
></textarea>
