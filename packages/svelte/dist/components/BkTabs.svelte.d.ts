import type { HTMLAttributes } from 'svelte/elements';
import type { BkTabItem } from '../types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    value?: string | number | null;
    tabs?: BkTabItem[];
    pill?: boolean;
    onchange?: (key: string | number) => void;
    class?: string;
}
declare const BkTabs: import("svelte").Component<Props, {}, "value">;
type BkTabs = ReturnType<typeof BkTabs>;
export default BkTabs;
