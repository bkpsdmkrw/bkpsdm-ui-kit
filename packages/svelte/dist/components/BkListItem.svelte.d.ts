import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    icon?: string | null;
    title?: string | null;
    sub?: string | null;
    hover?: boolean;
    class?: string;
    children?: Snippet;
}
declare const BkListItem: import("svelte").Component<Props, {}, "">;
type BkListItem = ReturnType<typeof BkListItem>;
export default BkListItem;
