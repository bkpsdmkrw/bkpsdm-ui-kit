use crate::icons_data::ICONS;

/// JSON mentah seluruh kamus ikon (sinkron dengan `dist/icons.json`).
pub const ICONS_JSON: &str = include_str!("../data/icons.json");

pub(crate) fn escape_html(input: &str) -> String {
    let mut out = String::with_capacity(input.len());
    for ch in input.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(ch),
        }
    }
    out
}

/// Ambil path/elemen dalam SVG untuk nama ikon tertentu.
pub fn icon_path(name: &str) -> Option<&'static str> {
    ICONS
        .iter()
        .find(|(key, _)| *key == name)
        .map(|(_, svg)| *svg)
}

/// Render ikon menjadi HTML `<span class="bk-icon ..."><svg ...>...</svg></span>`
/// yang identik dengan `Helpers::icon()` (PHP) dan `icon()` (ESM).
pub fn icon_svg(name: &str, class: &str) -> String {
    let Some(path) = icon_path(name) else {
        return String::new();
    };

    let cls = if class.trim().is_empty() {
        String::from("bk-icon")
    } else {
        format!("bk-icon {}", class.trim())
    };

    format!(
        r#"<span class="{}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{}</svg></span>"#,
        escape_html(&cls),
        path
    )
}

/// Daftar seluruh nama ikon yang tersedia.
pub fn icon_names() -> Vec<&'static str> {
    ICONS.iter().map(|(name, _)| *name).collect()
}

/// Jumlah ikon yang tersedia di kamus UI Kit.
pub const fn icon_count() -> usize {
    ICONS.len()
}
