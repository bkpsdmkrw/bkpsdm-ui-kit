# @bkpsdm/ui-kit-svelte

Komponen **Svelte 5 & Inertia.js** untuk [BKPSDM UI Kit](https://www.npmjs.com/package/@bkpsdm/ui-kit) — dirancang khusus untuk aplikasi **Laravel Rust (`laravel/rust-framework`) + Inertia (Svelte 5)** maupun Laravel PHP + Inertia (Svelte 5). Selaras **INA Digital Design System**.

## Daftar Komponen (41)

| Kategori | Komponen |
|---|---|
| **Dasar** | `BkButton` · `BkBadge` · `BkAlert` · `BkCard` · `BkIcon` |
| **Formulir** | `BkField` · `BkInput` · `BkTextarea` · `BkSelect` · `BkSelectSearch` · `BkCheckbox` · `BkRadio` · `BkSwitch` · `BkOtp` |
| **Display** | `BkAvatar` · `BkChip` · `BkProgress` · `BkSpinner` · `BkSkeleton` · `BkEmpty` · `BkList` · `BkListItem` · `BkTimeline` · `BkTimelineItem` |
| **Data** | `BkStatCard` · `BkSteps` · `BkChart` |
| **Navigasi** | `BkTabs` · `BkBreadcrumb` · `BkPagination` |
| **Overlay** | `BkModal` · `BkDrawer` · `BkDropdown` · `BkDropdownItem` · `BkTooltip` · `BkAccordion` · `BkAccordionItem` |
| **Svelte / Inertia** | `BkLink` · `BkToastHost` · `BkThemeToggle` · `BkAppShell` |

## Instalasi

```bash
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte @inertiajs/svelte svelte

# opsional — hanya jika memakai <BkChart>
npm install chart.js
```

## Setup di Laravel Rust + Inertia (Svelte 5)

### 1. Entry Client (`resources/js/app.ts`)

```ts
import '@bkpsdm/ui-kit/css';
import { createInertiaApp, router } from '@inertiajs/svelte';
import { mount } from 'svelte';
import { inertiaProgressConfig, setupBkInertia } from '@bkpsdm/ui-kit-svelte';

setupBkInertia(router, {
  themeCookie: true,
});

createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('./pages/**/*.svelte', { eager: true });
    return pages[`./pages/${name}.svelte`];
  },
  setup({ el, App, props }) {
    mount(App, { target: el, props });
  },
  progress: inertiaProgressConfig,
});
```

### 2. Entry SSR (`resources/js/ssr.ts`)

```ts
import { createInertiaApp } from '@inertiajs/svelte';
import createServer from '@inertiajs/svelte/server';
import { render } from 'svelte/server';

createServer((page) =>
  createInertiaApp({
    page,
    resolve: (name) => {
      const pages = import.meta.glob('./pages/**/*.svelte', { eager: true });
      return pages[`./pages/${name}.svelte`];
    },
    setup({ App, props }) {
      return render(App, { props });
    },
  }),
);
```

### 3. Layout & Flash Toast Otomatis

```svelte
<script lang="ts">
  import type { Snippet } from 'svelte';
  import { page } from '@inertiajs/svelte';
  import {
    BkAppShell,
    BkLink,
    BkIcon,
    BkThemeToggle,
    BkToastHost,
    extractFlash,
  } from '@bkpsdm/ui-kit-svelte';

  let { title = 'Dashboard', children }: { title?: string; children?: Snippet } = $props();
  const flash = $derived(extractFlash($page.props));
</script>

<BkAppShell {title} brandTitle="BKPSDM" brandSub="Laravel Rust + Inertia">
  {#snippet sidebar()}
    <div class="bk-nav-group">
      <div class="bk-nav-group-title">Utama</div>
      <BkLink class="bk-nav-link" href="/dashboard" active={$page.url.startsWith('/dashboard')}>
        <BkIcon name="home" />
        <span class="bk-nav-label">Dashboard</span>
      </BkLink>
    </div>
  {/snippet}

  {#snippet topbarRight()}
    <BkThemeToggle />
  {/snippet}

  {@render children?.()}
</BkAppShell>

<BkToastHost {flash} />
```

### 4. Form Inertia (`useForm`)

```svelte
<script lang="ts">
  import { useForm } from '@inertiajs/svelte';
  import { BkButton, BkField, BkInput, BkSelectSearch, BkSwitch } from '@bkpsdm/ui-kit-svelte';

  const form = useForm({
    nip: '',
    nama: '',
    unit_kerja: '',
    aktif: true,
  });

  function submit(e: SubmitEvent) {
    e.preventDefault();
    $form.post('/pegawai');
  }
</script>

<form onsubmit={submit}>
  <BkField label="NIP" error={$form.errors.nip} required>
    <BkInput bind:value={$form.nip} invalid={Boolean($form.errors.nip)} icon="id-card" />
  </BkField>
  <BkField label="Nama" error={$form.errors.nama} required>
    <BkInput bind:value={$form.nama} invalid={Boolean($form.errors.nama)} icon="user" />
  </BkField>
  <BkField label="Unit Kerja" error={$form.errors.unit_kerja}>
    <BkSelectSearch
      bind:value={$form.unit_kerja}
      options={[{ value: 'bkpsdm', label: 'BKPSDM' }, { value: 'diskominfo', label: 'Diskominfo' }]}
    />
  </BkField>
  <BkSwitch bind:checked={$form.aktif} label="Pegawai aktif" success />
  <BkButton nativeType="submit" loading={$form.processing} icon="save">Simpan</BkButton>
</form>
```

### 5. Pagination Server-Side (Laravel / Laravel Rust)

```svelte
<BkPagination links={pegawai.links} />
```

`BkPagination` otomatis memakai router Inertia saat `links` dari paginator server diberikan, atau `bind:page` + `pages` untuk pagination klien.

## Ikon & Toast Programatik

```ts
import { icons, icon, toast } from '@bkpsdm/ui-kit-svelte';

toast.success('Data pegawai berhasil diperbarui.');
```

## Publikasi (maintainer)

```bash
cd packages/svelte
npm run build
npm run check
npm run test:ssr
npm publish
```
