import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    title?: string | null;
    subtitle?: string | null;
    footer?: string | Snippet | null;
    flush?: boolean;
    actions?: Snippet;
    class?: string;
    children?: Snippet;
}
declare const BkCard: import("svelte").Component<Props, {}, "">;
type BkCard = ReturnType<typeof BkCard>;
export default BkCard;
