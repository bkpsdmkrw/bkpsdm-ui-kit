use crate::icons::escape_html;
use crate::theme::{parse_theme_cookie_named, ThemePref, ThemeProps, DEFAULT_THEME_COOKIE};

/// Varian notifikasi toast UI Kit.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
#[cfg_attr(feature = "serde", derive(serde::Serialize, serde::Deserialize))]
#[cfg_attr(feature = "serde", serde(rename_all = "lowercase"))]
pub enum FlashKind {
    #[default]
    Primary,
    Success,
    Info,
    Warning,
    Danger,
}

/// Item toast individual yang dapat dibagikan lewat `FlashBag::toasts`.
#[derive(Debug, Clone, PartialEq, Eq)]
#[cfg_attr(feature = "serde", derive(serde::Serialize, serde::Deserialize))]
pub struct FlashMessage {
    #[cfg_attr(feature = "serde", serde(rename = "type"))]
    pub kind: FlashKind,
    #[cfg_attr(feature = "serde", serde(skip_serializing_if = "Option::is_none"))]
    pub title: Option<String>,
    pub message: String,
    #[cfg_attr(feature = "serde", serde(skip_serializing_if = "Option::is_none"))]
    pub duration: Option<u32>,
}

impl FlashMessage {
    /// Buat flash toast baru.
    pub fn new(kind: FlashKind, message: impl Into<String>) -> Self {
        Self {
            kind,
            title: None,
            message: message.into(),
            duration: None,
        }
    }

    /// Tambahkan judul toast.
    pub fn with_title(mut self, title: impl Into<String>) -> Self {
        self.title = Some(title.into());
        self
    }

    /// Atur durasi tampil dalam milidetik.
    pub fn with_duration(mut self, duration_ms: u32) -> Self {
        self.duration = Some(duration_ms);
        self
    }
}

/// Wadah flash message Inertia yang kompatibel dengan `<BkToastHost>` & `extractFlash()`.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
#[cfg_attr(feature = "serde", derive(serde::Serialize, serde::Deserialize))]
pub struct FlashBag {
    #[cfg_attr(feature = "serde", serde(skip_serializing_if = "Option::is_none"))]
    pub success: Option<String>,
    #[cfg_attr(feature = "serde", serde(skip_serializing_if = "Option::is_none"))]
    pub error: Option<String>,
    #[cfg_attr(feature = "serde", serde(skip_serializing_if = "Option::is_none"))]
    pub warning: Option<String>,
    #[cfg_attr(feature = "serde", serde(skip_serializing_if = "Option::is_none"))]
    pub info: Option<String>,
    #[cfg_attr(
        feature = "serde",
        serde(default, skip_serializing_if = "Vec::is_empty")
    )]
    pub toasts: Vec<FlashMessage>,
}

impl FlashBag {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn with_success(mut self, msg: impl Into<String>) -> Self {
        self.success = Some(msg.into());
        self
    }

    pub fn with_error(mut self, msg: impl Into<String>) -> Self {
        self.error = Some(msg.into());
        self
    }

    pub fn with_warning(mut self, msg: impl Into<String>) -> Self {
        self.warning = Some(msg.into());
        self
    }

    pub fn with_info(mut self, msg: impl Into<String>) -> Self {
        self.info = Some(msg.into());
        self
    }

    /// Set pesan sukses hanya bila `msg` bernilai `Some` (memudahkan ambil dari session).
    pub fn with_success_opt(mut self, msg: Option<impl Into<String>>) -> Self {
        if let Some(msg) = msg {
            self.success = Some(msg.into());
        }
        self
    }

    /// Set pesan eror hanya bila `msg` bernilai `Some`.
    pub fn with_error_opt(mut self, msg: Option<impl Into<String>>) -> Self {
        if let Some(msg) = msg {
            self.error = Some(msg.into());
        }
        self
    }

    /// Set pesan peringatan hanya bila `msg` bernilai `Some`.
    pub fn with_warning_opt(mut self, msg: Option<impl Into<String>>) -> Self {
        if let Some(msg) = msg {
            self.warning = Some(msg.into());
        }
        self
    }

    /// Set pesan info hanya bila `msg` bernilai `Some`.
    pub fn with_info_opt(mut self, msg: Option<impl Into<String>>) -> Self {
        if let Some(msg) = msg {
            self.info = Some(msg.into());
        }
        self
    }

    pub fn push_toast(mut self, toast: FlashMessage) -> Self {
        self.toasts.push(toast);
        self
    }

    pub fn is_empty(&self) -> bool {
        self.success.is_none()
            && self.error.is_none()
            && self.warning.is_none()
            && self.info.is_none()
            && self.toasts.is_empty()
    }
}

/// Identitas brand BKPSDM untuk header/sidebar Inertia shared props.
#[derive(Debug, Clone, PartialEq, Eq)]
#[cfg_attr(feature = "serde", derive(serde::Serialize, serde::Deserialize))]
pub struct BrandConfig {
    pub name: String,
    pub sub: String,
    pub primary: String,
    pub theme_cookie: String,
}

impl Default for BrandConfig {
    fn default() -> Self {
        Self {
            name: String::from("BKPSDM"),
            sub: String::from("Laravel Rust + Inertia"),
            primary: String::from("#2E594D"),
            theme_cookie: String::from(DEFAULT_THEME_COOKIE),
        }
    }
}

/// Shared props Inertia (`ui_kit`) untuk middleware `HandleInertiaRequests` di Laravel Rust.
#[derive(Debug, Clone, PartialEq, Eq)]
#[cfg_attr(feature = "serde", derive(serde::Serialize, serde::Deserialize))]
pub struct UiKitSharedProps {
    pub theme: ThemeProps,
    pub flash: FlashBag,
    pub brand: BrandConfig,
}

impl Default for UiKitSharedProps {
    fn default() -> Self {
        Self {
            theme: ThemeProps::from_pref(None),
            flash: FlashBag::default(),
            brand: BrandConfig::default(),
        }
    }
}

impl UiKitSharedProps {
    /// Bangun shared props dari header HTTP `Cookie` opsional.
    pub fn from_cookie_header(cookie_header: Option<&str>) -> Self {
        Self {
            theme: ThemeProps::from_cookie_header(cookie_header),
            flash: FlashBag::default(),
            brand: BrandConfig::default(),
        }
    }

    /// Bangun shared props dengan nama cookie tema kustom.
    pub fn from_cookie_named(cookie_header: Option<&str>, cookie_name: &str) -> Self {
        let pref: Option<ThemePref> =
            cookie_header.and_then(|hdr| parse_theme_cookie_named(hdr, cookie_name));
        let mut brand = BrandConfig::default();
        brand.theme_cookie = cookie_name.to_string();
        Self {
            theme: ThemeProps::from_pref(pref),
            flash: FlashBag::default(),
            brand,
        }
    }

    pub fn with_flash(mut self, flash: FlashBag) -> Self {
        self.flash = flash;
        self
    }

    pub fn with_brand(mut self, brand: BrandConfig) -> Self {
        self.brand = brand;
        self
    }
}

/// Tag `<link>` Google Fonts (Inter & JetBrains Mono) sesuai token IDDS.
pub const fn font_links() -> &'static str {
    concat!(
        r#"<link rel="preconnect" href="https://fonts.googleapis.com">"#,
        "\n",
        r#"<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>"#,
        "\n",
        r#"<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">"#
    )
}

/// Tag `<link>` dan `<script>` statis BKPSDM UI Kit untuk mode aset statis (non-Vite).
pub fn asset_links(base: &str) -> String {
    let trimmed = base.trim_end_matches('/');
    let escaped = escape_html(trimmed);
    format!(
        "<link rel=\"stylesheet\" href=\"{escaped}/ui-kit.css\">\n<script src=\"{escaped}/ui-kit.js\"></script>\n<script src=\"{escaped}/charts.js\"></script>"
    )
}
