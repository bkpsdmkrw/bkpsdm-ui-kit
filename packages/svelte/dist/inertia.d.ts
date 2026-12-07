import { type ThemePersistOptions } from './theme.svelte.js';
import type { BkFlashBag, BkThemePref, InertiaRouterLike, InertiaVisitOptions } from './types.js';
export declare const inertiaProgressConfig: {
    readonly color: "#2E594D";
    readonly showSpinner: false;
};
/**
 * Daftarkan instance `router` dari `@inertiajs/svelte` agar komponen
 * `BkLink`, `BkButton`, `BkBreadcrumb`, `BkDropdownItem`, dan `BkPagination`
 * melakukan navigasi SPA Inertia secara otomatis.
 */
export declare function configureInertia(router: InertiaRouterLike | null): void;
export declare function getInertiaRouter(): InertiaRouterLike | null;
export declare function shouldInterceptClick(event: MouseEvent): boolean;
export declare function visitWithInertia(href: string, options?: InertiaVisitOptions, event?: MouseEvent): boolean;
/**
 * Ekstrak flash message dari shared props Inertia (kompatibel dengan
 * crate `bkpsdm-ui-kit` Laravel Rust (`props.ui_kit.flash`) maupun Laravel standar (`props.flash`)).
 */
export declare function extractFlash(pageProps: Record<string, unknown> | null | undefined): BkFlashBag | null;
export interface SetupBkInertiaOptions extends ThemePersistOptions {
    initialTheme?: BkThemePref | null;
    themeCookie?: boolean;
    replaceLegacyIcons?: boolean;
}
/**
 * Inisialisasi lengkap integrasi Inertia + Svelte 5 + BKPSDM UI Kit di `app.ts`.
 * Mengembalikan fungsi cleanup untuk melepas listener router.
 */
export declare function setupBkInertia(router: InertiaRouterLike, options?: SetupBkInertiaOptions): () => void;
