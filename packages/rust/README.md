# bkpsdm-ui-kit (Rust)

Crate pendamping **BKPSDM UI Kit** untuk backend **Laravel Rust (`laravel/rust-framework`)** dengan frontend **Inertia + Svelte 5** (`@bkpsdm/ui-kit-svelte`).

[![crates.io](https://img.shields.io/crates/v/bkpsdm-ui-kit.svg)](https://crates.io/crates/bkpsdm-ui-kit)
[![docs.rs](https://docs.rs/bkpsdm-ui-kit/badge.svg)](https://docs.rs/bkpsdm-ui-kit)

## Fitur

- **67 Ikon SVG Bersama (`icons`)** — diekstrak langsung dari `assets/js/ui-kit.js` (`icon_svg`, `icon_path`, `ICONS_JSON`).
- **Dark Mode Server-Side (`theme`)** — parsing cookie `theme`, atribut `<html>` untuk `resources/views/app.html`, header `Set-Cookie`, serta inline `<script>` anti-FOUC (`theme_init_script()`).
- **Shared Props & Flash Toast Inertia (`inertia`)** — struct `UiKitSharedProps`, `FlashBag`, `FlashMessage`, `BrandConfig` yang langsung dikonsumsi oleh `extractFlash()` dan `<BkToastHost>` di Svelte 5.
- **Aset Tersemat Opsional (`embed-assets`)** — `UI_KIT_CSS`, `UI_KIT_JS`, dan `CHARTS_JS` tersedia bila fitur `embed-assets` diaktifkan.

## Prasyarat

- **Rust 1.75+**
- Proyek **Laravel Rust** (`laravel/rust-framework`) dengan feature `inertia` (diverifikasi terhadap `laravel-rust` 0.2.0)
- Frontend **Inertia + Svelte 5** (`@inertiajs/svelte`, `svelte`, `@bkpsdm/ui-kit-svelte`) — lihat [`packages/svelte/README.md`](../svelte/README.md)

## Instalasi

### Dari crates.io (disarankan)

Jalankan di direktori proyek Laravel Rust Anda:

```bash
cargo add bkpsdm-ui-kit@0.1.0
```

Atau tambahkan manual di `Cargo.toml`:

```toml
[dependencies]
bkpsdm-ui-kit = "0.1.0"
```

Dengan fitur `embed-assets` (CSS/JS UI Kit ikut tertanam di binary):

```toml
[dependencies]
bkpsdm-ui-kit = { version = "0.1.0", features = ["embed-assets"] }
```

### Dari Git

```toml
[dependencies]
bkpsdm-ui-kit = { git = "https://github.com/bkpsdmkrw/bkpsdm-ui-kit", branch = "main" }
```

### Dari path lokal (monorepo / pengembangan)

```toml
[dependencies]
bkpsdm-ui-kit = { path = "../ui-kit/packages/rust" }
```

## Fitur Cargo

| Fitur | Default | Deskripsi |
|-------|---------|-----------|
| `serde` | ✅ | Derive `Serialize`/`Deserialize` untuk `UiKitSharedProps`, `FlashBag`, `ThemeProps`, dll. |
| `embed-assets` | ❌ | Menyematkan `UI_KIT_CSS`, `UI_KIT_JS`, `CHARTS_JS` (`bkpsdm_ui_kit::assets`) ke dalam binary. |

## Integrasi di Laravel Rust + Inertia

### 1. Bagikan shared props Inertia (`ui_kit`)

Tambahkan shared props dari middleware `HandleInertiaRequests` (`src/http/middleware/handle_inertia_requests.rs`):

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

Kontrak di atas telah diverifikasi kompilasi & runtime terhadap `laravel-rust` 0.2.0
(feature `inertia`) — `inertia::Middleware`, `props!`, `Request::header()`, dan
`Request::cookie()` sesuai versi itu.

Daftarkan middleware tersebut di router/aplikasi Laravel Rust Anda seperti middleware Inertia lain. Shared props `ui_kit` akan berisi `theme`, `flash`, dan `brand`:

```json
{
  "theme": {
    "pref": "dark",
    "resolved": "dark",
    "html_attrs": "data-theme=\"dark\" data-theme-pref=\"dark\""
  },
  "flash": { "success": "Data tersimpan", "toasts": [] },
  "brand": {
    "name": "BKPSDM",
    "sub": "Laravel Rust + Inertia",
    "primary": "#2E594D",
    "theme_cookie": "theme"
  }
}
```

Gunakan nama cookie kustom bila perlu:

```rust
let ui_kit = UiKitSharedProps::from_cookie_named(request.header("cookie"), "bk_theme")
    .with_flash(flash);
```

### 2. Flash message & toast

Ambil pesan dari session (atau sumber lain), lalu kirim lewat `FlashBag`:

```rust
use bkpsdm_ui_kit::{FlashBag, FlashKind, FlashMessage};

let flash = FlashBag::new()
    .with_success("Data pegawai berhasil disimpan")
    .with_error_opt(None::<String>)
    .push_toast(
        FlashMessage::new(FlashKind::Info, "Sinkronisasi SIASN selesai")
            .with_title("Info")
            .with_duration(5000),
    );
```

Di Svelte 5, props ini langsung dikonsumsi oleh `extractFlash()` dan `<BkToastHost {flash} />` dari `@bkpsdm/ui-kit-svelte`.

### 3. Root template `resources/views/app.html`

Gunakan `html_attrs` dari shared props agar tema server-side langsung aktif, disertai skrip anti-FOUC (`theme_init_script()`):

```html
<!DOCTYPE html>
<html lang="id"{% if page.props.ui_kit %} {{ page.props.ui_kit.theme.html_attrs | safe }}{% endif %}>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <script>
    (function () {
      try {
        var d = document.documentElement;
        var p = d.getAttribute('data-theme-pref');
        if (p !== 'light' && p !== 'dark' && p !== 'system') {
          p = localStorage.getItem('bkpsdm-theme');
          if (p !== 'light' && p !== 'dark' && p !== 'system') p = 'system';
        }
        var r = p === 'system'
          ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
          : p;
        d.setAttribute('data-theme', r);
        if (!d.getAttribute('data-theme-pref')) d.setAttribute('data-theme-pref', p);
      } catch (e) {}
    })();
  </script>
  {{ vite("resources/js/app.ts", "resources/js/pages/" ~ page.component ~ ".svelte") }}
  {{ inertia_head }}
</head>
<body>
  {{ inertia }}
</body>
</html>
```

Jika template dirender dari Rust, Anda dapat memakai `bkpsdm_ui_kit::theme_init_script()` (mengembalikan `&'static str`) dan `bkpsdm_ui_kit::font_links()` / `asset_links("/vendor/bkpsdm")` untuk tag statis.

### 4. Endpoint cookie tema

Contoh handler `POST /theme/{mode}` untuk menyimpan preferensi tema di cookie sehingga render SSR berikutnya langsung benar:

```rust
use bkpsdm_ui_kit::{theme_set_cookie, ThemePref};

pub fn set_theme_cookie_header(mode: &str, is_https: bool) -> Option<String> {
    let pref = mode.parse::<ThemePref>().ok()?;
    Some(theme_set_cookie(pref, is_https))
}
```

Nilai cookie: `theme=dark; Path=/; Max-Age=31536000; SameSite=Lax; Secure` (parameter `Secure` mengikuti `is_https`).

### 5. Ikon SVG di backend

```rust
use bkpsdm_ui_kit::{icon_count, icon_names, icon_path, icon_svg};

assert_eq!(icon_count(), 67);
let html = icon_svg("graduation", "bk-stat-icon");
// <span class="bk-icon bk-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" ...>...</svg></span>
let names = icon_names();
let path = icon_path("graduation");
```

`icon_svg` meng-escape nama/kelas ikon untuk mencegah injeksi HTML dan mengembalikan string kosong bila ikon tidak ditemukan.

### 6. Aset UI Kit (opsional)

Dengan fitur `embed-assets`, aset statis tersedia langsung di binary:

```rust
use bkpsdm_ui_kit::assets;

let css = assets::UI_KIT_CSS;
let js = assets::UI_KIT_JS;
let charts = assets::CHARTS_JS;
```

Alternatif tanpa fitur ini: salin `dist/` dari paket `@bkpsdm/ui-kit` ke `public/vendor/bkpsdm/` dan gunakan `asset_links("/vendor/bkpsdm")`.

## Contoh Lengkap Middleware + Flash dari Session

Template siap salin tersedia di repo [`templates/laravel-rust-svelte/`](https://github.com/bkpsdmkrw/bkpsdm-ui-kit/tree/main/templates/laravel-rust-svelte), termasuk `handle_inertia_requests.rs`, `resources/views/app.html`, `resources/js/app.ts`, dan `ssr.ts`.

## Kompatibilitas

- **Rust**: 1.75+ (edition 2021)
- **Laravel Rust**: `laravel-rust` 0.2.0 dengan feature `inertia` (kontrak middleware diverifikasi untuk versi ini; sesuaikan bila API versi Anda berbeda)
- **Frontend**: Svelte 5 + `@inertiajs/svelte` + `@bkpsdm/ui-kit-svelte`

## Lisensi

MIT — lihat [LICENSE](LICENSE).
