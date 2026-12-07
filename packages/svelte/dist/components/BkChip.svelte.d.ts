import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    type?: string | null;
    removable?: boolean;
    onremove?: () => void;
    class?: string;
    children?: Snippet;
}
declare const BkChip: import("svelte").Component<Props, {}, "">;
type BkChip = ReturnType<typeof BkChip>;
export default BkChip;
