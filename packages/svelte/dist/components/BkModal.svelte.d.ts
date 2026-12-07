import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    open?: boolean;
    title?: string | null;
    size?: 'sm' | 'lg' | null;
    closeOnBackdrop?: boolean;
    onclose?: () => void;
    footer?: Snippet;
    class?: string;
    children?: Snippet;
}
declare const BkModal: import("svelte").Component<Props, {}, "open">;
type BkModal = ReturnType<typeof BkModal>;
export default BkModal;
