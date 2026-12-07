import type { BkResolvedTheme, BkThemePref } from './types.js';
export interface ThemePersistOptions {
    cookie?: boolean;
    cookieName?: string;
    onPersist?: (pref: BkThemePref) => void;
}
export declare const themeState: {
    pref: BkThemePref;
    resolved: BkResolvedTheme;
};
export declare function resolveThemePref(pref: BkThemePref): BkResolvedTheme;
export declare function setTheme(pref: BkThemePref, options?: ThemePersistOptions): BkResolvedTheme;
export declare function toggleTheme(options?: ThemePersistOptions): BkResolvedTheme;
export declare function initTheme(initialPref?: BkThemePref | null, options?: ThemePersistOptions): BkResolvedTheme;
