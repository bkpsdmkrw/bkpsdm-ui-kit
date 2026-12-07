// Uji SSR & kontrak Inertia untuk seluruh 41 komponen @bkpsdm/ui-kit-svelte + template Laravel Rust.
// Jalankan: node scripts/test-ssr.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { compile, preprocess } from 'svelte/compiler';
import ts from 'typescript';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = join(__dirname, '..');
const repoRoot = join(pkgRoot, '..', '..');

const vite = await createServer({
  root: pkgRoot,
  mode: 'production',
  plugins: [svelte({ compilerOptions: { dev: false } })],
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});

try {
  // 1) Uji render SSR seluruh 41 komponen
  const { render } = await vite.ssrLoadModule('svelte/server');
  const { default: SsrHarness } = await vite.ssrLoadModule('/scripts/SsrHarness.svelte');
  const { body } = render(SsrHarness);

  const checks = [
    ['bk-app', 'BkAppShell'],
    ['bk-sidebar', 'BkAppShell sidebar'],
    ['bk-topbar', 'BkAppShell topbar'],
    ['bk-footer', 'BkAppShell footer'],
    ['bk-nav-link is-active', 'BkLink active'],
    ['bk-theme-option', 'BkThemeToggle dropdown'],
    ['bk-toast-wrap bk-tl', 'BkToastHost position tl'],
    ['bk-btn bk-btn-primary bk-btn-lg', 'BkButton primary+lg'],
    ['bk-btn-soft-danger', 'BkButton soft-danger'],
    ['bk-btn bk-btn-primary is-loading', 'BkButton loading'],
    ['bk-badge bk-badge-success', 'BkBadge success'],
    ['bk-badge-dot', 'BkBadge dot'],
    ['bk-alert bk-alert-success', 'BkAlert'],
    ['bk-alert-close', 'BkAlert dismissible'],
    ['bk-card-header', 'BkCard header'],
    ['bk-card-footer', 'BkCard footer'],
    ['bk-field', 'BkField'],
    ['bk-req', 'BkField required'],
    ['bk-input-icon bk-input-icon-end', 'BkInput icon+password'],
    ['bk-textarea', 'BkTextarea'],
    ['bk-select', 'BkSelect'],
    ['bk-select-search', 'BkSelectSearch'],
    ['bk-check', 'BkCheckbox'],
    ['bk-radio', 'BkRadio'],
    ['bk-switch bk-switch-success', 'BkSwitch'],
    ['bk-avatar-status online', 'BkAvatar status'],
    ['bk-chip', 'BkChip'],
    ['bk-chip-remove', 'BkChip removable'],
    ['bk-progress-bar bk-success', 'BkProgress'],
    ['bk-spinner bk-spinner-lg', 'BkSpinner'],
    ['bk-skeleton-avatar', 'BkSkeleton'],
    ['bk-empty', 'BkEmpty'],
    ['bk-list-item is-hover', 'BkListItem'],
    ['bk-timeline-dot success', 'BkTimelineItem'],
    ['bk-stat', 'BkStatCard'],
    ['bk-step is-active', 'BkSteps'],
    ['bk-breadcrumb', 'BkBreadcrumb'],
    ['bk-tab is-active', 'BkTabs'],
    ['bk-page is-active', 'BkPagination'],
    ['href="/pegawai?page=2"', 'BkPagination server links'],
    ['bk-modal-backdrop is-open', 'BkModal'],
    ['bk-drawer-backdrop is-open', 'BkDrawer'],
    ['bk-dropdown-item', 'BkDropdownItem'],
    ['data-tooltip="Keterangan"', 'BkTooltip'],
    ['bk-accordion-item is-open', 'BkAccordionItem'],
    ['bk-otp-input', 'BkOtp'],
    ['bk-chart-box', 'BkChart'],
    ['<svg', 'BkIcon SVG'],
  ];

  for (const [needle, label] of checks) {
    assert.ok(body.includes(needle), `SSR gagal: ${label} -> tidak ditemukan ${JSON.stringify(needle)}`);
  }

  // 2) Uji ekspor paket hasil build (dist/index.js) & helper Inertia/flash/toast/theme
  const built = await vite.ssrLoadModule('/dist/index.js');
  const expectedExports = [
    'BkIcon', 'BkButton', 'BkBadge', 'BkAlert', 'BkCard', 'BkField', 'BkInput',
    'BkTextarea', 'BkSelect', 'BkSelectSearch', 'BkCheckbox', 'BkRadio', 'BkSwitch',
    'BkOtp', 'BkAvatar', 'BkChip', 'BkProgress', 'BkSpinner', 'BkSkeleton', 'BkEmpty',
    'BkList', 'BkListItem', 'BkTimeline', 'BkTimelineItem', 'BkStatCard', 'BkSteps',
    'BkBreadcrumb', 'BkTabs', 'BkPagination', 'BkModal', 'BkDrawer', 'BkDropdown',
    'BkDropdownItem', 'BkTooltip', 'BkAccordion', 'BkAccordionItem', 'BkChart',
    'BkLink', 'BkToastHost', 'BkThemeToggle', 'BkAppShell',
    'toast', 'toastState', 'themeState', 'initTheme', 'setTheme', 'toggleTheme',
    'configureInertia', 'getInertiaRouter', 'visitWithInertia', 'extractFlash',
    'setupBkInertia', 'inertiaProgressConfig', 'icons', 'icon', 'replaceIcons',
  ];
  for (const name of expectedExports) {
    assert.ok(name in built, `Ekspor dist/index.js tidak ditemukan: ${name}`);
  }

  const mod = await vite.ssrLoadModule('/src/lib/index.ts');

  // Kontrak JSON persis seperti keluaran bkpsdm-ui-kit (Rust)
  const rustSharedProps = {
    ui_kit: {
      theme: {
        pref: 'dark',
        resolved: 'dark',
        html_attrs: 'data-theme="dark" data-theme-pref="dark"',
      },
      flash: {
        success: 'Pegawai disimpan',
        toasts: [{ type: 'warning', title: 'Validasi', message: 'Periksa NIP', duration: 5000 }],
      },
      brand: {
        name: 'BKPSDM',
        sub: 'Laravel Rust + Inertia',
        primary: '#2E594D',
        theme_cookie: 'theme',
      },
    },
  };

  const extracted = mod.extractFlash(rustSharedProps);
  assert.equal(extracted?.success, 'Pegawai disimpan');
  assert.equal(extracted?.toasts?.[0]?.type, 'warning');

  const stdFlash = mod.extractFlash({ flash: { error: 'NIP duplikat' } });
  assert.equal(stdFlash?.error, 'NIP duplikat');

  // Toast store + deduplikasi flash
  mod.toast.clear();
  const count1 = mod.toast.fromFlash(extracted);
  const count2 = mod.toast.fromFlash(extracted); // payload identik tidak double-fire
  assert.equal(count1, 2);
  assert.equal(count2, 0);
  assert.equal(mod.toastState.items.length, 2);

  // Reset saat flash kosong lalu muncul lagi
  mod.toast.fromFlash(null);
  const count3 = mod.toast.fromFlash(extracted);
  assert.equal(count3, 2);

  const id = mod.toast.success('Selesai');
  assert.equal(mod.toastState.items.length, 5);
  mod.toast.dismiss(id);
  assert.equal(mod.toastState.items.length, 4);
  mod.toast.clear();
  assert.equal(mod.toastState.items.length, 0);

  // Kontrak router Inertia
  const visits = [];
  const fakeRouter = {
    visit(url, opts) {
      visits.push({ url, opts });
    },
    on() {
      return () => {};
    },
  };
  const cleanup = mod.setupBkInertia(fakeRouter);
  let prevented = false;
  const handled = mod.visitWithInertia(
    '/pegawai?page=2',
    { preserveScroll: true },
    {
      defaultPrevented: false,
      button: 0,
      metaKey: false,
      ctrlKey: false,
      shiftKey: false,
      altKey: false,
      preventDefault() {
        prevented = true;
      },
    },
  );
  assert.equal(handled, true);
  assert.equal(prevented, true);
  assert.deepEqual(visits, [{ url: '/pegawai?page=2', opts: { preserveScroll: true } }]);
  cleanup();
  assert.equal(mod.getInertiaRouter(), null);

  // Re-render dengan toast aktif untuk pastikan SSR merender .bk-toast
  mod.toast.info('Sinkronisasi SIASN', 'Info');
  const { body: bodyWithToast } = render(SsrHarness);
  assert.ok(bodyWithToast.includes('bk-toast bk-toast-info'), 'BkToastHost harus merender item toast');
  assert.ok(bodyWithToast.includes('Sinkronisasi SIASN'), 'BkToastHost harus merender pesan toast');
  mod.toast.clear();

  // 3) Kompilasi template starter Laravel Rust (client & server)
  const templateFiles = [
    'templates/laravel-rust-svelte/resources/js/layouts/AdminLayout.svelte',
    'templates/laravel-rust-svelte/resources/js/pages/Dashboard.svelte',
    'templates/laravel-rust-svelte/resources/js/pages/Pegawai/Form.svelte',
  ];

  const tsPreprocessor = {
    script({ content, attributes }) {
      if (attributes.lang !== 'ts') return;
      const result = ts.transpileModule(content, {
        compilerOptions: {
          target: ts.ScriptTarget.ES2022,
          module: ts.ModuleKind.ESNext,
          verbatimModuleSyntax: true,
        },
      });
      return { code: result.outputText };
    },
  };

  for (const relPath of templateFiles) {
    const source = readFileSync(join(repoRoot, relPath), 'utf8');
    const processed = await preprocess(source, [tsPreprocessor], { filename: relPath });
    const clientOut = compile(processed.code, { filename: relPath, generate: 'client' });
    const serverOut = compile(processed.code, { filename: relPath, generate: 'server' });
    assert.ok(clientOut.js.code.length > 0, `Client compile kosong: ${relPath}`);
    assert.ok(serverOut.js.code.length > 0, `Server compile kosong: ${relPath}`);
  }

  console.log(
    'SEMUA ' +
      checks.length +
      ' CEK SSR + KONTRAK INERTIA/RUST + ' +
      templateFiles.length +
      ' TEMPLATE LARAVEL RUST OK',
  );
} finally {
  await vite.close();
}
