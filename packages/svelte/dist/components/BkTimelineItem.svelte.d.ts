import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    title?: string | null;
    text?: string | null;
    time?: string | null;
    color?: 'primary' | 'success' | 'info' | 'warning' | string;
    class?: string;
    children?: Snippet;
}
declare const BkTimelineItem: import("svelte").Component<Props, {}, "">;
type BkTimelineItem = ReturnType<typeof BkTimelineItem>;
export default BkTimelineItem;
