<script lang="ts">
  import { icons } from '@bkpsdm/ui-kit';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    name: string;
    class?: string;
  }

  let { name, class: className = '', ...rest }: Props = $props();

  // Nama yang tidak terdaftar → fallback ke ikon `info` (bukan span kosong),
  // agar tombol tidak tampil tanpa ikon.
  $effect(() => {
    if (icons[name]) return;
    const isProd = typeof process !== 'undefined' && process.env && process.env.NODE_ENV === 'production';
    if (!isProd) {
      console.warn(`[BkIcon] Ikon tidak terdaftar: "${name}". Menggunakan fallback "info".`);
    }
  });

  const path = $derived(icons[name] ?? icons.info ?? '');
</script>

<span class={['bk-icon', className]} aria-hidden="true" {...rest}>
  {#if path}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      {@html path}
    </svg>
  {/if}
</span>
