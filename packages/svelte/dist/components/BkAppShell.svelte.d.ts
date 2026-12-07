import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    sidebarOpen?: boolean;
    collapsed?: boolean;
    brandTitle?: string;
    brandSub?: string;
    brandMark?: string;
    title?: string;
    showSearch?: boolean;
    searchPlaceholder?: string;
    searchValue?: string;
    onsearch?: (query: string) => void;
    brand?: Snippet;
    sidebar?: Snippet;
    sidebarFooter?: Snippet;
    topbar?: Snippet;
    topbarRight?: Snippet;
    footer?: Snippet;
    class?: string;
    children?: Snippet;
}
declare const BkAppShell: import("svelte").Component<Props, {}, "sidebarOpen" | "collapsed" | "searchValue">;
type BkAppShell = ReturnType<typeof BkAppShell>;
export default BkAppShell;
