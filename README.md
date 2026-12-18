# BKPSDM UI Kit

Design system & admin theme untuk aplikasi **BKPSDM** (Badan Kepegawaian & Pengembangan SDM), agar seluruh aplikasi memiliki ciri khas yang sama. Tersedia di **Packagist**, **npm**, **crates.io**, dan **GitHub** — pilih sumber sesuai tech stack yang dipakai.

## Sumber Paket per Tech Stack

| Tech stack | Registry / sumber | Paket | Perintah instalasi |
|---|---|---|---|
| **Laravel Blade** (PHP 8.1+) | Packagist | [`bkpsdm/ui-kit`](https://packagist.org/packages/bkpsdm/ui-kit) | `composer require bkpsdm/ui-kit` |
| **Laravel Rust + Inertia (Svelte 5)** | crates.io + npm | [`bkpsdm-ui-kit`](https://crates.io/crates/bkpsdm-ui-kit) · [`@bkpsdm/ui-kit`](https://www.npmjs.com/package/@bkpsdm/ui-kit) · [`@bkpsdm/ui-kit-svelte`](https://www.npmjs.com/package/@bkpsdm/ui-kit-svelte) | `cargo add bkpsdm-ui-kit@0.1.0` + `npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte @inertiajs/svelte svelte` |
| **Nuxt / Vue 3** | npm | [`@bkpsdm/ui-kit`](https://www.npmjs.com/package/@bkpsdm/ui-kit) · [`@bkpsdm/ui-kit-vue`](https://www.npmjs.com/package/@bkpsdm/ui-kit-vue) | `npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-vue` |
| **Svelte 5 / Inertia (non-Rust)** | npm | `@bkpsdm/ui-kit` · `@bkpsdm/ui-kit-svelte` | `npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte svelte` |
| **React / vanilla / tanpa build tool** | npm / GitHub | `@bkpsdm/ui-kit` | `npm install @bkpsdm/ui-kit` atau salin `assets/` dari repo |
| **Semua stack (fallback)** | GitHub | [bkpsdmkrw/bkpsdm-ui-kit](https://github.com/bkpsdmkrw/bkpsdm-ui-kit) | lihat panduan paket masing-masing di bawah |

Versi terbaru yang tersedia: Packagist `v1.1.1` · npm `@bkpsdm/ui-kit` `1.1.1` · `@bkpsdm/ui-kit-vue` `1.1.1` · `@bkpsdm/ui-kit-svelte` `1.0.0` · crates.io `bkpsdm-ui-kit` `0.1.0` (dokumentasi: [docs.rs/bkpsdm-ui-kit](https://docs.rs/bkpsdm-ui-kit)).

Panduan detail tiap paket:

- Laravel Rust + Inertia (Svelte 5): [`packages/rust/README.md`](packages/rust/README.md) · [`packages/svelte/README.md`](packages/svelte/README.md) · [`templates/laravel-rust-svelte/`](templates/laravel-rust-svelte/)
- Nuxt / Vue 3: [`packages/vue/README.md`](packages/vue/README.md)
- Nuxt/Vue, Laravel Blade, dan Laravel Rust juga dirangkum di [`dokumentasi.html`](dokumentasi.html)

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
├── composer.json         # Paket Composer (Packagist: bkpsdm/ui-kit)
├── package.json          # Paket npm inti (npm: @bkpsdm/ui-kit)
├── LICENSE               # Lisensi MIT
├── .gitignore
├── scripts/build.mjs     # Build dist/ untuk npm & sinkronisasi aset ke packages/rust
├── dist/                 # Hasil build npm (CSS, JS, ESM, d.ts, icons.json)
├── src/                  # Service provider Laravel (PHP)
├── packages/
│   ├── vue/              # Paket npm @bkpsdm/ui-kit-vue (komponen Vue 3/Nuxt)
│   ├── svelte/           # Paket npm @bkpsdm/ui-kit-svelte (komponen Svelte 5 + Inertia)
│   └── rust/             # Crate crates.io bkpsdm-ui-kit (ikon, dark mode cookie, shared props Inertia)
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

## Laravel Blade — Packagist

Paket Composer tersedia di Packagist: [`bkpsdm/ui-kit`](https://packagist.org/packages/bkpsdm/ui-kit) (v1.1.1), lengkap dengan service provider Laravel, direktif Blade (`@bkTheme`, `@bkIcon`, `@bkChart`), 6 komponen Blade `<x-bk::...>`, dan aset CSS/JS.

```bash
composer require bkpsdm/ui-kit
php artisan vendor:publish --tag=bkpsdm-assets   # CSS, JS, ikon → public/vendor/bkpsdm/
php artisan vendor:publish --tag=bkpsdm-views    # opsional: salin komponen Blade agar bisa dimodifikasi
```

> **Kompatibilitas Laravel:** rilis **v1.1.0+** menerima `illuminate/support ^10|^11|^12|^13`, jadi bisa dipakai di Laravel 13 (`composer require bkpsdm/ui-kit:^1.1`). Rilis **v1.0.1** hanya sampai Laravel 12. PHP minimum paket tetap 8.1; Laravel 13 sendiri membutuhkan PHP 8.3+.

## Paket npm — Inti, Vue/Nuxt & Svelte

Tiga paket npm tersedia sebagai sumber instalasi frontend:

| Paket npm | Versi | Untuk |
|---|---|---|
| [`@bkpsdm/ui-kit`](https://www.npmjs.com/package/@bkpsdm/ui-kit) | 1.1.1 | Inti: CSS, JS (`window.Bk`), ESM ikon, JSON ikon — framework-agnostic |
| [`@bkpsdm/ui-kit-vue`](https://www.npmjs.com/package/@bkpsdm/ui-kit-vue) | 1.1.1 | 37 komponen Vue 3 / Nuxt |
| [`@bkpsdm/ui-kit-svelte`](https://www.npmjs.com/package/@bkpsdm/ui-kit-svelte) | 1.0.0 | 41 komponen Svelte 5 + helper Inertia.js |

Instalasi sesuai stack:

```bash
# Nuxt / Vue 3
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-vue
npm install chart.js                 # opsional, hanya jika memakai <BkChart>

# Svelte 5 / Inertia (Laravel PHP atau lainnya)
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte svelte
npm install @inertiajs/svelte        # bila memakai Inertia

# React / vanilla / tanpa wrapper
npm install @bkpsdm/ui-kit
```

Tanpa npm/build tool: salin folder [`assets/`](assets) (`css/ui-kit.css`, `js/ui-kit.js`, `js/charts.js`) dari repo ke aplikasi.

Pemakaian inti di Nuxt / framework apa pun:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['@bkpsdm/ui-kit/css']
})
```

```ts
// Render ikon SSR-safe
import { icon, icons } from '@bkpsdm/ui-kit'   // 70 ikon + render SVG
import '@bkpsdm/ui-kit/script'                 // window.Bk (toast/tema/dropdown)
```

Struktur ekspor `@bkpsdm/ui-kit`:

| Ekspor | Isi |
|---|---|
| `@bkpsdm/ui-kit` (default) | ESM: `icons`, `icon()`, `replaceIcons()` |
| `@bkpsdm/ui-kit/css` | `ui-kit.css` |
| `@bkpsdm/ui-kit/script` | `ui-kit.js` (IIFE, `window.Bk`) |
| `@bkpsdm/ui-kit/icons` | `icons.json` |
| `@bkpsdm/ui-kit/dashboard` | `dashboard.js` (Chart.js) |
| `@bkpsdm/ui-kit/charts` | `charts.js` (grafik data-attribute untuk Blade) |

## Wrapper Vue / Nuxt — `@bkpsdm/ui-kit-vue`

Paket npm [`@bkpsdm/ui-kit-vue`](https://www.npmjs.com/package/@bkpsdm/ui-kit-vue) berisi 37 komponen Vue 3 siap pakai (tanpa menulis kelas manual). Sumber ada di `packages/vue/`, panduan lengkap di [`packages/vue/README.md`](packages/vue/README.md).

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

## Crate Rust — `bkpsdm-ui-kit`

Crate tersedia di crates.io: [`bkpsdm-ui-kit`](https://crates.io/crates/bkpsdm-ui-kit) v0.1.0 ([docs.rs](https://docs.rs/bkpsdm-ui-kit)), berisi ikon SVG bersama, dark mode cookie/SSR, dan shared props Inertia untuk Laravel Rust.

```bash
cargo add bkpsdm-ui-kit@0.1.0
```

Atau manual di `Cargo.toml`:

```toml
[dependencies]
bkpsdm-ui-kit = "0.1.0"
# dengan aset tersemat:
# bkpsdm-ui-kit = { version = "0.1.0", features = ["embed-assets"] }
# alternatif pengembangan (path lokal / git):
# bkpsdm-ui-kit = { path = "../ui-kit/packages/rust" }
# bkpsdm-ui-kit = { git = "https://github.com/bkpsdmkrw/bkpsdm-ui-kit", branch = "main" }
```

Panduan instalasi & integrasi lengkap: [`packages/rust/README.md`](packages/rust/README.md).

## Wrapper Svelte 5 / Inertia — `@bkpsdm/ui-kit-svelte`

Paket npm [`@bkpsdm/ui-kit-svelte`](https://www.npmjs.com/package/@bkpsdm/ui-kit-svelte) berisi 41 komponen **Svelte 5 (Runes) + Inertia.js** (seluruh 37 komponen inti + `BkLink`, `BkToastHost`, `BkThemeToggle`, `BkAppShell`, serta helper `setupBkInertia`, `extractFlash`, `toast`, dan `themeState`). Sumber ada di `packages/svelte/`.

```bash
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte @inertiajs/svelte svelte
npm install chart.js   # opsional, hanya jika memakai <BkChart>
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

1. **Pasang crate Rust (crates.io) dan paket frontend (npm):**

```bash
cargo add bkpsdm-ui-kit@0.1.0
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte @inertiajs/svelte svelte
npm install chart.js   # opsional jika memakai <BkChart>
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

1. **Pasang paket dari Packagist** dan publish aset:

```bash
composer require bkpsdm/ui-kit
php artisan vendor:publish --tag=bkpsdm-assets
php artisan vendor:publish --tag=bkpsdm-views   # opsional
```

Alternatif tanpa Composer: salin folder `assets/` ke `public/assets/`.

2. **Layout utama** `resources/views/layouts/admin.blade.php` (memakai aset hasil publish di `public/vendor/bkpsdm/`):

```blade
<!DOCTYPE html>
<html lang="id" @bkTheme>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{{ asset('vendor/bkpsdm/ui-kit.css') }}">
</head>
<body>
  <div class="bk-app">
    @include('layouts.partials.sidebar')
    <div class="bk-main">
      @include('layouts.partials.topbar')
      <main class="bk-content">@yield('content')</main>
    </div>
  </div>
  <script src="{{ asset('vendor/bkpsdm/ui-kit.js') }}"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js" defer></script>
  <script src="{{ asset('vendor/bkpsdm/charts.js') }}" defer></script>
  <script src="{{ asset('vendor/bkpsdm/dashboard.js') }}" defer></script>
  @stack('scripts')
</body>
</html>
```

3. **Komponen Blade** sudah terdaftar otomatis dengan prefix `<x-bk::...>` (sumber: `resources/views/components/`):

```blade
{{-- Pemakaian --}}
<x-bk::badge type="success" :dot="true">Aktif</x-bk::badge>
<x-bk::button type="primary" icon="plus" onclick="Bk.toast({type:'success',title:'Tersimpan'})">Simpan</x-bk::button>
<x-bk::icon name="graduation" class="bk-stat-icon" />
<x-bk::alert type="success" title="Berhasil" dismissible>Data tersimpan.</x-bk::alert>
```

4. **Toast dari server** (flash message):

```blade
@if (session('success'))
<script>Bk.toast({type:'success', title:'Berhasil', message:'{{ session('success') }}'});</script>
@endif
```

> Catatan: Blade escape `@` di dalam JS memakai `{{ }}` di luar script. Ikon diproses JS saat `DOMContentLoaded`; bila konten dirender lewat fetch/AJAX, panggil `Bk.replaceIcons(container)` setelah render.

---

## Integrasi ke Nuxt / Vue 3

Paket npm [`@bkpsdm/ui-kit-vue`](https://www.npmjs.com/package/@bkpsdm/ui-kit-vue) berisi 37 komponen Vue 3 (termasuk `BkChart`) sehingga tidak perlu menulis kelas CSS manual. Panduan lengkap ada di [`packages/vue/README.md`](packages/vue/README.md).

```bash
npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-vue
npm install chart.js   # opsional, hanya untuk <BkChart>
```

1. **Daftarkan CSS global dan plugin** di Nuxt:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['@bkpsdm/ui-kit/css']
})
```

```ts
// plugins/bk-ui-kit.ts
import BkUiKit from '@bkpsdm/ui-kit-vue'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(BkUiKit)
})
```

2. **Pakai komponen langsung di template:**

```vue
<BkButton type="primary" icon="plus">Simpan</BkButton>
<BkBadge type="success" dot>Aktif</BkBadge>
<BkAlert type="success" title="Berhasil" dismissible>Data tersimpan.</BkAlert>
<BkCard title="Profil" subtitle="Data pribadi">Isi kartu…</BkCard>
<BkIcon name="graduation" />
```

3. **Tanpa wrapper npm (manual)**: bila hanya ingin CSS/JS inti, cukup pakai `@bkpsdm/ui-kit/css` + `@bkpsdm/ui-kit/script`, atau salin `assets/css/ui-kit.css` dan `assets/js/ui-kit.js` dari repo lalu ganti ikon `<i data-icon="x">` dengan `icons`/`icon()` dari `@bkpsdm/ui-kit`.

> **Alternatif komponen resmi IDDS**: paket Vue resmi INA Digital (`@inadigital-ui/vue`) untuk komponen berstandar nasional. Keduanya dapat berjalan berdampingan karena token kit ini mengikuti spesifikasi IDDS.
>
> ```bash
> npm install @inadigital-ui/vue@^1.1.40
> ```
>
> ```ts
> // nuxt.config.ts
> export default defineNuxtConfig({
>   css: ['@inadigital-ui/vue/index.css']
> })
> ```

---

## API JavaScript (`window.Bk`)

### Inisialisasi SPA (Nuxt / Vue / React / Inertia)

`Bk.init(root?)` dan seluruh sub-inisialisasi (**ikon, counter, select search, date picker, OTP, searchbar, sidebar collapse**) dirancang **idempotent**:
- Elemen yang sudah diinisialisasi ditandai dengan properti internal (`_bkSelectInit`, `_bkDpInit`, `_bkOtpInit`, `_bkSbInit`, `_bkCounterDone`) sehingga tidak di-*reset* atau digandakan saat navigasi SPA.
- `Bk.init(document)` aman dipanggil ulang setelah mount / navigasi client-side.

Panduan resmi inisialisasi untuk SPA (mis. Nuxt):

```ts
// plugins/bk-ui-kit.client.ts
import { icons, icon } from '@bkpsdm/ui-kit'

export default defineNuxtPlugin(() => {
  const Bk = window.Bk // dari <script src="@bkpsdm/ui-kit/script"> atau bundling ESM
  // Persistensi tema berbasis cookie (opsional, selaras dengan cookie aplikasi)
  Bk.configure({ themeCookie: 'sidik-theme' })
  // Panggil sekali setelah mount
  Bk.init(document)
  // Setelah setiap navigasi client-side:
  useRouteWatcher(() => {
    Bk.init(document) // aman: elemen yang sudah inis tidak diulang
  })
})
```

Atribut `data-theme-cookie="sidik-theme"` pada `<html>` juga bisa dipakai sebagai alternatif `Bk.configure` tanpa JS.

### Persistensi tema berbasis cookie

Tema UI Kit disimpan di `localStorage` (`bkpsdm-theme`) oleh default. Agar selaras dengan aplikasi yang memakai cookie (mis. `sidik-theme`):

```js
// Opsi 1: configure (satu kali)
Bk.configure({ themeCookie: 'sidik-theme' })
Bk.setTheme('dark') // tersimpan di localStorage + cookie sidik-theme

// Opsi 2: per pemanggilan
Bk.setTheme('dark', { cookie: true, cookieName: 'sidik-theme' })

// Opsi 3: via HTML attr tanpa JS
// <html data-theme-cookie="sidik-theme">
// getThemePref() otomatis membaca & menulis cookie tersebut
```

### API penuh

| API | Keterangan |
|---|---|
| `Bk.icon('user')` | HTML SVG ikon (fallback `info` jika tidak terdaftar) |
| `Bk.replaceIcons(root)` | Ganti semua `[data-icon]` dalam `root` |
| `Bk.init(root?)` | Inisialisasi komponen — **idempotent**, aman dipanggil ulang setelah mount/navigasi SPA |
| `Bk.animateCounters(root?)` | Animasi angka `[data-counter]` — idempotent (tidak diulang per elemen) |
| `Bk.setTheme('dark' \| 'light' \| 'system', options?)` | Atur tema & simpan (`system` = ikuti OS). `options` mendukung `{ cookie: true, cookieName?: string }` untuk persistensi berbasis cookie |
| `Bk.getThemePref()` / `Bk.resolveTheme()` | Baca preferensi / tema teresolusi |
| `Bk.toggleTheme()` | Toggle terang ↔ gelap |
| `Bk.configure({ themeCookie?: string })` | Set persistensi tema berbasis cookie (mis. `Bk.configure({ themeCookie: 'sidik-theme' })`) |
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
- Ikon selalu `<i data-icon="...">` (atau `BkIcon` di Vue). Ikon tidak terdaftar → fallback `info` + warning dev.
- Teks UI memakai bahasa Indonesia; angka/data memakai `bk-mono` (tabular).
- Warna semantik: `primary`, `success`, `info`, `warning`, `danger`, `dark`. Alias warisan Vuetify didukung: `error` → `danger`, `grey-darken-4` → `dark` (CSS + `BkBadge`/`BkAlert`).
- Utility layout: `.bk-items-center`, `.bk-justify-center`, `.bk-text-truncate` (alias `.bk-truncate`), token `--bk-hover`.

## Struktur Crate Rust (`bkpsdm-ui-kit`)

Crate di `packages/rust` (termasuk workspace di `Cargo.toml` root):

| Modul | Peran |
|---|---|
| `icons` | `icon_svg`, `icon_path`, `icon_names`, `ICONS_JSON` — 70 ikon SVG, identik dengan `Helpers::icon()` (PHP) & `icon()` (ESM) |
| `theme` | `ThemePref` + parsing cookie `theme`, `theme_attrs()` untuk `<html>` di `app.html`, `theme_set_cookie()` untuk endpoint `POST /theme/{mode}`, `theme_init_script()` anti-FOUC |
| `inertia` | `UiKitSharedProps`, `FlashBag`, `FlashMessage`, `BrandConfig`, `asset_links()`, `font_links()` — JSON kontrak `ui_kit` yang dikonsumsi `extractFlash()` & `<BkToastHost>` |
| `assets` | `UI_KIT_CSS` / `UI_KIT_JS` / `CHARTS_JS` tersemat (feature `embed-assets`) + `VERSION` |

Aset statis `packages/rust/data/*` dan tabel `src/icons_data.rs` di-*generate* otomatis oleh `npm run build` (sinkron dari `assets/js/ui-kit.js`), sehingga satu sumber ikon untuk ESM, PHP, Blade, Svelte, dan Rust.

## Rilis & Publikasi (Maintainer)

Semua paket dirilis dari repo ini:

| Target | Registry | Perintah |
|---|---|---|
| Laravel Blade | Packagist | tag GitHub `vX.Y.Z` lalu `git push origin main --tags` (Packagist auto-sync via webhook) |
| Inti frontend | npm | `npm run build && npm publish` |
| Vue / Nuxt | npm | `cd packages/vue && npm publish` |
| Svelte / Inertia | npm | `cd packages/svelte && npm run build && npm publish` |
| Rust | crates.io | `cargo test -p bkpsdm-ui-kit --all-features && cargo publish -p bkpsdm-ui-kit` |

> Jalankan `npm run build` di root sebelum publish crate Rust agar `packages/rust/data/*` dan `src/icons_data.rs` sinkron dengan aset terbaru. Crate memerlukan email akun crates.io yang sudah terverifikasi.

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
