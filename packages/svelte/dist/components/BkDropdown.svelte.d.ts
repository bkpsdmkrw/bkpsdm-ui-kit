import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    open?: boolean;
    alignStart?: boolean;
    trigger?: Snippet;
    class?: string;
    children?: Snippet;
}
declare const BkDropdown: import("svelte").Component<Props, {}, "open">;
type BkDropdown = ReturnType<typeof BkDropdown>;
export default BkDropdown;
