import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    size?: 'sm' | 'lg' | string | null;
    light?: boolean;
    primary?: boolean;
    class?: string;
}
declare const BkSpinner: import("svelte").Component<Props, {}, "">;
type BkSpinner = ReturnType<typeof BkSpinner>;
export default BkSpinner;
