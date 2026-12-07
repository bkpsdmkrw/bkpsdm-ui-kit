import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'type' | 'checked'> {
    checked?: boolean;
    label?: string | null;
    color?: string | null;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
}
declare const BkCheckbox: import("svelte").Component<Props, {}, "checked">;
type BkCheckbox = ReturnType<typeof BkCheckbox>;
export default BkCheckbox;
