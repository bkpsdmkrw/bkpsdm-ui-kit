import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    text: string;
    position?: 'top' | 'bottom' | 'left' | 'right' | null;
    class?: string;
    children?: Snippet;
}
declare const BkTooltip: import("svelte").Component<Props, {}, "">;
type BkTooltip = ReturnType<typeof BkTooltip>;
export default BkTooltip;
