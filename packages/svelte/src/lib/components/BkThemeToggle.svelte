<script lang="ts">
  import BkDropdown from './BkDropdown.svelte';
  import BkIcon from './BkIcon.svelte';
  import { setTheme, themeState, toggleTheme } from '../theme.svelte.js';
  import type { BkThemePref } from '../types.js';

  interface Props {
    mode?: 'dropdown' | 'button';
    cookie?: boolean;
    cookieName?: string;
    onPersist?: (pref: BkThemePref) => void;
    class?: string;
  }

  let {
    mode = 'dropdown',
    cookie = true,
    cookieName = 'theme',
    onPersist,
    class: className = '',
  }: Props = $props();

  let open = $state(false);

  const iconName = $derived(
    themeState.pref === 'dark' ? 'moon' : themeState.pref === 'light' ? 'sun' : 'monitor',
  );

  function choose(pref: BkThemePref) {
    setTheme(pref, { cookie, cookieName, onPersist });
    open = false;
  }
</script>

{#if mode === 'button'}
  <button
    type="button"
    class={['bk-icon-btn', className]}
    data-tooltip="Ganti tema"
    aria-label="Ganti tema"
    onclick={() => toggleTheme({ cookie, cookieName, onPersist })}
  >
    <BkIcon name={iconName} />
  </button>
{:else}
  <BkDropdown bind:open class={className}>
    {#snippet trigger()}
      <button
        type="button"
        class="bk-icon-btn"
        data-tooltip="Pilih tema"
        aria-label="Pilih tema"
        aria-haspopup="true"
      >
        <BkIcon name={iconName} />
      </button>
    {/snippet}
    <div class="bk-dropdown-header">
      <div class="bk-dropdown-title">Tampilan</div>
      <div class="bk-dropdown-sub">Pilih tema aplikasi</div>
    </div>
    <button
      type="button"
      class={['bk-dropdown-item bk-theme-option', themeState.pref === 'light' ? 'is-active' : '']}
      data-theme-set="light"
      onclick={() => choose('light')}
    >
      <BkIcon name="sun" />Terang
      <span class="bk-theme-check"><BkIcon name="check" /></span>
    </button>
    <button
      type="button"
      class={['bk-dropdown-item bk-theme-option', themeState.pref === 'dark' ? 'is-active' : '']}
      data-theme-set="dark"
      onclick={() => choose('dark')}
    >
      <BkIcon name="moon" />Gelap
      <span class="bk-theme-check"><BkIcon name="check" /></span>
    </button>
    <button
      type="button"
      class={['bk-dropdown-item bk-theme-option', themeState.pref === 'system' ? 'is-active' : '']}
      data-theme-set="system"
      onclick={() => choose('system')}
    >
      <BkIcon name="monitor" />Ikuti Sistem
      <span class="bk-theme-check"><BkIcon name="check" /></span>
    </button>
  </BkDropdown>
{/if}
