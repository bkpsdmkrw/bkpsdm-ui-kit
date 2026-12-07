import type { Snippet } from 'svelte';
import type { HTMLSelectAttributes } from 'svelte/elements';
import type { BkSelectOption } from '../types.js';
interface Props extends Omit<HTMLSelectAttributes, 'size' | 'value'> {
    value?: string | number;
    options?: Array<string | BkSelectOption> | null;
    placeholder?: string | null;
    size?: string | null;
    invalid?: boolean;
    valid?: boolean;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
}
declare const BkSelect: import("svelte").Component<Props, {}, "value">;
type BkSelect = ReturnType<typeof BkSelect>;
export default BkSelect;
