/// Versi crate `bkpsdm-ui-kit`.
pub const VERSION: &str = env!("CARGO_PKG_VERSION");

/// Isi mentah `dist/ui-kit.css` (tersedia jika fitur `embed-assets` aktif).
#[cfg(feature = "embed-assets")]
pub const UI_KIT_CSS: &str = include_str!("../data/ui-kit.css");

/// Isi mentah `dist/ui-kit.js` (tersedia jika fitur `embed-assets` aktif).
#[cfg(feature = "embed-assets")]
pub const UI_KIT_JS: &str = include_str!("../data/ui-kit.js");

/// Isi mentah `dist/charts.js` (tersedia jika fitur `embed-assets` aktif).
#[cfg(feature = "embed-assets")]
pub const CHARTS_JS: &str = include_str!("../data/charts.js");
