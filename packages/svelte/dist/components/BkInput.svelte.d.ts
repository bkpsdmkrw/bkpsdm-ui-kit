import type { HTMLInputAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLInputAttributes, 'size' | 'value'> {
    value?: string | number;
    type?: string;
    placeholder?: string | null;
    icon?: string | null;
    size?: 'sm' | 'lg' | string | null;
    invalid?: boolean;
    valid?: boolean;
    disabled?: boolean;
    password?: boolean;
    class?: string;
}
declare const BkInput: import("svelte").Component<Props, {}, "value">;
type BkInput = ReturnType<typeof BkInput>;
export default BkInput;
