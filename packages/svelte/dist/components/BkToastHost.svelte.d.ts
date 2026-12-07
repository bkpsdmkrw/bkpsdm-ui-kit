import type { HTMLAttributes } from 'svelte/elements';
import type { BkFlashBag } from '../types.js';
interface Props extends HTMLAttributes<HTMLDivElement> {
    position?: 'tr' | 'tl' | 'br' | 'bl';
    flash?: BkFlashBag | null;
    class?: string;
}
declare const BkToastHost: import("svelte").Component<Props, {}, "">;
type BkToastHost = ReturnType<typeof BkToastHost>;
export default BkToastHost;
