import type { HTMLAttributes } from 'svelte/elements';
import type { BkBreadcrumbItem, InertiaVisitOptions } from '../types.js';
interface Props extends HTMLAttributes<HTMLElement> {
    items?: BkBreadcrumbItem[];
    home?: boolean;
    inertia?: boolean | InertiaVisitOptions;
    onnavigate?: (item: BkBreadcrumbItem, event: MouseEvent) => void;
    class?: string;
}
declare const BkBreadcrumb: import("svelte").Component<Props, {}, "">;
type BkBreadcrumb = ReturnType<typeof BkBreadcrumb>;
export default BkBreadcrumb;
