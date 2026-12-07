import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    type?: string;
    data: Record<string, unknown>;
    options?: Record<string, unknown> | null;
    height?: number | string;
    ariaLabel?: string;
    class?: string;
    style?: string;
}
declare const BkChart: import("svelte").Component<Props, {}, "">;
type BkChart = ReturnType<typeof BkChart>;
export default BkChart;
