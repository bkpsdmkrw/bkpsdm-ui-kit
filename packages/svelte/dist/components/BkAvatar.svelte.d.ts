import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    label?: string | null;
    color?: string | null;
    size?: string | null;
    square?: boolean;
    status?: string | null;
    class?: string;
    children?: Snippet;
}
declare const BkAvatar: import("svelte").Component<Props, {}, "">;
type BkAvatar = ReturnType<typeof BkAvatar>;
export default BkAvatar;
