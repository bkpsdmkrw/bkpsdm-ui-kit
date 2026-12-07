import type { BkResolvedTheme, BkThemePref } from './types.js';

const THEME_KEY = 'bkpsdm-theme';

export interface ThemePersistOptions {
  cookie?: boolean;
  cookieName?: string;
  onPersist?: (pref: BkThemePref) => void;
}

export const themeState = $state<{
  pref: BkThemePref;
  resolved: BkResolvedTheme;
}>({
  pref: 'system',
  resolved: 'light',
});

let mediaListening = false;
let lastOptions: ThemePersistOptions = {};

function isThemePref(value: unknown): value is BkThemePref {
  return value === 'light' || value === 'dark' || value === 'system';
}

export function resolveThemePref(pref: BkThemePref): BkResolvedTheme {
  if (pref === 'dark' || pref === 'light') return pref;
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function readStoredThemePref(initialPref?: BkThemePref | null): BkThemePref {
  if (isThemePref(initialPref)) return initialPref;
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme-pref');
    if (isThemePref(attr)) return attr;
  }
  if (typeof localStorage !== 'undefined') {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (isThemePref(stored)) return stored;
    } catch {
      // private mode
    }
  }
  return 'system';
}

function applyDomTheme(pref: BkThemePref, resolved: BkResolvedTheme, options?: ThemePersistOptions): void {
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
    } catch {
      // private mode
    }
  }
}

export function setTheme(pref: BkThemePref, options?: ThemePersistOptions): BkResolvedTheme {
  const merged = { ...lastOptions, ...options };
  lastOptions = merged;
  const resolved = resolveThemePref(pref);
  themeState.pref = pref;
  themeState.resolved = resolved;
  applyDomTheme(pref, resolved, merged);
  merged.onPersist?.(pref);
  return resolved;
}

export function toggleTheme(options?: ThemePersistOptions): BkResolvedTheme {
  const next: BkThemePref = themeState.resolved === 'dark' ? 'light' : 'dark';
  return setTheme(next, options);
}

export function initTheme(initialPref?: BkThemePref | null, options?: ThemePersistOptions): BkResolvedTheme {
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
          document.dispatchEvent(
            new CustomEvent('bk:theme', { detail: { pref: 'system', theme: nextResolved } }),
          );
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
