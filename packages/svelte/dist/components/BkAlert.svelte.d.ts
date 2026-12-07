import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    type?: 'info' | 'success' | 'warning' | 'danger' | 'primary';
    title?: string | null;
    dismissible?: boolean;
    onclose?: () => void;
    class?: string;
    children?: Snippet;
}
declare const BkAlert: import("svelte").Component<Props, {}, "">;
type BkAlert = ReturnType<typeof BkAlert>;
export default BkAlert;
