import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    label?: string | null;
    hint?: string | null;
    error?: string | null;
    required?: boolean;
    forId?: string | null;
    class?: string;
    children?: Snippet;
}
declare const BkField: import("svelte").Component<Props, {}, "">;
type BkField = ReturnType<typeof BkField>;
export default BkField;
