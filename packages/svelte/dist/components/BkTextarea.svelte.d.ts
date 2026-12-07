import type { HTMLTextareaAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLTextareaAttributes, 'value' | 'rows'> {
    value?: string;
    placeholder?: string | null;
    rows?: number | string;
    invalid?: boolean;
    valid?: boolean;
    disabled?: boolean;
    class?: string;
}
declare const BkTextarea: import("svelte").Component<Props, {}, "value">;
type BkTextarea = ReturnType<typeof BkTextarea>;
export default BkTextarea;
