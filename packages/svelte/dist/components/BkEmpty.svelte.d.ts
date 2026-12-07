import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    icon?: string;
    title?: string;
    text?: string | null;
    class?: string;
    children?: Snippet;
}
declare const BkEmpty: import("svelte").Component<Props, {}, "">;
type BkEmpty = ReturnType<typeof BkEmpty>;
export default BkEmpty;
