//! Helper Rust untuk **BKPSDM UI Kit** pada aplikasi **Laravel Rust (`laravel-rust`)**
//! dengan frontend **Inertia + Svelte 5**.
//!
//! Menyediakan:
//! - Kamus ikon SVG bersama ([`icons`]) yang disinkronkan dari `assets/js/ui-kit.js`
//! - Helper dark mode per-sesi/cookie ([`theme`]) termasuk atribut `app.html` & anti-FOUC script
//! - Struktur shared props & flash toast Inertia ([`inertia`]) yang serasi dengan `@bkpsdm/ui-kit-svelte`
//! - Aset statis tersemat opsional ([`assets`]) di balik feature flag `embed-assets`
//!
//! # Contoh
//!
//! ```no_run
//! use bkpsdm_ui_kit::{FlashBag, UiKitSharedProps};
//!
//! /// Bangun shared props `ui_kit` dari header `Cookie` request.
//! fn build_ui_kit_props(cookie_header: Option<&str>) -> UiKitSharedProps {
//!     UiKitSharedProps::from_cookie_header(cookie_header).with_flash(FlashBag::new())
//! }
//!
//! fn main() {
//!     let props = build_ui_kit_props(Some("theme=dark; session=abc"));
//!     let _ = props.theme.html_attrs; // data-theme="dark" data-theme-pref="dark"
//! }
//! ```

mod icons_data;

pub mod assets;
pub mod icons;
pub mod inertia;
pub mod theme;

pub use assets::VERSION;
pub use icons::{icon_count, icon_names, icon_path, icon_svg, ICONS_JSON};
pub use inertia::{
    asset_links, font_links, BrandConfig, FlashBag, FlashKind, FlashMessage, UiKitSharedProps,
};
pub use theme::{
    parse_theme_cookie, parse_theme_cookie_named, theme_attrs, theme_init_script, theme_set_cookie,
    ThemePref, ThemeProps, DEFAULT_THEME_COOKIE,
};

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn icons_match_expected_count_and_svg() {
        assert_eq!(icon_count(), 67);
        assert!(icon_names().contains(&"graduation"));
        let svg = icon_svg("graduation", r#"bk-stat-icon "onclick="alert(1)"#);
        assert!(
            svg.starts_with(r#"<span class="bk-icon bk-stat-icon &quot;onclick=&quot;alert(1)""#)
        );
        assert!(svg.contains("<svg viewBox=\"0 0 24 24\""));
        assert!(svg.contains("</svg></span>"));
        assert_eq!(icon_svg("tidak-ada", ""), "");
        assert!(ICONS_JSON.contains("\"graduation\""));
    }

    #[test]
    fn theme_cookie_and_attrs_work() {
        let hdr = "session=abc; theme=dark; other=1";
        assert_eq!(parse_theme_cookie(hdr), Some(ThemePref::Dark));
        assert_eq!(
            parse_theme_cookie_named("bk_theme=system", "bk_theme"),
            Some(ThemePref::System)
        );
        assert_eq!(parse_theme_cookie("theme=unknown"), None);

        assert_eq!(
            theme_attrs(Some(ThemePref::Dark)),
            r#"data-theme="dark" data-theme-pref="dark""#
        );
        assert_eq!(
            theme_attrs(Some(ThemePref::System)),
            r#"data-theme="light" data-theme-pref="system""#
        );
        assert_eq!(theme_attrs(None), "");

        let set_cookie = theme_set_cookie(ThemePref::Dark, true);
        assert_eq!(
            set_cookie,
            "theme=dark; Path=/; Max-Age=31536000; SameSite=Lax; Secure"
        );
        assert!(theme_init_script().contains("bkpsdm-theme"));
    }

    #[test]
    fn flash_bag_and_asset_links_work() {
        let bag = FlashBag::new()
            .with_success("Data tersimpan")
            .with_success_opt(Some("Ditimpa"))
            .with_error_opt(None::<&str>)
            .push_toast(
                FlashMessage::new(FlashKind::Info, "Sinkronisasi SIASN").with_title("Info"),
            );
        assert!(!bag.is_empty());
        assert!(FlashBag::new().is_empty());
        assert_eq!(bag.success.as_deref(), Some("Ditimpa"));
        assert!(bag.error.is_none());

        let links = asset_links("/vendor/bkpsdm/");
        assert!(links.contains("/vendor/bkpsdm/ui-kit.css"));
        assert!(links.contains("/vendor/bkpsdm/ui-kit.js"));
        assert!(links.contains("/vendor/bkpsdm/charts.js"));

        let escaped = asset_links(r#"/a"b"#);
        assert!(escaped.contains("/a&quot;b/ui-kit.css"));
        assert!(font_links().contains("fonts.googleapis.com"));
    }

    #[cfg(feature = "serde")]
    #[test]
    fn shared_props_serialize_matching_svelte_contract() {
        let props = UiKitSharedProps::from_cookie_header(Some("theme=dark")).with_flash(
            FlashBag::new().with_success("Pegawai disimpan").push_toast(
                FlashMessage::new(FlashKind::Warning, "Periksa NIP")
                    .with_title("Validasi")
                    .with_duration(5000),
            ),
        );

        let val = serde_json::to_value(&props).expect("serialize UiKitSharedProps");
        assert_eq!(val["theme"]["pref"], "dark");
        assert_eq!(val["theme"]["resolved"], "dark");
        assert_eq!(
            val["theme"]["html_attrs"],
            r#"data-theme="dark" data-theme-pref="dark""#
        );
        assert_eq!(val["flash"]["success"], "Pegawai disimpan");
        assert!(val["flash"].get("error").is_none());
        assert_eq!(val["flash"]["toasts"][0]["type"], "warning");
        assert_eq!(val["flash"]["toasts"][0]["title"], "Validasi");
        assert_eq!(val["flash"]["toasts"][0]["duration"], 5000);
        assert_eq!(val["brand"]["primary"], "#2E594D");
    }

    #[cfg(feature = "embed-assets")]
    #[test]
    fn embedded_assets_are_non_empty() {
        assert!(assets::UI_KIT_CSS.contains("--ina-brand-500"));
        assert!(assets::UI_KIT_JS.contains("window.Bk"));
        assert!(assets::CHARTS_JS.contains("data-bk-chart"));
    }
}
