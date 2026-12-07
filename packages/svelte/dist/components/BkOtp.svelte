<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    value?: string;
    length?: number;
    oncomplete?: (code: string) => void;
    class?: string;
  }

  let {
    value = $bindable(''),
    length = 6,
    oncomplete,
    class: className = '',
    ...rest
  }: Props = $props();

  let inputs: Array<HTMLInputElement | null> = [];

  const chars = $derived.by(() => {
    const raw = String(value ?? '').replace(/\D/g, '').slice(0, length);
    return Array.from({ length }, (_, i) => raw[i] ?? '');
  });

  function setChars(nextChars: string[]) {
    const code = nextChars.slice(0, length).join('');
    value = code;
    if (code.length === length) {
      oncomplete?.(code);
    }
  }

  function handleInput(index: number, e: Event) {
    const target = e.currentTarget as HTMLInputElement;
    const digit = target.value.replace(/\D/g, '').slice(-1);
    target.value = digit;
    const next = [...chars];
    next[index] = digit;
    setChars(next);
    if (digit && index < length - 1) {
      inputs[index + 1]?.focus();
    }
  }

  function handleKeydown(index: number, e: KeyboardEvent) {
    if (e.key === 'Backspace' && !chars[index] && index > 0) {
      inputs[index - 1]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent) {
    e.preventDefault();
    const text = (e.clipboardData?.getData('text') ?? '').replace(/\D/g, '').slice(0, length);
    const next = Array.from({ length }, (_, i) => text[i] ?? '');
    setChars(next);
    const focusIdx = Math.min(text.length, length - 1);
    if (focusIdx >= 0) {
      inputs[focusIdx]?.focus();
    }
  }
</script>

<div class={['bk-otp', className]} {...rest}>
  {#each chars as ch, i}
    <input
      bind:this={inputs[i]}
      class={['bk-otp-input', ch ? 'is-filled' : '']}
      inputmode="numeric"
      maxlength={1}
      autocomplete={i === 0 ? 'one-time-code' : 'off'}
      aria-label={`Digit ${i + 1}`}
      value={ch}
      oninput={(e) => handleInput(i, e)}
      onkeydown={(e) => handleKeydown(i, e)}
      onpaste={handlePaste}
    />
  {/each}
</div>
