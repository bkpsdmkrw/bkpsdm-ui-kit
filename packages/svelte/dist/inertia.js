import { initTheme } from './theme.svelte.js';
let configuredRouter = null;
export const inertiaProgressConfig = {
    color: '#2E594D',
    showSpinner: false,
};
/**
 * Daftarkan instance `router` dari `@inertiajs/svelte` agar komponen
 * `BkLink`, `BkButton`, `BkBreadcrumb`, `BkDropdownItem`, dan `BkPagination`
 * melakukan navigasi SPA Inertia secara otomatis.
 */
export function configureInertia(router) {
    configuredRouter = router;
}
export function getInertiaRouter() {
    return configuredRouter;
}
export function shouldInterceptClick(event) {
    return (!event.defaultPrevented &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey);
}
export function visitWithInertia(href, options, event) {
    if (!configuredRouter || !href)
        return false;
    if (event && !shouldInterceptClick(event))
        return false;
    if (/^(https?:)?\/\//i.test(href) && typeof window !== 'undefined') {
        try {
            const targetUrl = new URL(href, window.location.origin);
            if (targetUrl.origin !== window.location.origin)
                return false;
        }
        catch {
            return false;
        }
    }
    event?.preventDefault();
    configuredRouter.visit(href, options);
    return true;
}
/**
 * Ekstrak flash message dari shared props Inertia (kompatibel dengan
 * crate `bkpsdm-ui-kit` Laravel Rust (`props.ui_kit.flash`) maupun Laravel standar (`props.flash`)).
 */
export function extractFlash(pageProps) {
    if (!pageProps || typeof pageProps !== 'object')
        return null;
    const uiKit = pageProps.ui_kit;
    const topFlash = pageProps.flash;
    if (uiKit?.flash && topFlash) {
        return {
            success: uiKit.flash.success ?? topFlash.success ?? null,
            error: uiKit.flash.error ?? topFlash.error ?? null,
            danger: uiKit.flash.danger ?? topFlash.danger ?? null,
            warning: uiKit.flash.warning ?? topFlash.warning ?? null,
            info: uiKit.flash.info ?? topFlash.info ?? null,
            toasts: [
                ...(Array.isArray(uiKit.flash.toasts) ? uiKit.flash.toasts : []),
                ...(Array.isArray(topFlash.toasts) ? topFlash.toasts : []),
            ],
        };
    }
    return uiKit?.flash ?? topFlash ?? null;
}
/**
 * Inisialisasi lengkap integrasi Inertia + Svelte 5 + BKPSDM UI Kit di `app.ts`.
 * Mengembalikan fungsi cleanup untuk melepas listener router.
 */
export function setupBkInertia(router, options = {}) {
    configureInertia(router);
    initTheme(options.initialTheme ?? null, {
        cookie: options.themeCookie ?? true,
        cookieName: options.cookieName,
        onPersist: options.onPersist,
    });
    const handleNavigate = () => {
        if (typeof document !== 'undefined') {
            document.dispatchEvent(new CustomEvent('bk:navigate'));
            if (options.replaceLegacyIcons) {
                const w = window;
                w.Bk?.replaceIcons?.(document);
            }
        }
    };
    const unlisten = router.on?.('navigate', handleNavigate);
    return () => {
        if (typeof unlisten === 'function')
            unlisten();
        if (configuredRouter === router) {
            configuredRouter = null;
        }
    };
}
