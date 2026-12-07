<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';
  import { visitWithInertia } from '../inertia.js';
  import type { BkPaginatorLink, InertiaVisitOptions } from '../types.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    page?: number;
    pages?: number;
    links?: BkPaginatorLink[] | null;
    inertia?: boolean | InertiaVisitOptions;
    onchange?: (page: number) => void;
    class?: string;
  }

  let {
    page = $bindable(1),
    pages = 1,
    links = null,
    inertia = true,
    onchange,
    class: className = '',
    ...rest
  }: Props = $props();

  function pageList(current: number, total: number): Array<number | '…'> {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const res: Array<number | '…'> = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    if (start > 2) res.push('…');
    for (let p = start; p <= end; p++) res.push(p);
    if (end < total - 1) res.push('…');
    res.push(total);
    return res;
  }

  const pageItems = $derived(pageList(page, pages));

  function decodeLabel(label: string): string {
    return label
      .replace(/&laquo;/gi, '«')
      .replace(/&raquo;/gi, '»')
      .replace(/&hellip;/gi, '…')
      .replace(/<[^>]*>/g, '')
      .trim();
  }

  function go(p: number) {
    if (p >= 1 && p <= pages && p !== page) {
      page = p;
      onchange?.(p);
    }
  }

  function handleServerLink(link: BkPaginatorLink, event: MouseEvent) {
    if (!link.url) {
      event.preventDefault();
      return;
    }
    if (inertia !== false) {
      const opts = typeof inertia === 'object' ? inertia : { preserveScroll: true };
      visitWithInertia(link.url, opts, event);
    }
  }
</script>

<div class={['bk-pagination', className]} {...rest}>
  {#if links && links.length}
    {#each links as link}
      {@const text = decodeLabel(link.label)}
      {#if text === '…' || text === '...'}
        <span class="bk-muted bk-fs-xs">…</span>
      {:else if !link.url}
        <span class={['bk-page is-disabled', link.active ? 'is-active' : '']}>{text}</span>
      {:else}
        <a
          href={link.url}
          class={['bk-page', link.active ? 'is-active' : '']}
          aria-current={link.active ? 'page' : undefined}
          onclick={(e) => handleServerLink(link, e)}
        >
          {text}
        </a>
      {/if}
    {/each}
  {:else}
    <button
      type="button"
      class={['bk-page', page <= 1 ? 'is-disabled' : '']}
      aria-label="Sebelumnya"
      onclick={() => go(page - 1)}
    >
      <BkIcon name="chevron-left" />
    </button>
    {#each pageItems as item}
      {#if item === '…'}
        <span class="bk-muted bk-fs-xs">…</span>
      {:else}
        <button
          type="button"
          class={['bk-page', item === page ? 'is-active' : '']}
          onclick={() => go(item)}
        >
          {item}
        </button>
      {/if}
    {/each}
    <button
      type="button"
      class={['bk-page', page >= pages ? 'is-disabled' : '']}
      aria-label="Berikutnya"
      onclick={() => go(page + 1)}
    >
      <BkIcon name="chevron-right" />
    </button>
  {/if}
</div>
