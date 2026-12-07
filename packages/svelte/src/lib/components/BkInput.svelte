<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  interface Props extends Omit<HTMLInputAttributes, 'size' | 'value'> {
    value?: string | number;
    type?: string;
    placeholder?: string | null;
    icon?: string | null;
    size?: 'sm' | 'lg' | string | null;
    invalid?: boolean;
    valid?: boolean;
    disabled?: boolean;
    password?: boolean;
    class?: string;
  }

  let {
    value = $bindable(''),
    type = 'text',
    placeholder = null,
    icon = null,
    size = null,
    invalid = false,
    valid = false,
    disabled = false,
    password = false,
    class: className = '',
    ...rest
  }: Props = $props();

  let show = $state(false);

  const inputType = $derived(password ? (show ? 'text' : 'password') : type);
  const inputClasses = $derived([
    'bk-input',
    size ? `bk-input-${size}` : '',
    invalid ? 'is-invalid' : '',
    valid ? 'is-valid' : '',
    className,
  ]);
</script>

{#if !icon && !password}
  <input
    class={inputClasses}
    type={inputType}
    bind:value
    placeholder={placeholder ?? undefined}
    {disabled}
    {...rest}
  />
{:else}
  <div class={['bk-input-icon', password ? 'bk-input-icon-end' : '']}>
    {#if icon}
      <BkIcon name={icon} />
    {/if}
    <input
      class={inputClasses}
      type={inputType}
      bind:value
      placeholder={placeholder ?? undefined}
      {disabled}
      {...rest}
    />
    {#if password}
      <button
        type="button"
        data-password-toggle=""
        aria-label={show ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
        onclick={() => {
          show = !show;
        }}
      >
        <BkIcon name={show ? 'eye-off' : 'eye'} />
      </button>
    {/if}
  </div>
{/if}
