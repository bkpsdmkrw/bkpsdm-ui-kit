const THEME_KEY = 'bkpsdm-theme';
export const themeState = $state({
    pref: 'system',
    resolved: 'light',
});
let mediaListening = false;
let lastOptions = {};
function isThemePref(value) {
    return value === 'light' || value === 'dark' || value === 'system';
}
export function resolveThemePref(pref) {
    if (pref === 'dark' || pref === 'light')
        return pref;
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
}
function readStoredThemePref(initialPref) {
    if (isThemePref(initialPref))
        return initialPref;
    if (typeof document !== 'undefined') {
        const attr = document.documentElement.getAttribute('data-theme-pref');
        if (isThemePref(attr))
            return attr;
    }
    if (typeof localStorage !== 'undefined') {
        try {
            const stored = localStorage.getItem(THEME_KEY);
            if (isThemePref(stored))
                return stored;
        }
        catch {
            // private mode
        }
    }
    return 'system';
}
function applyDomTheme(pref, resolved, options) {
    if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', resolved);
        document.documentElement.setAttribute('data-theme-pref', pref);
        if (options?.cookie) {
            const cookieName = options.cookieName || 'theme';
            document.cookie = `${encodeURIComponent(cookieName)}=${pref}; Path=/; Max-Age=31536000; SameSite=Lax`;
        }
        document.dispatchEvent(new CustomEvent('bk:theme', { detail: { pref, theme: resolved } }));
    }
    if (typeof localStorage !== 'undefined') {
        try {
            localStorage.setItem(THEME_KEY, pref);
        }
        catch {
            // private mode
        }
    }
}
export function setTheme(pref, options) {
    const merged = { ...lastOptions, ...options };
    lastOptions = merged;
    const resolved = resolveThemePref(pref);
    themeState.pref = pref;
    themeState.resolved = resolved;
    applyDomTheme(pref, resolved, merged);
    merged.onPersist?.(pref);
    return resolved;
}
export function toggleTheme(options) {
    const next = themeState.resolved === 'dark' ? 'light' : 'dark';
    return setTheme(next, options);
}
export function initTheme(initialPref, options) {
    if (options) {
        lastOptions = { ...lastOptions, ...options };
    }
    const pref = readStoredThemePref(initialPref);
    const resolved = resolveThemePref(pref);
    themeState.pref = pref;
    themeState.resolved = resolved;
    if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', resolved);
        document.documentElement.setAttribute('data-theme-pref', pref);
        document.dispatchEvent(new CustomEvent('bk:theme', { detail: { pref, theme: resolved } }));
    }
    if (!mediaListening && typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = () => {
            if (themeState.pref === 'system') {
                const nextResolved = resolveThemePref('system');
                themeState.resolved = nextResolved;
                if (typeof document !== 'undefined') {
                    document.documentElement.setAttribute('data-theme', nextResolved);
                    document.dispatchEvent(new CustomEvent('bk:theme', { detail: { pref: 'system', theme: nextResolved } }));
                }
            }
        };
        if (mq.addEventListener) {
            mq.addEventListener('change', onChange);
        }
        mediaListening = true;
    }
    return resolved;
}
