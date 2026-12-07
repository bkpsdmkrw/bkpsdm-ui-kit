import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    open?: boolean;
    title?: string | null;
    side?: 'left' | 'right';
    onclose?: () => void;
    footer?: Snippet;
    class?: string;
    children?: Snippet;
}
declare const BkDrawer: import("svelte").Component<Props, {}, "open">;
type BkDrawer = ReturnType<typeof BkDrawer>;
export default BkDrawer;
