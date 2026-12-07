import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    value?: number;
    color?: 'success' | 'info' | 'warning' | 'danger' | 'gradient' | string | null;
    size?: 'sm' | 'lg' | string | null;
    striped?: boolean;
    label?: string | null;
    showValue?: boolean;
    class?: string;
}
declare const BkProgress: import("svelte").Component<Props, {}, "">;
type BkProgress = ReturnType<typeof BkProgress>;
export default BkProgress;
