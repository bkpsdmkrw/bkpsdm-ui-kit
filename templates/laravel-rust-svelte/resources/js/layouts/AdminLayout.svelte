<script lang="ts">
  import type { Snippet } from 'svelte';
  import { page } from '@inertiajs/svelte';
  import {
    BkAppShell,
    BkAvatar,
    BkDropdown,
    BkDropdownItem,
    BkIcon,
    BkLink,
    BkThemeToggle,
    BkToastHost,
    extractFlash,
  } from '@bkpsdm/ui-kit-svelte';

  interface Props {
    title?: string;
    children?: Snippet;
  }

  let { title = 'Dashboard', children }: Props = $props();

  const currentUrl = $derived($page.url ?? '/');
  const flash = $derived(extractFlash($page.props as Record<string, unknown>));
  const brand = $derived(
    ($page.props as { ui_kit?: { brand?: { name?: string; sub?: string } } })?.ui_kit?.brand,
  );
  const user = $derived(
    ($page.props as { auth?: { user?: { name?: string; role?: string; initials?: string } } })
      ?.auth?.user,
  );
</script>

<BkAppShell
  {title}
  brandTitle={brand?.name ?? 'BKPSDM'}
  brandSub={brand?.sub ?? 'Laravel Rust + Inertia'}
  searchPlaceholder="Cari pegawai, NIP, atau layanan…"
>
  {#snippet sidebar()}
    <div class="bk-nav-group">
      <div class="bk-nav-group-title">Utama</div>
      <BkLink class="bk-nav-link" href="/dashboard" active={currentUrl.startsWith('/dashboard')}>
        <BkIcon name="home" />
        <span class="bk-nav-label">Dashboard</span>
      </BkLink>
      <BkLink class="bk-nav-link" href="/pegawai" active={currentUrl.startsWith('/pegawai')}>
        <BkIcon name="users" />
        <span class="bk-nav-label">Data Pegawai</span>
      </BkLink>
      <BkLink
        class="bk-nav-link"
        href="/pegawai/create"
        active={currentUrl.startsWith('/pegawai/create')}
      >
        <BkIcon name="user-plus" />
        <span class="bk-nav-label">Tambah Pegawai</span>
      </BkLink>
    </div>
  {/snippet}

  {#snippet sidebarFooter()}
    <BkAvatar label={user?.initials ?? 'AR'} color="blue" />
    <div class="bk-flex-col bk-gap-1 bk-sidebar-foot-text" style="min-width: 0">
      <span class="bk-fw-700 bk-fs-sm bk-truncate">{user?.name ?? 'Admin BKPSDM'}</span>
      <span class="bk-fs-xs bk-muted">{user?.role ?? 'Administrator'}</span>
    </div>
  {/snippet}

  {#snippet topbarRight()}
    <BkThemeToggle cookie={true} />
    <BkDropdown>
      {#snippet trigger()}
        <button type="button" class="bk-avatar-btn" aria-haspopup="true">
          <BkAvatar label={user?.initials ?? 'AR'} color="blue" size="sm" />
          <BkIcon name="chevron-down" />
        </button>
      {/snippet}
      <BkDropdownItem icon="user" href="/profile">Profil Saya</BkDropdownItem>
      <BkDropdownItem icon="settings" href="/settings">Pengaturan</BkDropdownItem>
      <div class="bk-dropdown-divider"></div>
      <BkDropdownItem icon="log-out" danger href="/logout">Keluar</BkDropdownItem>
    </BkDropdown>
  {/snippet}

  {@render children?.()}

  {#snippet footer()}
    <span>&copy; 2026 BKPSDM &mdash; UI Kit &middot; Selaras INA Digital Design System</span>
    <span>Laravel Rust &middot; Inertia + Svelte 5</span>
  {/snippet}
</BkAppShell>

<BkToastHost {flash} />
