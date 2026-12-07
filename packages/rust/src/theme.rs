use std::fmt;
use std::str::FromStr;

/// Nama cookie default untuk menyimpan preferensi tema di sisi server.
pub const DEFAULT_THEME_COOKIE: &str = "theme";

/// Preferensi tema aplikasi (`light`, `dark`, atau `system`).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
#[cfg_attr(feature = "serde", derive(serde::Serialize, serde::Deserialize))]
#[cfg_attr(feature = "serde", serde(rename_all = "lowercase"))]
pub enum ThemePref {
    Light,
    Dark,
    #[default]
    System,
}

impl ThemePref {
    /// Nilai string kanonik (`"light"`, `"dark"`, atau `"system"`).
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::Light => "light",
            Self::Dark => "dark",
            Self::System => "system",
        }
    }

    /// Nilai tema teresolusi untuk atribut `data-theme` pada render SSR awal.
    /// Mode `system` merender `"light"` di server dan diselesaikan di klien.
    pub const fn resolved(self) -> &'static str {
        match self {
            Self::Dark => "dark",
            Self::Light | Self::System => "light",
        }
    }
}

impl fmt::Display for ThemePref {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.as_str())
    }
}

impl FromStr for ThemePref {
    type Err = ();

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        match s.trim().to_ascii_lowercase().as_str() {
            "light" => Ok(Self::Light),
            "dark" => Ok(Self::Dark),
            "system" => Ok(Self::System),
            _ => Err(()),
        }
    }
}

/// Representasi tema untuk dibagikan lewat shared props Inertia.
#[derive(Debug, Clone, PartialEq, Eq)]
#[cfg_attr(feature = "serde", derive(serde::Serialize, serde::Deserialize))]
pub struct ThemeProps {
    pub pref: ThemePref,
    pub resolved: String,
    pub html_attrs: String,
}

impl ThemeProps {
    /// Bangun `ThemeProps` dari preferensi opsional.
    pub fn from_pref(pref: Option<ThemePref>) -> Self {
        let resolved_pref = pref.unwrap_or_default();
        Self {
            pref: resolved_pref,
            resolved: resolved_pref.resolved().to_string(),
            html_attrs: theme_attrs(pref),
        }
    }

    /// Bangun `ThemeProps` langsung dari header HTTP `Cookie`.
    pub fn from_cookie_header(cookie_header: Option<&str>) -> Self {
        let pref = cookie_header.and_then(parse_theme_cookie);
        Self::from_pref(pref)
    }
}

/// Ambil preferensi tema dari header HTTP `Cookie` dengan nama cookie default (`theme`).
pub fn parse_theme_cookie(cookie_header: &str) -> Option<ThemePref> {
    parse_theme_cookie_named(cookie_header, DEFAULT_THEME_COOKIE)
}

/// Ambil preferensi tema dari header HTTP `Cookie` dengan nama cookie kustom.
pub fn parse_theme_cookie_named(cookie_header: &str, cookie_name: &str) -> Option<ThemePref> {
    for part in cookie_header.split(';') {
        let trimmed = part.trim();
        let Some((name, val)) = trimmed.split_once('=') else {
            continue;
        };
        if name.trim() == cookie_name {
            if let Ok(pref) = val.trim().parse::<ThemePref>() {
                return Some(pref);
            }
        }
    }
    None
}

/// Hasilkan atribut HTML untuk elemen `<html>` di `resources/views/app.html`.
/// Contoh: `data-theme="dark" data-theme-pref="dark"`.
pub fn theme_attrs(pref: Option<ThemePref>) -> String {
    match pref {
        Some(p) => format!(
            r#"data-theme="{}" data-theme-pref="{}""#,
            p.resolved(),
            p.as_str()
        ),
        None => String::new(),
    }
}

/// Hasilkan nilai header HTTP `Set-Cookie` untuk endpoint pengubah tema (`POST /theme/{mode}`).
pub fn theme_set_cookie(pref: ThemePref, secure: bool) -> String {
    let sec = if secure { "; Secure" } else { "" };
    format!(
        "{}={}; Path=/; Max-Age=31536000; SameSite=Lax{}",
        DEFAULT_THEME_COOKIE,
        pref.as_str(),
        sec
    )
}

/// Skrip inline anti-FOUC untuk disematkan di `<head>` `resources/views/app.html`
/// sebelum bundle JS dimuat, sehingga tema `system`/`localStorage`/`data-theme-pref`
/// langsung aktif pada frame pertama.
pub const fn theme_init_script() -> &'static str {
    r#"<script>(function(){try{var d=document.documentElement;var p=d.getAttribute('data-theme-pref');if(p!=='light'&&p!=='dark'&&p!=='system'){p=localStorage.getItem('bkpsdm-theme');if(p!=='light'&&p!=='dark'&&p!=='system')p='system';}var r=p==='system'?(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p;d.setAttribute('data-theme',r);if(!d.getAttribute('data-theme-pref'))d.setAttribute('data-theme-pref',p);}catch(e){}})();</script>"#
}
