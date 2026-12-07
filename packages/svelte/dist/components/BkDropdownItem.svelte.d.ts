import type { Snippet } from 'svelte';
import type { InertiaVisitOptions } from '../types.js';
interface Props {
    icon?: string | null;
    danger?: boolean;
    href?: string | null;
    inertia?: boolean | InertiaVisitOptions;
    closeOnClick?: boolean;
    class?: string;
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
    [key: string]: unknown;
}
declare const BkDropdownItem: import("svelte").Component<Props, {}, "">;
type BkDropdownItem = ReturnType<typeof BkDropdownItem>;
export default BkDropdownItem;
