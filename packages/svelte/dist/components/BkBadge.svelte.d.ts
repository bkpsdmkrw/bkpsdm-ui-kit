import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    type?: string;
    soft?: boolean;
    dot?: boolean;
    class?: string;
    children?: Snippet;
}
declare const BkBadge: import("svelte").Component<Props, {}, "">;
type BkBadge = ReturnType<typeof BkBadge>;
export default BkBadge;
