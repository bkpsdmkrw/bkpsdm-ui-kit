import type { HTMLAttributes } from 'svelte/elements';
import type { BkPaginatorLink, InertiaVisitOptions } from '../types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    page?: number;
    pages?: number;
    links?: BkPaginatorLink[] | null;
    inertia?: boolean | InertiaVisitOptions;
    onchange?: (page: number) => void;
    class?: string;
}
declare const BkPagination: import("svelte").Component<Props, {}, "page">;
type BkPagination = ReturnType<typeof BkPagination>;
export default BkPagination;
