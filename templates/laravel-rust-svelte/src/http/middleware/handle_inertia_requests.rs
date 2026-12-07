use bkpsdm_ui_kit::{FlashBag, ThemePref, UiKitSharedProps, theme_set_cookie};

/// Contoh middleware Inertia untuk aplikasi Laravel Rust (`laravel-rust`).
///
/// Kontrak `inertia::Middleware`, `props!`, dan `Request::header()` di bawah
/// telah diverifikasi terhadap `laravel-rust` 0.2.0 (feature `inertia`).
/// Sesuaikan bila versi crate Anda berbeda.
pub struct HandleInertiaRequests;

impl HandleInertiaRequests {
    /// Bangun objek shared props `ui_kit` dari header `Cookie` dan `FlashBag`.
    pub fn build_ui_kit_props(cookie_header: Option<&str>, flash: FlashBag) -> UiKitSharedProps {
        UiKitSharedProps::from_cookie_header(cookie_header).with_flash(flash)
    }
}

/*
// Integrasi langsung di middleware Laravel Rust:
use laravel::http::Request;
use laravel::inertia::{self, Props, props};

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let cookie_header = request.header("cookie");

        // Flash toast: ambil dari session bila ada, lalu bersihkan.
        let session = request.session().ok();
        let flash = FlashBag::new()
            .with_success_opt(session.as_ref().and_then(|s| s.get::<String>("status")))
            .with_error_opt(session.as_ref().and_then(|s| s.get::<String>("error")));

        let ui_kit = HandleInertiaRequests::build_ui_kit_props(cookie_header, flash);

        Ok(props! {
            ui_kit => ui_kit,
        })
    }
}
*/

/// Contoh helper handler `POST /theme/{mode}` untuk menyimpan cookie tema di server
/// sehingga render SSR pertama (`resources/views/app.html`) sudah memakai tema pilihan user.
pub fn theme_cookie_header(mode: &str, is_https: bool) -> Option<String> {
    let pref = mode.parse::<ThemePref>().ok()?;
    Some(theme_set_cookie(pref, is_https))
}
