import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'type' | 'checked'> {
    checked?: boolean;
    label?: string | null;
    success?: boolean;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
}
declare const BkSwitch: import("svelte").Component<Props, {}, "checked">;
type BkSwitch = ReturnType<typeof BkSwitch>;
export default BkSwitch;
