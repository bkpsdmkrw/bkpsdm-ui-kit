import type { BkThemePref } from '../types.js';
interface Props {
    mode?: 'dropdown' | 'button';
    cookie?: boolean;
    cookieName?: string;
    onPersist?: (pref: BkThemePref) => void;
    class?: string;
}
declare const BkThemeToggle: import("svelte").Component<Props, {}, "">;
type BkThemeToggle = ReturnType<typeof BkThemeToggle>;
export default BkThemeToggle;
