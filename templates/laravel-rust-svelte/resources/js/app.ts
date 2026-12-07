import '@bkpsdm/ui-kit/css';
import { createInertiaApp, router } from '@inertiajs/svelte';
import { mount } from 'svelte';
import {
  inertiaProgressConfig,
  setupBkInertia,
  type BkThemePref,
} from '@bkpsdm/ui-kit-svelte';

const initialTheme = (typeof document !== 'undefined'
  ? document.documentElement.getAttribute('data-theme-pref')
  : null) as BkThemePref | null;

setupBkInertia(router, {
  initialTheme,
  themeCookie: true,
});

createInertiaApp({
  title: (title) => (title ? `${title} — BKPSDM` : 'BKPSDM'),
  resolve: (name) => {
    const pages = import.meta.glob('./pages/**/*.svelte', { eager: true });
    return pages[`./pages/${name}.svelte`];
  },
  setup({ el, App, props }) {
    mount(App, { target: el, props });
  },
  progress: inertiaProgressConfig,
});
