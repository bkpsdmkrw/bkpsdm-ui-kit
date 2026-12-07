<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import BkIcon from './BkIcon.svelte';

  const SIDEBAR_KEY = 'bkpsdm-sidebar';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    sidebarOpen?: boolean;
    collapsed?: boolean;
    brandTitle?: string;
    brandSub?: string;
    brandMark?: string;
    title?: string;
    showSearch?: boolean;
    searchPlaceholder?: string;
    searchValue?: string;
    onsearch?: (query: string) => void;
    brand?: Snippet;
    sidebar?: Snippet;
    sidebarFooter?: Snippet;
    topbar?: Snippet;
    topbarRight?: Snippet;
    footer?: Snippet;
    class?: string;
    children?: Snippet;
  }

  let {
    sidebarOpen = $bindable(false),
    collapsed = $bindable(false),
    brandTitle = 'BKPSDM',
    brandSub = 'Admin Panel',
    brandMark = 'BK',
    title = '',
    showSearch = true,
    searchPlaceholder = 'Cari…',
    searchValue = $bindable(''),
    onsearch,
    brand,
    sidebar,
    sidebarFooter,
    topbar,
    topbarRight,
    footer,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  let searchInput: HTMLInputElement | undefined = $state();

  function toggleSidebar() {
    if (typeof window !== 'undefined' && window.innerWidth <= 1024) {
      sidebarOpen = !sidebarOpen;
    } else {
      collapsed = !collapsed;
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0');
        } catch {
          // noop
        }
      }
    }
  }

  $effect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (localStorage.getItem(SIDEBAR_KEY) === '1' && window.innerWidth > 1024) {
        collapsed = true;
      }
    } catch {
      // noop
    }

    const onNavigate = () => {
      sidebarOpen = false;
    };
    const onKeydown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName ?? '';
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    };
    document.addEventListener('bk:navigate', onNavigate);
    document.addEventListener('keydown', onKeydown);
    return () => {
      document.removeEventListener('bk:navigate', onNavigate);
      document.removeEventListener('keydown', onKeydown);
    };
  });
</script>

<div
  class={[
    'bk-app',
    sidebarOpen ? 'sidebar-open' : '',
    collapsed ? 'sidebar-collapsed' : '',
    className,
  ]}
  {...rest}
>
  <aside class="bk-sidebar" aria-label="Navigasi utama">
    <div class="bk-sidebar-header">
      {#if brand}
        {@render brand()}
      {:else}
        <div class="bk-brand-mark" aria-hidden="true">{brandMark}</div>
        <div>
          <div class="bk-brand-name">{brandTitle}</div>
          {#if brandSub}
            <div class="bk-brand-sub">{brandSub}</div>
          {/if}
        </div>
      {/if}
      <button
        type="button"
        class="bk-icon-btn bk-ms-auto"
        data-sidebar-close=""
        aria-label="Tutup menu"
        onclick={() => {
          sidebarOpen = false;
        }}
      >
        <BkIcon name="x" />
      </button>
    </div>

    <nav class="bk-sidebar-nav">
      {@render sidebar?.()}
    </nav>

    {#if sidebarFooter}
      <div class="bk-sidebar-footer">
        {@render sidebarFooter()}
      </div>
    {/if}
  </aside>

  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div
    class="bk-sidebar-backdrop"
    aria-hidden="true"
    onclick={() => {
      sidebarOpen = false;
    }}
  ></div>

  <div class="bk-main">
    <header class="bk-topbar">
      <button
        type="button"
        class="bk-icon-btn"
        aria-label="Buka menu"
        onclick={toggleSidebar}
      >
        <BkIcon name="menu" />
      </button>

      {#if topbar}
        {@render topbar()}
      {:else if title}
        <div>
          <div class="bk-topbar-title">{title}</div>
        </div>
      {/if}

      {#if showSearch}
        <form
          class="bk-topbar-search bk-ms-auto"
          onsubmit={(e) => {
            e.preventDefault();
            onsearch?.(searchValue);
          }}
        >
          <BkIcon name="search" />
          <input
            bind:this={searchInput}
            type="search"
            bind:value={searchValue}
            placeholder={searchPlaceholder}
            aria-label="Pencarian global"
          />
          <kbd>/</kbd>
        </form>
      {/if}

      {#if topbarRight}
        <div class={['bk-flex bk-items-center bk-gap-2', showSearch ? '' : 'bk-ms-auto']}>
          {@render topbarRight()}
        </div>
      {/if}
    </header>

    <main class="bk-content">
      {@render children?.()}
    </main>

    {#if footer}
      <footer class="bk-footer">
        {@render footer()}
      </footer>
    {/if}
  </div>
</div>
