# Starter Template: Laravel Rust + Inertia (Svelte 5)

Template siap salin untuk mengintegrasikan **BKPSDM UI Kit** ke aplikasi **Laravel Rust (`laravel/rust-framework`)** dengan frontend **Inertia + Svelte 5**.

## Struktur Berkas

```text
templates/laravel-rust-svelte/
├── resources/
│   ├── views/app.html                           # Root template Laravel Rust (Vite + Inertia + anti-FOUC tema)
│   └── js/
│       ├── app.ts                               # Entry client Svelte 5 (mount + setupBkInertia)
│       ├── ssr.ts                               # Entry SSR Svelte 5 (svelte/server render)
│       ├── layouts/AdminLayout.svelte           # Shell layout BKPSDM + ThemeToggle + ToastHost
│       └── pages/
│           ├── Dashboard.svelte                 # Contoh halaman dashboard (StatCard, Card, Chart)
│           └── Pegawai/Form.svelte              # Contoh form Inertia (useForm + BkField/BkInput/BkSelectSearch)
├── src/http/middleware/handle_inertia_requests.rs # Middleware Inertia Rust + route cookie tema
└── vite.config.ts                               # Konfigurasi Vite + Svelte 5
```

## Langkah Pakai

1. Pasang dependensi frontend:
   ```bash
   npm install @bkpsdm/ui-kit @bkpsdm/ui-kit-svelte @inertiajs/svelte svelte
   npm install -D @sveltejs/vite-plugin-svelte laravel-vite-plugin vite
   # opsional untuk grafik:
   npm install chart.js
   ```
2. Pasang crate Rust dari crates.io:
   ```bash
   cargo add bkpsdm-ui-kit@0.1.0
   ```
   Atau manual di `Cargo.toml`:
   ```toml
   bkpsdm-ui-kit = "0.1.0"
   # alternatif pengembangan lokal:
   # bkpsdm-ui-kit = { path = "../ui-kit/packages/rust" }
   ```
3. Salin isi folder `resources/`, `src/`, dan `vite.config.ts` ke root proyek Laravel Rust Anda, lalu daftarkan `HandleInertiaRequests` di middleware aplikasi (feature `inertia` aktif):

   ```rust
   use laravel::http::{MiddlewareConfig, Request};
   use laravel::prelude::*;

   fn configure(middleware: &mut MiddlewareConfig) {
       middleware.web(|web| {
           web.append(inertia::middleware(HandleInertiaRequests));
       });
   }
   ```

   > **Catatan:** template `app.html` mengharapkan shared prop `ui_kit.theme.html_attrs` (dihasilkan
   > oleh `HandleInertiaRequests`). Tag `data-theme="light"` pada `<html>` menjaga render tetap valid
   > bila prop belum ada, dan script anti-FOUC di `<head>` akan memperbaiki tema pada frame pertama.
   > Kontraknya telah diverifikasi terhadap `laravel-rust` 0.2.0 (feature `inertia`).
