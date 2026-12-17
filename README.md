# BKPSDM UI Kit v1.1

Design system & admin theme untuk aplikasi **BKPSDM** (Badan Kepegawaian & Pengembangan SDM), agar seluruh aplikasi memiliki ciri khas yang sama — baik yang dibangun dengan **Laravel Rust + Inertia (Svelte 5)**, **Laravel monolith (Blade)**, maupun **Nuxt.js (Vue)**.

## Struktur

```
ui-kit/
├── index.html            # Demo Dashboard Analitik (grafik lengkap)
├── components.html       # Pustaka Komponen (menu pohon + contoh kode tiap komponen)
├── dokumentasi.html      # Panduan instalasi Laravel, Laravel Rust (Svelte), Nuxt & Packagist
├── form.html             # Contoh: Formulir wizard multi-tahap
├── table.html            # Contoh: Tabel data (filter, bulk action, pagination)
├── profile.html          # Contoh: Profil pengguna + radar kompetensi
├── profil-asn.html       # Contoh: Profil ASN (6 tab riwayat kepegawaian)
├── mutasi.html           # Contoh: Mutasi & rotasi (usulan + alur persetujuan)
├── pensiun.html          # Contoh: Manajemen pensiun (BUP + kelengkapan berkas)
├── login.html            # Contoh: Halaman autentikasi (login)
├── register.html         # Contoh: Registrasi akun
├── forgot-password.html  # Contoh: Lupa / reset kata sandi
├── 404.html              # Contoh: Halaman error
├── Cargo.toml            # Workspace Cargo untuk crate Rust pendamping
├── composer.json         # Paket Composer (siap publikasi ke Packagist)
├── package.json          # Paket npm inti (@bkpsdm/ui-kit)
├── LICENSE               # Lisensi MIT
├── .gitignore
├── scripts/build.mjs     # Build dist/ untuk npm & sinkronisasi aset ke packages/rust
├── dist/                 # Hasil build npm (CSS, JS, ESM, d.ts, icons.json)
├── src/                  # Service provider Laravel (PHP)
├── packages/
│   ├── vue/              # Paket @bkpsdm/ui-kit-vue (komponen Vue 3/Nuxt)
│   ├── svelte/           # Paket @bkpsdm/ui-kit-svelte (komponen Svelte 5 + Inertia)
│   └── rust/             # Crate bkpsdm-ui-kit (ikon, dark mode cookie, shared props Inertia)
├── templates/
│   └── laravel-rust-svelte/  # Starter template Laravel Rust + Inertia (Svelte 5)
├── resources/views/components/  # Komponen Blade starter (<x-bk::...>)
├── assets/
│   ├── css/ui-kit.css    # Design system: tokens + seluruh komponen
│   └── js/
│       ├── ui-kit.js     # Interaksi inti (ikon, tema, modal, toast, dll.)
│       ├── charts.js     # Grafik data-attribute (Blade: <x-bk::chart> / @bkChart)
│       ├── samples.js    # Contoh kode untuk halaman dokumentasi
│       └── dashboard.js  # Grafik Chart.js 4 (tema-adaptif)
└── color.text            # Sumber warna brand
```

## Selaras INA Digital Design System (IDDS)

Kit ini diselaraskan dengan **INA Digital Design System** (sistem desain digital resmi layanan publik Indonesia, Oktober 2025) sehingga aplikasi Laravel Blade dan Nuxt tampil konsisten dengan ekosistem digital pemerintah.

| Area | Penerapan di kit |
|---|---|
| **Arsitektur warna** | Token 2 lapis: **primitif** (skala 25–900) → **semantik** (`content.*`, `background.*`, `brand.*`, `feedback.*`) |
| **Mode Merek** | Warna brand per instansi — ganti `--ina-brand-*` untuk instansi lain tanpa menyentuh komponen |
| **Feedback** | Positif `#16A34A` · Eror `#D50B0B` · Peringatan `#EC7204` · Panduan `#0968F6` (skala resmi IDDS) |
| **Netral** | `#FFFFFF → #1F1F1F` (skala IDDS) |
| **Tipografi** | Font **Inter**, skala Display/H1–H5/Body/Caption persis IDDS |
| **Spacing** | Skala 4px penuh: 4→8→12→14→16→20→24→28→32→36→40→44→48→56→64→80→96→128 |
| **Komponen** | Button 5 ukuran (32/40/44/48/56), Chip, Date Picker, Drawer, OTP, Stepper, Toast — anatomi mengikuti spesifikasi IDDS |

### Warna Brand (Mode Merek: KARAWANG)

Skala brand tersimpan di `--ina-brand-25 … 900` (500 = warna utama):

| Token | HEX | Peran Semantik |
|---|---|---|
| `--ina-brand-500` | `#2E594D` | Primary, CTA, aksen utama |
| `--ina-brand-600/700` | `#264A40` / `#1D3932` | Hover / aktif |
| `--ina-brand-400` | `#55937E` | Soft / dark mode |
| `--ina-positif-600` | `#16A34A` | Success |
| `--ina-panduan-500` | `#0968F6` | Info |
| `--ina-peringatan-500` | `#EC7204` | Warning |
| `--ina-eror-600` | `#D50B0B` | Danger |

> **Ganti instansi**: ubah nilai `--ina-brand-*` (atau `--bk-primary`) — seluruh komponen otomatis mengikuti. Kelas lama `--bk-*` tetap berfungsi sebagai alias kompatibilitas.

Seluruh warna dikonsumsi lewat **CSS custom properties** (`--bk-*`), jadi tema terang/gelap hanya berganti token di `[data-theme="dark"]`.

## Fitur

- **Dashboard analitik** — KPI cards + sparkline, grafik garis (tren), batang, donat, radar, tabel data, timeline aktivitas, progress target.
- **40+ komponen** — tombol (6 varian × 3 ukuran), badge, alert, kartu, form lengkap (validasi, upload, switch, **select combobox dengan pencarian**), tabel sortir, pagination, tabs, accordion, modal, dropdown, toast, tooltip, progress, spinner, skeleton, avatar, breadcrumb, timeline, steps, empty state, list group.
- **Tema 3 mode** — Terang / Gelap / **Ikuti Sistem** (`prefers-color-scheme`), tersimpan di `localStorage`, grafik ikut berubah warna otomatis.
- **Sidebar adaptif** — desktop: bisa di-*collapse* ke mode ikon (tersimpan antar sesi); mobile: off-canvas dengan backdrop.
- **Contoh halaman** — dashboard, komponen, formulir wizard, tabel data (filter + pilih massal), profil, login, 404.
- **Dokumentasi komponen** — menu pohon sidebar (Komponen UI → kategori → komponen) dan setiap komponen punya blok **Lihat Kode** (show/hide) + **Salin** ke clipboard.
- **Tree & Org Chart** — tree collapsible (arsip/berkas) dan 4 layout bagan organisasi: **Hierarki (piramida)**, **Horizontal (flat)**, **Matriks**, **Divisional** — lengkap dengan node aksi (tambah/ubah/hapus) serta **drag & drop posisi + dialog konfirmasi** sebelum struktur diubah.
- **Komponen IDDS** — Chip (removable), Date Picker, Drawer (kanan/kiri), OTP input 6 digit, Searchbar dengan saran — sesuai pola INA Digital Design System.
- **Ikon SVG inline** — `<i data-icon="nama"></i>` (kamus ikon di `ui-kit.js`), tanpa dependensi.
- **Tanpa build tool** — murni HTML/CSS/JS, dapat dibuka langsung via browser.

## Menjalankan Demo

```bash
cd ui-kit
python3 -m http.server 8000
# buka http://localhost:8000
```

> Chart.js dimuat dari CDN; grafik membutuhkan koneksi internet (ada fallback pesan bila gagal).

## Publikasi ke Packagist

Kit ini **siap dipublikasikan sebagai paket Composer** — lengkap dengan `composer.json`, lisensi MIT, service provider Laravel, dan 5 komponen Blade starter. Panduan rinci ada di halaman **`dokumentasi.html`** (bagian "Publikasi ke Packagist").

Ringkasnya:

```bash
composer validate
git tag v1.0.0 && git push origin main --tags
# daftarkan URL repo di https://packagist.org/packages/submit
```

**Pasang webhook GitHub → Packagist (wajib untuk auto-update):**

1. Di **Packagist**: halaman paket → **Settings** → salin URL di bagian *GitHub Service Hook*:
   `https://packagist.org/api/github?username=USERNAME_ANDA`
2. Di **GitHub**: repo → **Settings → Webhooks → Add webhook**:
   - *Payload URL*: tempel URL Packagist (opsional tambah `?token=API_TOKEN_PACKAGIST`)
   - *Content type*: `application/json`
   - *Events*: **Just the push event** (cukup untuk push & tag baru)
   - Centang **Active** → **Add webhook**
3. Uji dengan `git push --tags` (atau tombol *Redeliver* di GitHub).

Tanpa webhook ini, Packagist menampilkan peringatan *"This package is not auto-updated."*

Lalu di aplikasi Laravel:

```bash
composer require bkpsdm/ui-kit
php artisan vendor:publish --tag=bkpsdm-assets
php artisan vendor:publish --tag=bkpsdm-views
```

> **Kompatibilitas Laravel:** rilis **v1.1.0+** menerima `illuminate/support ^10|^11|^12|^13`, jadi bisa dipakai di Laravel 13 (`composer require bkpsdm/ui-kit:^1.1`). Rilis **v1.0.1** hanya sampai Laravel 12. PHP minimum paket tetap 8.1; Laravel 13 sendiri membutuhkan PHP 8.3+.

> Ganti `"name": "bkpsdm/ui-kit"` di `composer.json` dengan namespace vendor Anda sebelum submit.

## Publikasi ke npm (Nuxt / Vue / React / Svelte)

Paket yang sama juga tersedia untuk frontend lewat **npm** — satu repo, dua registry, satu sumber kebenaran (tag SemVer yang sama).

```bash
# 1) Build dist/ (otomatis juga via prepublishOnly)
npm run build

# 2) Login (sekali)
npm login

# 3) Naikkan versi + publish (npm version otomatis membuat git tag)
npm version patch    # 1.0.0 -> 1.0.1 (bugfix)
npm version minor    # 1.1.0 (fitur)
npm version major    # 2.0.0 (breaking)
npm publish          # scope publik sudah diatur di package.json

# 4) Sinkronkan tag dengan Packagist
git push origin --tags
```

**Pemakaian di Nuxt:**

```bash
npm install @bkpsdm/ui-kit
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['@bkpsdm/ui-kit/css']
})
```

```ts
// Render ikon SSR-safe
import { icon, icons } from '@bkpsdm/ui-kit'   // 67 ikon + render SVG
import '@bkpsdm/ui-kit/script'                 // window.Bk (toast/tema/dropdown)
```

Struktur ekspor paket:

| Ekspor | Isi |
|---|---|
| `@bkpsdm/ui-kit` (default) | ESM: `icons`, `icon()`, `replaceIcons()` |
| `@bkpsdm/ui-kit/css` | `ui-kit.css` |
| `@bkpsdm/ui-kit/script` | `ui-kit.js` (IIFE, `window.Bk`) |
| `@bkpsdm/ui-kit/icons` | `icons.json` |
| `@bkpsdm/ui-kit/dashboard` | `dashboard.js` (Chart.js) |
| `@bkpsdm/ui-kit/charts` | `charts.js` (grafik data-attribute untuk Blade) |

## Wrapper Vue / Nuxt — `@bkpsdm/ui-kit-vue`

Paket terpisah berisi komponen Vue 3 siap pakai (tanpa menulis kelas manual). Tersedia di `packages/vue/`.

```bash
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-vue
```

```ts
// plugins/bk-ui-kit.ts (Nuxt)
import BkUiKit from '@bkpsdm/ui-kit-vue'
export default defineNuxtPlugin((nuxtApp) => nuxtApp.vueApp.use(BkUiKit))
```

```vue
<BkButton type="primary" icon="plus">Simpan</BkButton>
<BkBadge type="success" dot>Aktif</BkBadge>
<BkAlert type="success" title="Berhasil" dismissible>Data tersimpan.</BkAlert>
<BkCard title="Profil" subtitle="Data pribadi">Isi kartu…</BkCard>
<BkIcon name="graduation" />
```

Komponen (**37**): **Dasar** (BkButton, BkBadge, BkAlert, BkCard, BkIcon) · **Formulir** (BkField, BkInput, BkTextarea, BkSelect, BkSelectSearch, BkCheckbox, BkRadio, BkSwitch, BkOtp) · **Display** (BkAvatar, BkChip, BkProgress, BkSpinner, BkSkeleton, BkEmpty, BkList, BkListItem, BkTimeline, BkTimelineItem) · **Data** (BkStatCard, BkSteps, **BkChart**) · **Navigasi** (BkTabs, BkBreadcrumb, BkPagination) · **Overlay** (BkModal, BkDrawer, BkDropdown, BkDropdownItem, BkTooltip, BkAccordion, BkAccordionItem).

## Publikasi crate Rust

Crate `bkpsdm-ui-kit` (di `packages/rust/`) didaftarkan ke **crates.io** maupun **Git** dari repo yang sama:

```bash
cargo test --all-features
cargo package -p bkpsdm-ui-kit           # cek isi paket (src, data, README)
cargo publish -p bkpsdm-ui-kit           # ke crates.io
```

Aset `packages/rust/data/*` dan `src/icons_data.rs` dihasilkan oleh `npm run build`,
jadi jalankan build npm sebelum `cargo publish` agar ikon & CSS terbaru ikut ter-package.
Alternatif tanpa crates.io: `bkpsdm-ui-kit = { git = "https://github.com/bkpsdmkrw/bkpsdm-ui-kit", branch = "main" }`.

## Wrapper Svelte 5 / Inertia — `@bkpsdm/ui-kit-svelte`

Paket komponen **Svelte 5 (Runes) + Inertia.js** siap pakai di `packages/svelte/` (41 komponen: seluruh 37 komponen inti + `BkLink`, `BkToastHost`, `BkThemeToggle`, `BkAppShell`, serta helper `setupBkInertia`, `extractFlash`, `toast`, dan `themeState`).

```bash
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte @inertiajs/svelte svelte
```

```ts
// resources/js/app.ts
import '@bkpsdm/ui-kit/css'
import { createInertiaApp, router } from '@inertiajs/svelte'
import { mount } from 'svelte'
import { inertiaProgressConfig, setupBkInertia } from '@bkpsdm/ui-kit-svelte'

setupBkInertia(router, { themeCookie: true })

createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('./pages/**/*.svelte', { eager: true })
    return pages[`./pages/${name}.svelte`]
  },
  setup({ el, App, props }) {
    mount(App, { target: el, props })
  },
  progress: inertiaProgressConfig,
})
```

Lihat panduan & starter lengkap di [`packages/svelte/README.md`](packages/svelte/README.md) dan [`templates/laravel-rust-svelte/`](templates/laravel-rust-svelte/).

---

## Integrasi ke Laravel Rust + Inertia (Svelte 5)

Untuk backend **Laravel Rust** (`laravel/rust-framework`) yang memakai `resources/views/app.html` dan `inertia::Middleware`:

1. **Tambahkan crate pendamping** `bkpsdm-ui-kit` di `Cargo.toml` proyek Laravel Rust Anda (dari crates.io):

```bash
cargo add bkpsdm-ui-kit@0.1.0
```

Atau manual di `Cargo.toml` (alternatif `path`/`git` untuk pengembangan):

```toml
[dependencies]
bkpsdm-ui-kit = "0.1.0"
# bkpsdm-ui-kit = { version = "0.1.0", features = ["embed-assets"] }
# bkpsdm-ui-kit = { path = "../ui-kit/packages/rust" }
```

2. **Bagikan shared props Inertia** (`theme`, `flash`, `brand`) dari middleware `HandleInertiaRequests`:

```rust
use bkpsdm_ui_kit::{FlashBag, UiKitSharedProps};
use laravel::http::Request;
use laravel::inertia::{self, Props, props};

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let ui_kit = UiKitSharedProps::from_cookie_header(request.header("cookie"))
            .with_flash(FlashBag::new());

        Ok(props! {
            ui_kit => ui_kit,
        })
    }
}
```

3. **Root template** `resources/views/app.html` (membaca `page.props.ui_kit.theme.html_attrs` + anti-FOUC inline script agar SSR/first-paint bebas kedip):

```html
<!DOCTYPE html>
<html lang="id"{% if page.props.ui_kit %} {{ page.props.ui_kit.theme.html_attrs | safe }}{% endif %}>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  {{ vite("resources/js/app.ts", "resources/js/pages/" ~ page.component ~ ".svelte") }}
  {{ inertia_head }}
</head>
<body>
  {{ inertia }}
</body>
</html>
```

4. **Layout, Flash Toast & SSR** — gunakan `<BkAppShell>`, `<BkThemeToggle>`, dan `<BkToastHost {flash} />` di `AdminLayout.svelte`, serta `svelte/server` (`render`) di `resources/js/ssr.ts`. Template siap salin tersedia di [`templates/laravel-rust-svelte/`](templates/laravel-rust-svelte/).

---

## Integrasi ke Laravel (Blade)

1. **Salin aset** ke `public/`:

```bash
cp -r assets public/
```

2. **Layout utama** `resources/views/layouts/admin.blade.php`:

```blade
<!DOCTYPE html>
<html lang="id" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{{ asset('assets/css/ui-kit.css') }}">
</head>
<body>
  <div class="bk-app">
    @include('layouts.partials.sidebar')
    <div class="bk-main">
      @include('layouts.partials.topbar')
      <main class="bk-content">@yield('content')</main>
    </div>
  </div>
  <script src="{{ asset('assets/js/ui-kit.js') }}"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js" defer></script>
  <script src="{{ asset('assets/js/charts.js') }}" defer></script>
  <script src="{{ asset('assets/js/dashboard.js') }}" defer></script>
  @stack('scripts')
</body>
</html>
```

3. **Komponen Blade** cukup memakai kelas yang sama, contoh `resources/views/components/bk/badge.blade.php`:

```blade
@props(['type' => 'primary', 'dot' => false])
<span {{ $attributes->merge(['class' => 'bk-badge bk-badge-' . $type]) }}>
  @if($dot)<span class="bk-badge-dot"></span>@endif
  {{ $slot }}
</span>
```

```blade
{{-- Pemakaian --}}
<x-bk.badge type="success" :dot="true">Aktif</x-bk.badge>
<x-bk.btn type="primary" icon="plus" onclick="Bk.toast({type:'success',title:'Tersimpan'})">Simpan</x-bk.btn>
```

4. **Toast dari server** (flash message):

```blade
@if (session('success'))
<script>Bk.toast({type:'success', title:'Berhasil', message:'{{ session('success') }}'});</script>
@endif
```

> Catatan: Blade escape `@` di dalam JS memakai `{{ }}` di luar script. Ikon diproses JS saat `DOMContentLoaded`; bila konten dirender lewat fetch/AJAX, panggil `Bk.replaceIcons(container)` setelah render.

---

## Integrasi ke Nuxt (Vue)

> **Opsi A — komponen resmi IDDS**: paket Vue resmi INA Digital (`@inadigital-ui/vue`) untuk komponen berstandar nasional. **Opsi B — kit ini** untuk konsistensi visual penuh dengan aplikasi Laravel Blade Anda. Keduanya dapat berjalan berdampingan karena token kit ini mengikuti spesifikasi IDDS.

**Opsi A — paket resmi IDDS:**

```bash
npm install @inadigital-ui/vue@^1.1.40
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['@inadigital-ui/vue/index.css']
})
```

**Opsi B — kit ini (disarankan bila dipakai juga di Blade):**

1. **Salin CSS & JS** ke `assets/` (JS cukup dipakai ulang atau diport ke composable).

2. **Daftarkan CSS global** di `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  css: ['~/assets/css/ui-kit.css'],
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap' }
      ],
      script: [
        { src: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js', defer: true }
      ]
    }
  }
})
```

3. **Plugin tema & ikon** `plugins/ui-kit.client.ts`:

```ts
import uiKit from '~/assets/js/ui-kit.js' // atau salin fungsi yang dibutuhkan

export default defineNuxtPlugin(() => {
  onMounted(() => window.Bk && (window.Bk.replaceIcons(document), window.Bk.animateCounters?.(document)))
  return { provide: { bk: window.Bk } }
})
```

4. **Bungkus komponen** — contoh `components/Bk/Badge.vue`:

```vue
<template>
  <span :class="['bk-badge', `bk-badge-${type}`]">
    <span v-if="dot" class="bk-badge-dot" />
    <slot />
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ type?: string; dot?: boolean }>(), { type: 'primary', dot: false })
</script>
```

5. **Layout** `layouts/admin.vue` — salin struktur `.bk-app` / `.bk-sidebar` / `.bk-main` dari `index.html`, ganti ikon `<i data-icon="x">` dengan komponen `<BkIcon name="x" />`:

```vue
<template>
  <span class="bk-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round" v-html="icon" />
  </span>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps<{ name: string }>()
const icon = computed(() => window.Bk?.icons[props.name] ?? '')
</script>
```

6. **Grafik** — panggil `dashboard.js` di halaman (atau plugin `useHead`), canvas diberi `id` yang sama (`chart-tren`, `chart-sumber`, dst.), grafik otomatis mengikuti tema karena membaca token CSS.

---

## API JavaScript (`window.Bk`)

| API | Keterangan |
|---|---|
| `Bk.icon('user')` | HTML SVG ikon |
| `Bk.replaceIcons(root)` | Ganti semua `[data-icon]` dalam `root` |
| `Bk.setTheme('dark' \| 'light' \| 'system')` | Atur tema & simpan (`system` = ikuti OS) |
| `Bk.getThemePref()` / `Bk.resolveTheme()` | Baca preferensi / tema teresolusi |
| `Bk.toggleTheme()` | Toggle terang ↔ gelap |
| `Bk.toast({ type, title, message, duration })` | Tampilkan toast |
| `Bk.openModal('#id')` / `Bk.closeModal(el)` | Buka/tutup modal |
| `Bk.openDrawer('#id')` / `Bk.closeDrawer(el)` | Buka/tutup drawer |

Atribut data:

| Atribut | Fungsi |
|---|---|
| `data-theme-toggle` | Toggle terang ↔ gelap |
| `data-theme-set="light\|dark\|system"` | Pilih mode tema (dropdown) |
| `data-theme-icon` | Elemen yang ikonnya mengikuti mode tema |
| `data-sidebar-toggle` | Mobile: buka sidebar; desktop: collapse/expand |
| `data-check-all` / `data-check-item` | Checkbox pilih semua / pilih baris |
| `data-bulk-bar` + `data-bulk-count` | Bar aksi massal & penghitung pilihan |
| `data-select-search` | Select combobox dengan pencarian (pakai `data-select-input`, `data-select-value`, `.bk-select-option`, `data-select-clear`, `data-select-toggle`) |
| `data-nav-toggle` (`.bk-nav-item`) | Buka/tutup submenu pohon sidebar |
| `data-code-toggle` (`.bk-code-block`) | Show/hide blok contoh kode |
| `data-chip-remove` (`.bk-chip`) | Hapus chip dari daftar |
| `data-drawer-open="#id"` / `data-drawer-close` | Buka/tutup drawer |
| `data-datepicker` | Date picker (pakai `data-dp-input`, `data-dp-value`, `data-dp-prev/next/today/clear`) |
| `data-otp` | Input OTP (event `bk:otp-complete` berisi `{ code }`) |
| `data-searchbar` | Searchbar + saran (pakai `data-searchbar-input`, `data-searchbar-list`, `data-searchbar-item`) |
| `data-dropdown-toggle` | Toggle menu dropdown |
| `data-modal-open="#id"` / `data-modal-close` | Modal |
| `data-tab-target="#panel"` | Tab |
| `data-tooltip="teks"` (+`data-tooltip-pos`) | Tooltip |
| `data-counter="96,8"` | Angka beranimasi |
| `data-copy="#HEX"` | Salin ke clipboard + toast |
| `data-password-toggle="#input"` | Tampilkan/sembunyikan sandi |
| `data-validate` (form) | Validasi required + toast |
| `.bk-th-sort` (th) | Sortir kolom tabel |

## Konvensi Penamaan

- Prefix `bk-` untuk semua kelas — aman dari bentrok dengan Tailwind/Bootstrap.
- Warna hanya lewat variabel `--bk-*`; jangan hardcode HEX di komponen.
- Ikon selalu `<i data-icon="...">` (atau `BkIcon` di Vue).
- Teks UI memakai bahasa Indonesia; angka/data memakai `bk-mono` (tabular).

## Struktur Crate Rust (`bkpsdm-ui-kit`)

Crate di `packages/rust` (termasuk workspace di `Cargo.toml` root):

| Modul | Peran |
|---|---|
| `icons` | `icon_svg`, `icon_path`, `icon_names`, `ICONS_JSON` — 67 ikon SVG, identik dengan `Helpers::icon()` (PHP) & `icon()` (ESM) |
| `theme` | `ThemePref` + parsing cookie `theme`, `theme_attrs()` untuk `<html>` di `app.html`, `theme_set_cookie()` untuk endpoint `POST /theme/{mode}`, `theme_init_script()` anti-FOUC |
| `inertia` | `UiKitSharedProps`, `FlashBag`, `FlashMessage`, `BrandConfig`, `asset_links()`, `font_links()` — JSON kontrak `ui_kit` yang dikonsumsi `extractFlash()` & `<BkToastHost>` |
| `assets` | `UI_KIT_CSS` / `UI_KIT_JS` / `CHARTS_JS` tersemat (feature `embed-assets`) + `VERSION` |

Aset statis `packages/rust/data/*` dan tabel `src/icons_data.rs` di-*generate* otomatis oleh `npm run build` (sinkron dari `assets/js/ui-kit.js`), sehingga satu sumber ikon untuk ESM, PHP, Blade, Svelte, dan Rust.

## Roadmap

- [x] Halaman autentikasi (login/register/lupa sandi) — `login.html`, `register.html`, `forgot-password.html`
- [x] Komponen grafik jadi Vue (`BkChart`) & Blade component/directive
- [x] Dark mode per-sesi dari server (Blade) — `@bkTheme`, `Helpers::themeAttr()`
- [x] File ikon terpisah (`icons.json`) agar bisa di-share ke dua stack — dipakai ESM, PHP, dan Blade
- [x] Kompatibilitas **Laravel Rust + Inertia (Svelte 5)** — `@bkpsdm/ui-kit-svelte`, crate `bkpsdm-ui-kit`, dan starter `templates/laravel-rust-svelte/`

## Grafik (Vue & Blade)

**Vue / Nuxt** — `BkChart` (Chart.js diimpor dinamis, SSR-safe):

```vue
<BkChart
  type="line"
  :data="{
    labels: ['Jan','Feb','Mar'],
    datasets: [{ data: [40, 55, 48], borderColor: '#2E594D', fill: false }]
  }"
  :height="280"
/>
```

```bash
npm install chart.js   # peer dependency opsional untuk BkChart
```

**Blade** — komponen atau directive:

```blade
<x-bk::chart id="chart-1" type="line" :labels="['Jan','Feb']" :data="[10, 20]" :height="260" />

{{-- atau directive --}}
@bkChart('chart-2', 'bar', ['Q1','Q2'], [340, 420], 260)
```

`assets/js/charts.js` membaca `data-chart-*` dan merender pakai Chart.js (muat CDN + `charts.js` di layout).

## Dark Mode per-sesi Server (Blade)

Layout:

```blade
<html lang="id" @bkTheme>
```

`@bkTheme` set `data-theme` + `data-theme-pref` dari `session('theme')` / cookie. Simpan pilihan lewat route:

```php
Route::post('/theme/{mode}', function (string $mode) {
    abort_unless(in_array($mode, ['light','dark','system']), 404);
    session(['theme' => $mode]);
    return back();
})->name('theme');
```

`ui-kit.js` memprioritaskan `data-theme-pref` server → localStorage → sistem.

## Ikon bersama (`icons.json`)

Satu sumber ikon (67) untuk semua stack:

| Stack | Pemakaian |
|---|---|
| ESM (npm) | `import { icons, icon } from '@bkpsdm/ui-kit'` |
| Svelte 5 / Inertia | `<BkIcon name="graduation" />` atau `import { icons, icon } from '@bkpsdm/ui-kit-svelte'` |
| Rust (Laravel Rust) | `bkpsdm_ui_kit::icon_svg("graduation", "bk-stat-icon")` |
| PHP / Blade | `\Bkpsdm\UiKit\Helpers::icon('graduation')` · `<x-bk::icon name="graduation" />` · `@bkIcon('graduation')` |
| JSON mentah | `dist/icons.json` (di-publish ke `public/vendor/bkpsdm/icons.json`) |

Ikon Blade dirender **server-side** (tanpa menunggu JS).
# bkpsdm-ui-kit
# bkpsdm-ui-kit
