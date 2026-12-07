import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes } from 'svelte/elements';
import type { InertiaVisitOptions } from '../types.js';
interface Props extends HTMLAnchorAttributes {
    href: string;
    inertia?: boolean | InertiaVisitOptions;
    active?: boolean;
    class?: string;
    children?: Snippet;
}
declare const BkLink: import("svelte").Component<Props, {}, "">;
type BkLink = ReturnType<typeof BkLink>;
export default BkLink;
