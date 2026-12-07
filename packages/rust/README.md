# bkpsdm-ui-kit (Rust)

Crate pendamping **BKPSDM UI Kit** untuk backend **Laravel Rust (`laravel/rust-framework`)** dengan frontend **Inertia + Svelte 5** (`@bkpsdm/ui-kit-svelte`).

## Fitur

- **67 Ikon SVG Bersama (`icons`)** — diekstrak langsung dari `assets/js/ui-kit.js` (`icon_svg`, `icon_path`, `ICONS_JSON`).
- **Dark Mode Server-Side (`theme`)** — parsing cookie `theme`, atribut `<html>` untuk `resources/views/app.html`, header `Set-Cookie`, serta inline `<script>` anti-FOUC (`theme_init_script()`).
- **Shared Props & Flash Toast Inertia (`inertia`)** — struct `UiKitSharedProps`, `FlashBag`, `FlashMessage`, `BrandConfig` yang langsung dikonsumsi oleh `extractFlash()` dan `<BkToastHost>` di Svelte 5.
- **Aset Tersemat Opsional (`embed-assets`)** — `UI_KIT_CSS`, `UI_KIT_JS`, dan `CHARTS_JS` tersedia bila fitur `embed-assets` diaktifkan.

## Instalasi

```toml
# Cargo.toml
[dependencies]
bkpsdm-ui-kit = { path = "../ui-kit/packages/rust" }
# atau dengan embed-assets:
# bkpsdm-ui-kit = { path = "../ui-kit/packages/rust", features = ["embed-assets"] }
```

## Pemakaian di Middleware Inertia Laravel Rust

```rust
use bkpsdm_ui_kit::{FlashBag, UiKitSharedProps};
use laravel::http::Request;
use laravel::inertia::{self, Props, props};

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let cookie = request.header("cookie");
        let ui_kit = UiKitSharedProps::from_cookie_header(cookie)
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

## Endpoint Cookie Tema

```rust
use bkpsdm_ui_kit::{ThemePref, theme_set_cookie};

pub fn set_theme_cookie_header(mode: &str, is_https: bool) -> Option<String> {
    let pref = mode.parse::<ThemePref>().ok()?;
    Some(theme_set_cookie(pref, is_https))
}
```
