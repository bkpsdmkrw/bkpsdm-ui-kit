import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'type' | 'value' | 'group'> {
    group?: string | number | boolean | null;
    value: string | number | boolean;
    name?: string | null;
    label?: string | null;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
}
declare const BkRadio: import("svelte").Component<Props, {}, "group">;
type BkRadio = ReturnType<typeof BkRadio>;
export default BkRadio;
